import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const PORT = Number.parseInt(process.env.PORT ?? "3000", 10);
const ROOT = process.cwd();

const MIME_BY_EXT = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function safeResolve(requestPath) {
  const raw = requestPath.split("?")[0].split("#")[0];
  const decoded = decodeURIComponent(raw);
  const normalized = normalize(decoded).replace(/^(\.\.(\/|\\|$))+/, "");
  return join(ROOT, normalized);
}

function send(res, status, headers, body) {
  res.writeHead(status, headers);
  res.end(body);
}

const server = http.createServer((req, res) => {
  try {
    const method = req.method ?? "GET";
    if (method !== "GET" && method !== "HEAD") {
      return send(res, 405, { "Content-Type": "text/plain; charset=utf-8" }, "Method Not Allowed");
    }

    const url = req.url ?? "/";
    const path = url === "/" ? "/index.html" : url;
    const filePath = safeResolve(path);

    if (!existsSync(filePath)) {
      return send(res, 404, { "Content-Type": "text/plain; charset=utf-8" }, "Not Found");
    }

    const stat = statSync(filePath);
    if (stat.isDirectory()) {
      const indexPath = join(filePath, "index.html");
      if (!existsSync(indexPath)) {
        return send(res, 404, { "Content-Type": "text/plain; charset=utf-8" }, "Not Found");
      }
      const ext = extname(indexPath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME_BY_EXT[ext] ?? "application/octet-stream" });
      if (method === "HEAD") return res.end();
      return createReadStream(indexPath).pipe(res);
    }

    const ext = extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_BY_EXT[ext] ?? "application/octet-stream" });
    if (method === "HEAD") return res.end();
    return createReadStream(filePath).pipe(res);
  } catch {
    return send(res, 500, { "Content-Type": "text/plain; charset=utf-8" }, "Internal Server Error");
  }
});

server.listen(PORT, "0.0.0.0", () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on :${PORT}`);
});

