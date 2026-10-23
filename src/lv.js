
// ===================================================================
// Linkveo Vídeos (v8): graba hoteles, gana comisión por cada reserva.
// App en "/" (src/videos.html). El resumidor de YouTube vive en /youtube.
//   GET  /api/lv/me                 usuario, si es creador (18+) y ubicación aproximada (Cloudflare)
//   GET  /api/lv/hotels?bbox=s,w,n,e hoteles de OpenStreetMap (caché por cuadrícula de 0,1°) + nº de vídeos
//   GET  /api/lv/hotels?withvideo=1 hoteles con vídeo en todo el mundo
//   GET  /api/lv/hotel/:id          ficha + vídeos
//   GET  /api/lv/search?q=          buscar ciudad (Nominatim, con caché)
//   PUT  /api/lv/upload?...         sube el vídeo a R2 (verificado por GPS, < 150 m del hotel)
//   PUT  /api/lv/thumb/:id          miniatura JPEG del vídeo
//   POST /api/lv/view/:id           vista (1 por dispositivo y día)
//   GET  /api/lv/feed               últimos vídeos
//   GET  /api/lv/top                ranking de creadores
//   GET  /api/lv/panel              panel del creador
//   POST /api/lv/creator            18+, condiciones y datos de cobro
//   GET  /api/lv/c/:handle          vídeos de un creador
//   POST /api/lv/lead               formulario de hoteles
//   GET  /api/lv/stats              cifras reales
//   admin: GET /api/lv/admin/videos, POST /api/lv/admin/video, POST /api/lv/admin/booking
//   GET  /media/<key>               vídeo/miniatura desde R2 (con Range para Safari)
//   GET  /go/:videoId               clic a Booking (CJ) atribuido al vídeo
// ===================================================================

const LV_HTML = __LV_HTML__;
const LV_PATHS = /^\/(?:$|mapa\/?$|explorar-hoteles\/?$|viajeros\/?$|negocios\/?$|creadores\/?$|panel\/?$|moderar\/?$|condiciones\/?$|hotel\/[nwr]\d{1,14}\/?$|grabar\/[nwr]\d{1,14}\/?$|c\/[A-Za-z0-9_.]{3,20}\/?$|v\/[A-Za-z0-9]{8,14}\/?$)/;
const LV_CJ = { pid: "101900924", aid: "17288959" }; // CJ · Booking.com hoteles
const LV_MAX_DIST = 150;      // metros al hotel para que cuente
const LV_MAX_BYTES = 95e6;    // ~60 s a 2,5 Mbps cabe de sobra
const LV_SHARE = 0.02;        // comisión del creador: 2 % del importe de la reserva
const OVERPASS = ["https://overpass.openstreetmap.fr/api/interpreter", "https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter"];
const UA = "linkveo.com (hola@linkveo.com)";

function lvIsPath(p) { return LV_PATHS.test(p); }

function lvBooking(name, city, sid) {
  const q = [name, city].filter(Boolean).join(", ");
  const u = "https://www.booking.com/searchresults.html?ss=" + encodeURIComponent(q);
  return `https://www.kqzyfj.com/click-${LV_CJ.pid}-${LV_CJ.aid}?sid=${encodeURIComponent(sid)}&url=${encodeURIComponent(u)}`;
}

function haversine(a, b, c, d) {
  const R = 6371e3, r = Math.PI / 180;
  const x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

const tileOf = (lat, lng) => Math.floor(lat * 10) + "_" + Math.floor(lng * 10);

// Pregunta a todos los espejos de Overpass a la vez y se queda con la primera respuesta buena
async function overpass(q, diag) {
  const one = async (u) => {
    const t0 = Date.now();
    const r = await fetch(u, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded", "user-agent": UA, accept: "application/json" }, body: "data=" + encodeURIComponent(q), signal: AbortSignal.timeout(28000) });
    if (!r.ok) throw new Error(u.split("/")[2] + " " + r.status + " " + (Date.now() - t0) + "ms");
    const j = await r.json();
    if (!j || !j.elements) throw new Error(u.split("/")[2] + " badjson");
    if (diag) diag.push(u.split("/")[2] + " ok " + (Date.now() - t0) + "ms");
    return j;
  };
  const ps = OVERPASS.map((u) => one(u).catch((e) => { if (diag) diag.push(String(e.message || e)); throw e; }));
  try { return await Promise.any(ps); }
  catch (e) { throw new Error("overpass " + (e.errors || [e]).map((x) => String(x.message || x)).join(" | ")); }
}

const KINDS = "hotel|hostel|guest_house|motel|apartment";
function hotelRow(e) {
  const t = e.tags || {};
  if (!t.name) return null;
  const lat = e.lat != null ? e.lat : e.center && e.center.lat, lng = e.lon != null ? e.lon : e.center && e.center.lon;
  if (lat == null || lng == null) return null;
  return { id: e.type[0] + e.id, name: String(t.name).slice(0, 120), lat, lng, kind: t.tourism || "hotel", stars: parseFloat(t.stars) || null,
    city: (t["addr:city"] || t["addr:town"] || t["addr:village"] || "").slice(0, 80), country: (t["addr:country"] || "").slice(0, 3), web: (t.website || t["contact:website"] || "").slice(0, 200) };
}
function insHotel(env, h, tile, now) {
  return env.DB.prepare("INSERT INTO lv_hotels (id, name, lat, lng, kind, stars, city, country, web, tile, updated_at, src) VALUES (?,?,?,?,?,?,?,?,?,?,?,'s') ON CONFLICT(id) DO UPDATE SET src='s', name=excluded.name, lat=excluded.lat, lng=excluded.lng, kind=excluded.kind, stars=excluded.stars, city=CASE WHEN excluded.city != '' THEN excluded.city ELSE lv_hotels.city END, web=excluded.web, tile=excluded.tile, updated_at=excluded.updated_at")
    .bind(h.id, h.name, h.lat, h.lng, h.kind, h.stars, h.city, h.country, h.web, tile, now);
}

// Cuadrículas de 0,1° que faltan en la caché para esta zona
async function missingTiles(env, s, w, n, e) {
  const tiles = [];
  for (let la = Math.floor(s * 10); la <= Math.floor(n * 10); la++) for (let lo = Math.floor(w * 10); lo <= Math.floor(e * 10); lo++) tiles.push([la, lo]);
  if (tiles.length > 16) return { tooBig: true };
  const keys = tiles.map(([a, b]) => a + "_" + b);
  const have = new Set(((await env.DB.prepare(`SELECT tile FROM lv_tiles WHERE tile IN (${keys.map(() => "?").join(",")}) AND fetched_at > ?`).bind(...keys, new Date(Date.now() - 30 * 86400e3).toISOString()).all()).results || []).map((r) => r.tile));
  const miss = tiles.filter(([a, b]) => !have.has(a + "_" + b));
  if (!miss.length) return { miss: [] };
  const ms = Math.min(...miss.map((t) => t[0])) / 10, mn = (Math.max(...miss.map((t) => t[0])) + 1) / 10;
  const mw = Math.min(...miss.map((t) => t[1])) / 10, me = (Math.max(...miss.map((t) => t[1])) + 1) / 10;
  return { miss, bb: [ms, mw, mn, me].map((x) => +x.toFixed(1)) };
}
// Photon (komoot): búsqueda OSM muy rápida, hasta 50 por tipo. Sirve para enseñar hoteles al instante mientras llega Overpass
async function photon(bb) {
  const tags = [["hotel", "tourism:hotel"], ["hostel", "tourism:hostel"], ["guest house", "tourism:guest_house"], ["apartment", "tourism:apartment"]];
  const box = [bb[1], bb[0], bb[3], bb[2]].join(",");
  const res = await Promise.all(tags.map(([q, tag]) => fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&osm_tag=${tag}&bbox=${box}&limit=50`, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(6000) })
    .then((r) => r.ok ? r.json() : null).catch(() => null)));
  const els = [];
  res.forEach((j) => (j && j.features || []).forEach((f) => {
    const pr = f.properties || {}, c = f.geometry && f.geometry.coordinates;
    if (!c || !pr.osm_id || !pr.name) return;
    const type = { N: "node", W: "way", R: "relation" }[pr.osm_type]; if (!type || type === "relation") return;
    els.push({ type, id: pr.osm_id, lat: c[1], lon: c[0], tags: { name: pr.name, tourism: pr.osm_value, "addr:city": pr.city || "", "addr:country": pr.countrycode || "" } });
  }));
  return els;
}
const osmQuery = (bb) => `[out:json][timeout:25];(node["tourism"~"^(${KINDS})$"](${bb.join(",")});way["tourism"~"^(${KINDS})$"](${bb.join(",")}););out center tags 3000;`;

// Guarda hoteles y marca las cuadrículas de bb como hechas. src: "s" (servidor) o "c" (traído por el navegador, se confirma al subir un vídeo)
async function storeHotels(env, elements, bb, src) {
  const now = new Date().toISOString();
  const rows = (elements || []).map(hotelRow).filter((h) => h && h.lat >= bb[0] - 0.01 && h.lat <= bb[2] + 0.01 && h.lng >= bb[1] - 0.01 && h.lng <= bb[3] + 0.01);
  const stm = rows.map((h) => src === "s" ? insHotel(env, h, tileOf(h.lat, h.lng), now)
    : env.DB.prepare("INSERT OR IGNORE INTO lv_hotels (id, name, lat, lng, kind, stars, city, country, web, tile, updated_at, src) VALUES (?,?,?,?,?,?,?,?,?,?,?,'c')").bind(h.id, h.name, h.lat, h.lng, h.kind, h.stars, h.city, h.country, h.web, tileOf(h.lat, h.lng), now));
  for (let i = 0; i < stm.length; i += 80) await env.DB.batch(stm.slice(i, i + 80));
  const keys = [];
  for (let la = Math.round(bb[0] * 10); la < Math.round(bb[2] * 10); la++) for (let lo = Math.round(bb[1] * 10); lo < Math.round(bb[3] * 10); lo++) keys.push(la + "_" + lo);
  if (keys.length && keys.length <= 16) await env.DB.batch(keys.map((k) => env.DB.prepare("INSERT OR REPLACE INTO lv_tiles (tile, fetched_at, n) VALUES (?, ?, ?)").bind(k, now, rows.filter((h) => tileOf(h.lat, h.lng) === k).length)));
  return rows.length;
}

// Guarda hoteles sin marcar la cuadrícula como completa (Photon trae solo una parte)
async function storeHotelsOnly(env, elements) {
  const now = new Date().toISOString();
  const rows = (elements || []).map(hotelRow).filter(Boolean);
  const stm = rows.map((h) => insHotel(env, h, tileOf(h.lat, h.lng), now));
  for (let i = 0; i < stm.length; i += 80) await env.DB.batch(stm.slice(i, i + 80));
  return rows.length;
}

async function hotelById(env, hid) {
  let h = await env.DB.prepare("SELECT * FROM lv_hotels WHERE id = ?").bind(hid).first();
  if (h) return h;
  const type = { n: "node", w: "way", r: "relation" }[hid[0]];
  const j = await overpass(`[out:json][timeout:20];${type}(${hid.slice(1)});out center tags;`).catch(() => null);
  const row = j && j.elements && j.elements[0] && hotelRow(j.elements[0]);
  if (!row) return null;
  await insHotel(env, row, tileOf(row.lat, row.lng), new Date().toISOString()).run();
  return env.DB.prepare("SELECT * FROM lv_hotels WHERE id = ?").bind(hid).first();
}

const VCOLS = "v.id, v.hotel_id, v.r2_key, v.thumb_key, v.dur, v.zones, v.created_at, v.views, v.clicks, v.bookings, v.verified, v.first, v.dist, u.handle, u.name";
function pubVideo(v) {
  return { id: v.id, hotel: v.hotel_id, src: "/media/" + v.r2_key, thumb: v.thumb_key ? "/media/" + v.thumb_key : null, dur: v.dur, zones: (v.zones || "").split(",").filter(Boolean),
    at: v.created_at, views: v.views || 0, clicks: v.clicks || 0, verified: !!v.verified, first: !!v.first, by: { handle: v.handle, name: v.name || v.handle },
    hotel_name: v.hname, city: v.hcity, lat: v.hlat, lng: v.hlng };
}
const POINTS = "(10 + 10 * v.first + v.views / 20 + 3 * v.clicks + 50 * v.bookings)";

async function lvApi(req, env, url, ctx) {
  const p = url.pathname;
  const id = await identity(req, env);
  const me = id.user;
  const admin = isAdmin(req, env) || !!(me && me.is_admin);
  const out = (o, s = 200, h = {}) => withDevice(req, json(o, s, h), id);

  if (p === "/api/lv/me") {
    const cr = me ? await env.DB.prepare("SELECT adult, payout, agreed_at FROM lv_creators WHERE user_id = ?").bind(me.id).first() : null;
    const cf = req.cf || {};
    return out({ user: me ? { ...pubUser(me), email: me.email || "", verified: !!me.email_verified } : null, admin, creator: cr ? { adult: !!cr.adult, payout: cr.payout || "", agreed: !!cr.agreed_at } : null,
      geo: cf.latitude ? { lat: Number(cf.latitude), lng: Number(cf.longitude), city: cf.city || "", country: cf.country || "" } : null, r2: !!env.VIDEOS });
  }

  if (p === "/api/lv/stats") {
    const r = await env.DB.prepare("SELECT COUNT(*) videos, COUNT(DISTINCT user_id) creators, COUNT(DISTINCT hotel_id) hotels FROM lv_videos WHERE status = 'live'").first();
    const c = await env.DB.prepare("SELECT COUNT(DISTINCT h.city) n FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.status = 'live' AND h.city != ''").first();
    return out({ ...r, cities: c.n }, 200, { "cache-control": "public, max-age=60" });
  }

  if (p === "/api/lv/hotels") {
    if (url.searchParams.get("withvideo")) {
      const rows = (await env.DB.prepare("SELECT h.id, h.name, h.lat, h.lng, h.kind, h.stars, h.city, COUNT(v.id) nv FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.status = 'live' GROUP BY h.id LIMIT 5000").all()).results || [];
      return out({ hotels: rows }, 200, { "cache-control": "public, max-age=60" });
    }
    const b = (url.searchParams.get("bbox") || "").split(",").map(Number);
    if (b.length !== 4 || b.some((x) => !isFinite(x))) return out({ error: "bbox" }, 400);
    let [s, w, n, e] = b;
    s = Math.max(-85, s); n = Math.min(85, n); w = Math.max(-180, w); e = Math.min(180, e);
    const info = await missingTiles(env, s, w, n, e);
    if (info.tooBig) return out({ hotels: [], zoom: true });
    let partial = false;
    if (info.bb) {
      // 1) Overpass (todos los espejos a la vez) con 9 s de margen; 2) si no llega, Photon al instante y Overpass sigue en segundo plano
      const full = overpass(osmQuery(info.bb)).then((j) => storeHotels(env, j.elements, info.bb, "s").then(() => true));
      const ok = await Promise.race([full.catch(() => false), new Promise((r) => setTimeout(() => r(false), 9000))]);
      if (!ok) {
        partial = true;
        const ph = await photon(info.bb).catch(() => []);
        if (ph.length) await storeHotelsOnly(env, ph);
        if (ctx) ctx.waitUntil(full.catch((err) => logFail(env, "osm", info.bb.join(","), String(err.message || err).slice(0, 300), null)));
      }
    }
    const rows = (await env.DB.prepare(`SELECT h.id, h.name, h.lat, h.lng, h.kind, h.stars, h.city, (SELECT COUNT(*) FROM lv_videos v WHERE v.hotel_id = h.id AND v.status = 'live') nv
      FROM lv_hotels h WHERE h.lat BETWEEN ? AND ? AND h.lng BETWEEN ? AND ? LIMIT 4000`).bind(s, n, w, e).all()).results || [];
    return out({ hotels: rows, ...(partial ? { partial: true } : {}) });
  }

  if (p === "/api/lv/ingest" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    const bb = Array.isArray(b.bb) ? b.bb.map(Number) : [];
    if (bb.length !== 4 || bb.some((x) => !isFinite(x)) || bb[2] - bb[0] > 0.41 || bb[3] - bb[1] > 0.41 || bb[2] <= bb[0] || bb[3] <= bb[1]) return out({ error: "bb" }, 400);
    if (!Array.isArray(b.elements) || b.elements.length > 4000) return out({ error: "elements" }, 400);
    if ((await usedKey(env, today(), "ing:" + id.ip)) >= 60) return out({ error: "too_many" }, 429);
    await bumpKey(env, today(), "ing:" + id.ip, 1);
    const els = b.elements.filter((x) => x && (x.type === "node" || x.type === "way") && Number.isFinite(+x.id) && x.tags && new RegExp("^(" + KINDS + ")$").test(x.tags.tourism || ""));
    const n2 = await storeHotels(env, els, bb, "c");
    return out({ ok: true, n: n2 });
  }

  const hm = p.match(/^\/api\/lv\/hotel\/([nwr]\d{1,14})$/);
  if (hm) {
    const h = await hotelById(env, hm[1]);
    if (!h) return out({ error: "not_found" }, 404);
    const vids = (await env.DB.prepare(`SELECT ${VCOLS} FROM lv_videos v JOIN users u ON u.id = v.user_id WHERE v.hotel_id = ? AND v.status = 'live' ORDER BY (v.bookings * 50 + v.clicks * 3 + v.views / 20) DESC, v.created_at DESC LIMIT 60`).bind(h.id).all()).results || [];
    return out({ hotel: { id: h.id, name: h.name, lat: h.lat, lng: h.lng, kind: h.kind, stars: h.stars, city: h.city, country: h.country, web: h.web, book: lvBooking(h.name, h.city, "lv_h_" + h.id) }, videos: vids.map(pubVideo) });
  }

  const sv = p.match(/^\/api\/lv\/video\/([A-Za-z0-9]{8,14})$/);
  if (sv) {
    const r = await env.DB.prepare(`SELECT ${VCOLS}, h.name hname, h.city hcity, h.lat hlat, h.lng hlng FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.id = ? AND v.status = 'live'`).bind(sv[1]).first();
    if (!r) return out({ error: "not_found" }, 404);
    return out({ video: pubVideo(r) });
  }

  if (p === "/api/lv/search") {
    const q = String(url.searchParams.get("q") || "").trim().slice(0, 80);
    if (q.length < 2) return out({ results: [] });
    const k = "geo:" + q.toLowerCase();
    const c = await env.DB.prepare("SELECT json FROM extras WHERE k = ?").bind(k).first();
    if (c) return out({ results: JSON.parse(c.json) });
    const r = await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=" + (url.searchParams.get("lang") === "en" ? "en" : "es") + "&q=" + encodeURIComponent(q), { headers: { "user-agent": UA } }).catch(() => null);
    const j = r && r.ok ? await r.json().catch(() => []) : [];
    const res = (j || []).map((x) => ({ name: x.display_name, lat: Number(x.lat), lng: Number(x.lon), bbox: x.boundingbox && x.boundingbox.map(Number), type: x.type }));
    if (res.length) await env.DB.prepare("INSERT OR REPLACE INTO extras (k, created_at, json) VALUES (?, ?, ?)").bind(k, new Date().toISOString(), JSON.stringify(res)).run();
    return out({ results: res });
  }

  if (p === "/api/lv/feed") {
    const city = url.searchParams.get("city");
    const rows = (await env.DB.prepare(`SELECT ${VCOLS}, h.name hname, h.city hcity, h.lat hlat, h.lng hlng FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels h ON h.id = v.hotel_id
      WHERE v.status = 'live' ${city ? "AND h.city = ?" : ""} ORDER BY v.created_at DESC LIMIT 40`).bind(...(city ? [city] : [])).all()).results || [];
    return out({ videos: rows.map(pubVideo) }, 200, { "cache-control": "public, max-age=30" });
  }

  if (p === "/api/lv/top") {
    const since = url.searchParams.get("scope") === "week" ? new Date(Date.now() - 7 * 86400e3).toISOString() : "0";
    const rows = (await env.DB.prepare(`SELECT u.handle, u.name, COUNT(v.id) videos, SUM(v.views) views, SUM(v.bookings) bookings, CAST(SUM(${POINTS}) AS INTEGER) points
      FROM lv_videos v JOIN users u ON u.id = v.user_id WHERE v.status = 'live' AND v.created_at > ? GROUP BY u.id ORDER BY points DESC LIMIT 100`).bind(since).all()).results || [];
    return out({ creators: rows }, 200, { "cache-control": "public, max-age=60" });
  }

  const cm = p.match(/^\/api\/lv\/c\/([a-z0-9_.]{3,20})$/);
  if (cm) {
    const u = await env.DB.prepare("SELECT id, handle, name, created_at FROM users WHERE handle = ?").bind(cm[1]).first();
    if (!u) return out({ error: "not_found" }, 404);
    const rows = (await env.DB.prepare(`SELECT ${VCOLS}, h.name hname, h.city hcity, h.lat hlat, h.lng hlng FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels h ON h.id = v.hotel_id
      WHERE v.user_id = ? AND v.status = 'live' ORDER BY v.created_at DESC LIMIT 100`).bind(u.id).all()).results || [];
    const pts = await env.DB.prepare(`SELECT CAST(COALESCE(SUM(${POINTS}),0) AS INTEGER) points, COALESCE(SUM(v.views),0) views FROM lv_videos v WHERE v.user_id = ? AND v.status = 'live'`).bind(u.id).first();
    return out({ user: { handle: u.handle, name: u.name || u.handle, since: u.created_at, points: pts.points, views: pts.views }, videos: rows.map(pubVideo) });
  }

  const vm = p.match(/^\/api\/lv\/view\/([A-Za-z0-9]{8,14})$/);
  if (vm && req.method === "POST") {
    const k = "lvv:" + vm[1] + ":" + id.device;
    if (!(await usedKey(env, today(), k))) {
      await bumpKey(env, today(), k, 1);
      await env.DB.prepare("UPDATE lv_videos SET views = views + 1 WHERE id = ?").bind(vm[1]).run();
    }
    return out({ ok: true });
  }

  if (p === "/api/lv/lead" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    const email = okEmail(b.email);
    if (!email) return out({ error: "email" }, 400);
    if ((await usedKey(env, today(), "lead:" + id.ip)) >= 5) return out({ error: "too_many" }, 429);
    await bumpKey(env, today(), "lead:" + id.ip, 1);
    await env.DB.prepare("INSERT INTO lv_leads (created_at, name, email, hotel, city, msg) VALUES (?,?,?,?,?,?)")
      .bind(new Date().toISOString(), String(b.name || "").slice(0, 80), email, String(b.hotel || "").slice(0, 120), String(b.city || "").slice(0, 80), String(b.msg || "").slice(0, 1000)).run();
    return out({ ok: true });
  }

  // ---- admin ----
  if (p.startsWith("/api/lv/admin/")) {
  if (!admin) return out({ error: "forbidden" }, 403);
  if (p === "/api/lv/admin/videos") {
    const rows = (await env.DB.prepare(`SELECT ${VCOLS}, v.status, v.acc, v.bytes, h.name hname, h.city hcity, h.lat hlat, h.lng hlng FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels h ON h.id = v.hotel_id
      WHERE v.status IN ('live', 'review', 'hidden') ORDER BY (v.status = 'review') DESC, v.created_at DESC LIMIT 300`).all()).results || [];
    const leads = (await env.DB.prepare("SELECT * FROM lv_leads ORDER BY id DESC LIMIT 50").all()).results || [];
    const bk = (await env.DB.prepare("SELECT * FROM lv_bookings ORDER BY id DESC LIMIT 50").all()).results || [];
    return out({ videos: rows.map((r) => ({ ...pubVideo(r), status: r.status, acc: r.acc, bytes: r.bytes })), leads, bookings: bk });
  }
  if (p === "/api/lv/admin/seed") { // precarga una zona completa: ?bbox=s,w,n,e (máx. 0,4° x 0,4°)
    const b = (url.searchParams.get("bbox") || "").split(",").map(Number);
    if (b.length !== 4 || b.some((x) => !isFinite(x))) return out({ error: "bbox" }, 400);
    const info = await missingTiles(env, ...b);
    if (info.tooBig) return out({ error: "too_big" }, 400);
    if (!info.bb) return out({ ok: true, cached: true });
    try { const j = await overpass(osmQuery(info.bb)); return out({ ok: true, n: await storeHotels(env, j.elements, info.bb, "s") }); }
    catch (e) { return out({ ok: false, err: String(e.message || e).slice(0, 300) }); }
  }
  if (p === "/api/lv/admin/osm") {
    const t0 = Date.now();
    const diag = [];
    try { const j = await overpass(`[out:json][timeout:20];node["tourism"="hotel"](36.715,-4.43,36.73,-4.41);out tags 5;`, diag); await new Promise((r) => setTimeout(r, 6000)); return out({ ok: true, n: (j.elements || []).length, ms: Date.now() - t0, diag }); }
    catch (e) { return out({ ok: false, err: String(e.message || e), ms: Date.now() - t0, diag }); }
  }
  if (p === "/api/lv/admin/video" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    if (!["live", "hidden"].includes(b.status)) return out({ error: "status" }, 400);
    await env.DB.prepare("UPDATE lv_videos SET status = ? WHERE id = ?").bind(b.status, String(b.id || "")).run();
    return out({ ok: true });
  }
  if (p === "/api/lv/admin/booking" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    const v = await env.DB.prepare("SELECT id FROM lv_videos WHERE id = ?").bind(String(b.video_id || "")).first();
    const amount = Number(b.amount);
    if (!v || !(amount > 0)) return out({ error: "bad" }, 400);
    await env.DB.batch([
      env.DB.prepare("INSERT INTO lv_bookings (video_id, amount, currency, created_at, note) VALUES (?,?,?,?,?)").bind(v.id, amount, String(b.currency || "EUR").slice(0, 3), new Date().toISOString(), String(b.note || "").slice(0, 200)),
      env.DB.prepare("UPDATE lv_videos SET bookings = bookings + 1 WHERE id = ?").bind(v.id),
    ]);
    return out({ ok: true });
  }
  }

  // ---- a partir de aquí, con cuenta ----
  if (!me) return out({ error: "login" }, 401);

  if (p === "/api/lv/creator" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    const now = new Date().toISOString();
    const cur = await env.DB.prepare("SELECT * FROM lv_creators WHERE user_id = ?").bind(me.id).first();
    const adult = b.adult != null ? (b.adult ? 1 : 0) : (cur ? cur.adult : 0);
    const payout = b.payout != null ? String(b.payout).replace(/[<>]/g, "").trim().slice(0, 120) : (cur ? cur.payout : "");
    const agreed = b.agree ? now : (cur ? cur.agreed_at : null);
    await env.DB.prepare("INSERT INTO lv_creators (user_id, adult, payout, agreed_at, created_at) VALUES (?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET adult=excluded.adult, payout=excluded.payout, agreed_at=excluded.agreed_at")
      .bind(me.id, adult, payout, agreed, now).run();
    return out({ ok: true, creator: { adult: !!adult, payout, agreed: !!agreed } });
  }

  if (p === "/api/lv/upload" && req.method === "PUT") {
    if (!env.VIDEOS) return out({ error: "storage" }, 503);
    const cr = await env.DB.prepare("SELECT adult, agreed_at FROM lv_creators WHERE user_id = ?").bind(me.id).first();
    if (!cr || !cr.adult || !cr.agreed_at) return out({ error: "creator" }, 403);
    const q = url.searchParams;
    const hid = q.get("hotel") || "";
    if (!/^[nwr]\d{1,14}$/.test(hid)) return out({ error: "hotel" }, 400);
    const h = await hotelById(env, hid);
    if (!h) return out({ error: "hotel" }, 404);
    const lat = Number(q.get("lat")), lng = Number(q.get("lng")), acc = Math.max(0, Number(q.get("acc")) || 0);
    const dist = isFinite(lat) && isFinite(lng) ? haversine(lat, lng, h.lat, h.lng) : 1e9;
    const verified = dist - Math.min(acc, 75) <= LV_MAX_DIST;
    if (!verified && !admin) return out({ error: "far", dist: Math.round(dist) }, 403);
    const rec = Number(q.get("rec")) || 0;
    if (!admin && Math.abs(Date.now() - rec) > 30 * 60e3) return out({ error: "old" }, 400);
    const len = Number(req.headers.get("content-length") || 0);
    if (!len || len > LV_MAX_BYTES) return out({ error: "size" }, 413);
    if ((await usedKey(env, today(), "up:" + me.id)) >= 25 && !admin) return out({ error: "too_many" }, 429);
    const ct = (req.headers.get("content-type") || "").split(";")[0];
    if (!/^video\/(mp4|webm|quicktime)$/.test(ct)) return out({ error: "type" }, 415);
    const vid = randomId(10), ext = ct === "video/webm" ? "webm" : ct === "video/quicktime" ? "mov" : "mp4";
    const key = `v/${hid}/${vid}.${ext}`;
    await env.VIDEOS.put(key, req.body, { httpMetadata: { contentType: ct, cacheControl: "public, max-age=31536000, immutable" } });
    const first = (await env.DB.prepare("SELECT 1 FROM lv_videos WHERE hotel_id = ? AND status = 'live' LIMIT 1").bind(hid).first()) ? 0 : 1;
    const zones = String(q.get("zones") || "").split(",").filter((z) => /^[a-z]{2,12}$/.test(z)).slice(0, 8).join(",");
    await env.DB.prepare("INSERT INTO lv_videos (id, user_id, hotel_id, r2_key, mime, bytes, dur, lat, lng, acc, dist, rec_at, created_at, zones, status, verified, first, views, clicks, bookings) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,0,0,0)")
      .bind(vid, me.id, hid, key, ct, len, Number(q.get("dur")) || null, lat || null, lng || null, acc, Math.round(dist), rec ? new Date(rec).toISOString() : null, new Date().toISOString(), zones, "live", verified ? 1 : 0, first).run();
    await bumpKey(env, today(), "up:" + me.id, 1);
    if (h.src === "c") ctx.waitUntil((async () => { // hotel traído por el navegador: se confirma con OpenStreetMap
      const type = { n: "node", w: "way", r: "relation" }[hid[0]];
      const j = await overpass(`[out:json][timeout:20];${type}(${hid.slice(1)});out center tags;`).catch(() => null);
      if (!j) return;
      const row = j.elements && j.elements[0] && hotelRow(j.elements[0]);
      if (row && haversine(row.lat, row.lng, h.lat, h.lng) < 100) await insHotel(env, row, tileOf(row.lat, row.lng), new Date().toISOString()).run();
      else await env.DB.prepare("UPDATE lv_videos SET status = 'review' WHERE id = ?").bind(vid).run();
    })().catch(() => {}));
    return out({ ok: true, id: vid, first: !!first, verified, dist: Math.round(dist), url: "https://linkveo.com/v/" + vid });
  }

  const tm2 = p.match(/^\/api\/lv\/thumb\/([A-Za-z0-9]{8,14})$/);
  if (tm2 && req.method === "PUT") {
    if (!env.VIDEOS) return out({ error: "storage" }, 503);
    const v = await env.DB.prepare("SELECT id, user_id, hotel_id FROM lv_videos WHERE id = ?").bind(tm2[1]).first();
    if (!v || (v.user_id !== me.id && !admin)) return out({ error: "not_found" }, 404);
    const len = Number(req.headers.get("content-length") || 0);
    if (!len || len > 800e3) return out({ error: "size" }, 413);
    const key = `t/${v.hotel_id}/${v.id}.jpg`;
    await env.VIDEOS.put(key, req.body, { httpMetadata: { contentType: "image/jpeg", cacheControl: "public, max-age=31536000, immutable" } });
    await env.DB.prepare("UPDATE lv_videos SET thumb_key = ? WHERE id = ?").bind(key, v.id).run();
    return out({ ok: true });
  }

  if (p === "/api/lv/panel") {
    const rows = (await env.DB.prepare(`SELECT ${VCOLS}, v.status, h.name hname, h.city hcity, h.lat hlat, h.lng hlng, CAST(${POINTS} AS INTEGER) pts,
      (SELECT COALESCE(SUM(b.amount),0) FROM lv_bookings b WHERE b.video_id = v.id) amount
      FROM lv_videos v JOIN users u ON u.id = v.user_id JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.user_id = ? ORDER BY v.created_at DESC LIMIT 200`).bind(me.id).all()).results || [];
    const vids = rows.map((r) => ({ ...pubVideo(r), status: r.status, points: r.pts, bookings: r.bookings, earned: Math.round(r.amount * LV_SHARE * 100) / 100 }));
    const tot = vids.reduce((a, v) => ({ videos: a.videos + 1, views: a.views + v.views, clicks: a.clicks + v.clicks, bookings: a.bookings + v.bookings, earned: a.earned + v.earned, points: a.points + v.points }), { videos: 0, views: 0, clicks: 0, bookings: 0, earned: 0, points: 0 });
    tot.earned = Math.round(tot.earned * 100) / 100;
    const rank = await env.DB.prepare(`SELECT COUNT(*) + 1 n FROM (SELECT v.user_id, SUM(${POINTS}) pts FROM lv_videos v WHERE v.status = 'live' GROUP BY v.user_id) t WHERE t.pts > ?`).bind(tot.points).first();
    const cr = await env.DB.prepare("SELECT adult, payout, agreed_at FROM lv_creators WHERE user_id = ?").bind(me.id).first();
    return out({ user: { ...pubUser(me), email: me.email || "", verified: !!me.email_verified }, creator: cr ? { adult: !!cr.adult, payout: cr.payout || "", agreed: !!cr.agreed_at } : null, totals: tot, rank: tot.videos ? rank.n : null, videos: vids, share: LV_SHARE });
  }

  if (p === "/api/lv/delete" && req.method === "POST") {
    const b = await req.json().catch(() => ({}));
    const v = await env.DB.prepare("SELECT * FROM lv_videos WHERE id = ?").bind(String(b.id || "")).first();
    if (!v || (v.user_id !== me.id && !admin)) return out({ error: "not_found" }, 404);
    await env.DB.prepare("UPDATE lv_videos SET status = 'deleted' WHERE id = ?").bind(v.id).run();
    if (env.VIDEOS) ctx.waitUntil(Promise.all([env.VIDEOS.delete(v.r2_key), v.thumb_key ? env.VIDEOS.delete(v.thumb_key) : null]).catch(() => {}));
    return out({ ok: true });
  }

  return out({ error: "not_found" }, 404);
}

// Vídeo o miniatura desde R2, con Range (Safari lo exige para reproducir)
async function lvMedia(req, env, key) {
  if (!env.VIDEOS || !/^[vt]\/[nwr]\d{1,14}\/[A-Za-z0-9]{8,14}\.(mp4|webm|mov|jpg)$/.test(key)) return new Response("Not found", { status: 404 });
  const obj = await env.VIDEOS.get(key, { range: req.headers, onlyIf: req.headers });
  if (!obj) return new Response("Not found", { status: 404 });
  const h = new Headers();
  obj.writeHttpMetadata(h);
  h.set("etag", obj.httpEtag);
  h.set("accept-ranges", "bytes");
  if (!("body" in obj)) return new Response(null, { status: 304, headers: h });
  let status = 200;
  if (obj.range && req.headers.get("range")) {
    const size = obj.size;
    let start = obj.range.offset != null ? obj.range.offset : size - obj.range.suffix;
    let len = obj.range.length != null ? obj.range.length : size - start;
    h.set("content-range", `bytes ${start}-${start + len - 1}/${size}`);
    h.set("content-length", String(len));
    status = 206;
  } else h.set("content-length", String(obj.size));
  return new Response(obj.body, { status, headers: h });
}

async function lvGoHotel(req, env, hid) {
  const h = await env.DB.prepare("SELECT name, city FROM lv_hotels WHERE id = ?").bind(hid).first();
  if (!h) return Response.redirect("https://linkveo.com/mapa", 302);
  return new Response(null, { status: 302, headers: { location: lvBooking(h.name, h.city, "lv_h_" + hid), "cache-control": "no-store" } });
}

async function lvGo(req, env, vid, ctx) {
  const v = await env.DB.prepare("SELECT v.id, h.name, h.city FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id WHERE v.id = ?").bind(vid).first();
  if (!v) return Response.redirect("https://linkveo.com/", 302);
  const id = await identity(req, env);
  ctx.waitUntil((async () => {
    const k = "lvc:" + vid + ":" + id.ip;
    if (await usedKey(env, today(), k)) return;
    await bumpKey(env, today(), k, 1);
    await env.DB.prepare("UPDATE lv_videos SET clicks = clicks + 1 WHERE id = ?").bind(vid).run();
  })().catch(() => {}));
  return new Response(null, { status: 302, headers: { location: lvBooking(v.name, v.city, "lv_" + vid), "cache-control": "no-store", "referrer-policy": "no-referrer-when-downgrade" } });
}

// Páginas de la app con título y vista previa reales (WhatsApp, Google)
async function lvPage(req, env, url) {
  let html = LV_HTML;
  const set = (t, d, img, canon) => {
    t = escAttr(t); d = escAttr(d);
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
      .replace(/(<meta name="description" content=")[^"]*"/, `$1${d}"`)
      .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${t}"`)
      .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${d}"`)
      .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${canon}"`)
      .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${canon}"`);
    if (img) html = html.replace(/(<meta property="og:image" content=")[^"]*"/, `$1${img}"`).replace(/(<meta name="twitter:image" content=")[^"]*"/, `$1${img}"`);
  };
  const es = !/^en/i.test(req.headers.get("accept-language") || "es");
  try {
    const vm = url.pathname.match(/^\/v\/([A-Za-z0-9]{8,14})/);
    const hm = url.pathname.match(/^\/hotel\/([nwr]\d{1,14})/);
    const cm = url.pathname.match(/^\/c\/([A-Za-z0-9_.]{3,20})/);
    if (vm) {
      const v = await env.DB.prepare("SELECT v.thumb_key, h.name, h.city, u.handle FROM lv_videos v JOIN lv_hotels h ON h.id = v.hotel_id JOIN users u ON u.id = v.user_id WHERE v.id = ? AND v.status = 'live'").bind(vm[1]).first();
      if (v) set(es ? `${v.name} por dentro · vídeo real · Linkveo` : `${v.name} inside · real video · Linkveo`,
        es ? `Mira ${v.name}${v.city ? " (" + v.city + ")" : ""} por dentro, grabado por @${v.handle} en el sitio. Sin fotos retocadas.` : `See ${v.name}${v.city ? " (" + v.city + ")" : ""} inside, filmed on site by @${v.handle}. No retouched photos.`,
        v.thumb_key ? "https://linkveo.com/media/" + v.thumb_key : null, "https://linkveo.com/v/" + vm[1]);
    } else if (hm) {
      const h = await env.DB.prepare("SELECT name, city, (SELECT thumb_key FROM lv_videos v WHERE v.hotel_id = lv_hotels.id AND v.status = 'live' AND thumb_key IS NOT NULL ORDER BY views DESC LIMIT 1) t FROM lv_hotels WHERE id = ?").bind(hm[1]).first();
      if (h) set(es ? `${h.name}${h.city ? ", " + h.city : ""}: vídeos reales por dentro · Linkveo` : `${h.name}${h.city ? ", " + h.city : ""}: real videos inside · Linkveo`,
        es ? `Vídeos de ${h.name} grabados en el sitio por viajeros: habitaciones, baños, vistas y zonas comunes. Míralo antes de reservar.` : `Videos of ${h.name} filmed on site by travelers: rooms, bathrooms, views and common areas. See it before you book.`,
        h.t ? "https://linkveo.com/media/" + h.t : null, "https://linkveo.com/hotel/" + hm[1]);
    } else if (cm) {
      const u = await env.DB.prepare("SELECT handle, name FROM users WHERE handle = ?").bind(cm[1].toLowerCase()).first();
      if (u) set(es ? `${u.name || u.handle} (@${u.handle}) · creador en Linkveo` : `${u.name || u.handle} (@${u.handle}) · Linkveo creator`,
        es ? `Hoteles grabados por @${u.handle}: vídeos reales y verificados en el sitio.` : `Hotels filmed by @${u.handle}: real videos verified on site.`, null, "https://linkveo.com/c/" + u.handle);
    } else if (url.pathname !== "/") {
      html = html.replace(/(<link rel="canonical" href=")[^"]*"/, `$1https://linkveo.com${url.pathname.replace(/\/$/, "")}"`);
    }
  } catch {}
  return page(req, html);
}
