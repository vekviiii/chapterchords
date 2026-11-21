import type { ExtractedPage } from "./extractText";

type Section = {
  title: string | null;
  paragraphs: string[];
};

type Chapter = {
  chapterNumber: number;
  pov: string | null;
  sections: Section[];
};

const POV_LABELS = ["LIA", "ADRIAN"];

const isPov = (line: string) => POV_LABELS.includes(line.trim().toUpperCase());

const isSceneHeading = (line: string) => {
  const value = line.trim();

  if (!value || value.length > 50) return false;
  if (/^\d+\.?$/.test(value)) return false;
  if (isPov(value)) return false;

  return /^[A-Z][A-Z0-9\s'-]+$/.test(value) && value.split(/\s+/).length <= 6;
};

const cleanLines = (text: string) =>
  text
    .replace(/OceanofPDF\s*\.?\s*com/gi, "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

export function structureBook(pages: ExtractedPage[]) {
  const startIndex = pages.findIndex((page) =>
    /PROLOGUE\s*[-–—]\s*ADRIAN/i.test(page.text),
  );

  if (startIndex === -1) {
    throw new Error("Could not detect the beginning of the story.");
  }

  const storyPages: ExtractedPage[] = [];

  for (const page of pages.slice(startIndex)) {
    const endIndex = page.text.search(/TO BE CONTINUED/i);

    if (endIndex !== -1) {
      const storyText = page.text.slice(0, endIndex);

      storyPages.push({
        ...page,
        text: storyText,
      });

      break;
    }

    storyPages.push(page);
  }

  const chapters: Chapter[] = [];

  let currentChapter: Chapter | null = null;
  let pendingChapterNumber: number | null = null;

  const createChapter = (chapterNumber: number, pov: string | null) => {
    currentChapter = {
      chapterNumber,
      pov,
      sections: [],
    };

    chapters.push(currentChapter);
  };

  const addSection = (title: string | null = null) => {
    if (!currentChapter) return;

    currentChapter.sections.push({
      title,
      paragraphs: [],
    });
  };

  const addParagraph = (paragraph: string) => {
    if (!currentChapter || !paragraph.trim()) return;

    if (currentChapter.sections.length === 0) {
      addSection();
    }

    currentChapter.sections[currentChapter.sections.length - 1].paragraphs.push(
      paragraph.trim(),
    );
  };

  // The prologue is chapter 0.
  createChapter(0, "ADRIAN");

  for (let pageIndex = 0; pageIndex < storyPages.length; pageIndex++) {
    const page = storyPages[pageIndex];

    const lines = cleanLines(page.text);
    const consumed = new Set<number>();

    // Detect chapter numbers near the beginning of a page.
    const numberIndex = lines.findIndex(
      (line, index) => index < 4 && /^\d{1,2}\.?$/.test(line),
    );

    if (numberIndex !== -1) {
      const chapterNumber = Number(lines[numberIndex].replace(".", ""));

      if (chapterNumber > 0 && chapterNumber <= 50) {
        const povIndex = lines.findIndex(
          (line, index) => index < 7 && index > numberIndex && isPov(line),
        );

        if (povIndex !== -1) {
          createChapter(chapterNumber, lines[povIndex].toUpperCase());

          consumed.add(numberIndex);
          consumed.add(povIndex);
          pendingChapterNumber = null;
        } else {
          pendingChapterNumber = chapterNumber;
          consumed.add(numberIndex);
        }
      }
    }

    // Some chapter numbers and POV headings are on separate pages.
    if (pendingChapterNumber !== null) {
      const povIndex = lines.findIndex(
        (line, index) => index < 5 && isPov(line),
      );

      if (povIndex !== -1) {
        createChapter(pendingChapterNumber, lines[povIndex].toUpperCase());

        consumed.add(povIndex);
        pendingChapterNumber = null;
      }
    }

    // The first chapter has a POV heading but no visible chapter number.
    if (chapters.length === 1 && !pendingChapterNumber) {
      const povIndex = lines.findIndex(
        (line, index) => index < 3 && isPov(line),
      );

      if (povIndex !== -1) {
        createChapter(1, lines[povIndex].toUpperCase());
        consumed.add(povIndex);
      }
    }

    // Remove the prologue heading.
    for (let i = 0; i < lines.length; i++) {
      if (/^PROLOGUE\s*[-–—]/i.test(lines[i])) {
        consumed.add(i);
      }
    }

    // Process remaining content.
    let paragraphBuffer: string[] = [];

    const flushParagraph = () => {
      if (paragraphBuffer.length) {
        addParagraph(paragraphBuffer.join(" "));
        paragraphBuffer = [];
      }
    };

    const pageText = page.text
      .replace(/OceanofPDF\s*\.?\s*com/gi, "")
      .split(/\n\s*\n/);

    for (const block of pageText) {
      const blockLines = block
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

      for (const line of blockLines) {
        const lineIndex = lines.indexOf(line);

        if (lineIndex !== -1 && consumed.has(lineIndex)) {
          flushParagraph();
          continue;
        }

        if (isSceneHeading(line)) {
          flushParagraph();
          addSection(line);
          continue;
        }

        paragraphBuffer.push(line);
      }

      flushParagraph();
    }
  }

  if (!chapters.length) {
    throw new Error("No chapters could be extracted.");
  }

  return chapters;
}
