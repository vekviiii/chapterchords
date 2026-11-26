"use client";

import { useEffect, useRef, useState } from "react";
import { Mood } from "../type";
import { FADE_MS, TARGET_VOLUME } from "../config";

export function useMoodAudio(activeMood: Mood) {
  // States
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Refs
  const fadeIntervals = useRef<Record<string, ReturnType<typeof setInterval>>>(
    {},
  );
  const audioRefs = useRef<Record<Mood, HTMLAudioElement | null>>({
    joyful: null,
    tense: null,
    somber: null,
  });

  // Funcs
  const setAudioRef = (mood: Mood) => (el: HTMLAudioElement | null) => {
    audioRefs.current[mood] = el;
  };

  const fadeTo = (mood: Mood, target: number) => {
    const el = audioRefs.current[mood];
    if (!el) return;

    clearInterval(fadeIntervals.current[mood]);

    if (target > 0 && el.paused) {
      el.volume = 0;
      el.play().catch(() => {});
    }

    const steps = 20;
    const stepMs = FADE_MS / steps;
    const startVolume = el.volume;
    const delta = (target - startVolume) / steps;
    let i = 0;

    fadeIntervals.current[mood] = setInterval(() => {
      i += 1;
      el.volume = Math.min(1, Math.max(0, startVolume + delta * i));
      if (i >= steps) {
        clearInterval(fadeIntervals.current[mood]);
        el.volume = target;
        if (target === 0) el.pause();
      }
    }, stepMs);
  };

  // Effects
  useEffect(() => {
    if (!soundEnabled) return;
    (Object.keys(audioRefs.current) as Mood[]).forEach((mood) => {
      fadeTo(mood, mood === activeMood ? TARGET_VOLUME : 0);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMood, soundEnabled]);

  // Stop everything when leaving the page
  useEffect(() => {
    const intervals = fadeIntervals.current;
    const audios = audioRefs.current;
    return () => {
      Object.values(intervals).forEach(clearInterval);
      Object.values(audios).forEach((el) => el?.pause());
    };
  }, []);

  return {
    soundEnabled,
    enableSound: () => setSoundEnabled(true),
    setAudioRef,
  };
}
