// Browser helpers for Word Pounce community stats ("Only 9% of players found
// GRANDPA today!"). Everything fails quietly: if the stats can't load, the
// game simply plays without them.

export type PounceStats = {
  enabled: boolean;
  recording?: boolean;
  players: number;
  words: Record<string, number>;
};

// Below this many players, percentages look odd ("100% of 2 players"), so we
// show "You're one of the first N players today" instead.
export const MIN_PLAYERS_FOR_PERCENT = 10;

const PLAYER_KEY = "tootie-player-id";

// A random, anonymous ID kept in this browser so each word counts once.
export function playerId() {
  try {
    const saved = window.localStorage.getItem(PLAYER_KEY);
    if (saved && /^[a-z0-9]{8,32}$/.test(saved)) return saved;

    const bytes = new Uint8Array(12);
    window.crypto.getRandomValues(bytes);
    const id = Array.from(bytes, (byte) => (byte % 36).toString(36)).join("") + Date.now().toString(36).slice(-4);
    window.localStorage.setItem(PLAYER_KEY, id);
    return id;
  } catch {
    return null;
  }
}

function clean(data: unknown): PounceStats | null {
  const stats = data as Partial<PounceStats> | null;
  if (!stats || stats.enabled !== true) return null;
  return {
    enabled: true,
    recording: Boolean(stats.recording),
    players: Number(stats.players) || 0,
    words: stats.words && typeof stats.words === "object" ? stats.words : {},
  };
}

export async function fetchStats(date: string) {
  try {
    const response = await fetch(`/api/pounce-stats?date=${encodeURIComponent(date)}`, { cache: "no-store" });
    if (!response.ok) return null;
    return clean(await response.json());
  } catch {
    return null;
  }
}

export async function sendFinds(date: string, words: string[]) {
  const player = playerId();
  if (!player) return fetchStats(date);

  try {
    const response = await fetch("/api/pounce-stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date, player, words }),
    });
    if (!response.ok) return null;
    return clean(await response.json());
  } catch {
    return null;
  }
}

export function percentFound(stats: PounceStats, word: string) {
  const count = stats.words[word] ?? 0;
  if (stats.players <= 0 || count <= 0) return 0;
  // Never say "0%" for a word someone found.
  return Math.min(100, Math.max(1, Math.round((count / stats.players) * 100)));
}

// Share of players who found a word using all the letters.
export function pouncePercent(stats: PounceStats, pounceWords: string[]) {
  if (stats.players <= 0) return 0;
  const pouncers = Math.max(0, ...pounceWords.map((word) => stats.words[word] ?? 0));
  return Math.min(100, Math.round((pouncers / stats.players) * 100));
}
