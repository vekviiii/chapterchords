"use client";

import { useEffect, useRef, useState } from "react";
import { READ_LINE_RATIO } from "../config";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export function useReadLine(paragraphs: { id: string }[]) {
  // States
  const [activeIndex, setActiveIndex] = useState(0);

  // Refs
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const paragraphRefs = useRef<Map<string, HTMLElement>>(new Map());

  // Handlers
  const registerParagraph = (id: string) => (el: HTMLElement | null) => {
    if (el) paragraphRefs.current.set(id, el);
    else paragraphRefs.current.delete(id);
  };

  const scrollToParagraph = (index: number) => {
    const root = scrollContainerRef.current;
    const target = paragraphs[index];
    const el = target && paragraphRefs.current.get(target.id);
    if (!root || !el) return;

    const top =
      el.getBoundingClientRect().top -
      root.getBoundingClientRect().top +
      root.scrollTop -
      (root.clientHeight * READ_LINE_RATIO - 8);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    root.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const goNext = () =>
    scrollToParagraph(Math.min(activeIndex + 1, paragraphs.length - 1));
  const goPrev = () => scrollToParagraph(Math.max(activeIndex - 1, 0));

  // Effects
  // Active paragraph = last one whose top edge passed the read line.
  // Also sets --focus (0 → 1) on each paragraph as it approaches the page center.
  useEffect(() => {
    const root = scrollContainerRef.current;
    if (!root) return;

    let raf = 0;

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

    return () => {
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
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

      keyActions[e.key]?.();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  return {
    scrollContainerRef,
    registerParagraph,
    activeIndex,
    scrollToParagraph,
    goNext,
    goPrev,
  };
}
