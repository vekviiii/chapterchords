"use client";

import { useEffect, useRef } from "react";
import { PROGRESS_SAVE_DELAY_MS } from "../config";
import { saveProgress } from "../utils/progress";

// Saves the current paragraph shortly after the reader settles on it,
// and immediately when the tab is hidden or closed.
export function useSaveProgress(paragraphId: string, enabled: boolean) {
  // Refs
  const latestId = useRef(paragraphId);

  // Effects
  useEffect(() => {
    latestId.current = paragraphId;
    if (!enabled) return;

    const timer = setTimeout(
      () => saveProgress(paragraphId),
      PROGRESS_SAVE_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [paragraphId, enabled]);

  useEffect(() => {
    if (!enabled) return;

    const flush = () => saveProgress(latestId.current);
    const onVisibility = () => {
      if (document.visibilityState === "hidden") flush();
    };

    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled]);
}
