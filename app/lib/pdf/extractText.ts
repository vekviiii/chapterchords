import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  getDocument,
  GlobalWorkerOptions,
} from "pdfjs-dist/legacy/build/pdf.mjs";

GlobalWorkerOptions.workerSrc = pathToFileURL(
  path.join(
    process.cwd(),
    "node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs",
  ),
).href;

export type ExtractedPage = {
  pageNumber: number;
  text: string;
};

export async function extractPages(buffer: Buffer): Promise<ExtractedPage[]> {
  const loadingTask = getDocument({
    data: new Uint8Array(buffer),
    useSystemFonts: true,
  });

  const pdf = await loadingTask.promise;

  const pages: ExtractedPage[] = [];

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();

    const items = content.items
      .filter(
        (
          item,
        ): item is typeof item & {
          str: string;
          transform: number[];
          height: number;
        } => "str" in item && "transform" in item,
      )
      .map((item) => ({
        text: item.str,
        x: item.transform[4],
        y: item.transform[5],
        height: item.height,
      }))
      .filter((item) => item.text.trim());

    items.sort((a, b) => {
      const verticalDifference = b.y - a.y;

      return Math.abs(verticalDifference) > 2 ? verticalDifference : a.x - b.x;
    });

    const lines: { y: number; height: number; items: typeof items }[] = [];

    for (const item of items) {
      let line = lines.find(
        (candidate) => Math.abs(candidate.y - item.y) < 2.5,
      );

      if (!line) {
        line = {
          y: item.y,
          height: item.height,
          items: [],
        };

        lines.push(line);
      }

      line.items.push(item);
    }

    lines.sort((a, b) => b.y - a.y);

    let text = "";
    let previousY: number | null = null;

    for (const line of lines) {
      line.items.sort((a, b) => a.x - b.x);

      const lineText = line.items
        .map((item) => item.text)
        .join(" ")
        .trim();

      if (!lineText) continue;

      if (previousY !== null) {
        const gap = previousY - line.y;
        const paragraphGap = line.height * 1.5;

        text += gap > paragraphGap ? "\n\n" : "\n";
      }

      text += lineText;
      previousY = line.y;
    }

    pages.push({
      pageNumber,
      text: text.replace(/OceanofPDF\s*\.?\s*com/gi, "").trim(),
    });
  }

  return pages;
}
