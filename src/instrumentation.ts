// Next.js instrumentation hook — runs once when the server starts.
// We use it to register a fetch wrapper that intercepts outbound requests
// and to expose a global that route handlers can call to log inbound requests.
//
// For inbound request logging we rely on the layout / route handler pattern:
// every RSC page calls logRequest() from its headers() data so the buffer
// is populated with real header values including x-nextdeploy-* sidecar headers.

export async function register() {
  // Only run in the Node.js runtime (not Edge).
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { pushEntry, redactHeaders, decodeHandler } = await import(
      "@/lib/request-log"
    );

    // Expose a global logger so any server component or route handler can
    // call globalThis.__logRequest(headers, meta) without importing the module.
    (globalThis as Record<string, unknown>).__logRequest = (
      rawHeaders: Record<string, string>,
      meta: { method: string; path: string; status: number; latencyMs: number },
    ) => {
      const clean = redactHeaders(rawHeaders);
      pushEntry({
        ts:           new Date().toISOString(),
        method:       meta.method,
        path:         meta.path,
        status:       meta.status,
        latencyMs:    meta.latencyMs,
        handler:      decodeHandler(clean),
        cacheStatus:  clean["x-nextdeploy-cache"]   ?? "unknown",
        sidecarActive: clean["x-nextdeploy-sidecar"] === "go",
        ip:           clean["x-forwarded-for"] ?? clean["x-real-ip"] ?? "unknown",
        userAgent:    clean["user-agent"] ?? "",
        headers:      clean,
      });
    };
  }
}
