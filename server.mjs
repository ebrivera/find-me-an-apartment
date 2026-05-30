import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

function flag(name) {
  const prefix = `--${name}=`;
  return process.argv.find((arg) => arg.startsWith(prefix))?.slice(prefix.length);
}

const requestedPort = Number(flag("port") || process.env.PORT || 4173);
const host = flag("host") || process.env.HOST || "127.0.0.1";
const portTries = Number(flag("port-tries") || process.env.PORT_TRIES || 10);
const root = process.cwd();
let activePort = requestedPort;

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

function resolvePath(url) {
  const pathname = new URL(url, `http://${host}:${activePort}`).pathname;
  const requested = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const normalized = normalize(decodeURIComponent(requested));

  if (normalized.startsWith("..") || normalized.includes("/../")) {
    return null;
  }

  return join(root, normalized);
}

const server = createServer(async (request, response) => {
  try {
    if (!["GET", "HEAD"].includes(request.method || "GET")) {
      response.writeHead(405, {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store, max-age=0",
      });
      response.end("Method not allowed");
      return;
    }

    const filePath = resolvePath(request.url || "/");
    if (!filePath) {
      response.writeHead(403, {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store, max-age=0",
      });
      response.end("Forbidden");
      return;
    }

    const body = await readFile(filePath);
    const type = mimeTypes[extname(filePath)] || "application/octet-stream";

    response.writeHead(200, {
      "Content-Type": type,
      "Cache-Control": "no-store, max-age=0",
    });
    response.end(request.method === "HEAD" ? undefined : body);
  } catch (error) {
    const status = error.code === "ENOENT" ? 404 : 500;
    response.writeHead(status, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
    });
    response.end(status === 404 ? "Not found" : "Server error");
  }
});

server.on("error", (error) => {
  const canTryNextPort =
    error.code === "EADDRINUSE" && activePort < requestedPort + portTries - 1 && !process.env.PORT;

  if (canTryNextPort) {
    activePort += 1;
    console.warn(`Port ${activePort - 1} is busy, trying ${activePort}...`);
    server.listen(activePort, host);
    return;
  }

  console.error(`Could not start local server on ${host}:${activePort}.`);
  console.error(error.message);
  process.exit(1);
});

server.listen(activePort, host, () => {
  console.log(`Apartment prototype running at http://${host}:${activePort}/`);
  console.log("Serving files with no-cache headers for reliable local iteration.");
});
