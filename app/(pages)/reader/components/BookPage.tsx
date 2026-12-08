import { cn } from "@/lib/utils";
import { Fragment, RefObject, useMemo, useRef } from "react";
import {
  PARA_BASE_OPACITY,
  PARA_BLUR_PX,
  PARA_FOCUS_OPACITY,
  PARA_FOCUS_UNBLUR_PX,
} from "../config";
import { bookFont } from "../fonts";
import { usePageShift } from "../hooks/usePageShift";
import { Paragraph } from "../type";
import { groupByPage } from "../utils/groupByPage";

type Props = {
  paragraphs: Paragraph[];
  revealedIndex: number;
  scrollRef: RefObject<HTMLDivElement | null>;
  registerParagraph: (id: string) => (el: HTMLElement | null) => void;
  onParagraphClick: (index: number) => void;
};

export default function BookPage({
  paragraphs,
  revealedIndex,
  scrollRef,
  registerParagraph,
  onParagraphClick,
}: Props) {
  // Refs
  const sheetRef = useRef<HTMLDivElement>(null);

  // Hooks
  usePageShift(sheetRef, scrollRef);
  const isFull = usePageShift(sheetRef, scrollRef);

  // Derived
  const pages = useMemo(() => groupByPage(paragraphs), [paragraphs]);

  return (
    <div
      ref={sheetRef}
      className={cn(
        "relative h-[92vh] w-[70%] xl:w-full max-w-2xl bg-(--paper) shadow-[0_25px_70px_rgba(0,0,0,0.55)] transition-[border-radius] duration-300 will-change-transform [--paper:#f4ecd8]",
        isFull ? "rounded-none" : "rounded-sm",
      )}
    >
      {/* Paper shading */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] bg-[linear-gradient(to_right,rgba(60,40,10,0.18),transparent_7%,transparent_93%,rgba(60,40,10,0.12))]"
      />
      {/* Text dissolves at the top and bottom edge of the page */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 rounded-t-[inherit] bg-[linear-gradient(to_bottom,var(--paper),transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 rounded-b-[inherit] bg-[linear-gradient(to_top,var(--paper),transparent)]"
      />

      <div
        ref={scrollRef}
        lang="en"
        tabIndex={0}
        role="region"
        aria-label="Book text"
        className={cn(
          bookFont.className,
          "h-full overflow-y-auto px-14 py-14 text-stone-800 selection:bg-amber-300/60 focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-stone-500/40",
        )}
        style={{ scrollbarWidth: "none" }}
      >
        {/* bottom padding lets the last paragraph still reach the read line */}
        <div className="pb-[70vh] text-justify text-[1.05rem] leading-[1.9] hyphens-auto">
          {pages.map(({ pageNumber, items }) => (
            <section key={pageNumber} aria-label={`Page ${pageNumber}`}>
              {items.map(({ paragraph: p, index: i }) => {
                const isChapterStart = p.paragraphNumber === 1;
                const isRevealed = i <= revealedIndex;

                return (
                  <Fragment key={p.id}>
                    {p.sectionTitle && (
                      <h2 className="mt-4 mb-6 text-center text-lg font-semibold tracking-wide">
                        {p.sectionTitle}
                      </h2>
                    )}
                    <p
                      data-paragraph
                      ref={registerParagraph(p.id)}
                      onClick={() => {
                        // don't hijack the click when the reader is selecting text
                        if (window.getSelection()?.toString()) return;
                        onParagraphClick(i);
                      }}
                      style={
                        isRevealed
                          ? undefined
                          : {
                              filter: `blur(calc(${PARA_BLUR_PX}px - var(--focus, 0) * ${PARA_FOCUS_UNBLUR_PX}px))`,
                              opacity: `calc(${PARA_BASE_OPACITY} + var(--focus, 0) * ${PARA_FOCUS_OPACITY})`,
                            }
                      }
                      className={cn(
                        "mb-4 cursor-pointer transition-[filter,opacity] duration-500",
                        isChapterStart
                          ? "first-letter:float-left first-letter:mr-2 first-letter:text-5xl first-letter:leading-[0.85] first-letter:font-semibold"
                          : "indent-8",
                        isRevealed ? "opacity-100 blur-none" : "select-none",
                      )}
                    >
                      {p.text}
                    </p>
                  </Fragment>
                );
              })}

              {/* Page break + page number */}
              <div
                role="separator"
                aria-label={`End of page ${pageNumber}`}
                className="my-10 flex items-center justify-end gap-4 text-sm tracking-widest text-stone-500 tabular-nums"
              >
                {/* <span className="h-px flex-1 bg-stone-400/30" /> */}
                {pageNumber}
                {/* <span className="h-px flex-1 bg-stone-400/30" /> */}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
