"use client";

import AeroShards from "@/components/AeroShards";
import { cn } from "@/lib/utils";
import { MOOD_BG, MOOD_SOUND, SOUND_SRCS, TRANSITION_MS } from "../config";
import { PARAGRAPHS } from "../fakeData/data";
import { useMoodAudio } from "../hooks/useMoodAudio";
import { useReadLine } from "../hooks/useReadLine";
import { useSaveProgress } from "../hooks/useSaveProgress";
import { getPageStarts } from "../utils/groupByPage";
import BookPage from "./BookPage";
import ReaderControls from "./ReaderControls";

// Helpers
const PAGE_STARTS = getPageStarts(PARAGRAPHS);
const PAGE_NUMBERS = [...PAGE_STARTS.keys()].sort((a, b) => a - b);
const FIRST_PAGE = PAGE_NUMBERS[0];
const LAST_PAGE = PAGE_NUMBERS[PAGE_NUMBERS.length - 1];

export default function Reader() {
  // Hooks
  const {
    activeIndex,
    isReady,
    scrollContainerRef,
    registerParagraph,
    scrollToParagraph,
    goNext,
    goPrev,
  } = useReadLine(PARAGRAPHS);

  // Derived
  const activeParagraph = PARAGRAPHS[activeIndex];
  const activeMood = activeParagraph.mood;
  console.log("%cactiveMood:", "color: yellow; background: black", activeMood);

  const transitionMs = TRANSITION_MS[activeParagraph.environment.transition];

  // Handlers
  // Jumps to the nearest existing page at or after the one requested
  const jumpToPage = (page: number) => {
    const target = PAGE_NUMBERS.find((n) => n >= page) ?? LAST_PAGE;
    const index = PAGE_STARTS.get(target);
    if (index !== undefined) scrollToParagraph(index, true);
  };

  // Progress
  useSaveProgress(activeParagraph.id, isReady);

  // Audio
  const { soundEnabled, enableSound, setAudioRef } = useMoodAudio(
    MOOD_SOUND[activeMood],
    transitionMs,
  );

  return (
    <div
      className={cn(
        "relative flex h-screen w-full items-center justify-center overflow-hidden!",
        isReady
          ? cn(MOOD_BG[activeMood], "transition-colors")
          : "bg-neutral-900 *:invisible",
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

      {/* Dynamic Background (Test) */}
      <div className="absolute inset-0 z-0">
        <AeroShards
          shardColor="#896ABD"
          accentColor="#A855F7"
          placement="full"
          material="glass"
          markers="plus"
          count={1300}
          depthOfField={0.75}
          vignette={0.3}
          mouseInteraction={true}
          pulseOnClick={true}
          holdToGather={true}
          lightMode={false}
          shardSize={1}
          spread={1}
          twist={1}
          billow={1}
          speed={1}
          scale={1}
          glow={0.35}
          grain={0.06}
          intro
          mouseStrength={0.6}
          parallax={0.5}
          paused={false}
        />
      </div>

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
        currentPage={activeParagraph.pageNumber}
        firstPage={FIRST_PAGE}
        lastPage={LAST_PAGE}
        onPrev={goPrev}
        onNext={goNext}
        onJumpToPage={jumpToPage}
      />
    </div>
  );
}
