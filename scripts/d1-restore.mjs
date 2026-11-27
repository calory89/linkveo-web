// U47: convierte una copia de seguridad de R2 (backup/AAAA-MM-DD/<tabla>.json) en SQL para cargarla en una base D1 DE PRUEBA.
// Uso: node scripts/d1-restore.mjs <carpeta-con-los-json> > restore.sql
// No toca nada por sí solo: solo escribe SQL por la salida. Pasos completos en docs/copias-de-seguridad.md.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
const dir = process.argv[2];
if (!dir) { console.error("Uso: node scripts/d1-restore.mjs <carpeta>"); process.exit(1); }
const q = (v) => v === null || v === undefined ? "NULL" : typeof v === "number" ? (Number.isFinite(v) ? String(v) : "NULL") : typeof v === "boolean" ? (v ? "1" : "0") : "'" + String(v).replace(/'/g, "''") + "'";
const id = (s) => '"' + String(s).replace(/"/g, '""') + '"';
let total = 0;
for (const f of readdirSync(dir).filter((x) => x.endsWith(".json") && x !== "manifest.json").sort()) {
  const t = f.slice(0, -5), rows = JSON.parse(readFileSync(join(dir, f), "utf8"));
  if (!Array.isArray(rows) || !rows.length) { console.log(`-- ${t}: 0 filas`); continue; }
  const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  console.log(`-- ${t}: ${rows.length} filas`);
  for (let i = 0; i < rows.length; i += 100) {
    const part = rows.slice(i, i + 100).map((r) => "(" + cols.map((c) => q(r[c])).join(", ") + ")").join(",\n");
    console.log(`INSERT OR REPLACE INTO ${id(t)} (${cols.map(id).join(", ")}) VALUES\n${part};`);
  }
  total += rows.length;
}
console.error(`${total} filas en total`);
