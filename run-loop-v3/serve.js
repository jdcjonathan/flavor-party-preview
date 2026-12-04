/* Zero-dependency static server for local preview. Not part of the game —
   the prototype itself is a single static index.html that runs anywhere. */
const http = require("http");
const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);
function argVal(name, fallback) {
  const i = args.indexOf("--" + name);
  if (i !== -1 && args[i + 1]) return args[i + 1];
  const eq = args.find(a => a.startsWith("--" + name + "="));
  if (eq) return eq.split("=")[1];
  return fallback;
}
const port = Number(argVal("port", process.env.PORT || 7100));
const host = argVal("host", process.env.HOST || "127.0.0.1");

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json" };

http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(__dirname, path.normalize(p));
  if (!file.startsWith(__dirname)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("not found"); return; }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
}).listen(port, host, () => console.log(`Scene 2 prototype → http://${host}:${port}/`));
