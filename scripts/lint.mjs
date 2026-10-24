// Comprobaciones antes de desplegar (v16.4). Uso: node scripts/lint.mjs  (tras node scripts/build.mjs)
// 1) claves repetidas en objetos literales (diccionarios ES/EN, configuraciones): la segunda pisa a la primera sin avisar
// 2) rayas largas (—) en textos visibles: regla de la casa
// 3) tamaño del HTML y de la app
// 4) que las claves de texto usadas con t('x') existan en ES y en EN
import { readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let acorn, walk;
try { acorn = require("acorn"); walk = require("acorn-walk"); } catch { console.error("Falta acorn: npm i --no-save acorn acorn-walk"); process.exit(1); }

const errors = [], warns = [];
const html = readFileSync("src/videos.html", "utf8");
const a = html.indexOf("\n<script>\n"), b = html.lastIndexOf("</script>");
const app = html.slice(a + 10, b);
const files = { "src/videos.html (app)": app, "src/lv.js": readFileSync("src/lv.js", "utf8"), "src/worker.js": readFileSync("src/worker.js", "utf8") };

for (const [name, code] of Object.entries(files)) {
  let ast;
  try { ast = acorn.parse(code, { ecmaVersion: "latest", sourceType: name.endsWith("lv.js") || name.endsWith("worker.js") ? "module" : "script", locations: true, allowReturnOutsideFunction: true, allowImportExportEverywhere: true }); }
  catch (e) { errors.push(`${name}: no se puede analizar (${e.message})`); continue; }
  walk.full(ast, (n) => {
    if (n.type !== "ObjectExpression") return;
    const seen = new Map();
    for (const p of n.properties) {
      if (p.type !== "Property" || p.computed) continue;
      const k = p.key.type === "Identifier" ? p.key.name : p.key.value;
      if (seen.has(k)) errors.push(`${name}:${p.loc.start.line} clave repetida "${k}" (antes en la línea ${seen.get(k)})`);
      else seen.set(k, p.loc.start.line);
    }
  });
}

// rayas largas en el diccionario y en los textos de las páginas generadas
for (const [name, code] of Object.entries(files)) {
  code.split("\n").forEach((l, i) => { if (l.includes("—") && !/^\s*\/\//.test(l) && !/replace\(\/[^/]*—/.test(l)) errors.push(`${name}:${i + 1} raya larga (—) en el texto`); });
}

// claves t('x') que no existen en ES o en EN
{
  const ti = app.indexOf("const T = {");
  const ast = acorn.parse(app, { ecmaVersion: "latest", sourceType: "script", allowReturnOutsideFunction: true });
  let dict = null;
  walk.full(ast, (n) => { if (n.type === "VariableDeclarator" && n.id.name === "T" && n.init && n.init.type === "ObjectExpression") dict = n.init; });
  if (dict) {
    const langs = {};
    for (const p of dict.properties) { const k = p.key.name || p.key.value; langs[k] = new Set(p.value.properties.filter((x) => x.type === "Property").map((x) => x.key.name || x.key.value)); }
    // Object.assign(T.es, {...}) añade más textos: una clave que ya existía se pisa sin avisar
    walk.full(ast, (n) => {
      if (n.type !== "CallExpression" || n.callee.type !== "MemberExpression" || n.callee.property.name !== "assign") return;
      const tg = n.arguments[0]; if (!tg || tg.type !== "MemberExpression" || tg.object.name !== "T") return;
      const lg = tg.property.name, set = langs[lg] || (langs[lg] = new Set());
      for (const o of n.arguments.slice(1)) if (o.type === "ObjectExpression") for (const x of o.properties) { if (x.type !== "Property") continue; const k = x.key.name || x.key.value; if (set.has(k)) errors.push(`texto "${k}" definido dos veces en ${lg} (el segundo pisa al primero)`); set.add(k); }
    });
    const used = new Set([...app.matchAll(/\bt\('([A-Za-z0-9_]+)'\)/g)].map((m) => m[1]));
    for (const k of used) for (const [lg, keys] of Object.entries(langs)) if (!keys.has(k)) errors.push(`texto t('${k}') no existe en ${lg}`);
    const es = langs.es || new Set(), en = langs.en || new Set();
    for (const k of es) if (!en.has(k)) warns.push(`clave solo en es: ${k}`);
  } else if (ti >= 0) warns.push("no encuentro el diccionario T");
}

// tamaños
try {
  const kb = statSync("dist/worker.js").size / 1024;
  if (kb > 2800) errors.push(`dist/worker.js pesa ${kb.toFixed(0)} KB (máximo 2800)`);
  console.log(`dist/worker.js: ${kb.toFixed(0)} KB`);
} catch { warns.push("sin dist/worker.js (¿falta compilar?)"); }
const shell = html.slice(0, a) + html.slice(b);
console.log(`HTML sin la app: ${(shell.length / 1024).toFixed(0)} KB · app: ${(app.length / 1024).toFixed(0)} KB`);
if (shell.length > 90 * 1024) errors.push(`el HTML inicial pesa ${(shell.length / 1024).toFixed(0)} KB (máximo 90)`);

for (const w of warns.slice(0, 40)) console.log("aviso:", w);
if (warns.length > 40) console.log(`… y ${warns.length - 40} avisos más`);
if (errors.length) { for (const e of errors) console.log("::error::" + e); process.exit(1); }
console.log("LINT_OK");
