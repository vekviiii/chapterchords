"use client";

import { cn } from "@/lib/utils";
import { MOOD_BG, MOOD_SOUND, SOUND_SRCS, TRANSITION_MS } from "../config";
import { PARAGRAPHS } from "../fakeData/data";
import { useMoodAudio } from "../hooks/useMoodAudio";
import { useReadLine } from "../hooks/useReadLine";
import BookPage from "./BookPage";
import ReaderControls from "./ReaderControls";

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
  const activeParagraph = PARAGRAPHS[activeIndex];
  const activeMood = activeParagraph.mood;
  const transitionMs = TRANSITION_MS[activeParagraph.environment.transition];

  // Audio
  const { soundEnabled, enableSound, setAudioRef } = useMoodAudio(
    MOOD_SOUND[activeMood],
    transitionMs,
  );

  return (
    <div
      className={cn(
        "relative flex h-screen w-full items-center justify-center transition-colors",
        MOOD_BG[activeMood],
      )}
      style={{ transitionDuration: `${transitionMs}ms` }}
    >
      {!soundEnabled && (
        <button
          onClick={enableSound}
          className="absolute top-4 right-4 z-20 rounded-sm bg-gray-900/70 px-3 py-1 text-sm text-white"
        >
          Enable sound
        </button>
      )}

      {SOUND_SRCS.map((src) => (
        <audio key={src} ref={setAudioRef(src)} src={src} loop preload="auto" />
      ))}

      <BookPage
        paragraphs={PARAGRAPHS}
        revealedIndex={activeIndex}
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
