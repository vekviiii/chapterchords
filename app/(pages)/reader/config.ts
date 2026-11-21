import { Mood } from "./type";

// Distance (px) from the top of the page to the invisible "read line".
export const READ_LINE_OFFSET_PX = 120;

// Page
// Fraction of the viewport the page takes at the start and end of the book.
// Keep in sync with h-[98vh] in BookPage (that class is the first-paint value).
export const PAGE_BASE_HEIGHT_RATIO = 0.92;

// Scroll distance (px) it takes to grow to / shrink from full height
export const PAGE_EDGE_ZONE_PX = 200;

export const FADE_MS = 900;
export const TARGET_VOLUME = 0.5;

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
