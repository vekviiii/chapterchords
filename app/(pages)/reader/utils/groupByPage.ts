import { Paragraph } from "../type";

export type PageGroup = {
  pageNumber: number;
  items: { paragraph: Paragraph; index: number }[]; // index = position in the full list
};

// Consecutive paragraphs with the same pageNumber share one sheet
export function groupByPage(paragraphs: Paragraph[]): PageGroup[] {
  const pages: PageGroup[] = [];

  paragraphs.forEach((paragraph, index) => {
    const last = pages[pages.length - 1];
    if (last && last.pageNumber === paragraph.pageNumber) {
      last.items.push({ paragraph, index });
    } else {
      pages.push({
        pageNumber: paragraph.pageNumber,
        items: [{ paragraph, index }],
      });
    }
  });

  return pages;
}
