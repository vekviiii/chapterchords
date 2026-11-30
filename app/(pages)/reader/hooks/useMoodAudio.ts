"use client";

import { useEffect, useRef, useState } from "react";
import { SOUND_SRCS, TARGET_VOLUME } from "../config";

// `activeSrc` is the sound file of the active mood. If the next mood uses the
// same file, nothing restarts: the track just keeps playing.
export function useMoodAudio(activeSrc: string, fadeMs: number) {
  // States
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Refs
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});
  const fadeIntervals = useRef<Record<string, ReturnType<typeof setInterval>>>(
    {},
  );

  // Handlers
  const setAudioRef = (src: string) => (el: HTMLAudioElement | null) => {
    audioRefs.current[src] = el;
  };

  const enableSound = () => setSoundEnabled(true);

  const fadeTo = (src: string, target: number) => {
    const el = audioRefs.current[src];
    if (!el) return;

    clearInterval(fadeIntervals.current[src]);

    if (target > 0 && el.paused) {
      el.volume = 0;
      el.play().catch(() => {});
    }

    // "cut" transition: switch instantly
    if (fadeMs <= 0) {
      el.volume = target;
      if (target === 0) el.pause();
      return;
    }

    const steps = 20;
    const stepMs = fadeMs / steps;
    const startVolume = el.volume;
    const delta = (target - startVolume) / steps;
    let i = 0;

    fadeIntervals.current[src] = setInterval(() => {
      i += 1;
      el.volume = Math.min(1, Math.max(0, startVolume + delta * i));
      if (i >= steps) {
        clearInterval(fadeIntervals.current[src]);
        el.volume = target;
        if (target === 0) el.pause();
      }
    }, stepMs);
  };

  // Effects
  // Active file fades in, every other file fades out
  useEffect(() => {
    if (!soundEnabled) return;
    SOUND_SRCS.forEach((src) => {
      fadeTo(src, src === activeSrc ? TARGET_VOLUME : 0);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSrc, soundEnabled]);

  // Stop everything when leaving the page
  useEffect(() => {
    const intervals = fadeIntervals.current;
    const audios = audioRefs.current;
    return () => {
      Object.values(intervals).forEach(clearInterval);
      Object.values(audios).forEach((el) => el?.pause());
    };
  }, []);

  return { soundEnabled, enableSound, setAudioRef };
}
