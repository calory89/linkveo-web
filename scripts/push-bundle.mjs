// Sube dist/worker.js a la tabla privada linkveo_deploy (acción "put" de la función linkveo-claude).
// Uso: LINKVEO_PROXY_SECRET=... node scripts/push-bundle.mjs
import fs from "node:fs";
const url = process.env.PROXY_URL || "https://gmdalfsvtfhzepyrdmjj.supabase.co/functions/v1/linkveo-claude";
const secret = process.env.LINKVEO_PROXY_SECRET;
if (!secret) { console.error("Falta LINKVEO_PROXY_SECRET"); process.exit(1); }
const content = fs.readFileSync(new URL("../dist/worker.js", import.meta.url), "utf8");
const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json", "x-linkveo-secret": secret }, body: JSON.stringify({ action: "put", content }) });
console.log(r.status, await r.text());
