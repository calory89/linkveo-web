// Junta src/app.html dentro de src/worker.js -> dist/worker.js
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const html = readFileSync(new URL("../src/app.html", import.meta.url), "utf8");
const js = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8");
if (!js.includes("__HTML__")) throw new Error("missing __HTML__ placeholder");
mkdirSync(new URL("../dist/", import.meta.url), { recursive: true });
writeFileSync(new URL("../dist/worker.js", import.meta.url), js.replace("__HTML__", JSON.stringify(html)));
console.log("dist/worker.js", (html.length / 1024).toFixed(1) + " KB html");
