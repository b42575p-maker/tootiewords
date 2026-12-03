// Request handling for /api/pounce-stats, kept separate from the route file
// so it can be tested without a real database.

import { promises as fs } from "fs";
import path from "path";

import type { CommunityStats, StatsStore } from "@/lib/pounce-stats-server";

type Puzzle = { answers: string[] };

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const PLAYER_PATTERN = /^[a-z0-9]{8,32}$/;
const WORD_PATTERN = /^[a-z]{3,12}$/;
const MAX_WORDS_PER_REQUEST = 80;

// Only the real site records plays. Preview builds share the same database,
// so test plays there are shown the stats but not counted.
const RECORDING_HOSTS = new Set(["tootiewords.com", "www.tootiewords.com"]);

// Simple per-visitor rate limit (per server instance).
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_POSTS = 120;
const recentPosts = new Map<string, number[]>();

const answerCache = new Map<string, Set<string> | null>();

export function requestHost(headers: Headers) {
  const raw = headers.get("x-forwarded-host") || headers.get("host") || "";
  return raw.split(",")[0].trim().split(":")[0].toLowerCase();
}

export function isRecordingHost(host: string) {
  return RECORDING_HOSTS.has(host);
}

function clientKey(headers: Headers) {
  return (
    headers.get("cf-connecting-ip") ||
    (headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "unknown"
  );
}

export function rateLimited(key: string, now = Date.now()) {
  const times = (recentPosts.get(key) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  if (times.length >= RATE_MAX_POSTS) {
    recentPosts.set(key, times);
    return true;
  }
  times.push(now);
  recentPosts.set(key, times);
  if (recentPosts.size > 5000) recentPosts.clear();
  return false;
}

// Players' local dates can be a day ahead of or behind the server's date.
export function dateIsCurrent(day: string, now = new Date()) {
  if (!DATE_PATTERN.test(day)) return false;
  const [year, month, date] = day.split("-").map(Number);
  const asUtc = Date.UTC(year, month - 1, date);
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.abs(asUtc - todayUtc) <= 86400000;
}

async function answersFor(day: string, publicDir: string) {
  if (answerCache.has(day)) return answerCache.get(day) ?? null;

  let answers: Set<string> | null = null;
  try {
    const file = path.join(publicDir, "word-pounce", `${day.slice(0, 7)}.json`);
    const month = JSON.parse(await fs.readFile(file, "utf8")) as Record<string, Puzzle>;
    answers = month[day] ? new Set(month[day].answers) : null;
  } catch {
    answers = null;
  }

  answerCache.set(day, answers);
  return answers;
}

type Result = { status: number; body: Record<string, unknown> };

// Stats are optional: on any problem the game plays without them. The short
// reason code (never passwords or addresses) helps with troubleshooting, and
// the full error goes to the server log (Airo > Logs > Publish).
function disabled(reason: string): Result {
  return { status: 200, body: { enabled: false, reason } };
}

function failure(where: string, error: unknown): Result {
  console.error(`[pounce-stats] ${where} failed:`, error);
  const code = (error as { code?: unknown })?.code;
  return disabled(typeof code === "string" ? code : error instanceof Error ? error.name : "error");
}

export async function handleGet(
  url: URL,
  headers: Headers,
  store: StatsStore | null
): Promise<Result> {
  const day = url.searchParams.get("date") ?? "";
  if (!DATE_PATTERN.test(day)) return { status: 400, body: { error: "Invalid date." } };
  if (!store) return disabled("not-configured");

  try {
    const stats: CommunityStats = await store.read(day);
    return {
      status: 200,
      body: { enabled: true, recording: isRecordingHost(requestHost(headers)), ...stats },
    };
  } catch (error) {
    return failure("read", error);
  }
}

export async function handlePost(
  rawBody: unknown,
  headers: Headers,
  store: StatsStore | null,
  publicDir = path.join(process.cwd(), "public")
): Promise<Result> {
  if (!store) return disabled("not-configured");

  const body = (rawBody ?? {}) as { date?: unknown; player?: unknown; words?: unknown };
  const day = typeof body.date === "string" ? body.date : "";
  const player = typeof body.player === "string" ? body.player : "";
  const words = Array.isArray(body.words) ? body.words : [];

  if (!dateIsCurrent(day)) return { status: 400, body: { error: "Invalid date." } };
  if (!PLAYER_PATTERN.test(player)) return { status: 400, body: { error: "Invalid player." } };
  if (words.length > MAX_WORDS_PER_REQUEST) return { status: 400, body: { error: "Too many words." } };

  const answers = await answersFor(day, publicDir);
  if (!answers) return { status: 404, body: { error: "No puzzle for that date." } };

  // Only real answers to that day's puzzle are counted.
  const valid = [
    ...new Set(
      words
        .filter((word): word is string => typeof word === "string" && WORD_PATTERN.test(word))
        .filter((word) => answers.has(word))
    ),
  ];

  const recording = isRecordingHost(requestHost(headers));

  try {
    if (recording && valid.length > 0) {
      if (rateLimited(clientKey(headers))) {
        return { status: 429, body: { error: "Too many requests." } };
      }
      await store.record(day, player, valid);
    }

    const stats = await store.read(day);
    return { status: 200, body: { enabled: true, recording, ...stats } };
  } catch (error) {
    return failure("record", error);
  }
}
