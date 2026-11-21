type Props = {
  activeIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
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
  onPrev,
  onNext,
}: Props) {
  return (
    <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
      <button
        onClick={onPrev}
        disabled={activeIndex === 0}
        aria-label="Previous paragraph"
        className={arrowBtn}
      >
        <Chevron d="m6 15 6-6 6 6" />
      </button>

      <span aria-live="polite" className="text-xs tabular-nums text-white/40">
        {activeIndex + 1}/{total}
      </span>

      <button
        onClick={onNext}
        disabled={activeIndex === total - 1}
        aria-label="Next paragraph"
        className={arrowBtn}
      >
        <Chevron d="m6 9 6 6 6-6" />
      </button>
    </div>
  );
}
