import { cn } from "@/lib/utils";
import { RefObject, useRef } from "react";
import {
  PARA_BASE_OPACITY,
  PARA_BLUR_PX,
  PARA_FOCUS_OPACITY,
  PARA_FOCUS_UNBLUR_PX,
} from "../config";
import { bookFont } from "../fonts";
import { usePageShift } from "../hooks/usePageShift";

type Props = {
  paragraphs: { id: string; text: string }[];
  revealedIndex: number;
  scrollRef: RefObject<HTMLDivElement | null>;
  registerParagraph: (id: string) => (el: HTMLElement | null) => void;
  onParagraphClick: (index: number) => void;
  chapterLabel?: string;
};

export default function BookPage({
  paragraphs,
  revealedIndex,
  scrollRef,
  registerParagraph,
  onParagraphClick,
  chapterLabel = "Chapter One",
}: Props) {
  // Refs
  const sheetRef = useRef<HTMLDivElement>(null);

  // Hooks
  usePageShift(sheetRef, scrollRef);

  return (
    <div
      ref={sheetRef}
      className="relative h-[92vh] w-full max-w-2xl rounded-sm bg-(--paper) shadow-[0_25px_70px_rgba(0,0,0,0.55)] will-change-transform [--paper:#f4ecd8]"
    >
      {/* Paper shading: darker toward the edges, like a curved page. Doesn't scroll. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-sm bg-[linear-gradient(to_right,rgba(60,40,10,0.18),transparent_7%,transparent_93%,rgba(60,40,10,0.12))]"
      />
      {/* Text dissolves at the top and bottom edge of the page */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 rounded-t-sm bg-[linear-gradient(to_bottom,var(--paper),transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 rounded-b-sm bg-[linear-gradient(to_top,var(--paper),transparent)]"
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
        <header className="mb-10 text-center">
          <h1 className="text-sm tracking-[0.35em] text-stone-600 uppercase">
            {chapterLabel}
          </h1>
          <div className="mx-auto mt-4 h-px w-16 bg-stone-400/70" />
        </header>

        {/* bottom padding lets the last paragraph still reach the read line */}
        <section className="pb-[70vh] text-justify text-[1.05rem] leading-[1.9] hyphens-auto">
          {paragraphs.map((p, i) => {
            const isFirst = i === 0;
            const isRevealed = i <= revealedIndex;

            return (
              <p
                key={p.id}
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
                  isFirst
                    ? "first-letter:float-left first-letter:mr-2 first-letter:text-5xl first-letter:leading-[0.85] first-letter:font-semibold"
                    : "indent-8",
                  isRevealed ? "opacity-100 blur-none" : "select-none",
                )}
              >
                {p.text}
              </p>
            );
          })}
        </section>
      </div>
    </div>
  );
}
