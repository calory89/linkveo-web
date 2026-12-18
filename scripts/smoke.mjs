// U49: pruebas de humo de los flujos clave contra la web en vivo. Sin dependencias (Node 18+).
// Uso: node scripts/smoke.mjs [https://linkveo.com] [sufijo, p. ej. ci=abc1234]
// No hace clics a /go ni /goh (ensuciarían las estadísticas) ni crea cuentas.
const BASE = (process.argv[2] || "https://linkveo.com").replace(/\/$/, "");
const SUF = process.argv[3] || "";
const UA = { mob: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile linkveo-smoke", desk: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130 linkveo-smoke" };
const HOTEL = "n1000703590";
// [ruta, estado esperado, textos que deben aparecer (todos), opciones]
const T = [
  ["/", 200, ["linkveo", "app.js?v="]],
  ["/en/", 200, ["hreflang=\"de\""]],
  ["/mapa", 200, ["maplibre"]],
  [`/hotel/${HOTEL}`, 200, ["\"@type\":\"FAQPage\"", "Preguntas frecuentes", "BreadcrumbList"]],
  [`/en/hotel/${HOTEL}`, 200, ["\"@type\":\"FAQPage\"", "FAQ"]],
  ["/hotel/n0", 404, []],
  ["/sitios/malaga", 200, ["hreflang=\"fr\""]],
  ["/sitios/malaga/hoteles", 200, ["<h1>"]],
  ["/sitios/oporto/barrio/ribeira", 200, ["Ribeira", "ItemList"]],
  ["/numeros", 200, ["sitios en el mapa"]],
  ["/en/numeros", 200, ["places on the map"]],
  ["/prensa", 200, ["<article>", "hola@linkveo.com"]],
  ["/cambios", 200, ["Novedades de Linkveo"]],
  ["/cuanto-se-gana", 200, ["Lo que no te vamos a prometer", "<table>"]],
  ["/en/cuanto-se-gana", 200, ["What we will not promise"]],
  ["/transparencia", 200, ["Transparencia", "<table>"]],
  ["/estado", 200, []],
  ["/gana", 200, ["hreflang=\"de\""]],
  ["/de/", 200, ["lang=\"de\"", "Karte öffnen"]],
  ["/pt/", 200, ["lang=\"pt\"", "Abrir o mapa", "hreflang=\"pt\""]],
  ["/it/", 200, ["lang=\"it\"", "Apri la mappa", "hreflang=\"it\""]],
  ["/graba-y-gana/mexico", 200, ["Graba sitios de México", "2 %"]],
  ["/inversores", 200, ["noindex", "Métricas en directo", "sitios con vídeo verificado", "sitios en el mapa", "hola@linkveo.com"]],
  ["/fr/villes/londres", 200, ["lang=\"fr\"", "<ol>"]],
  ["/de/staedte/no-existe", 404, []],
  ["/v/abc12345", 404, []],
  ["/sitemap.xml", 200, ["/barrio/", "linkveo.com/de/staedte/", "/numeros"]],
  ["/robots.txt", 200, ["Sitemap:"]],
  ["/manifest.webmanifest", 200, ["shortcuts"]],
  ["/api/lv/uptime", 200, [], { json: (j) => j.d1 && j.d7 && j.d30 && Array.isArray(j.incidents) }],
  ["/api/lv/stats", 200, [], { json: (j) => typeof j.sitesV === "number" && j.sitesV >= 0 }],
  ["/api/lv/status", 200, ["\"ok\":true"], { json: (j) => j.ok === true && j.db === true && j.r2 === true }],
  ["/api/lv/press?lang=es", 200, [], { json: (j) => Array.isArray(j.notes) && j.notes.length >= 2 && j.stats.places > 1000 }],
  ["/api/lv/numbers?lang=en", 200, [], { json: (j) => Array.isArray(j.rows) && j.rows.some((r) => r.k === "places" && r.n > 1000) }],
  ["/api/lv/earnings", 200, [], { json: (j) => j.share === 0.02 && Array.isArray(j.examples) && j.examples.length === 4 && (j.bookings > 0 || j.avg === null) }],
  ["/api/lv/transparency?lang=es", 200, [], { json: (j) => Array.isArray(j.months) && j.months.length === 2 && j.months[0].rows.length === 7 }],
  ["/api/lv/changes", 200, [], { json: (j) => Array.isArray(j.changes) && j.changes.length > 0 }],
  ["/api/lv/qs?q=malaga", 200, []],
  ["/api/lv/admin/video", 403, [], { method: "POST", body: "{}" }],
  ["/api/lv/admin/hybrid", 403, [], { method: "POST", body: "{\"on\":true}" }],
];
let fail = 0;
const go = async ([p, st, texts, o = {}], ua) => {
  const u = (p.startsWith("http") ? p : BASE + p) + (SUF ? (p.includes("?") ? "&" : "?") + SUF : "");
  let r, b = "";
  try { r = await fetch(u, { method: o.method || "GET", body: o.body, headers: { "user-agent": UA[ua], ...(o.body ? { "content-type": "application/json" } : {}) }, redirect: "manual" }); b = await r.text(); }
  catch (e) { console.log(`FALLO ${ua} ${p}: ${e.message}`); fail++; return; }
  const errs = [];
  if (r.status !== st) errs.push(`estado ${r.status} (esperado ${st})`);
  for (const t of texts) if (!b.includes(t)) errs.push(`falta "${t}"`);
  if (o.json) { try { if (!o.json(JSON.parse(b))) errs.push("JSON no cumple"); } catch { errs.push("no es JSON"); } }
  console.log(`${errs.length ? "FALLO" : "ok   "} ${ua} ${r.status} ${p}${errs.length ? "  <- " + errs.join("; ") : ""}`);
  if (errs.length) fail++;
};
// T49-T50: Linkedeo también se comprueba en cada despliegue (portada, explorar, API, estado, service worker, sitemap)
const LD = "https://linkedeo.com";
T.push([LD + "/", 200, ["ld.js?v=", "hreflang"]], [LD + "/explorar", 200, ["ld.js?v="]], [LD + "/api/explore?lang=es&sort=top", 200, [], { json: (j) => Array.isArray(j.items) }],
  [LD + "/healthz", 200, [], { json: (j) => j.ok === true && j.app === "linkedeo" }], [LD + "/sw.js", 200, ["ld-v1"]], [LD + "/sitemap.xml", 200, ["<urlset"]], [LD + "/api/topics?lang=es", 200, [], { json: (j) => typeof j === "object" }]);
for (const t of T) for (const ua of ["mob", "desk"]) await go(t, ua);
console.log(fail ? `\n${fail} comprobaciones fallidas` : "\nTodo bien");
process.exit(fail ? 1 : 0);

