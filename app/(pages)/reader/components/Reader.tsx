"use client";

import { PARAGRAPHS } from "../fakeData/data";
import { MOOD_BG, MOOD_SOUND } from "../config";
import { Mood } from "../type";
import { useMoodAudio } from "../hooks/useMoodAudio";
import { useReadLine } from "../hooks/useReadLine";
import BookPage from "./BookPage";
import ReaderControls from "./ReaderControls";
import { cn } from "@/lib/utils";

// Helpers
// Last index of the run of same-mood paragraphs that `activeIndex` belongs to
const getRevealedIndex = (
  paragraphs: { mood: Mood }[],
  activeIndex: number,
) => {
  const mood = paragraphs[activeIndex].mood;
  let end = activeIndex;
  while (end + 1 < paragraphs.length && paragraphs[end + 1].mood === mood) {
    end += 1;
  }
  return end;
};

export default function Reader() {
  // Hooks
  const {
    activeIndex,
    scrollContainerRef,
    registerParagraph,
    scrollToParagraph,
    goNext,
    goPrev,
  } = useReadLine(PARAGRAPHS);

  // Derived
  const activeMood = PARAGRAPHS[activeIndex].mood;
  const revealedIndex = getRevealedIndex(PARAGRAPHS, activeIndex);

  // Audio
  const { soundEnabled, enableSound, setAudioRef } = useMoodAudio(activeMood);

  return (
    <div
      className={cn(
        "relative flex h-screen w-full items-center justify-center transition-colors duration-700",
        MOOD_BG[activeMood],
      )}
    >
      {!soundEnabled && (
        <button
          onClick={enableSound}
          className="absolute top-4 right-4 rounded-sm bg-gray-900/70 px-3 py-1 text-sm text-white"
        >
          Enable sound
        </button>
      )}

      {(Object.keys(MOOD_SOUND) as Mood[]).map((mood) => (
        <audio
          key={mood}
          ref={setAudioRef(mood)}
          src={MOOD_SOUND[mood]}
          loop
          preload="auto"
        />
      ))}

      <BookPage
        paragraphs={PARAGRAPHS}
        revealedIndex={revealedIndex}
        scrollRef={scrollContainerRef}
        registerParagraph={registerParagraph}
        onParagraphClick={scrollToParagraph}
      />

      <ReaderControls
        activeIndex={activeIndex}
        total={PARAGRAPHS.length}
        onPrev={goPrev}
        onNext={goNext}
      />
    </div>
  );
}
