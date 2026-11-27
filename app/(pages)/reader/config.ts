import { Mood } from "./type";

// Read line
// Where a paragraph counts as "reached": fraction of the page height from the top.
// 0.25 = 25% down from the top.
export const READ_LINE_RATIO = 0.25;

// Page
// Fraction of the viewport the page takes at the start and end of the book.
// Keep in sync with h-[98vh] in BookPage (that class is the first-paint value).
export const PAGE_BASE_HEIGHT_RATIO = 0.92;

// Scroll distance (px) it takes to grow to / shrink from full height
export const PAGE_EDGE_ZONE_PX = 200;

export const FADE_MS = 900;
export const TARGET_VOLUME = 0.5;

// Paragraph blur
export const PARA_BLUR_PX = 3; // blur of an upcoming paragraph at the bottom of the page
export const PARA_FOCUS_UNBLUR_PX = 1.8; // how much of that blur is removed at the center
export const PARA_BASE_OPACITY = 0.3;
export const PARA_FOCUS_OPACITY = 0.3; // extra opacity gained at the center

export const MOOD_SOUND: Record<Mood, string> = {
  joyful: "/sounds/Running Water-SoundBible.com-568417508.mp3",
  tense: "/sounds/Car Crash And Siren.wav",
  somber: "/sounds/Lofi Crackle ITM.wav",
};

export const MOOD_BG: Record<Mood, string> = {
  joyful: "bg-amber-700",
  tense: "bg-red-900",
  somber: "bg-slate-800",
};
