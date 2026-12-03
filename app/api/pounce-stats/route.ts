import { NextRequest, NextResponse } from "next/server";

import { handleGet, handlePost } from "@/lib/pounce-stats-api";
import { databaseConfigured, mysqlStore } from "@/lib/pounce-stats-server";

// Always run on the server; never cache community stats.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const headers = { "Cache-Control": "no-store" };

function store() {
  return databaseConfigured() ? mysqlStore : null;
}

export async function GET(request: NextRequest) {
  const result = await handleGet(request.nextUrl, request.headers, store());
  return NextResponse.json(result.body, { status: result.status, headers });
}

export async function POST(request: NextRequest) {
  let body: unknown = null;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400, headers });
  }

  const result = await handlePost(body, request.headers, store());
  return NextResponse.json(result.body, { status: result.status, headers });
}
