"use client";

import { FormEvent, KeyboardEvent, useRef, useState } from "react";

type Props = {
  activeIndex: number;
  total: number;
  currentPage: number;
  firstPage: number;
  lastPage: number;
  onPrev: () => void;
  onNext: () => void;
  onJumpToPage: (page: number) => void;
};

const arrowBtn =
  "p-2 rounded-full text-white/40 hover:text-white/90 focus-visible:text-white focus-visible:outline-2 focus-visible:outline-white/70 disabled:opacity-20 disabled:hover:text-white/40 transition-colors";

const Chevron = ({ d }: { d: string }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

export default function ReaderControls({
  activeIndex,
  total,
  currentPage,
  firstPage,
  lastPage,
  onPrev,
  onNext,
  onJumpToPage,
}: Props) {
  // States
  // null = not editing (the box just shows the current page)
  const [draft, setDraft] = useState<string | null>(null);

  // Refs
  const inputRef = useRef<HTMLInputElement>(null);

  // Handlers
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const page = Number(draft);
    if (draft && Number.isFinite(page)) onJumpToPage(page);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") e.currentTarget.blur();
  };

  return (
    <div className="absolute top-1/2 right-6 flex -translate-y-1/2 flex-col items-center gap-1">
      <button
        onClick={onPrev}
        disabled={activeIndex === 0}
        aria-label="Previous paragraph"
        className={arrowBtn}
      >
        <Chevron d="m6 15 6-6 6 6" />
      </button>

      {/* <span aria-live="polite" className="text-xs text-white/40 tabular-nums">
        {activeIndex + 1}/{total}
      </span> */}

      <button
        onClick={onNext}
        disabled={activeIndex === total - 1}
        aria-label="Next paragraph"
        className={arrowBtn}
      >
        <Chevron d="m6 9 6 6 6-6" />
      </button>

      {/* Manual page jumper */}
      <form
        onSubmit={handleSubmit}
        className="mt-4 flex flex-col items-center gap-1"
      >
        <label
          htmlFor="page-jump"
          className="text-[10px] tracking-widest text-white/40 uppercase"
        >
          Page
        </label>
        <input
          ref={inputRef}
          id="page-jump"
          type="number"
          inputMode="numeric"
          min={firstPage}
          max={lastPage}
          value={draft ?? currentPage}
          onFocus={(e) => {
            setDraft(String(currentPage));
            e.target.select();
          }}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => setDraft(null)}
          onKeyDown={handleKeyDown}
          className="w-14 [appearance:textfield] rounded-sm bg-white/10 px-1 py-0.5 text-center text-sm text-white/80 tabular-nums outline-none focus-visible:bg-white/20 focus-visible:ring-1 focus-visible:ring-white/60 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <span className="text-xs text-white/40 tabular-nums">
          of {lastPage}
        </span>
      </form>
    </div>
  );
}
