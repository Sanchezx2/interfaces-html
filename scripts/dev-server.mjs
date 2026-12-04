import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
  ".mp4": "video/mp4",
  ".ico": "image/x-icon"
};

const LIVE_RELOAD_SCRIPT = `
<script>
(() => {
  const es = new EventSource("/__livereload");
  es.addEventListener("reload", () => window.location.reload());
})();
</script>
`;

const sseClients = new Set();

function broadcastReload() {
  for (const res of sseClients) {
    try {
      res.write("event: reload\ndata: now\n\n");
    } catch {
      sseClients.delete(res);
    }
  }
}

function setupWatchers() {
  let debounceTimer = null;
  const trigger = () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(broadcastReload, 120);
  };

  const watchTargets = [
    { target: path.join(ROOT_DIR, "index.html"), recursive: false },
    { target: path.join(ROOT_DIR, "css"), recursive: true },
    { target: path.join(ROOT_DIR, "js"), recursive: true }
  ];

  for (const { target, recursive } of watchTargets) {
    if (!fs.existsSync(target)) continue;
    try {
      fs.watch(target, { recursive }, trigger);
    } catch {
      // Fallback non-recursive if platform rejects recursive option
      try {
        fs.watch(target, trigger);
      } catch {
        // Ignore watch failure
      }
    }
  }
}

function resolveSafePath(urlPathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }

  const relative = decoded === "/" ? "index.html" : decoded.replace(/^\/+/, "");
  const resolved = path.resolve(ROOT_DIR, relative);
  if (resolved !== ROOT_DIR && !resolved.startsWith(ROOT_DIR + path.sep)) {
    return null;
  }
  return resolved;
}

function serveFile(req, res, filePath) {
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    if (ext === ".html") {
      fs.readFile(filePath, "utf8", (readErr, html) => {
        if (readErr) {
          res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("500 Internal Server Error");
          return;
        }
        const injected = html.includes("</body>")
          ? html.replace("</body>", `${LIVE_RELOAD_SCRIPT}</body>`)
          : `${html}\n${LIVE_RELOAD_SCRIPT}`;

        const buf = Buffer.from(injected, "utf8");
        res.writeHead(200, {
          "Content-Type": contentType,
          "Content-Length": buf.length,
          "Cache-Control": "no-store"
        });
        res.end(buf);
      });
      return;
    }

    const fileSize = stats.size;
    const rangeHeader = req.headers.range;

    if (rangeHeader) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
      if (!match) {
        res.writeHead(416, { "Content-Range": `bytes */${fileSize}` });
        res.end();
        return;
      }

      let start = match[1] ? parseInt(match[1], 10) : 0;
      let end = match[2] ? parseInt(match[2], 10) : fileSize - 1;

      if (!match[1] && match[2]) {
        const suffixLen = parseInt(match[2], 10);
        start = Math.max(0, fileSize - suffixLen);
        end = fileSize - 1;
      }

      if (Number.isNaN(start) || Number.isNaN(end) || start > end || end >= fileSize) {
        res.writeHead(416, { "Content-Range": `bytes */${fileSize}` });
        res.end();
        return;
      }

      res.writeHead(206, {
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        "Accept-Ranges": "bytes",
        "Content-Length": end - start + 1,
        "Content-Type": contentType,
        "Cache-Control": "no-cache"
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": fileSize,
      "Accept-Ranges": "bytes",
      "Cache-Control": "no-cache"
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || "/", "http://localhost");

  if (reqUrl.pathname === "/__livereload") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache",
      Connection: "keep-alive"
    });
    res.write(": connected\n\n");
    sseClients.add(res);
    req.on("close", () => sseClients.delete(res));
    return;
  }

  const safePath = resolveSafePath(reqUrl.pathname);
  if (!safePath) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("403 Forbidden");
    return;
  }

  serveFile(req, res, safePath);
});

const preferredPort = parseInt(process.env.PORT || "5500", 10);

function startListening(port) {
  server.once("error", (err) => {
    if (err.code === "EADDRINUSE" && port !== 0) {
      startListening(0);
    } else {
      console.error("Error al iniciar servidor:", err);
      process.exit(1);
    }
  });

  server.listen(port, "127.0.0.1", () => {
    const addr = server.address();
    const activePort = typeof addr === "object" && addr ? addr.port : port;
    setupWatchers();
    console.log(`Servidor listo en http://localhost:${activePort}`);
  });
}

startListening(preferredPort);
