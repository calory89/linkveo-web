// Auditoría Lighthouse de las páginas clave (v18.0). Uso: CHROME_PATH=/usr/bin/google-chrome node scripts/audit.mjs [base]
// Necesita lighthouse instalado (npm i --no-save lighthouse@12) o LH_BIN=/ruta/a/lighthouse. Escribe la tabla en docs/auditoria.md y la saca por pantalla.
// Pasa dos veces por página: tal cual (lo que ve el usuario) y sin analítica de terceros (lo que depende del código).
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
const base = process.argv[2] || "https://linkveo.com";
const pages = ["/", "/mapa", "/sitios", "/sitios/malaga/hoteles", "/sitios/madrid", "/viajeros", "/gana", "/negocios", "/ayuda", "/pais"];
const block = ["*googletagmanager*", "*clarity.ms*", "*bing.com*"];
mkdirSync("/tmp/lvaudit", { recursive: true });
const run = (u, noTp) => {
  const out = `/tmp/lvaudit/${Buffer.from(u + noTp).toString("hex").slice(-40)}.json`;
  const args = [u, "--quiet", "--output=json", `--output-path=${out}`, "--chrome-flags=--headless=new --no-sandbox"];
  if (noTp) block.forEach((b) => args.push(`--blocked-url-patterns=${b}`));
  try { if (process.env.LH_BIN) execFileSync(process.env.LH_BIN, args, { stdio: "ignore", timeout: 150000 }); else execFileSync("npx", ["--no-install", "lighthouse", ...args], { stdio: "ignore", timeout: 150000 }); } catch {}
  if (!existsSync(out)) return null;
  const d = JSON.parse(readFileSync(out, "utf8")), c = d.categories, a = d.audits;
  const s = (k) => (c[k] && c[k].score != null ? Math.round(c[k].score * 100) : "-");
  return { perf: s("performance"), a11y: s("accessibility"), bp: s("best-practices"), seo: s("seo"), lcp: a["largest-contentful-paint"].displayValue, tbt: a["total-blocking-time"].displayValue, cls: a["cumulative-layout-shift"].displayValue };
};
const rows = [];
for (const p of pages) {
  const r = run(base + p, false), r2 = run(base + p, true);
  const f = (x) => (x ? `${x.perf} / ${x.a11y} / ${x.bp} / ${x.seo} · LCP ${x.lcp} · TBT ${x.tbt}` : "error");
  rows.push(`| ${p} | ${f(r)} | ${f(r2)} |`);
  console.log(p, "|", f(r), "|", f(r2));
}
const md = `\n## ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC\n\n| Página | Tal cual (rend / acc / bp / seo) | Sin analítica de terceros |\n|---|---|---|\n${rows.join("\n")}\n`;
const file = "docs/auditoria.md";
writeFileSync(file, (existsSync(file) ? readFileSync(file, "utf8") : "# Auditorías Lighthouse móvil de linkveo.com\n") + md);
