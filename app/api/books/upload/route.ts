import { NextResponse } from "next/server";
import { mkdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import mongoose from "mongoose";

import { extractPages } from "@/app/lib/pdf/extractText";
import { structureBook } from "@/app/lib/pdf/structureBook";
import Book from "@/app/models/Book";
import Paragraph from "@/app/models/Paragraph";
import { connectDB } from "@/app/lib/db";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 20 * 1024 * 1024;
const BATCH_SIZE = 500;

export async function POST(request: Request) {
  let filePath: string | undefined;
  let bookId: mongoose.Types.ObjectId | undefined;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please upload a PDF file." },
        { status: 400 },
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "PDF must be between 1 byte and 20 MB." },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    if (buffer.subarray(0, 5).toString() !== "%PDF-") {
      return NextResponse.json({ error: "Invalid PDF file." }, { status: 400 });
    }

    const pages = await extractPages(buffer);

    if (!pages.some((page) => page.text.trim())) {
      return NextResponse.json(
        { error: "No readable text found in the PDF." },
        { status: 422 },
      );
    }

    const chapters = structureBook(pages);

    if (chapters.length === 0) {
      return NextResponse.json(
        { error: "Could not extract any chapters." },
        { status: 422 },
      );
    }

    await connectDB();

    const storageDirectory = path.join(process.cwd(), "storage", "books");

    await mkdir(storageDirectory, { recursive: true });

    const filename = `${randomUUID()}.pdf`;
    filePath = path.join(storageDirectory, filename);

    await writeFile(filePath, buffer, { flag: "wx" });

    const book = await Book.create({
      title: file.name.replace(/\.pdf$/i, "").trim() || "Untitled Book",
      originalFileName: path.basename(file.name),
      filePath: path.relative(process.cwd(), filePath),
      status: "extracting",
      chapterCount: chapters.length,
    });

    bookId = book._id;

    const paragraphs = chapters.flatMap((chapter) =>
      chapter.sections.flatMap((section, sectionIndex) =>
        section.paragraphs.map((text, paragraphIndex) => ({
          bookId: book._id,
          chapterNumber: chapter.chapterNumber,
          paragraphNumber: paragraphIndex + 1,
          sectionTitle: section.title,
          sectionNumber: sectionIndex + 1,
          pov: chapter.pov,
          text,
        })),
      ),
    );

    for (let i = 0; i < paragraphs.length; i += BATCH_SIZE) {
      await Paragraph.insertMany(paragraphs.slice(i, i + BATCH_SIZE));
    }

    book.status = "ready";
    await book.save();

    return NextResponse.json(
      {
        message: "Book uploaded and parsed successfully.",
        bookId: book._id.toString(),
        title: book.title,
        pageCount: pages.length,
        chapterCount: chapters.length,
        paragraphCount: paragraphs.length,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Book upload failed:", error);

    if (bookId) {
      try {
        await connectDB();
        await Paragraph.deleteMany({ bookId });
        await Book.deleteOne({ _id: bookId });
      } catch (cleanupError) {
        console.error("Database cleanup failed:", cleanupError);
      }
    }

    if (filePath) {
      try {
        await unlink(filePath);
      } catch (cleanupError) {
        console.error("File cleanup failed:", cleanupError);
      }
    }

    return NextResponse.json(
      { error: "Failed to upload and process the PDF." },
      { status: 500 },
    );
  }
}
