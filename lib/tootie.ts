// Tootie the cat as an in-game character: moods, lines, and rank accessories.
// Kept free of React so it is easy to test and to reuse in other games.

export type TootieMood =
  | "idle"
  | "happy"
  | "excited"
  | "celebrate"
  | "surprised"
  | "confused"
  | "smug"
  | "swat"
  | "thinking"
  | "sleepy";

// Picture for each mood. They all use the same peeking Tootie for now. To add
// a new pose, put the picture in /public/tootie/ and change its path here.
export const TOOTIE_POSES: Record<TootieMood, string> = {
  idle: "/tootie/tootie-peek.webp",
  happy: "/tootie/tootie-peek.webp",
  excited: "/tootie/tootie-peek.webp",
  celebrate: "/tootie/tootie-peek.webp",
  surprised: "/tootie/tootie-peek.webp",
  confused: "/tootie/tootie-peek.webp",
  smug: "/tootie/tootie-peek.webp",
  swat: "/tootie/tootie-peek.webp",
  thinking: "/tootie/tootie-peek.webp",
  sleepy: "/tootie/tootie-peek.webp",
};

// Accessory Tootie wears at each Word Pounce rank.
export const RANK_ACCESSORIES: Record<string, { emoji: string; name: string } | null> = {
  "Curious Kitten": null,
  "Playful Kitten": { emoji: "🧶", name: "my yarn ball" },
  "Clever Cat": { emoji: "🎀", name: "a bow" },
  "Sharp-Eyed Cat": { emoji: "👓", name: "my reading glasses" },
  "Super Pouncer": { emoji: "⚡", name: "a lightning bolt" },
  "Top Cat": { emoji: "👑", name: "her crown" },
};

const LINES = {
  greet: [
    "Mrrrow! Today's letters are ready. One word uses all seven. Can you find it?",
    "Hi there! I set out seven fresh letters. Let's pounce on some words!",
    "Good to see you! Today's puzzle is waiting. Tap a letter to start.",
  ],
  welcomeBack: [
    "Welcome back, {rank}! Let's find a few more.",
    "You're back! {rank} so far. I think there's more to find.",
  ],
  short: ["{W}! Nice. +{p}", "Got it: {W}. +{p}", "{W}, purr-fect! +{p}", "Ooh, {W}. +{p}"],
  long: [
    "{W}! That's a big one. +{p}",
    "Wow, {W}! My whiskers are tingling. +{p}",
    "{W}! You're on a roll. +{p}",
  ],
  pounce: [
    "POUNCE! {W} uses every letter! +{p} 🎉",
    "You did it! {W} uses all seven letters! +{p} 🎉",
  ],
  bonus: [
    "{W}? Fancy! That's a rare bonus word. ✨",
    "Ooh, {W}! Not many players know that one. Bonus word! ✨",
  ],
  notWord: [
    "Hmm, {W} isn't in my word list.",
    "{W}? I've never heard of that one. 🤔",
    "I don't think {W} is a word. Try another?",
  ],
  already: ["You already found {W}. I remember! 😼", "{W} again? It's already on your list."],
  tooShort: ["Words need at least 3 letters.", "Too short! I need 3 letters or more."],
  shuffle: [
    "*swat* Fresh look at the letters!",
    "I batted the tiles around for you. 🐾",
    "*paw paw* There. Does that help?",
  ],
  hint: ["Psst... try a {hint}.", "Here's a secret: look for a {hint}. 🤫"],
  noHints: ["You've found every word. I have no hints left to give!"],
  rankUp: [
    "You're now a {rank}! Time for {acc}. {emoji}",
    "{rank}! That calls for {acc}. {emoji}",
  ],
  topCat: ["TOP CAT! I'm wearing my crown just for you. 👑"],
  allFound: ["You found every single word! I'm so proud. 😻"],
  gaveUp: ["Here are all of today's words. Come back tomorrow for new letters! 💤"],
  sleepy: [
    "Zzz... Tap a letter to wake me up.",
    "*yawn* Still thinking? Try the Shuffle button.",
  ],
  shareFailed: ["I couldn't copy your result. Try again?"],
  // Community stats
  firstPlayers: [
    "You're one of the first {n} players today! 🐾",
    "Only {n} players so far today, and you're one of them! 🐾",
  ],
  rareWord: [
    "Only {pct}% of players found {W} today! 🌟",
    "Ooh, just {pct}% of players spotted {W}! 🌟",
  ],
  pounceRare: ["Only {pct}% of players have pounced today! 🏆"],
  pounceCommon: ["{pct}% of players have pounced today. You're one of them!"],
  // Word Ladder
  ladderGreet: [
    "Let's climb! Turn {S} into {E} one letter at a time. Par is {par}.",
    "Mrrrow! Today's ladder goes from {S} to {E}. Can you do it in {par} steps?",
    "Ready? Change one letter at a time to get from {S} to {E}. Par is {par}.",
  ],
  ladderWelcomeBack: [
    "Welcome back! You're on {W}, {n} step{s} in. Keep climbing!",
    "You're back! We left off at {W}. Let's reach {E}.",
  ],
  ladderPractice: [
    "A practice ladder! {S} to {E}. Par is {par}.",
    "Practice time! Get from {S} to {E}, no pressure. 🐾",
  ],
  ladderStep: ["{W} works! 🐾", "{W}, nice step!", "Up we go: {W}!", "{W}! Purr-fect."],
  ladderCloser: [
    "{W}! Just one more step to {E}! 😺",
    "{W}! I can almost reach {E} from here!",
  ],
  ladderDetour: [
    "{W} is a real word, but it doesn't get us closer to {E}. Hmm... 🤔",
    "{W} works, but that's a little detour. You can always undo.",
  ],
  ladderStuck: [
    "{W} is a word, but I can't find a way to {E} from it. Try undoing that step.",
  ],
  ladderWrongLength: ["Every word in this ladder has {n} letters.", "Almost! I need a {n}-letter word."],
  ladderSame: ["That's the same word! Change one letter of {C}.", "{C} again? Change just one letter."],
  ladderTooMany: [
    "Oops, {W} changes {n} letters. Only one letter of {C} can change at a time.",
    "{W} changes {n} letters. One at a time, please! 🐾",
  ],
  ladderAlready: ["We already climbed through {W}. Try a different letter. 😼"],
  ladderNotWord: [
    "Hmm, I don't think {W} is a word. Try changing a different letter of {C}.",
    "{W}? Never heard of it. 🤔 Try another letter of {C}.",
  ],
  ladderHint: ["Psst... try {W}. 💡", "Here's a secret: {W} is a good next step. 🤫"],
  ladderNoPath: ["I can't find a way from here. Try undoing a step."],
  ladderUndo: ["*swat* I knocked {W} off the ladder.", "*paw* {W} is gone. Try another step!"],
  ladderBeatPar: [
    "You beat par! {n} steps! That calls for my crown. 👑",
    "WOW, {n} steps! Even better than my best. 👑",
  ],
  ladderOnPar: ["Right on par in {n} steps! You earned a gold star. ⭐", "Par! {n} steps, purr-fect. ⭐"],
  ladderOverPar: [
    "You made it to {E} in {n} steps! 🎉 Par was {par}. Try to match it tomorrow!",
    "Made it! {n} steps. 🎉 See if you can hit par {par} next time.",
  ],
  ladderGaveUp: ["Here's one way up. A new ladder arrives tomorrow! 💤"],
  ladderSleepy: ["Zzz... Type a word to wake me up.", "*yawn* Stuck? A 💡 Hint can help."],
};

export type TootieLineKey = keyof typeof LINES;

export function tootieLine(key: TootieLineKey, values: Record<string, string | number> = {}) {
  const options = LINES[key];
  const template = options[Math.floor(Math.random() * options.length)];
  return template.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name] ?? ""));
}
