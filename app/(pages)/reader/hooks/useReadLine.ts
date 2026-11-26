"use client";

import { useEffect, useRef, useState } from "react";
import { READ_LINE_OFFSET_PX } from "../config";

export function useReadLine(paragraphs: { id: string }[]) {
  // States
  const [activeIndex, setActiveIndex] = useState(0);

  // Refs
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const paragraphRefs = useRef<Map<string, HTMLElement>>(new Map());

  // Funcs
  const registerParagraph = (id: string) => (el: HTMLElement | null) => {
    if (el) paragraphRefs.current.set(id, el);
    else paragraphRefs.current.delete(id);
  };

  // Effects
  // Active paragraph = last one whose top edge has passed the read line
  useEffect(() => {
    const root = scrollContainerRef.current;
    if (!root) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const lineY = root.getBoundingClientRect().top + READ_LINE_OFFSET_PX;
      let idx = 0;
      paragraphs.forEach((p, i) => {
        const el = paragraphRefs.current.get(p.id);
        if (el && el.getBoundingClientRect().top <= lineY) idx = i;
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

  const scrollToParagraph = (index: number) => {
    const root = scrollContainerRef.current;
    const target = paragraphs[index];
    const el = target && paragraphRefs.current.get(target.id);
    if (!root || !el) return;

    const top =
      el.getBoundingClientRect().top -
      root.getBoundingClientRect().top +
      root.scrollTop -
      (READ_LINE_OFFSET_PX - 8);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    root.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const goNext = () =>
    scrollToParagraph(Math.min(activeIndex + 1, paragraphs.length - 1));
  const goPrev = () => scrollToParagraph(Math.max(activeIndex - 1, 0));

  // Left/Right arrow keys
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
