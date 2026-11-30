import { Mood, Transition } from "./type";

// Read line
// Where a paragraph counts as "reached": fraction of the page height from the top.
// 0.35 = 35% down from the top.
export const READ_LINE_RATIO = 0.35;

// Page
// Fraction of the viewport the page takes at the start and end of the book.
// Keep in sync with h-[92vh] in BookPage (that class is the first-paint value).
export const PAGE_BASE_HEIGHT_RATIO = 0.92;

// Scroll distance (px) it takes to grow to / shrink from full height
export const PAGE_EDGE_ZONE_PX = 200;

// Audio
export const TARGET_VOLUME = 0.5;

// Paragraph blur
export const PARA_BLUR_PX = 3; // blur of an upcoming paragraph at the bottom of the page
export const PARA_FOCUS_UNBLUR_PX = 1.8; // how much of that blur is removed at the center
export const PARA_BASE_OPACITY = 0.3;
export const PARA_FOCUS_OPACITY = 0.3; // extra opacity gained at the center

// Transitions: environment.transition → how long background + sound crossfade take
export const TRANSITION_MS: Record<Transition, number> = {
  slow: 1800,
  fade: 900,
  crossfade: 1200,
  cut: 0,
  pulse: 400, // placeholder: a real pulse effect comes with the background work
};

// Sounds
// PLACEHOLDER: only 3 tracks exist, so moods share them. Swap in real files per mood later.
const WATER = "/sounds/Running Water-SoundBible.com-568417508.mp3";
const SIREN = "/sounds/Car Crash And Siren.wav";
const LOFI = "/sounds/Lofi Crackle ITM.wav";

export const MOOD_SOUND: Record<Mood, string> = {
  peaceful: WATER,
  joyful: WATER,
  romantic: LOFI,
  mysterious: LOFI,
  tense: SIREN,
  fearful: SIREN,
  somber: LOFI,
  hopeful: WATER,
  dark: SIREN,
  awe: WATER,
  nostalgic: LOFI,
  playful: WATER,
  triumphant: WATER,
  lonely: LOFI,
};

// One <audio> element per unique file
export const SOUND_SRCS = Array.from(new Set(Object.values(MOOD_SOUND)));

// Backgrounds
export const MOOD_BG: Record<Mood, string> = {
  peaceful: "bg-teal-800",
  joyful: "bg-amber-700",
  romantic: "bg-rose-800",
  mysterious: "bg-indigo-900",
  tense: "bg-red-900",
  fearful: "bg-zinc-900",
  somber: "bg-slate-800",
  hopeful: "bg-sky-700",
  dark: "bg-neutral-950",
  awe: "bg-violet-800",
  nostalgic: "bg-orange-900",
  playful: "bg-fuchsia-700",
  triumphant: "bg-yellow-600",
  lonely: "bg-blue-950",
};
