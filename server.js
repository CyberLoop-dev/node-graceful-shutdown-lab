import http from "node:http";

const port = Number(process.env.PORT || 4174);
const shutdownDeadlineMs = 10_000;
const activeRequests = new Set();
let stopping = false;
let nextRequestId = 1;
let shutdownStarted = false;

const server = http.createServer((req, res) => {
  if (stopping) {
    res.writeHead(503, { "Content-Type": "text/plain; charset=utf-8", Connection: "close" });
    res.end("Server is shutting down");
    return;
  }

  const id = nextRequestId++;
  activeRequests.add(id);
  console.log(`request #${id} started; active=${activeRequests.size}`);
  res.on("close", () => {
    activeRequests.delete(id);
    console.log(`request #${id} closed; active=${activeRequests.size}`);
  });

  const url = new URL(req.url || "/", "http://localhost");
  if (url.pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, activeRequests: activeRequests.size, stopping }));
    return;
  }

  if (url.pathname === "/slow") {
    const requested = Number(url.searchParams.get("ms") || 3000);
    const delay = Number.isFinite(requested) ? Math.min(8000, Math.max(0, requested)) : 3000;
    setTimeout(() => {
      if (!res.destroyed) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ requestId: id, waitedMs: delay, message: "Request completed before shutdown." }));
      }
    }, delay);
    return;
  }

  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Try /health or /slow?ms=5000");
});

function shutdown(signal) {
  if (shutdownStarted) return;
  shutdownStarted = true;
  stopping = true;
  console.log(`\n${signal} received. Stop accepting requests; active=${activeRequests.size}`);

  const deadline = setTimeout(() => {
    console.error(`Shutdown deadline reached with ${activeRequests.size} active request(s).`);
    if (typeof server.closeAllConnections === "function") server.closeAllConnections();
    process.exitCode = 1;
  }, shutdownDeadlineMs);
  deadline.unref();

  server.close((error) => {
    clearTimeout(deadline);
    if (error) {
      console.error("Server close error:", error.message);
      process.exitCode = 1;
      return;
    }
    console.log("All in-flight requests drained. Shutdown complete.");
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

server.listen(port, "127.0.0.1", () => {
  console.log(`Graceful Shutdown Lab listening on http://127.0.0.1:${port}`);
  console.log("Try /health and /slow?ms=5000, then press Ctrl+C.");
});
