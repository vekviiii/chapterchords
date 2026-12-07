export const MOOD_DEFINITIONS = {
  // Neutral
  neutral: {
    category: "neutral",
    description:
      "Emotionally neutral, informational, or matter-of-fact atmosphere.",
    aliases: ["objective", "factual", "plain", "unemotional"],
  },

  // Positive and uplifting
  joyful: {
    category: "positive",
    description: "Happiness, celebration, delight, and positive energy.",
    aliases: [
      "happy",
      "cheerful",
      "delighted",
      "elated",
      "ecstatic",
      "blissful",
      "jubilant",
      "merry",
    ],
  },
  peaceful: {
    category: "positive",
    description: "Calmness, safety, tranquility, and emotional stillness.",
    aliases: [
      "calm",
      "serene",
      "tranquil",
      "soothing",
      "restful",
      "composed",
      "harmonious",
    ],
  },
  hopeful: {
    category: "positive",
    description:
      "Optimism, anticipation of better things, and belief in a positive outcome.",
    aliases: [
      "optimistic",
      "encouraged",
      "expectant",
      "reassured",
      "promising",
    ],
  },
  playful: {
    category: "positive",
    description: "Lightheartedness, humor, teasing, and carefree enjoyment.",
    aliases: ["whimsical", "mischievous", "silly", "carefree", "cheeky", "fun"],
  },
  excited: {
    category: "positive",
    description:
      "Enthusiasm, anticipation, exhilaration, and heightened positive energy.",
    aliases: [
      "thrilled",
      "enthusiastic",
      "eager",
      "exhilarated",
      "energized",
      "euphoric",
    ],
  },
  triumphant: {
    category: "positive",
    description: "Victory, achievement, celebration, and overcoming adversity.",
    aliases: [
      "victorious",
      "accomplished",
      "glorious",
      "successful",
      "conquering",
    ],
  },
  content: {
    category: "positive",
    description:
      "Quiet satisfaction, fulfillment, and acceptance of the present.",
    aliases: ["satisfied", "fulfilled", "comfortable", "at-ease"],
  },
  grateful: {
    category: "positive",
    description:
      "Thankfulness, appreciation, and recognition of something valuable.",
    aliases: ["thankful", "appreciative", "blessed"],
  },
  inspirational: {
    category: "positive",
    description: "Motivation, encouragement, empowerment, and aspiration.",
    aliases: [
      "motivating",
      "uplifting",
      "encouraging",
      "aspirational",
      "empowering",
    ],
  },
  curious: {
    category: "positive",
    description:
      "Interest, fascination, exploration, and desire to discover something.",
    aliases: ["intrigued", "inquisitive", "fascinated", "interested"],
  },
  wondrous: {
    category: "positive",
    description:
      "Amazement, astonishment, and fascination with something extraordinary.",
    aliases: [
      "amazed",
      "astonished",
      "awestruck",
      "marvelous",
      "wonder-filled",
    ],
  },
  amused: {
    category: "positive",
    description: "Entertainment, laughter, wit, and humorous enjoyment.",
    aliases: ["funny", "humorous", "witty", "comical", "entertained"],
  },
  loving: {
    category: "positive",
    description:
      "Affection, warmth, compassion, care, and emotional attachment.",
    aliases: ["affectionate", "tender", "caring", "devoted", "compassionate"],
  },
  trusting: {
    category: "positive",
    description:
      "Faith, emotional security, acceptance, and confidence in others.",
    aliases: ["secure", "faithful", "connected", "reassured"],
  },

  // Romantic and intimate
  romantic: {
    category: "romantic",
    description:
      "Love, attraction, emotional intimacy, and romantic affection.",
    aliases: ["passionate", "dreamy", "enchanting", "sentimental", "amorous"],
  },
  sensual: {
    category: "romantic",
    description:
      "Intimacy expressed through physical sensations, closeness, and desire.",
    aliases: ["intimate", "tactile", "evocative", "sensory"],
  },
  flirtatious: {
    category: "romantic",
    description:
      "Playful attraction, teasing, charm, and romantic anticipation.",
    aliases: ["teasing", "coquettish", "alluring"],
  },
  yearning: {
    category: "romantic",
    description:
      "Deep longing for someone, something, or an unattainable experience.",
    aliases: ["longing", "lovesick", "aching", "homesick", "wistful"],
  },
  tender: {
    category: "romantic",
    description:
      "Gentleness, emotional warmth, vulnerability, and affectionate care.",
    aliases: ["gentle", "soft", "endearing", "heartwarming"],
  },

  // Sadness and melancholy
  somber: {
    category: "sadness",
    description: "Seriousness, sadness, grief, and emotional heaviness.",
    aliases: ["serious", "mournful", "grave", "subdued", "solemn"],
  },
  melancholic: {
    category: "sadness",
    description:
      "Quiet, reflective sadness, wistfulness, and emotional longing.",
    aliases: ["pensive", "wistful", "gloomy", "reflective", "brooding"],
  },
  heartbroken: {
    category: "sadness",
    description:
      "Deep emotional pain caused by loss, rejection, or broken relationships.",
    aliases: ["devastated", "shattered", "wounded", "lovesick"],
  },
  grieving: {
    category: "sadness",
    description:
      "Sorrow and mourning caused by death, separation, or significant loss.",
    aliases: ["mourning", "bereaved", "lamenting", "inconsolable"],
  },
  lonely: {
    category: "sadness",
    description:
      "Isolation, absence, abandonment, and emotional disconnection.",
    aliases: [
      "isolated",
      "abandoned",
      "disconnected",
      "forgotten",
      "alienated",
    ],
  },
  nostalgic: {
    category: "sadness",
    description: "Sentimental longing for past experiences, people, or places.",
    aliases: ["reminiscent", "sentimental", "reminiscing", "homesick"],
  },
  hopeless: {
    category: "sadness",
    description:
      "Despair, helplessness, and the absence of belief in a better outcome.",
    aliases: ["despairing", "powerless", "defeated", "despondent"],
  },
  disappointed: {
    category: "sadness",
    description: "Sadness or dissatisfaction caused by unmet expectations.",
    aliases: ["disillusioned", "discouraged", "let-down", "dissatisfied"],
  },
  regretful: {
    category: "sadness",
    description:
      "Remorse and sorrow about past actions, decisions, or missed opportunities.",
    aliases: ["remorseful", "rueful", "repentant", "apologetic"],
  },
  vulnerable: {
    category: "sadness",
    description:
      "Emotional exposure, fragility, sensitivity, and defenselessness.",
    aliases: ["fragile", "exposed", "sensitive", "emotionally-raw"],
  },
  resigned: {
    category: "sadness",
    description: "Giving up resistance and accepting an undesirable situation.",
    aliases: ["defeated", "surrendering", "passive", "accepting"],
  },
  bittersweet: {
    category: "complex",
    description:
      "A mixture of happiness and sadness, often involving beautiful but painful memories.",
    aliases: ["sweet-sorrow", "mixed-emotions", "tender-sadness"],
  },

  // Fear and suspense
  fearful: {
    category: "fear",
    description: "Fear, danger, anxiety, or anticipation of potential harm.",
    aliases: ["afraid", "frightened", "scared", "terrified", "petrified"],
  },
  anxious: {
    category: "fear",
    description:
      "Nervousness, worry, apprehension, and uncertainty about what may happen.",
    aliases: ["nervous", "worried", "uneasy", "apprehensive", "restless"],
  },
  tense: {
    category: "fear",
    description:
      "Emotional pressure, strain, anticipation, or imminent conflict.",
    aliases: ["strained", "pressured", "on-edge", "nerve-racking"],
  },
  suspenseful: {
    category: "fear",
    description:
      "Uncertainty and anticipation that keeps the reader waiting for an outcome.",
    aliases: ["gripping", "nail-biting", "anticipatory", "uncertain"],
  },
  mysterious: {
    category: "fear",
    description: "Secrecy, unanswered questions, hidden truths, and intrigue.",
    aliases: ["enigmatic", "cryptic", "puzzling", "secretive", "obscure"],
  },
  eerie: {
    category: "fear",
    description:
      "An uncanny, strange, or supernatural atmosphere that creates discomfort.",
    aliases: ["uncanny", "ghostly", "strange", "otherworldly", "creepy"],
  },
  ominous: {
    category: "fear",
    description:
      "A threatening atmosphere suggesting that something bad is approaching.",
    aliases: ["foreboding", "sinister", "menacing", "threatening"],
  },
  paranoid: {
    category: "fear",
    description:
      "Intense suspicion, distrust, and fear of hidden threats or persecution.",
    aliases: ["suspicious", "distrustful", "watchful", "persecuted"],
  },
  unsettling: {
    category: "fear",
    description:
      "An uncomfortable or disturbing atmosphere that creates emotional unease.",
    aliases: ["disturbing", "disquieting", "unnerving", "uncomfortable"],
  },
  claustrophobic: {
    category: "fear",
    description:
      "A suffocating atmosphere of confinement, restriction, and entrapment.",
    aliases: ["trapped", "confined", "suffocating", "oppressive"],
  },

  // Dark and disturbing
  dark: {
    category: "dark",
    description:
      "A bleak, grim, or emotionally heavy atmosphere involving dread or despair.",
    aliases: ["bleak", "grim", "gloomy", "shadowy", "grim"],
  },
  sinister: {
    category: "dark",
    description:
      "An atmosphere of evil intent, malice, cruelty, or hidden danger.",
    aliases: ["malevolent", "wicked", "malicious", "villainous"],
  },
  haunting: {
    category: "dark",
    description:
      "A lingering, ghostly, or deeply memorable emotional atmosphere.",
    aliases: ["spectral", "lingering", "ghostly", "unforgettable"],
  },
  macabre: {
    category: "dark",
    description:
      "A disturbing fascination with death, decay, violence, or the grotesque.",
    aliases: ["morbid", "grotesque", "gruesome", "deathly"],
  },
  desolate: {
    category: "dark",
    description:
      "Emptiness, abandonment, isolation, and an overwhelming sense of bleakness.",
    aliases: ["barren", "forsaken", "abandoned", "empty"],
  },
  oppressive: {
    category: "dark",
    description:
      "A suffocating emotional atmosphere involving pressure, control, or helplessness.",
    aliases: ["heavy", "restrictive", "overwhelming", "suffocating"],
  },
  tragic: {
    category: "dark",
    description:
      "Deep suffering, devastating events, and heartbreaking circumstances.",
    aliases: ["devastating", "disastrous", "heartbreaking", "catastrophic"],
  },
  cruel: {
    category: "dark",
    description:
      "Brutality, mercilessness, suffering, and deliberate emotional or physical harm.",
    aliases: ["brutal", "vicious", "ruthless", "merciless"],
  },
  nihilistic: {
    category: "dark",
    description:
      "A worldview or atmosphere suggesting that life and existence lack meaning.",
    aliases: ["meaningless", "empty", "existential-despair"],
  },
  chaotic: {
    category: "dark",
    description:
      "Disorder, instability, unpredictability, and uncontrolled events.",
    aliases: ["turbulent", "disorderly", "frenzied", "explosive"],
  },

  // Anger and hostility
  angry: {
    category: "anger",
    description: "Strong displeasure, frustration, and emotional hostility.",
    aliases: ["furious", "enraged", "wrathful", "infuriated", "irate"],
  },
  frustrated: {
    category: "anger",
    description:
      "Irritation or dissatisfaction caused by obstacles or unmet expectations.",
    aliases: ["irritated", "exasperated", "aggravated", "annoyed"],
  },
  resentful: {
    category: "anger",
    description:
      "Lingering bitterness caused by perceived unfairness or mistreatment.",
    aliases: ["bitter", "aggrieved", "offended", "begrudging"],
  },
  hostile: {
    category: "anger",
    description: "An aggressive, antagonistic, or confrontational atmosphere.",
    aliases: ["aggressive", "antagonistic", "confrontational"],
  },
  vengeful: {
    category: "anger",
    description:
      "A desire for revenge or retaliation against perceived wrongdoing.",
    aliases: ["vindictive", "revengeful", "retaliatory"],
  },
  jealous: {
    category: "anger",
    description:
      "Insecurity or resentment caused by perceived rivalry or threatened affection.",
    aliases: ["envious", "possessive", "covetous"],
  },
  contemptuous: {
    category: "anger",
    description:
      "Disdain, disrespect, or a feeling of superiority toward someone.",
    aliases: ["scornful", "disdainful", "dismissive", "derisive"],
  },
  defiant: {
    category: "anger",
    description:
      "Resistance, rebellion, and refusal to submit to authority or pressure.",
    aliases: ["rebellious", "resistant", "unyielding", "disobedient"],
  },
  outraged: {
    category: "anger",
    description:
      "Intense anger caused by perceived injustice, offense, or wrongdoing.",
    aliases: ["indignant", "appalled", "scandalized"],
  },
  disgusted: {
    category: "anger",
    description: "Repulsion, revulsion, or strong aversion toward something.",
    aliases: ["repulsed", "revolted", "nauseated", "sickened"],
  },

  // Magical and fantastical
  magical: {
    category: "fantasy",
    description:
      "An extraordinary atmosphere of enchantment, wonder, or supernatural possibility.",
    aliases: ["enchanted", "spellbinding", "fantastical"],
  },
  ethereal: {
    category: "fantasy",
    description: "A delicate, heavenly, dreamlike, or otherworldly atmosphere.",
    aliases: ["celestial", "heavenly", "transcendent", "unearthly"],
  },
  surreal: {
    category: "fantasy",
    description:
      "An unreal, bizarre, or dreamlike atmosphere that defies ordinary logic.",
    aliases: ["bizarre", "unreal", "dreamlike", "absurd"],
  },
  enchanting: {
    category: "fantasy",
    description:
      "A captivating atmosphere filled with charm, beauty, or fascination.",
    aliases: ["mesmerizing", "bewitching", "captivating", "alluring"],
  },
  mythical: {
    category: "fantasy",
    description:
      "An atmosphere inspired by legends, folklore, mythology, or ancient powers.",
    aliases: ["legendary", "mythological", "folkloric", "supernatural"],
  },
  adventurous: {
    category: "fantasy",
    description:
      "Exploration, discovery, daring experiences, and exciting possibilities.",
    aliases: ["exploratory", "daring", "bold", "intrepid"],
  },
  epic: {
    category: "fantasy",
    description:
      "A grand, monumental atmosphere involving extraordinary events or heroic stakes.",
    aliases: ["grand", "monumental", "heroic", "majestic"],
  },

  // Reflective and contemplative
  reflective: {
    category: "reflective",
    description:
      "Thoughtfulness, introspection, and examination of personal experiences.",
    aliases: ["introspective", "contemplative", "thoughtful"],
  },
  philosophical: {
    category: "reflective",
    description:
      "Deep questioning about existence, morality, truth, or the meaning of life.",
    aliases: ["existential", "analytical", "questioning"],
  },
  meditative: {
    category: "reflective",
    description:
      "Mindfulness, stillness, inward focus, and contemplative calm.",
    aliases: ["mindful", "centered", "still", "introspective"],
  },
  uncertain: {
    category: "reflective",
    description:
      "Doubt, hesitation, indecision, and conflicting possibilities.",
    aliases: ["hesitant", "doubtful", "ambivalent", "conflicted"],
  },
  enlightened: {
    category: "reflective",
    description:
      "A sense of realization, awakening, clarity, or newfound understanding.",
    aliases: ["awakened", "insightful", "realized", "illuminated"],
  },
  detached: {
    category: "reflective",
    description:
      "Emotional distance, dispassion, and separation from surrounding events.",
    aliases: ["distant", "dispassionate", "disconnected", "removed"],
  },

  // Intense and action-driven
  intense: {
    category: "intensity",
    description:
      "Powerful emotional energy, heightened stakes, and overwhelming experiences.",
    aliases: ["charged", "overwhelming", "forceful", "powerful"],
  },
  urgent: {
    category: "intensity",
    description:
      "Immediate pressure, critical circumstances, and the need for quick action.",
    aliases: ["pressing", "immediate", "critical", "imperative"],
  },
  frantic: {
    category: "intensity",
    description: "Uncontrolled urgency, panic, haste, and chaotic movement.",
    aliases: ["hectic", "panicked", "feverish", "desperate"],
  },
  thrilling: {
    category: "intensity",
    description: "Excitement, suspense, risk, and exhilarating anticipation.",
    aliases: ["exhilarating", "adrenaline-filled", "electrifying"],
  },
  dangerous: {
    category: "intensity",
    description:
      "A threatening atmosphere involving risk, peril, or potential harm.",
    aliases: ["risky", "perilous", "hazardous", "threatening"],
  },
  dramatic: {
    category: "intensity",
    description:
      "Heightened emotional stakes, powerful events, and theatrical expression.",
    aliases: ["theatrical", "high-stakes", "emotional"],
  },
  determined: {
    category: "intensity",
    description:
      "Resolve, persistence, and commitment toward a particular goal.",
    aliases: ["resolute", "persistent", "focused", "unwavering"],
  },
  combative: {
    category: "intensity",
    description:
      "A confrontational atmosphere involving struggle, competition, or conflict.",
    aliases: ["competitive", "aggressive", "confrontational", "fighting"],
  },

  // Social and interpersonal
  awkward: {
    category: "social",
    description:
      "Social discomfort, embarrassment, and uncertainty in interpersonal situations.",
    aliases: ["uncomfortable", "self-conscious", "clumsy", "uneasy"],
  },
  embarrassed: {
    category: "social",
    description:
      "Discomfort or shame resulting from exposure, mistakes, or social attention.",
    aliases: ["ashamed", "humiliated", "flustered"],
  },
  compassionate: {
    category: "social",
    description:
      "Empathy, sympathy, and concern for another person's suffering.",
    aliases: ["empathetic", "sympathetic", "caring", "understanding"],
  },
  distrustful: {
    category: "social",
    description: "Suspicion, skepticism, and reluctance to trust others.",
    aliases: ["skeptical", "wary", "suspicious", "doubtful"],
  },
  admiring: {
    category: "social",
    description:
      "Respect, appreciation, and positive recognition of someone's qualities.",
    aliases: ["respectful", "impressed", "appreciative", "reverent"],
  },
  judgmental: {
    category: "social",
    description: "Criticism, disapproval, and negative evaluation of others.",
    aliases: ["critical", "condemning", "disapproving"],
  },
  supportive: {
    category: "social",
    description:
      "Encouragement, reassurance, understanding, and emotional support.",
    aliases: ["reassuring", "encouraging", "understanding", "comforting"],
  },
  alienated: {
    category: "social",
    description:
      "Feeling excluded, estranged, or disconnected from people or society.",
    aliases: ["excluded", "estranged", "isolated", "disconnected"],
  },
  celebratory: {
    category: "social",
    description:
      "Festivity, shared happiness, achievement, and collective excitement.",
    aliases: ["festive", "jubilant", "merry", "congratulatory"],
  },

  // Shame, guilt and self-perception
  ashamed: {
    category: "shame",
    description:
      "Painful self-consciousness caused by perceived failure or wrongdoing.",
    aliases: ["humiliated", "disgraced", "embarrassed"],
  },
  guilty: {
    category: "shame",
    description: "Remorse or responsibility for an action perceived as wrong.",
    aliases: ["culpable", "remorseful", "regretful"],
  },
  self_critical: {
    category: "shame",
    description:
      "Negative self-judgment, insecurity, and feelings of inadequacy.",
    aliases: ["inadequate", "unworthy", "self-doubting"],
  },
  appalled: {
    category: "shame",
    description:
      "Shock, horror, or strong disapproval in response to something unacceptable.",
    aliases: ["horrified", "shocked", "outraged", "disgusted"],
  },

  // Surprise and confusion
  surprised: {
    category: "surprise",
    description:
      "An unexpected event causing astonishment or sudden emotional reaction.",
    aliases: ["astonished", "startled", "amazed"],
  },
  shocked: {
    category: "surprise",
    description:
      "A powerful reaction to an unexpected or deeply disturbing revelation.",
    aliases: ["stunned", "speechless", "dumbfounded"],
  },
  confused: {
    category: "surprise",
    description:
      "Lack of understanding, uncertainty, or difficulty interpreting events.",
    aliases: ["perplexed", "puzzled", "disoriented", "baffled"],
  },
  disbelieving: {
    category: "surprise",
    description: "Difficulty accepting something as true or real.",
    aliases: ["incredulous", "skeptical", "unconvinced"],
  },
  revealing: {
    category: "surprise",
    description:
      "A moment of discovery, revelation, or unexpected understanding.",
    aliases: ["illuminating", "eye-opening", "insightful"],
  },

  // Courage and resilience
  courageous: {
    category: "resilience",
    description:
      "Bravery and willingness to face danger, uncertainty, or hardship.",
    aliases: ["brave", "fearless", "bold", "valiant"],
  },
  resilient: {
    category: "resilience",
    description:
      "Strength, endurance, and the ability to recover from adversity.",
    aliases: ["enduring", "persistent", "strong", "persevering"],
  },
  liberating: {
    category: "resilience",
    description:
      "Freedom, release from restrictions, and emotional emancipation.",
    aliases: ["free", "unrestrained", "emancipated", "liberated"],
  },
  reconciliatory: {
    category: "resilience",
    description:
      "Forgiveness, healing, restoration, and the rebuilding of relationships.",
    aliases: ["forgiving", "accepting", "healing", "reconciled"],
  },

  // Spiritual and sacred
  spiritual: {
    category: "spiritual",
    description:
      "A sense of transcendence, devotion, inner meaning, or connection to something greater.",
    aliases: ["transcendent", "devotional", "sacred", "divine"],
  },
  reverent: {
    category: "spiritual",
    description:
      "Deep respect, solemn admiration, or devotion toward something sacred.",
    aliases: ["worshipful", "respectful", "solemn", "humble"],
  },
  awe: {
    category: "spiritual",
    description:
      "Overwhelming wonder, admiration, or reverence toward something extraordinary.",
    aliases: ["awe-inspiring", "majestic", "sublime", "magnificent"],
  },
  healing: {
    category: "spiritual",
    description:
      "Emotional restoration, comfort, forgiveness, and gradual recovery.",
    aliases: ["restorative", "comforting", "forgiving", "therapeutic"],
  },

  // Humor and irony
  comedic: {
    category: "humor",
    description:
      "A humorous atmosphere intended to entertain or provoke laughter.",
    aliases: ["funny", "hilarious", "humorous", "comic"],
  },
  sarcastic: {
    category: "humor",
    description:
      "Mocking or ironic expression used to convey criticism or amusement.",
    aliases: ["caustic", "mocking", "cutting", "snarky"],
  },
  satirical: {
    category: "humor",
    description: "Humorous criticism of people, institutions, or society.",
    aliases: ["witty", "ironic", "critical", "parodic"],
  },
  absurdist: {
    category: "humor",
    description:
      "A bizarre or illogical atmosphere that highlights the absurdity of existence or events.",
    aliases: ["ridiculous", "nonsensical", "farcical", "surreal"],
  },
  cynical: {
    category: "humor",
    description:
      "Distrust of sincerity or goodness, often expressed through bitter humor.",
    aliases: ["sardonic", "skeptical", "pessimistic", "jaded"],
  },
  quirky: {
    category: "humor",
    description:
      "An eccentric, unconventional, or charmingly unusual atmosphere.",
    aliases: ["eccentric", "unusual", "offbeat", "peculiar"],
  },

  // Emptiness and detachment
  bored: {
    category: "detachment",
    description: "Lack of interest, stimulation, or engagement.",
    aliases: ["uninterested", "disengaged", "unoccupied"],
  },
  apathetic: {
    category: "detachment",
    description:
      "Indifference, lack of motivation, and absence of emotional investment.",
    aliases: ["indifferent", "unconcerned", "unmotivated"],
  },
  empty: {
    category: "detachment",
    description:
      "An emotional sense of hollowness, absence, or inner emptiness.",
    aliases: ["hollow", "vacant", "numb", "void"],
  },
  exhausted: {
    category: "detachment",
    description:
      "Physical or emotional depletion, fatigue, and lack of energy.",
    aliases: ["drained", "depleted", "fatigued", "weary"],
  },
  monotonous: {
    category: "detachment",
    description: "A repetitive, tedious, and uneventful atmosphere.",
    aliases: ["tedious", "repetitive", "uneventful", "routine"],
  },
  restless: {
    category: "detachment",
    description: "Inability to settle, persistent unease, or impatience.",
    aliases: ["fidgety", "unsettled", "impatient", "agitated"],
  },

  // Atmospheric and sensory
  atmospheric: {
    category: "atmosphere",
    description:
      "An immersive and evocative environment with a strong sensory identity.",
    aliases: ["immersive", "evocative", "ambient"],
  },
  cozy: {
    category: "atmosphere",
    description: "Warmth, comfort, familiarity, and a feeling of safety.",
    aliases: ["warm", "homely", "comfortable", "inviting"],
  },
  chilling: {
    category: "atmosphere",
    description: "A cold, frightening, or deeply unsettling atmosphere.",
    aliases: ["icy", "cold", "bone-chilling", "frigid"],
  },
  vibrant: {
    category: "atmosphere",
    description: "Lively, colorful, energetic, and full of movement.",
    aliases: ["lively", "colorful", "energetic", "dynamic"],
  },
  rustic: {
    category: "atmosphere",
    description: "An earthy, simple, rural, or nostalgic atmosphere.",
    aliases: ["earthy", "rural", "natural", "old-fashioned"],
  },
  lush: {
    category: "atmosphere",
    description:
      "A rich, abundant, sensory atmosphere filled with detail and texture.",
    aliases: ["rich", "abundant", "opulent", "verdant"],
  },

  // Complex and existential
  existential: {
    category: "complex",
    description:
      "Questions about existence, purpose, identity, mortality, or meaning.",
    aliases: ["meaning-seeking", "existentialist", "philosophical"],
  },
  transcendent: {
    category: "complex",
    description:
      "An experience that feels elevated beyond ordinary reality or understanding.",
    aliases: ["elevated", "spiritual", "otherworldly", "sublime"],
  },
  fatalistic: {
    category: "complex",
    description:
      "Acceptance of an apparently unavoidable fate or predetermined outcome.",
    aliases: ["predestined", "resigned", "inevitable", "pessimistic"],
  },
  cathartic: {
    category: "complex",
    description:
      "An intense emotional release that brings relief, clarity, or cleansing.",
    aliases: ["emotionally-releasing", "cleansing", "purging", "releasing"],
  },
  disillusioned: {
    category: "complex",
    description:
      "Loss of belief, trust, or idealism following disappointing experiences.",
    aliases: ["jaded", "disenchanted", "cynical", "disappointed"],
  },
  serendipitous: {
    category: "complex",
    description:
      "An atmosphere of unexpected fortune, pleasant discovery, or coincidence.",
    aliases: ["fortunate", "unexpectedly-happy", "lucky", "delightful"],
  },
} as const;

export type Mood = keyof typeof MOOD_DEFINITIONS;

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

// DON'T REMOVE
// export const MOOD_DEFINITIONS: Record<Mood, string> = {
//   peaceful: "Calm, safe, and emotionally settled.",
//   joyful: "Happiness, celebration, or delight.",
//   romantic: "Affection, intimacy, or emotional attraction.",
//   mysterious: "Uncertainty, unanswered questions, or hidden truths.",
//   tense: "Pressure, anticipation, or imminent conflict.",
//   fearful: "Threat, danger, or anxiety.",
//   somber: "Grief, sadness, or emotional heaviness.",
//   hopeful: "Optimism, recovery, or belief in a better outcome.",
//   dark: "Dread, cruelty, despair, or disturbing atmosphere.",
//   awe: "Wonder, amazement, or overwhelming beauty.",
//   nostalgic: "Longing for the past or memories of earlier times.",
//   playful: "Lightheartedness, humor, or teasing.",
//   triumphant: "Victory, achievement, or overcoming adversity.",
//   lonely: "Isolation, absence, or emotional disconnection.",
// };
