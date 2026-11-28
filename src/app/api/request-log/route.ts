import { type NextRequest, NextResponse } from "next/server";

import {
  decodeHandler,
  getEntries,
  pushEntry,
  redactHeaders,
} from "@/lib/request-log";

export const dynamic = "force-dynamic";

// GET /api/request-log?since=<id>&limit=<n>
// Returns buffered request entries. The dashboard polls this every 2s.
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const since = searchParams.get("since") ?? undefined;
  const limit = Math.min(Number(searchParams.get("limit") ?? 50), 200);

  const entries = getEntries(since, limit);
  return NextResponse.json({ entries, total: entries.length });
}

// POST /api/request-log
// Called by the proxy instrumentation hook (or any server component / route
// handler) to record a request. Accepts the full request headers + metadata.
export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  const rawHeaders = (body.headers ?? {}) as Record<string, string>;
  const cleanHeaders = redactHeaders(rawHeaders);

  const entry = pushEntry({
    ts: new Date().toISOString(),
    method:        String(body.method  ?? "GET"),
    path:          String(body.path    ?? "/"),
    status:        Number(body.status  ?? 200),
    latencyMs:     Number(body.latencyMs ?? 0),
    handler:       decodeHandler(cleanHeaders),
    cacheStatus:   cleanHeaders["x-nextdeploy-cache"]  ?? "unknown",
    sidecarActive: cleanHeaders["x-nextdeploy-sidecar"] === "go",
    ip:            cleanHeaders["x-forwarded-for"] ?? cleanHeaders["x-real-ip"] ?? "unknown",
    userAgent:     cleanHeaders["user-agent"] ?? "",
    headers:       cleanHeaders,
  });

  return NextResponse.json({ id: entry.id }, { status: 201 });
}
