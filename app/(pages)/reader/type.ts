export type Mood =
  | "peaceful"
  | "joyful"
  | "romantic"
  | "mysterious"
  | "tense"
  | "fearful"
  | "somber"
  | "hopeful"
  | "dark"
  | "awe"
  | "nostalgic"
  | "playful"
  | "triumphant"
  | "lonely";

export type MusicType =
  | "rain"
  | "lofi"
  | "ambient"
  | "tension"
  | "nature"
  | "silence"
  | "piano"
  | "orchestral"
  | "cinematic"
  | "drone"
  | "heartbeat"
  | "romantic";

export type TimeOfDay =
  | "sunrise"
  | "dawn"
  | "morning"
  | "afternoon"
  | "sunset"
  | "night"
  | "midnight";

export type Weather =
  "clear" | "cloudy" | "rain" | "storm" | "fog" | "snow" | "wind";

export type Lighting =
  "bright" | "warm" | "soft" | "dim" | "dark" | "moonlit" | "candlelight";

export type Transition = "slow" | "fade" | "crossfade" | "cut" | "pulse";

export type Environment = {
  mood: Mood;
  time: TimeOfDay;
  weather: Weather;
  lighting: Lighting;
  music: MusicType;
  effects: string[];
  transition: Transition;
};

export type Paragraph = {
  id: string;
  chapterNumber: number;
  chapterTitle: string;
  pageNumber: number;
  paragraphNumber: number;
  pov: string;
  sectionTitle: string | null;
  mood: Mood;
  environment: Environment;
  text: string;
};

export const MOOD_DEFINITIONS: Record<Mood, string> = {
  peaceful: "Calm, safe, and emotionally settled.",
  joyful: "Happiness, celebration, or delight.",
  romantic: "Affection, intimacy, or emotional attraction.",
  mysterious: "Uncertainty, unanswered questions, or hidden truths.",
  tense: "Pressure, anticipation, or imminent conflict.",
  fearful: "Threat, danger, or anxiety.",
  somber: "Grief, sadness, or emotional heaviness.",
  hopeful: "Optimism, recovery, or belief in a better outcome.",
  dark: "Dread, cruelty, despair, or disturbing atmosphere.",
  awe: "Wonder, amazement, or overwhelming beauty.",
  nostalgic: "Longing for the past or memories of earlier times.",
  playful: "Lightheartedness, humor, or teasing.",
  triumphant: "Victory, achievement, or overcoming adversity.",
  lonely: "Isolation, absence, or emotional disconnection.",
};
