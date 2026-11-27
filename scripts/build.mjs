// Junta src/app.html y las imágenes de assets/ dentro de src/worker.js -> dist/worker.js
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
const html = readFileSync(new URL("../src/app.html", import.meta.url), "utf8");
let js = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8") + "\n" + readFileSync(new URL("../src/lv.js", import.meta.url), "utf8");
const lvHtml = readFileSync(new URL("../src/videos.html", import.meta.url), "utf8");
// La app (script principal) sale del HTML a /app.js?v=<versión> con caché de 1 año: el HTML pasa de ~340 KB a ~90 KB
const sA = lvHtml.indexOf("\n<script>\n"), sB = lvHtml.lastIndexOf("</script>");
if (sA < 0 || sB < sA) throw new Error("videos.html: no encuentro el script principal");
let lvJs = lvHtml.slice(sA + 10, sB);
// U17: el panel interno (KPIs, CRM, emails, moderación) sale a /lvadmin.js y solo se baja al abrir /moderar.
// Se evalúa dentro de la app (eval directo) para que siga viendo sus funciones (api, esc, sheet...).
let lvAdm = "";
const ADM_STUB = `let _adm = null;
async function lvAdm(){ if (!_adm) { const r = await fetch('/lvadmin.js?v=__VER__'); if (!r.ok) throw new Error('lvadmin ' + r.status); const code = await r.text(); _adm = eval(code + '\\n;({renderMod})'); } return _adm; }
async function renderMod(){ setView('<div class="wrap page"><p class="muted">…</p></div>', ''); try { return (await lvAdm()).renderMod(); } catch (e) { V.innerHTML = '<div class="wrap page"><p>' + t('err') + '</p></div>'; } }`;
lvJs = lvJs.replace(/\/\*@ADM\*\/([\s\S]*?)\/\*@\/ADM\*\//, (m, code) => { lvAdm = code; return ADM_STUB; });
if (!lvAdm) throw new Error("videos.html: no encuentro el bloque del panel interno");
// U20: trozos que solo usan algunas páginas (guía, universidades, embajadores, invitación, exportación TikTok) salen a /lz/<nombre>.js.
// En la app quedan funciones de relevo que bajan el trozo la primera vez y lo evalúan dentro de la app (como el panel interno).
const lvLz = {};
lvJs = lvJs.replace(/\/\*@LZ:(\w+):([\w,]+)\*\/([\s\S]*?)\/\*@\/LZ\*\//g, (m, name, exps, code) => {
  lvLz[name] = code; const fn = "lz_" + name;
  return `let _${fn} = null;
async function ${fn}(){ if (!_${fn}) { const r = await fetch('/lz/${name}.js?v=__VER__'); if (!r.ok) throw new Error('lz ${name} ' + r.status); _${fn} = eval((await r.text()) + '\\n;({${exps}})'); } return _${fn}; }
` + exps.split(",").map((e) => `async function ${e}(...a){ try { return (await ${fn}())['${e}'](...a); } catch (err) { toast(t('err')); throw err; } }`).join("\n") + "\n";
});
if (!Object.keys(lvLz).length) throw new Error("videos.html: no encuentro los trozos diferidos");
let lvShell = lvHtml.slice(0, sA) + '\n<script src="/app.js?v=__VER__" defer></script>\n' + lvHtml.slice(sB + 9);
// Los estilos también salen a /app.css?v=<versión> (v16.11): el HTML baja otros ~43 KB y las visitas repetidas los tienen en caché
const cA = lvShell.indexOf("<style>"), cB = lvShell.indexOf("</style>");
if (cA < 0 || cB < cA) throw new Error("videos.html: no encuentro los estilos");
const lvCss = lvShell.slice(cA + 7, cB);
lvShell = lvShell.slice(0, cA) + '<link rel="stylesheet" href="/app.css?v=__VER__">' + lvShell.slice(cB + 8);
// linkedeo (v18 ld): el script principal de app.html sale a /ld.js?v=<versión> con caché de 1 año (el HTML baja ~150 KB y las visitas repetidas no lo vuelven a bajar)
const lA = html.lastIndexOf("\n<script>\n(() => {"), lB = html.lastIndexOf("</script>");
if (lA < 0 || lB < lA) throw new Error("app.html: no encuentro el script principal");
const ldJs = html.slice(lA + 10, lB);
const htmlShell = (html.slice(0, lA) + html.slice(lB + 9)).replace("</head>", '<script src="/ld.js?v=__VER__" defer></script>\n</head>');
if (!js.includes("__LD_JS__")) throw new Error("missing __LD_JS__ placeholder");
if (!js.includes("__HTML__")) throw new Error("missing __HTML__ placeholder");
const png = (name) => {
  const u = new URL(`../assets/${name}`, import.meta.url);
  return JSON.stringify(existsSync(u) ? readFileSync(u).toString("base64") : "");
};
const ver = new Date().toISOString().replace(/\D/g, "").slice(0, 12);
js = js.replace("__HTML__", () => JSON.stringify(htmlShell.replaceAll("__VER__", ver)))
  .replace("__LD_JS__", () => JSON.stringify(ldJs.replaceAll("__VER__", ver)))
  .replace("__LV_HTML__", () => JSON.stringify(lvShell.replaceAll("__VER__", ver)))
  .replace("__LV_JS__", () => JSON.stringify(lvJs.replaceAll("__VER__", ver)))
  .replace("__LV_CSS__", () => JSON.stringify(lvCss))
  .replace("__LV_ADM__", () => JSON.stringify(lvAdm.replaceAll("__VER__", ver)))
  .replace("__LV_LZ__", () => JSON.stringify(Object.fromEntries(Object.entries(lvLz).map(([k, v]) => [k, v.replaceAll("__VER__", ver)]))))
  .replaceAll("__VER__", ver)
  .replace("__OG_PNG__", () => png("og.png"))
  .replace("__OGV_PNG__", () => png("og-videos.png"))
  .replace("__ICON180_PNG__", () => png("apple-touch-icon.png"))
  .replace("__ICON192_PNG__", () => png("icon-192.png"))
  .replace("__ICON512_PNG__", () => png("icon-512.png"))
  .replace("__EBC_JPG__", () => png("ebc.jpg"));
mkdirSync(new URL("../dist/", import.meta.url), { recursive: true });
writeFileSync(new URL("../dist/worker.js", import.meta.url), js);
console.log("dist/worker.js", (js.length / 1024).toFixed(1) + " KB · app " + (lvJs.length / 1024).toFixed(1) + " KB · panel interno aparte " + (lvAdm.length / 1024).toFixed(1) + " KB · diferidos " + Object.entries(lvLz).map(([k, v]) => k + " " + (v.length / 1024).toFixed(1) + " KB").join(", "));
