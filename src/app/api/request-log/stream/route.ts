import { type NextRequest } from "next/server";

import { getEntries } from "@/lib/request-log";

export const dynamic = "force-dynamic";

// GET /api/request-log/stream
// Server-Sent Events stream — sends new request log entries every 1.5s.
// The client connects once and receives a continuous push without polling.
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  let lastId = searchParams.get("since") ?? "0";

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      // Send a connected ping immediately
      controller.enqueue(encoder.encode("event: connected\ndata: {}\n\n"));

      const interval = setInterval(() => {
        try {
          const entries = getEntries(lastId, 20);
          const last = entries.at(-1);
          if (last) {
            lastId = last.id;
            const data = JSON.stringify({ entries });
            controller.enqueue(encoder.encode(`event: entries\ndata: ${data}\n\n`));
          } else {
            // keep-alive heartbeat
            controller.enqueue(encoder.encode(": heartbeat\n\n"));
          }
        } catch {
          clearInterval(interval);
          controller.close();
        }
      }, 1500);

      // Clean up when the client disconnects
      request.signal.addEventListener("abort", () => {
        clearInterval(interval);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type":  "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      "Connection":    "keep-alive",
      "X-Accel-Buffering": "no", // disable Nginx/Caddy buffering
    },
  });
}
