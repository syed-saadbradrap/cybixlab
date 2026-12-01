import fs from "fs";
import path from "path";
import https from "https";
import http from "http";

const src =
  "C:/Users/Yousuf Traders/.cursor/browser-logs/cdp-response-Runtime.evaluate-2026-11-29T18-48-32-224Z.json";
const dir = "c:/Users/Yousuf Traders/Desktop/Test/public/assets/figma";
fs.mkdirSync(dir, { recursive: true });

const data = JSON.parse(fs.readFileSync(src, "utf8"));
const items = data.result.value;
fs.writeFileSync(path.join(dir, "manifest.json"), JSON.stringify(items, null, 2));
console.log("items", items.length);

function get(url) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith("https") ? https : http;
    lib
      .get(url, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          get(res.headers.location).then(resolve, reject);
          return;
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () =>
          resolve({
            status: res.statusCode,
            buf: Buffer.concat(chunks),
            type: res.headers["content-type"] || "",
          })
        );
      })
      .on("error", reject);
  });
}

function extFor(type, buf) {
  if (type.includes("png") || buf[0] === 0x89) return ".png";
  if (type.includes("jpeg") || type.includes("jpg") || buf[0] === 0xff) return ".jpg";
  if (type.includes("webp")) return ".webp";
  if (type.includes("svg") || buf.slice(0, 5).toString().includes("svg")) return ".svg";
  return ".bin";
}

let ok = 0;
let fail = 0;
for (const item of items) {
  try {
    const { buf, type, status } = await get(item.url);
    if (status >= 400 || !buf.length) {
      fail += 1;
      continue;
    }
    const file = path.join(dir, item.id + extFor(type, buf));
    fs.writeFileSync(file, buf);
    ok += 1;
    process.stdout.write(".");
  } catch {
    fail += 1;
  }
}

console.log(`\ndone ok=${ok} fail=${fail}`);
const files = fs
  .readdirSync(dir)
  .filter((f) => !f.endsWith(".json"))
  .map((f) => ({ f, s: fs.statSync(path.join(dir, f)).size }))
  .sort((a, b) => b.s - a.s)
  .slice(0, 30);
console.log(JSON.stringify(files, null, 2));
