// U91: prueba de extremo a extremo del flujo principal, sin tocar producción.
// Arranca el Worker compilado (dist/worker.js) en memoria con una D1 de verdad (SQLite de Node, con schema.sql)
// y un R2 falso en memoria. Sin PROXY_SECRET, así que no sale ningún email. No llama a linkveo.com.
// Flujo: alta de usuario -> se hace creador (mayor de edad + acepta términos) -> sube un vídeo grabado junto al sitio
// -> sale en moderación (admin) -> moderación lo oculta (no se ve) -> lo aprueba (se ve en la ficha y en /v/<id>).
// Al final: simulacro de copia de seguridad y restauración en una base vacía (U92).
// Uso: npm run build && npm run e2e   (Node 22.5 o superior, por node:sqlite)
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const ROOT = new URL("..", import.meta.url).pathname;
const worker = (await import(ROOT + "dist/worker.js")).default;

// --- D1 en memoria (lo justo de la API de D1 que usa el Worker) ---
const db = new DatabaseSync(":memory:");
for (const st of readFileSync(ROOT + "schema.sql", "utf8").split(/;\s*\n/)) { const s = st.trim(); if (!s || s.startsWith("--") && !s.includes("\n")) continue; try { db.exec(s); } catch {} }
const norm = (v) => (v === undefined ? null : typeof v === "boolean" ? (v ? 1 : 0) : v);
class Stmt {
  constructor(sql, args = []) { this.sql = sql; this.args = args; }
  bind(...a) { return new Stmt(this.sql, a.map(norm)); }
  _p() { return db.prepare(this.sql); }
  async first(col) { const r = this._p().get(...this.args); if (r === undefined) return null; const o = { ...r }; return col ? o[col] : o; }
  async all() { return { results: this._p().all(...this.args).map((r) => ({ ...r })), success: true }; }
  async run() { const r = this._p().run(...this.args); return { success: true, meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } }; }
  async raw() { return this._p().all(...this.args).map((r) => Object.values(r)); }
}
const DB = { prepare: (sql) => new Stmt(sql), batch: async (sts) => { const out = []; for (const s of sts) out.push(await s.run()); return out; }, exec: async (sql) => { db.exec(sql); return { count: 1 }; } };

// --- R2 en memoria ---
const store = new Map();
const obj = (key, v) => ({ key, size: v.buf.length, httpMetadata: v.meta || {}, body: new Response(v.buf).body, arrayBuffer: async () => v.buf.buffer.slice(v.buf.byteOffset, v.buf.byteOffset + v.buf.length), text: async () => v.buf.toString(), writeHttpMetadata(h) { if (v.meta && v.meta.contentType) h.set("content-type", v.meta.contentType); }, httpEtag: '"e2e"' });
const VIDEOS = {
  put: async (key, body, o = {}) => { const buf = Buffer.from(body instanceof ReadableStream ? await new Response(body).arrayBuffer() : typeof body === "string" ? Buffer.from(body) : body); store.set(key, { buf, meta: o.httpMetadata }); return { key }; },
  get: async (key) => (store.has(key) ? obj(key, store.get(key)) : null),
  head: async (key) => (store.has(key) ? obj(key, store.get(key)) : null),
  delete: async (key) => { store.delete(key); },
  list: async () => ({ objects: [...store.keys()].map((key) => ({ key })), truncated: false }),
};

const ADMIN_KEY = "e2e-admin-key-0123456789";
const env = { DB, VIDEOS, ADMIN_KEY, IP_SALT: "e2e" };
const waits = [];
const ctx = { waitUntil: (p) => waits.push(Promise.resolve(p).catch(() => {})), passThroughOnException() {} };
// nada de red: lo que el Worker intente pedir fuera (OSM, IndexNow, emails) se responde vacío
globalThis.fetch = async () => new Response("{}", { status: 200, headers: { "content-type": "application/json" } });

const BASE = "https://linkveo.test";
const call = async (path, { method = "GET", body, headers = {}, device, admin } = {}) => {
  const h = new Headers(headers);
  if (device) h.set("cookie", "lv_d=" + device);
  if (admin) h.set("x-admin-key", ADMIN_KEY);
  h.set("cf-connecting-ip", "10.0.0.1");
  h.set("user-agent", "Mozilla/5.0 (e2e)");
  if (body && !(body instanceof Uint8Array) && typeof body !== "string") { h.set("content-type", "application/json"); body = JSON.stringify(body); }
  if (body instanceof Uint8Array) h.set("content-length", String(body.length));
  const r = await worker.fetch(new Request(BASE + path, { method, body, headers: h }), env, ctx);
  await Promise.all(waits.splice(0));
  const txt = await r.text(); let json = null; try { json = JSON.parse(txt); } catch {}
  return { status: r.status, txt, json };
};

let fails = 0, n = 0;
const check = (ok, what, extra = "") => { n++; if (!ok) fails++; console.log(`${ok ? "ok   " : "FALLO"} ${what}${!ok && extra ? "  <- " + extra : ""}`); return ok; };

// sitio de prueba
const HID = "n999000111", LAT = 36.7213, LNG = -4.4214;
db.prepare("INSERT OR REPLACE INTO lv_hotels (id, name, lat, lng, kind, stars, city, country, web, tile, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)").run(HID, "Hotel Prueba E2E", LAT, LNG, "hotel", 3, "Málaga", "ES", "", "e2e", new Date().toISOString());
try { db.prepare("UPDATE lv_hotels SET cat = 'hotel', src = 's' WHERE id = ?").run(HID); } catch {}

const DEV = "e2edevice0000000000000001";
// 1) alta
const su = await call("/api/signup", { method: "POST", device: DEV, body: { handle: "e2etester", name: "E2E", email: "e2e@example.com", lang: "es" } });
check(su.status === 200 && su.json && su.json.ok, "alta de usuario (/api/signup)", su.status + " " + su.txt.slice(0, 120));
// 2) creador: mayor de edad y acepta términos
const cr = await call("/api/lv/creator", { method: "POST", device: DEV, body: { adult: true, agree: true, payout: "paypal:e2e@example.com" } });
check(cr.status === 200 && cr.json && cr.json.creator && cr.json.creator.agreed, "se hace creador (/api/lv/creator)", cr.status + " " + cr.txt.slice(0, 120));
// 3a) subir lejos del sitio: debe rechazarse
const vid = new Uint8Array(4096).map((_, i) => (i * 31) & 255);
const far = await call(`/api/lv/upload?hotel=${HID}&lat=${LAT + 0.05}&lng=${LNG}&acc=10&rec=${Date.now()}&dur=20`, { method: "PUT", device: DEV, body: vid, headers: { "content-type": "video/mp4" } });
check(far.status === 403 && far.json && far.json.error === "far", "subida lejos del sitio se rechaza (GPS)", far.status + " " + far.txt.slice(0, 120));
// 3b) subir junto al sitio
const up = await call(`/api/lv/upload?hotel=${HID}&lat=${LAT + 0.0003}&lng=${LNG}&acc=12&rec=${Date.now()}&dur=20&zones=room,lobby`, { method: "PUT", device: DEV, body: vid, headers: { "content-type": "video/mp4" } });
const VID = up.json && up.json.id;
check(up.status === 200 && VID && up.json.verified, "subida verificada junto al sitio (/api/lv/upload)", up.status + " " + up.txt.slice(0, 160));
check(VID && [...store.keys()].some((k) => k.includes(VID)), "el archivo está en el almacenamiento (R2 en memoria)");
// 4) moderación: lo ve el admin; sin clave no
const noAdm = await call("/api/lv/admin/videos");
check(noAdm.status === 401 || noAdm.status === 403, "moderación cerrada sin clave de admin", String(noAdm.status));
const mod = await call("/api/lv/admin/videos", { admin: true });
check(mod.status === 200 && mod.json && (mod.json.videos || []).some((v) => v.id === VID), "el vídeo sale en moderación", mod.status + " " + mod.txt.slice(0, 160));
// 5) ocultar -> no se ve
const hide = await call("/api/lv/admin/video", { method: "POST", admin: true, body: { id: VID, status: "hidden" } });
check(hide.status === 200, "moderación lo oculta", hide.status + " " + hide.txt.slice(0, 120));
const pubH = await call(`/v/${VID}`);
check(pubH.status === 404 && !pubH.txt.includes("Hotel Prueba E2E"), "oculto: /v/<id> da 404", String(pubH.status));
// 6) aprobar -> se ve
const ok = await call("/api/lv/admin/video", { method: "POST", admin: true, body: { id: VID, status: "live" } });
check(ok.status === 200, "moderación lo aprueba", ok.status + " " + ok.txt.slice(0, 120));
const row = db.prepare("SELECT status, verified FROM lv_videos WHERE id = ?").get(VID) || {};
check(row.status === "live" && row.verified === 1, "en la base: live y verificado", JSON.stringify(row));
const pubV = await call(`/v/${VID}`);
check(pubV.status === 200 && pubV.txt.includes("Hotel Prueba E2E"), "se ve en /v/<id>", pubV.status + " " + pubV.txt.slice(0, 80));
const ficha = await call(`/hotel/${HID}`);
check(ficha.status === 200 && ficha.txt.includes("Hotel Prueba E2E"), "la ficha /hotel/<id> responde con el sitio", String(ficha.status));
const st = await call("/api/lv/stats");
check(st.json && st.json.videos === 1 && st.json.sitesV === 1, "estadísticas: 1 vídeo y 1 sitio con vídeo verificado", st.txt.slice(0, 160));

// U93: antifraude. Salto imposible de GPS -> a revisión con señal; clics repetidos del mismo dispositivo cuentan una vez.
{
  const HID2 = "n999000222", LAT2 = 40.4168, LNG2 = -3.7038; // Madrid, ~420 km de Málaga
  db.prepare("INSERT OR REPLACE INTO lv_hotels (id, name, lat, lng, kind, stars, city, country, web, tile, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)").run(HID2, "Hotel Salto E2E", LAT2, LNG2, "hotel", 3, "Madrid", "ES", "", "e2e", new Date().toISOString());
  try { db.prepare("UPDATE lv_hotels SET cat = 'hotel', src = 's' WHERE id = ?").run(HID2); } catch {}
  const vid2 = new Uint8Array(4096).map((_, i) => (i * 17 + 3) & 255);
  const j = await call(`/api/lv/upload?hotel=${HID2}&lat=${LAT2 + 0.0002}&lng=${LNG2}&acc=10&rec=${Date.now()}&dur=20`, { method: "PUT", device: DEV, body: vid2, headers: { "content-type": "video/mp4" } });
  const VID2 = j.json && j.json.id, st2 = VID2 && db.prepare("SELECT status FROM lv_videos WHERE id = ?").get(VID2);
  check(j.status === 200 && st2 && st2.status === "review", "salto imposible de GPS (Málaga -> Madrid en minutos): el vídeo queda en revisión", j.status + " " + JSON.stringify(st2));
  const mod2 = await call("/api/lv/admin/videos", { admin: true }), mv = mod2.json && (mod2.json.videos || []).find((v) => v.id === VID2);
  check(mv && Array.isArray(mv.gps) && mv.gps.some((g) => g.t === "jump" && g.kmh > 300), "la moderación ve la señal de salto (km y km/h)", JSON.stringify(mv && mv.gps));
  const DEVC = "e2eclicker00000000000000001";
  for (let i = 0; i < 3; i++) await call(`/go/${VID}`, { device: DEVC });
  let nc = -1; try { nc = db.prepare("SELECT COUNT(*) n FROM lv_clicks WHERE video_id = ? AND device = ?").get(VID, DEVC).n; } catch {}
  check(nc === 1, "3 clics seguidos del mismo dispositivo en /go cuentan 1 en lv_clicks", String(nc));
}

// U94: historial de disponibilidad: sin muestras dice que no hay; tras una muestra (la tarea horaria) sale 1 y al 100 %
{
  const u0 = await call("/api/lv/uptime");
  check(u0.status === 200 && u0.json && u0.json.since === null && u0.json.d1.n === 0 && u0.json.d1.pct === null, "estado: sin muestras no inventa disponibilidad", u0.txt.slice(0, 160));
  await call("/api/lv/admin/run?task=uptime", { admin: true });
  const u1 = await call("/api/lv/uptime");
  check(u1.json && u1.json.d1.n === 1 && u1.json.d1.pct === 100 && u1.json.incidents.length === 0, "estado: tras la muestra horaria, 1 muestra al 100 % y sin incidencias", u1.txt.slice(0, 160));
}

// U95: email "un sitio cerca no tiene vídeo". Apagado: no envía nada aunque haya PROXY_SECRET; la vista previa propone el sitio sin vídeo más cercano.
{
  const HID3 = "n999000333";
  db.prepare("INSERT OR REPLACE INTO lv_hotels (id, name, lat, lng, kind, stars, city, country, web, tile, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)").run(HID3, "Museo Cercano E2E", LAT + 0.0025, LNG, "museum", null, "Málaga", "ES", "", "e2e", new Date().toISOString());
  try { db.prepare("UPDATE lv_hotels SET cat = 'museum', src = 's' WHERE id = ?").run(HID3); } catch {}
  db.prepare("UPDATE users SET email_verified = 1").run();
  db.prepare("UPDATE lv_videos SET created_at = ?").run(new Date(Date.now() - 30 * 864e5).toISOString());
  const realFetch = globalThis.fetch; let mails = 0;
  globalThis.fetch = async (u, o) => { if (String(u).includes("linkveo-email")) mails++; return realFetch(u, o); };
  env.PROXY_SECRET = "e2e-only";
  const run = await call("/api/lv/admin/run?task=near", { admin: true });
  check(mails === 0 && run.status === 200 && /off/.test(run.txt), "email de sitio cercano: apagado no envía nada", `mails=${mails} ${run.txt.slice(0, 80)}`);
  const pv = await call("/api/lv/admin/near", { admin: true });
  const it = pv.json && (pv.json.preview || [])[0];
  check(pv.json && pv.json.on === false && pv.json.total === 1 && it && it.place.id === HID3 && it.place.m < 400 && /Museo Cercano E2E/.test(it.subj), "vista previa: propone el sitio sin vídeo más cercano (y no lo envía)", pv.txt.slice(0, 200));
  check(mails === 0, "tras la vista previa siguen 0 emails enviados", String(mails));
  const bad = await call("/api/lv/admin/near", { method: "POST", admin: true, body: { on: true, confirm: 99 } });
  const onr = await call("/api/lv/admin/near", { method: "POST", admin: true, body: { on: true, confirm: 1 } });
  await call("/api/lv/admin/run?task=near", { admin: true });
  const again = mails; await call("/api/lv/admin/run?task=near", { admin: true });
  check(bad.status === 409 && onr.json && onr.json.on === true && again === 1 && mails === 1, "encendido con confirmación: envía 1 y no repite a la misma persona", `bad=${bad.status} sent=${again} after=${mails}`);
  await call("/api/lv/admin/near", { method: "POST", admin: true, body: { on: false } });
  delete env.PROXY_SECRET; globalThis.fetch = realFetch;
}

// U96: avisos push. Sin claves VAPID: botón oculto, suscribirse no guarda nada y aprobar no envía. Con claves de prueba: 1 aviso firmado (ES256) y texto en /push/last.
{
  const PUSH = "https://fcm.googleapis.com/fcm/send/e2e-endpoint-0001";
  const realFetch = globalThis.fetch; const pushes = [];
  globalThis.fetch = async (u, o) => { if (String(u).startsWith("https://fcm.googleapis.com/")) { pushes.push({ u: String(u), h: new Headers((o || {}).headers) }); return new Response("", { status: 201 }); } return realFetch(u, o); };
  const g0 = await call("/api/lv/push", { device: DEV });
  const s0 = await call("/api/lv/push", { method: "POST", device: DEV, body: { endpoint: PUSH } });
  await call("/api/lv/admin/video", { method: "POST", admin: true, body: { id: VID, status: "live" } });
  let rows0 = 0; try { rows0 = db.prepare("SELECT COUNT(*) n FROM lv_push").get().n; } catch {}
  check(g0.json && g0.json.on === false && g0.json.key === null && s0.json && s0.json.off === true && rows0 === 0 && pushes.length === 0, "push sin claves VAPID: apagado, no guarda suscripción y aprobar no envía", `${g0.txt.slice(0, 60)} ${s0.txt.slice(0, 60)} rows=${rows0} push=${pushes.length}`);
  const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const jw = await crypto.subtle.exportKey("jwk", kp.privateKey); const rawPub = new Uint8Array(await crypto.subtle.exportKey("raw", kp.publicKey));
  env.VAPID_PUBLIC = Buffer.from(rawPub).toString("base64url"); env.VAPID_PRIVATE = jw.d;
  const bad = await call("/api/lv/push", { method: "POST", device: DEV, body: { endpoint: "https://evil.example.com/x/12345678" } });
  const s1 = await call("/api/lv/push", { method: "POST", device: DEV, body: { endpoint: PUSH } });
  await call("/api/lv/admin/video", { method: "POST", admin: true, body: { id: VID, status: "live" } });
  const auth = pushes[0] ? pushes[0].h.get("authorization") || "" : "";
  const jwt = (auth.match(/t=([^,\s]+)/) || [])[1] || ""; const [h64, p64, s64] = jwt.split(".");
  let sigOk = false; try { sigOk = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, kp.publicKey, Buffer.from(s64, "base64url"), new TextEncoder().encode(h64 + "." + p64)); } catch {}
  const last = await call("/api/lv/push/last", { device: DEV });
  check(bad.status === 400 && s1.json && s1.json.ok && pushes.length === 1 && sigOk && /k=/.test(auth) && last.json && /publicado|live/.test(last.json.t || "") && last.json.u === "/v/" + VID, "push con claves de prueba: solo servicios push reales, 1 aviso firmado y su texto", `bad=${bad.status} push=${pushes.length} sig=${sigOk} ${last.txt.slice(0, 80)}`);
  delete env.VAPID_PUBLIC; delete env.VAPID_PRIVATE; globalThis.fetch = realFetch;
}

// U97: resumen mensual del creador. Apagado no envía; la vista previa trae las cifras reales del mes (comparadas con la base) y no muestra lo que es 0.
{
  const uid = (db.prepare("SELECT id FROM users WHERE handle = 'e2etester'").get() || {}).id;
  const ym = (db.prepare("SELECT substr(created_at, 1, 7) m FROM lv_videos WHERE id = ?").get(VID) || {}).m;
  const exp = db.prepare("SELECT COUNT(*) n, COUNT(DISTINCT hotel_id) s FROM lv_videos WHERE user_id = ? AND status = 'live' AND substr(created_at, 1, 7) = ?").get(uid, ym);
  const realFetch = globalThis.fetch; let mails = 0;
  globalThis.fetch = async (u, o) => { if (String(u).includes("linkveo-email")) mails++; return realFetch(u, o); };
  env.PROXY_SECRET = "e2e-only";
  const run = await call("/api/lv/admin/run?task=monthly&m=" + ym, { admin: true });
  const pv = await call("/api/lv/admin/monthly?m=" + ym, { admin: true });
  const it = pv.json && (pv.json.preview || [])[0];
  check(mails === 0 && /off/.test(run.txt) && pv.json && pv.json.on === false && pv.json.month === ym && it && it.stats.vids === exp.n && it.stats.sites === exp.s && it.stats.books === 0 && !/reservas|bookings/.test(it.html) && /#conq/.test(it.html), "resumen mensual: apagado no envía; vista previa con las cifras reales del mes y sin ceros", `mails=${mails} exp=${JSON.stringify(exp)} ${pv.txt.slice(0, 220)}`);
  const bad = await call("/api/lv/admin/monthly?m=" + ym, { method: "POST", admin: true, body: { on: true, confirm: 99 } });
  const onr = await call("/api/lv/admin/monthly?m=" + ym, { method: "POST", admin: true, body: { on: true, confirm: pv.json ? pv.json.total : -1 } });
  await call("/api/lv/admin/run?task=monthly&m=" + ym, { admin: true }); const once = mails;
  await call("/api/lv/admin/run?task=monthly&m=" + ym, { admin: true });
  check(bad.status === 409 && onr.json && onr.json.on === true && once === pv.json.total && once >= 1 && mails === once, "resumen mensual encendido con confirmación: una vez por persona y mes", `bad=${bad.status} once=${once} after=${mails}`);
  await call("/api/lv/admin/monthly", { method: "POST", admin: true, body: { on: false } });
  delete env.PROXY_SECRET; globalThis.fetch = realFetch;
}

// U98: reto del finde. Solo cuentan vídeos verificados, primeros de su sitio, dentro del finde y de la ciudad pedida.
{
  const uid = (db.prepare("SELECT id FROM users WHERE handle = 'e2etester'").get() || {}).id;
  const w0 = await call("/api/lv/weekend?city=" + encodeURIComponent("Málaga"));
  const from = w0.json && w0.json.from, inW = new Date(Date.parse(from) + 3600e3).toISOString(), outW = new Date(Date.parse(from) - 3600e3).toISOString();
  const H = ["n999000801", "n999000802", "n999000803", "n999000804", "n999000805"];
  H.forEach((h, i) => db.prepare("INSERT OR REPLACE INTO lv_hotels (id, name, lat, lng, kind, stars, city, country, web, tile, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)").run(h, "Reto E2E " + i, LAT + 0.01 * i, LNG, "hotel", null, i === 4 ? "Sevilla" : "Málaga", "ES", "", "e2e", new Date().toISOString()));
  const add = (id, h, at, verified, first) => db.prepare("INSERT OR REPLACE INTO lv_videos (id, user_id, hotel_id, r2_key, created_at, status, verified, first) VALUES (?, ?, ?, ?, ?, 'live', ?, ?)").run(id, uid, h, "e2e/" + id, at, verified, first);
  add("wk1", H[0], inW, 1, 1); add("wk2", H[1], inW, 1, 1); add("wk3", H[2], outW, 1, 1); add("wk4", H[3], inW, 0, 1); add("wk5", H[4], inW, 1, 1);
  const w1 = await call("/api/lv/weekend?city=" + encodeURIComponent("Málaga"));
  const me1 = w1.json && (w1.json.rank || []).find((r) => r.handle === "e2etester");
  const sev = await call("/api/lv/weekend?city=Sevilla"); const me2 = sev.json && (sev.json.rank || []).find((r) => r.handle === "e2etester");
  check(w0.status === 200 && w0.json.goal === 3 && me1 && me1.firsts === 2 && me1.done === false && me2 && me2.firsts === 1, "reto del finde: cuenta solo vídeos verificados, primeros, del finde y de la ciudad", `mal=${JSON.stringify(me1)} sev=${JSON.stringify(me2)}`);
  ["wk1", "wk2", "wk3", "wk4", "wk5"].forEach((id) => db.prepare("UPDATE lv_videos SET status = 'hidden' WHERE id = ?").run(id));
}

// U99: si la base de datos falla al construir una ficha, 503 (no la portada genérica con 200); /en/ con título en inglés; sitemap sin URLs /en/ rotas
{
  const real = env.DB.prepare.bind(env.DB);
  env.DB.prepare = (sql) => { if (/lv_hotels/.test(sql)) throw new Error("db busy"); return real(sql); };
  const hp = await call("/hotel/" + HID);
  env.DB.prepare = real;
  const en = await call("/en/");
  const sm = await call("/sitemap.xml");
  check(hp.status === 503 && en.status === 200 && /<title>Linkveo · Film places/.test(en.txt) && !/linkveo\.com\/en\/(graba-y-gana|en)\//.test(sm.txt), "ficha con la base caída da 503; /en/ con título en inglés; sitemap sin /en/ rotas", `hotel=${hp.status} en=${(en.txt.match(/<title>[^<]*/) || [""])[0]} sm=${sm.status}`);
}

// U92: simulacro de copia de seguridad y restauración (solo en memoria; nunca contra producción)
// 1) copia como la del cron diario (lvBackup) al R2 falso, 2) se baja a una carpeta temporal, 3) scripts/d1-restore.mjs la pasa a SQL,
// 4) se carga en una D1 nueva y vacía (schema.sql) y 5) se comparan filas por tabla y el vídeo de la prueba.
{
  const { mkdtempSync, writeFileSync, rmSync } = await import("node:fs");
  const { execFileSync } = await import("node:child_process");
  const { tmpdir } = await import("node:os");
  const bk = await call("/api/lv/admin/run?task=backup", { admin: true });
  const man = bk.json && (bk.json.r || bk.json.result || bk.json);
  const keys = [...store.keys()].filter((k) => k.startsWith("backup/") && k.endsWith(".json"));
  check(bk.status === 200 && keys.some((k) => k.endsWith("/lv_videos.json")) && keys.some((k) => k.endsWith("/manifest.json")), "copia de seguridad escrita en R2 (tablas + manifest)", bk.status + " " + bk.txt.slice(0, 160));
  const mf = keys.find((k) => k.endsWith("/manifest.json")), mj = mf ? JSON.parse(store.get(mf).buf.toString()) : {};
  check(mj.ok === true, "el manifest de la copia dice ok (cada tabla leída de vuelta y contada)", JSON.stringify(mj.bad || man).slice(0, 160));
  const dir = mkdtempSync(tmpdir() + "/lv-bk-");
  for (const k of keys) if (!k.endsWith("/manifest.json")) writeFileSync(dir + "/" + k.split("/").pop(), store.get(k).buf);
  let sql = "";
  try { sql = execFileSync(process.execPath, [ROOT + "scripts/d1-restore.mjs", dir], { encoding: "utf8", maxBuffer: 64 << 20, stdio: ["ignore", "pipe", "ignore"] }); } catch (e) { sql = ""; }
  rmSync(dir, { recursive: true, force: true });
  const db2 = new DatabaseSync(":memory:");
  for (const st of readFileSync(ROOT + "schema.sql", "utf8").split(/;\s*\n/)) { const s2 = st.trim(); if (!s2) continue; try { db2.exec(s2); } catch {} }
  let loadErr = ""; try { db2.exec(sql); } catch (e) { loadErr = String(e.message || e).slice(0, 160); }
  check(sql.length > 0 && !loadErr, "la copia se convierte en SQL y se carga en una base vacía", loadErr || "sin SQL");
  const tabs = Object.entries(mj.tables || {}).filter(([, v]) => typeof v.rows === "number" && v.rows > 0);
  const diff = tabs.filter(([t, v]) => { try { return db2.prepare(`SELECT COUNT(*) n FROM "${t}"`).get().n !== v.rows; } catch { return true; } }).map(([t]) => t);
  check(tabs.length >= 3 && !diff.length, `restauración: mismas filas en ${tabs.length} tablas con datos`, "distintas: " + diff.join(","));
  const r2row = db2.prepare("SELECT status, verified, hotel_id FROM lv_videos WHERE id = ?").get(VID) || {};
  check(r2row.status === "live" && r2row.verified === 1 && r2row.hotel_id === HID, "el vídeo de la prueba vuelve igual tras restaurar", JSON.stringify(r2row));
}

console.log(fails ? `\n${fails} de ${n} comprobaciones fallidas` : `\nE2E: ${n} comprobaciones bien`);
process.exit(fails ? 1 : 0);
