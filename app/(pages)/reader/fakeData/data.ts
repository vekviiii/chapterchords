import type { Environment, Mood, Paragraph, TimeOfDay, Weather } from "../type";

// Stable chapter/scene context. Emotional mood is defined separately in moodArc.
type ChapterPlan = {
  title: string;
  pov: string;
  place: string;
  event: string;
  clue: string;
  moodArc: Mood[];
  time: TimeOfDay;
  weather: Weather;
  effects: string[];
};

const CHAPTERS: ChapterPlan[] = [
  {
    title: "The House at Ash Harbor",
    pov: "Mara",
    place: "Ash Harbor",
    event: "Mara returns to the coastal town after twelve years away",
    clue: "a brass key hidden beneath the loose floorboard",
    moodArc: ["somber", "nostalgic", "mysterious", "tense", "hopeful"],
    time: "sunset",
    weather: "wind",
    effects: ["wind"],
  },
  {
    title: "The Locked Room",
    pov: "Mara",
    place: "the old family house",
    event: "Mara discovers a room that was sealed before her mother's death",
    clue: "a photograph with one face scratched away",
    moodArc: ["mysterious", "fearful", "tense", "somber", "fearful"],
    time: "night",
    weather: "rain",
    effects: ["rain", "dust"],
  },
  {
    title: "A Stranger at the Pier",
    pov: "Elias",
    place: "the harbor pier",
    event: "Elias sees Mara searching the shoreline",
    clue: "a message written on the back of an old ticket",
    moodArc: ["lonely", "mysterious", "nostalgic", "tense", "hopeful"],
    time: "midnight",
    weather: "fog",
    effects: ["fog", "water"],
  },
  {
    title: "The Name in the Ledger",
    pov: "Mara",
    place: "the town archive",
    event: "Mara finds her family name in a ledger dated twenty years earlier",
    clue: "an entry signed by someone officially declared dead",
    moodArc: ["mysterious", "mysterious", "tense", "fearful", "awe"],
    time: "afternoon",
    weather: "cloudy",
    effects: ["dust"],
  },
  {
    title: "Old Friends",
    pov: "Elias",
    place: "the lighthouse road",
    event: "Elias and Mara confront the years they spent apart",
    clue: "a promise neither of them remembers making",
    moodArc: ["nostalgic", "playful", "romantic", "somber", "hopeful"],
    time: "sunset",
    weather: "clear",
    effects: ["wind"],
  },
  {
    title: "The Storm Warning",
    pov: "Mara",
    place: "the harbor station",
    event: "a storm warning forces the town to close the harbor",
    clue: "the lighthouse signal flashes out of sequence",
    moodArc: ["tense", "fearful", "dark", "fearful", "tense"],
    time: "night",
    weather: "storm",
    effects: ["rain", "thunder"],
  },
  {
    title: "Beneath the Lighthouse",
    pov: "Mara",
    place: "the lighthouse basement",
    event: "Mara finds a passage beneath the lighthouse",
    clue: "a map marked with the date of the harbor fire",
    moodArc: ["mysterious", "fearful", "tense", "awe", "fearful"],
    time: "midnight",
    weather: "storm",
    effects: ["water", "echo"],
  },
  {
    title: "The Almost Confession",
    pov: "Elias",
    place: "the lighthouse balcony",
    event: "Elias nearly tells Mara what he witnessed as a child",
    clue: "a name he has kept hidden for years",
    moodArc: ["romantic", "hopeful", "tense", "somber", "hopeful"],
    time: "dawn",
    weather: "clear",
    effects: ["wind"],
  },
  {
    title: "The Missing Record",
    pov: "Mara",
    place: "the town archive",
    event: "Mara discovers that the official fire report has been altered",
    clue: "a page removed from the original report",
    moodArc: ["mysterious", "mysterious", "tense", "dark", "triumphant"],
    time: "afternoon",
    weather: "cloudy",
    effects: ["dust"],
  },
  {
    title: "The Night of the Fire",
    pov: "Elias",
    place: "the abandoned waterfront",
    event: "Elias remembers the night the old harbor burned",
    clue: "a second boat that never appeared in the investigation",
    moodArc: ["somber", "fearful", "dark", "tense", "somber"],
    time: "night",
    weather: "rain",
    effects: ["rain", "fire"],
  },
  {
    title: "A Door Left Open",
    pov: "Mara",
    place: "the family house",
    event: "Mara returns home to find the locked room open",
    clue: "fresh footprints beside the hidden passage",
    moodArc: ["fearful", "tense", "mysterious", "dark", "fearful"],
    time: "midnight",
    weather: "wind",
    effects: ["wind", "floor creak"],
  },
  {
    title: "The Truth in the Photograph",
    pov: "Mara",
    place: "the family house",
    event: "Mara identifies the person removed from the photograph",
    clue: "the missing person was her mother's closest friend",
    moodArc: ["mysterious", "awe", "nostalgic", "somber", "hopeful"],
    time: "morning",
    weather: "clear",
    effects: ["birds"],
  },
  {
    title: "The Other Survivor",
    pov: "Elias",
    place: "a cottage beyond the cliffs",
    event: "Elias and Mara meet the last surviving witness",
    clue: "the witness remembers hearing two explosions",
    moodArc: ["tense", "fearful", "somber", "hopeful", "tense"],
    time: "afternoon",
    weather: "fog",
    effects: ["fog", "wind"],
  },
  {
    title: "The Promise",
    pov: "Mara",
    place: "the cliffs",
    event: "Mara learns why Elias kept the truth from her",
    clue: "a letter addressed to Mara but never delivered",
    moodArc: ["somber", "romantic", "tense", "hopeful", "peaceful"],
    time: "sunset",
    weather: "wind",
    effects: ["wind"],
  },
  {
    title: "The Harbor Opens",
    pov: "Elias",
    place: "Ash Harbor",
    event: "the town prepares to reopen the harbor after the storm",
    clue: "a boat returns bearing the old family crest",
    moodArc: ["hopeful", "joyful", "peaceful", "mysterious", "tense"],
    time: "morning",
    weather: "clear",
    effects: ["birds", "water"],
  },
  {
    title: "The Last Warning",
    pov: "Mara",
    place: "the lighthouse",
    event: "Mara receives a warning to stop investigating",
    clue: "the warning carries the same mark as the ledger",
    moodArc: ["dark", "fearful", "tense", "mysterious", "fearful"],
    time: "night",
    weather: "rain",
    effects: ["rain", "thunder"],
  },
  {
    title: "The Hidden Chamber",
    pov: "Mara",
    place: "beneath the lighthouse",
    event: "Mara and Elias uncover the chamber where the evidence was hidden",
    clue: "a recording that names the person responsible",
    moodArc: ["mysterious", "tense", "fearful", "triumphant", "somber"],
    time: "midnight",
    weather: "storm",
    effects: ["water", "echo"],
  },
  {
    title: "The Reckoning",
    pov: "Elias",
    place: "the harbor square",
    event: "the truth about the fire is revealed to the town",
    clue: "the final testimony confirms the hidden conspiracy",
    moodArc: ["tense", "somber", "hopeful", "nostalgic", "peaceful"],
    time: "afternoon",
    weather: "cloudy",
    effects: ["wind"],
  },
  {
    title: "After the Silence",
    pov: "Mara",
    place: "the family house",
    event: "Mara begins repairing the house and making peace with the past",
    clue: "a final letter explains her mother's last decision",
    moodArc: ["hopeful", "joyful", "peaceful", "mysterious", "tense"],
    time: "dawn",
    weather: "clear",
    effects: ["birds"],
  },
  {
    title: "A New Tide",
    pov: "Mara",
    place: "Ash Harbor",
    event: "Mara and Elias watch the town begin again",
    clue: "the lighthouse shines steadily over the open sea",
    moodArc: ["peaceful", "nostalgic", "hopeful", "romantic", "peaceful"],
    time: "sunrise",
    weather: "clear",
    effects: ["water", "birds"],
  },
];

const OPENERS = [
  "The silence around {place} felt different that morning.",
  "A pale light settled over {place}, revealing details the darkness had hidden.",
  "Mara had learned that memories rarely returned in the order they were made.",
  "The wind moved through the empty streets as if searching for someone.",
  "For a moment, the world seemed to hold its breath.",
  "Nothing about the day suggested that everything was about to change.",
  "The old building stood where it had always stood, patient and unreadable.",
  "Elias watched the horizon, though he knew the answer would not come from there.",
];

const DETAILS = [
  "Salt clung to the windows, and the floorboards carried the smell of damp wood.",
  "Somewhere nearby, a clock continued ticking with unreasonable confidence.",
  "The air tasted of rain, iron, and something faintly familiar.",
  "A loose curtain shifted against the glass, then settled again.",
  "The distant water struck the shore in slow, uneven intervals.",
  "Dust floated through the light like tiny pieces of a forgotten afternoon.",
  "The walls held the cold long after the room should have warmed.",
  "Every sound seemed sharper in the stillness that followed.",
];

const ACTIONS = [
  "She returned to {event}, trying to separate what she knew from what she feared.",
  "The thought of {clue} refused to leave her alone.",
  "He remembered the details everyone else had chosen to forget.",
  "Neither of them could explain why the smallest discovery felt so important.",
  "The evidence pointed in one direction, but the truth remained just out of reach.",
  "She followed the trail carefully, aware that someone might be following her.",
  "He kept his voice steady, even as the old certainty began to disappear.",
  "The next step seemed simple until she considered what it might cost.",
];

// TODO: Partial hatake define kr saare... niche bhi hain toh waha pr bhi dekhle
const REFLECTIONS: Partial<Record<Mood, string[]>> = {
  peaceful: [
    "For the first time in weeks, she did not feel the need to hurry.",
    "The quiet gave her room to think without being interrupted.",
  ],
  joyful: [
    "A small smile came before she could find a reason to hide it.",
    "For once, the future seemed generous rather than uncertain.",
  ],
  romantic: [
    "His presence made the distance between them feel smaller.",
    "She noticed how easily silence became comfortable when he was near.",
  ],
  mysterious: [
    "The answer was close, but every clue seemed to open another door.",
    "Something about the scene felt arranged, as though it had been waiting for her.",
  ],
  tense: [
    "She measured every movement, unwilling to make a mistake.",
    "The possibility of being watched turned ordinary sounds into warnings.",
  ],
  fearful: [
    "Her thoughts moved faster than her body could follow.",
    "She wanted to run, but she needed to know what waited ahead.",
  ],
  somber: [
    "Grief returned quietly, settling into places she thought had healed.",
    "Some losses did not become smaller; people simply learned to carry them.",
  ],
  hopeful: [
    "The truth might hurt, but at least it could finally be faced.",
    "She began to believe that the past did not have to decide everything.",
  ],
  dark: [
    "The thought left a cold space inside her that no explanation could fill.",
    "There were things people did in darkness that daylight could never excuse.",
  ],
  awe: [
    "She had never imagined that something so ordinary could hold so much meaning.",
    "The discovery changed the shape of everything she thought she understood.",
  ],
  nostalgic: [
    "The memory returned with the warmth and ache of a place she could no longer visit.",
    "For a moment, she was young again, before the town learned to keep secrets.",
  ],
  playful: [
    "He tried to look serious, but the corner of his mouth betrayed him.",
    "The brief exchange reminded her that not every moment had to be difficult.",
  ],
  triumphant: [
    "The truth stood before them at last, no longer hidden behind excuses.",
    "She felt the quiet strength of having endured what once seemed impossible.",
  ],
  lonely: [
    "The empty space beside her seemed larger than the room itself.",
    "Even the familiar sounds of the town could not make her feel less alone.",
  ],
};

const CLOSERS = [
  "She held on to that thought as the light began to change.",
  "Whatever happened next, there would be no returning to the way things were.",
  "The answer would have to wait, but the question was no longer the same.",
  "Somewhere beyond the windows, the tide continued its patient movement.",
  "She turned away only after she was certain she had seen everything.",
  "The moment passed, leaving behind a feeling she could not quite name.",
  "It was not the end of the story, only the point where it became unavoidable.",
  "And for the first time, she understood what the silence had been hiding.",
];

function pick<T>(items: T[], seed: number): T {
  return items[Math.abs(seed) % items.length];
}

const DEFAULT_REFLECTIONS = [
  "The moment passed, leaving behind a feeling she could not quite name.",
  "She wondered how much of what she felt had been left unspoken.",
  "Some experiences stayed with people long after the moment had passed.",
  "There was something about the situation she still couldn't understand.",
];

function getReflection(mood: Mood, seed: number): string {
  const reflections = REFLECTIONS[mood] ?? DEFAULT_REFLECTIONS;
  return pick(reflections, seed);
}

function makeParagraph(
  chapter: ChapterPlan,
  chapterIndex: number,
  pageIndex: number,
  paragraphIndex: number,
  mood: Mood,
): string {
  const seed = chapterIndex * 1000 + pageIndex * 10 + paragraphIndex;

  const character = chapter.pov;
  const sentences = [
    pick(OPENERS, seed)
      .replaceAll("{place}", chapter.place)
      .replaceAll("Mara", character)
      .replaceAll("Elias", character),

    pick(DETAILS, seed + 1),

    pick(ACTIONS, seed + 2)
      .replaceAll("{event}", chapter.event)
      .replaceAll("{clue}", chapter.clue),

    getReflection(mood, seed + 3),

    `The thought of ${chapter.clue} brought her attention back to the reason she had come.`,

    pick(CLOSERS, seed + 4),
  ];

  return sentences.join(" ");
}

type MoodSettings = Pick<Environment, "lighting" | "music" | "transition">;

const DEFAULT_MOOD_SETTINGS: MoodSettings = {
  lighting: "soft",
  music: "ambient",
  transition: "slow",
};

const DEFAULT_MOOD_EFFECTS: string[] = [];

const MOOD_EFFECTS: Partial<Record<Mood, string[]>> = {
  mysterious: ["subtle-dust"],
  tense: ["low-rumble"],
  fearful: ["heartbeat"],
  somber: ["soft-wind"],
  joyful: ["birds"],
  awe: ["soft-glow"],
  lonely: ["distant-waves"],
  peaceful: ["gentle-breeze"],
  romantic: ["soft-glow"],
  hopeful: ["warm-rays"],
  nostalgic: ["film-grain"],
  triumphant: ["golden-particles"],
  playful: ["floating-particles"],
  dark: ["drifting-smoke"],
};

function createEnvironment(chapter: ChapterPlan, mood: Mood): Environment {
  const MOOD_SETTINGS: Partial<Record<Mood, MoodSettings>> = {
    peaceful: { lighting: "soft", music: "nature", transition: "slow" },
    joyful: { lighting: "bright", music: "lofi", transition: "fade" },
    romantic: { lighting: "warm", music: "romantic", transition: "slow" },
    mysterious: { lighting: "dim", music: "ambient", transition: "crossfade" },
    tense: { lighting: "dim", music: "tension", transition: "pulse" },
    fearful: { lighting: "dark", music: "heartbeat", transition: "pulse" },
    somber: { lighting: "soft", music: "piano", transition: "fade" },
    hopeful: { lighting: "warm", music: "piano", transition: "crossfade" },
    dark: { lighting: "dark", music: "drone", transition: "cut" },
    awe: { lighting: "bright", music: "cinematic", transition: "fade" },
    nostalgic: { lighting: "warm", music: "lofi", transition: "slow" },
    playful: { lighting: "bright", music: "lofi", transition: "cut" },
    triumphant: {
      lighting: "bright",
      music: "orchestral",
      transition: "pulse",
    },
    lonely: { lighting: "moonlit", music: "ambient", transition: "slow" },
  };

  const settings = MOOD_SETTINGS[mood] ?? DEFAULT_MOOD_SETTINGS;
  const effects = MOOD_EFFECTS[mood] ?? DEFAULT_MOOD_EFFECTS;

  return {
    mood,
    time: chapter.time,
    weather: chapter.weather,
    lighting: settings.lighting,
    music: settings.music,
    effects: [...new Set([...chapter.effects, ...effects])],
    transition: settings.transition,
  };
}

export const PARAGRAPHS: Paragraph[] = CHAPTERS.flatMap(
  (chapter, chapterIndex) => {
    const paragraphs: Paragraph[] = [];
    let paragraphNumber = 0;

    // 10 pages per chapter, 3 paragraphs per page.
    for (let pageIndex = 0; pageIndex < 10; pageIndex++) {
      for (let paragraphIndex = 0; paragraphIndex < 3; paragraphIndex++) {
        paragraphNumber++;

        // Each emotional phase lasts roughly two pages, then evolves with the story.
        const moodPhase = Math.min(4, Math.floor((paragraphNumber - 1) / 6));
        const mood = chapter.moodArc[moodPhase];

        paragraphs.push({
          id: `ch${chapterIndex + 1}-p${paragraphNumber}`,
          chapterNumber: chapterIndex + 1,
          chapterTitle: chapter.title,
          pageNumber: chapterIndex * 10 + pageIndex + 1,
          paragraphNumber,
          pov: chapter.pov,
          sectionTitle:
            pageIndex === 0 && paragraphIndex === 0 ? chapter.title : null,
          mood,
          environment: createEnvironment(chapter, mood),
          text: makeParagraph(
            chapter,
            chapterIndex,
            pageIndex,
            paragraphIndex,
            mood,
          ),
        });
      }
    }

    return paragraphs;
  },
);

export const MOCK_BOOK = {
  id: "mock-ash-harbor",
  title: "The House at Ash Harbor",
  author: "ChapterChords Demo",
  pageCount: 200,
  chapterCount: CHAPTERS.length,
  paragraphs: PARAGRAPHS,
};
