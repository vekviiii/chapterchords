"use client";

import { MOOD_BG, MOOD_SOUND } from "../config";
import { PARAGRAPHS } from "../fakeData/data";
import { useMoodAudio } from "../hooks/useMoodAudio";
import { useReadLine } from "../hooks/useReadLine";
import { Mood } from "../type";
import BookPage from "./BookPage";
import ReaderControls from "./ReaderControls";

export default function Reader() {
  const {
    activeIndex,
    scrollContainerRef,
    scrollToParagraph,
    registerParagraph,
    goNext,
    goPrev,
  } = useReadLine(PARAGRAPHS);

  const activeMood = PARAGRAPHS[activeIndex].mood;
  const { soundEnabled, enableSound, setAudioRef } = useMoodAudio(activeMood);

  return (
    <div
      className={`relative flex h-screen w-full items-center justify-center transition-colors duration-700 ${MOOD_BG[activeMood]}`}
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
        activeIndex={activeIndex}
        onParagraphClick={scrollToParagraph}
        paragraphs={PARAGRAPHS}
        registerParagraph={registerParagraph}
        scrollRef={scrollContainerRef}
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
