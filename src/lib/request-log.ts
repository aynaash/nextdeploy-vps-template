// In-process ring buffer for request logging.
// Every request that passes through the Next.js instrumentation hook writes
// here. The dashboard polls GET /api/request-log and SSE streams read from it.
// In production this would be a Redis stream or a DB table — for the demo it
// lives in process memory (survives for the lifetime of the Node process).

export type Handler = "node" | "go-html" | "go-image" | "unknown";

export type RequestEntry = {
  id: string;
  ts: string;                        // ISO timestamp
  method: string;
  path: string;
  status: number;
  latencyMs: number;
  handler: Handler;                  // decoded from x-nextdeploy-handler
  cacheStatus: string;               // x-nextdeploy-cache value
  sidecarActive: boolean;            // x-nextdeploy-sidecar === "go"
  ip: string;
  userAgent: string;
  headers: Record<string, string>;   // full header map (redacted of auth values)
};

const MAX_ENTRIES = 200;

// Module-level singleton — persists for the Node process lifetime.
const buffer: RequestEntry[] = [];
let seq = 0;

const REDACT_KEYS = new Set([
  "authorization",
  "cookie",
  "set-cookie",
  "x-auth-token",
  "x-api-key",
]);

export function redactHeaders(raw: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    out[k] = REDACT_KEYS.has(k.toLowerCase()) ? "[redacted]" : v;
  }
  return out;
}

export function pushEntry(entry: Omit<RequestEntry, "id">): RequestEntry {
  const full: RequestEntry = { id: String(++seq), ...entry };
  buffer.push(full);
  if (buffer.length > MAX_ENTRIES) buffer.shift();
  return full;
}

export function getEntries(since?: string, limit = 50): RequestEntry[] {
  const sinceId = since ? Number(since) : 0;
  return buffer
    .filter((e) => Number(e.id) > sinceId)
    .slice(-limit);
}

export function getEntry(id: string): RequestEntry | undefined {
  return buffer.find((e) => e.id === id);
}

export function decodeHandler(headers: Record<string, string>): Handler {
  const h = headers["x-nextdeploy-handler"];
  if (h === "go-html")  return "go-html";
  if (h === "go-image") return "go-image";
  if (h === "node")     return "node";
  return "unknown";
}
