"use client";

import { useEffect, useRef, useState } from "react";
import { READ_LINE_RATIO } from "../config";
import { loadProgress } from "../utils/progress";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export function useReadLine(paragraphs: { id: string }[]) {
  // States
  const [activeIndex, setActiveIndex] = useState(0);
  const [isReady, setIsReady] = useState(false); // true once the saved position is restored

  // Refs
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const paragraphRefs = useRef<Map<string, HTMLElement>>(new Map());

  // Handlers
  const registerParagraph = (id: string) => (el: HTMLElement | null) => {
    if (el) paragraphRefs.current.set(id, el);
    else paragraphRefs.current.delete(id);
  };

  // scrollTop that puts a paragraph just above the read line
  const getScrollTop = (index: number): number | null => {
    const root = scrollContainerRef.current;
    const target = paragraphs[index];
    const el = target && paragraphRefs.current.get(target.id);
    if (!root || !el) return null;

    return (
      el.getBoundingClientRect().top -
      root.getBoundingClientRect().top +
      root.scrollTop -
      (root.clientHeight * READ_LINE_RATIO - 8)
    );
  };

  const scrollToParagraph = (index: number, instant = false) => {
    const root = scrollContainerRef.current;
    const top = getScrollTop(index);
    if (!root || top === null) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Instant jump (setting scrollTop ignores any CSS scroll-behavior)
    if (instant || reduceMotion) {
      root.scrollTop = top;
      return;
    }
    root.scrollTo({ top, behavior: "smooth" });
  };

  const goNext = () =>
    scrollToParagraph(Math.min(activeIndex + 1, paragraphs.length - 1));
  const goPrev = () => scrollToParagraph(Math.max(activeIndex - 1, 0));

  // Effects
  // Active paragraph = last one whose top edge passed the read line.
  // Also sets --focus (0 → 1) on each paragraph as it approaches the read line.
  // On mount it restores the saved position before revealing the reader.
  useEffect(() => {
    const root = scrollContainerRef.current;
    if (!root) return;

    let raf = 0;
    let revealRaf = 0;
    let cancelled = false;

    const update = () => {
      raf = 0;
      const rootRect = root.getBoundingClientRect();
      const lineY = rootRect.top + root.clientHeight * READ_LINE_RATIO;
      const rampLength = rootRect.bottom - lineY; // read line → bottom edge

      let idx = 0;
      paragraphs.forEach((p, i) => {
        const el = paragraphRefs.current.get(p.id);
        if (!el) return;

        const rect = el.getBoundingClientRect();
        if (rect.top <= lineY) idx = i;

        // 0 at the bottom edge of the page → 1 at the read line
        const focus = clamp01(1 - (rect.top - lineY) / rampLength);
        el.style.setProperty("--focus", focus.toFixed(3));
      });
      setActiveIndex(idx);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    // Restore the saved position (instant jump), then reveal.
    // Two frames pass before revealing so the restored background color is painted
    // first and doesn't animate in from the first paragraph's color.
    loadProgress().then((savedId) => {
      if (cancelled) return;

      const savedIndex = paragraphs.findIndex((p) => p.id === savedId);
      const top = savedIndex > 0 ? getScrollTop(savedIndex) : null;
      if (top !== null) {
        root.scrollTop = top;
        update();
      }

      revealRaf = requestAnimationFrame(() => {
        revealRaf = requestAnimationFrame(() => setIsReady(true));
      });
    });

    return () => {
      cancelled = true;
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      cancelAnimationFrame(revealRaf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paragraphs]);

  // Left/Right arrow keys
  useEffect(() => {
    const keyActions: Record<string, () => void> = {
      ArrowRight: goNext,
      ArrowDown: goNext,
      PageDown: goNext,

      ArrowLeft: goPrev,
      ArrowUp: goPrev,
      PageUp: goPrev,
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      // don't hijack arrows while typing in an input
      const target = e.target as HTMLElement | null;
      if (
        target?.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }

      keyActions[e.key]?.();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  return {
    scrollContainerRef,
    registerParagraph,
    activeIndex,
    isReady,
    scrollToParagraph,
    goNext,
    goPrev,
  };
}
