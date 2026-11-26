// Tiny static server for local testing only: serves app/ at
// http://localhost:8080 (or --port <n>). Not part of the entry.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const port = Number(process.argv[process.argv.indexOf("--port") + 1] || 8080);
const root = new URL("./app/", import.meta.url).pathname;
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json" };

createServer((req, res) => {
  const path = req.url === "/" ? "index.html" : req.url.split("?")[0].slice(1);
  const file = join(root, path);
  if (!existsSync(file)) { res.writeHead(404); res.end("not found"); return; }
  res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
  res.end(readFileSync(file));
}).listen(port, () => console.log("NusaData at http://localhost:" + port));
