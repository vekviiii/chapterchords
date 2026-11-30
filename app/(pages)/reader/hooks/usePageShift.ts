"use client";

import { RefObject, useLayoutEffect } from "react";
import {
  PAGE_BASE_HEIGHT_RATIO,
  PAGE_EDGE_ZONE_PX,
  READ_LINE_RATIO,
} from "../config";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

// Start: 92vh, bottom flush → grows to full viewport → end: shrinks back, top flush
export function usePageShift(
  sheetRef: RefObject<HTMLDivElement | null>,
  scrollRef: RefObject<HTMLDivElement | null>,
) {
  // Effects
  useLayoutEffect(() => {
    const sheet = sheetRef.current;
    const root = scrollRef.current;
    if (!sheet || !root) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const parent = sheet.parentElement;
      const paragraphEls = root.querySelectorAll<HTMLElement>("[data-paragraph]");
      const lastEl = paragraphEls[paragraphEls.length - 1];
      if (!parent || !lastEl) return;

      // Sizes
      const fullHeight = parent.clientHeight;
      const slack = fullHeight * (1 - PAGE_BASE_HEIGHT_RATIO);

      // Scroll progress
      const t = root.scrollTop;
      const lastStop =
        lastEl.getBoundingClientRect().top -
        root.getBoundingClientRect().top +
        t -
        (root.clientHeight * READ_LINE_RATIO - 8);

      const fromBottom = 1 - clamp01(t / PAGE_EDGE_ZONE_PX); // 1 at start → 0
      const toTop = clamp01(
        (t - (lastStop - PAGE_EDGE_ZONE_PX)) / PAGE_EDGE_ZONE_PX,
      ); // 0 → 1 at the end

      // 0 = page fills the viewport (middle), 1 = at an edge (start / end)
      const edge = Math.max(fromBottom, toTop);
      const height = fullHeight - edge * slack;

      // Start: bottom stays flush while the top grows up.
      // End: top stays flush while the bottom pulls up.
      const direction = fromBottom >= toTop ? 1 : -1;
      const offset = (direction * (fullHeight - height)) / 2;

      sheet.style.height = `${height}px`;
      sheet.style.transform = `translateY(${offset}px)`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update(); // set the starting size before first paint
    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sheetRef, scrollRef]);
}