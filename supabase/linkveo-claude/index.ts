// linkveo-claude: puente seguro entre el Worker de linkveo.com y la API de Anthropic.
// La llave ANTHROPIC_API_KEY vive solo en los secretos de Supabase.
// Solo acepta peticiones con la cabecera x-linkveo-secret correcta.
// Extra: { action: "yt", video_id, lang } saca los subtítulos de YouTube desde aquí
// (otra IP) cuando YouTube bloquea la de Cloudflare.

const ALLOWED = new Set([
  "claude-haiku-5-5",
  "claude-sonnet-5-5",
  "claude-haiku-4-5",
  "claude-sonnet-4-5",
]);

// CORS solo para el panel de Cloudflare (despliegue de linkveo desde el navegador de Carlos)
const CORS = {
  "access-control-allow-origin": "https://dash.cloudflare.com",
  "access-control-allow-headers": "content-type, x-linkveo-secret",
  "access-control-allow-methods": "POST, OPTIONS",
};

const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), {
    status,
    headers: { "content-type": "application/json", ...CORS },
  });

const CLIENTS = [
  {
    ua: "com.google.android.youtube/20.10.38 (Linux; U; Android 14) gzip",
    client: { clientName: "ANDROID", clientVersion: "20.10.38", androidSdkVersion: 34, hl: "en", gl: "US" },
  },
  {
    ua: "com.google.ios.youtube/20.10.4 (iPhone16,2; U; CPU iOS 18_3_2 like Mac OS X;)",
    client: { clientName: "IOS", clientVersion: "20.10.4", deviceMake: "Apple", deviceModel: "iPhone16,2", osName: "iPhone", osVersion: "18.3.2.22D82", hl: "en", gl: "US" },
  },
];

// deno-lint-ignore no-explicit-any
async function transcript(id: string, lang: string): Promise<string | null> {
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
  for (const c of CLIENTS) {
    try {
      const r = await fetch("https://www.youtube.com/youtubei/v1/player?prettyPrint=false", {
        method: "POST",
        headers: { "content-type": "application/json", "user-agent": c.ua },
        body: JSON.stringify({ context: { client: c.client }, videoId: id, contentCheckOk: true, racyCheckOk: true }),
      });
      const j = await r.json();
      // deno-lint-ignore no-explicit-any
      const tracks: any[] = j?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];
      if (!tracks.length) continue;
      // Subtítulos en el idioma que se habla (el de la pista automática), nunca una traducción
      const b = (c: string) => String(c || "").toLowerCase().split(/[-_]/)[0];
      const asr = tracks.find((t) => t.kind === "asr");
      const orig = asr ? b(asr.languageCode) : tracks.length === 1 ? b(tracks[0].languageCode) : "";
      const pick =
        (orig && tracks.find((t) => t.kind !== "asr" && b(t.languageCode) === orig)) ||
        asr ||
        tracks.find((t) => t.languageCode?.startsWith(lang) && t.kind !== "asr") ||
        tracks.find((t) => t.kind !== "asr") ||
        tracks[0];
      const base = String(pick.baseUrl).replace(/([?&])fmt=[^&]*/, "$1").replace(/&$/, "");
      const t = await (await fetch(base + "&fmt=json3", { headers: { "user-agent": c.ua } })).text();
      if (!t.trim().startsWith("{")) continue;
      const data = JSON.parse(t);
      // deno-lint-ignore no-explicit-any
      const text = (data.events || []).map((e: any) => (e.segs || []).map((s: any) => s.utf8).join("")).join(" ")
        .replace(/\s+/g, " ").trim();
      if (text.length > 50) return text;
    } catch {
      // probar el siguiente cliente
    }
  }
  return null;
}

// Respaldo: ScrapingBee (proxies residenciales). Usa la llave ya guardada en Supabase.
async function scrapingbee(id: string, lang: string, log: string[]): Promise<string | null> {
  const key = Deno.env.get("SCRAPINGBEE_API_KEY") || Deno.env.get("scrapingbee");
  if (!key || !/^[A-Za-z0-9_-]{11}$/.test(id)) { log.push("sb: no key"); return null; }
  for (const l of [lang, ""]) {
    try {
      const u = "https://app.scrapingbee.com/api/v1/youtube/transcript?api_key=" + encodeURIComponent(key.trim()) +
        "&video_id=" + id + (l ? "&language=" + l : "");
      const r = await fetch(u);
      const t = await r.text();
      log.push("sb " + (l || "any") + ": " + r.status + " " + t.slice(0, 160));
      if (!r.ok) continue;
      let text = "";
      try {
        const j = JSON.parse(t);
        // deno-lint-ignore no-explicit-any
        const pick = (x: any): string => typeof x === "string" ? x : Array.isArray(x) ? x.map((i) => i.text || i.snippet || "").join(" ") : "";
        text = pick(j.text) || pick(j.transcript) || pick(j.content) || pick(j);
      } catch { text = t; }
      text = text.replace(/\s+/g, " ").trim();
      if (text.length > 50) return text;
    } catch (e) { log.push("sb error " + (e as Error).message); }
  }
  return null;
}

// Último respaldo: Supadata (transcribe con IA vídeos SIN subtítulos). Solo si Carlos pone SUPADATA_API_KEY en los secretos.
async function supadata(id: string, lang: string, log: string[]): Promise<string | null> {
  const key = Deno.env.get("SUPADATA_API_KEY");
  if (!key) { log.push("supadata: no key"); return null; }
  const H = { "x-api-key": key.trim() };
  try {
    const u = "https://api.supadata.ai/v1/transcript?text=true&mode=auto&lang=" + lang + "&url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + id);
    let r = await fetch(u, { headers: H });
    // deno-lint-ignore no-explicit-any
    let j: any = await r.json().catch(() => ({}));
    log.push("supadata: " + r.status + " " + JSON.stringify(j).slice(0, 120));
    if (r.status === 202 && j.jobId) {
      const t0 = Date.now();
      while (Date.now() - t0 < 130000) {
        await new Promise((x) => setTimeout(x, 4000));
        r = await fetch("https://api.supadata.ai/v1/transcript/" + j.jobId, { headers: H });
        // deno-lint-ignore no-explicit-any
        const k: any = await r.json().catch(() => ({}));
        if (k.status === "completed") { j = k; break; }
        if (k.status === "failed") { log.push("supadata job failed"); return null; }
      }
    }
    const c = j.content;
    // deno-lint-ignore no-explicit-any
    const text = (typeof c === "string" ? c : Array.isArray(c) ? c.map((x: any) => x.text).join(" ") : "").replace(/\s+/g, " ").trim();
    return text.length > 50 ? text : null;
  } catch (e) { log.push("supadata error " + (e as Error).message); return null; }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const secret = Deno.env.get("LINKVEO_PROXY_SECRET");
  if (!secret || req.headers.get("x-linkveo-secret") !== secret) {
    return json({ error: "forbidden" }, 403);
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "bad_json" }, 400);
  }

  // Paquete del Worker guardado en la tabla privada linkveo_deploy (para publicar sin subirlo a nada público)
  if (body.action === "bundle") {
    const u = Deno.env.get("SUPABASE_URL"), k = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const r = await fetch(`${u}/rest/v1/linkveo_deploy?id=eq.${encodeURIComponent(String(body.id || "current"))}&select=content,sha,created_at`, {
      headers: { apikey: k!, authorization: "Bearer " + k },
    });
    const rows = await r.json();
    return json(rows && rows[0] ? rows[0] : { error: "not_found" }, rows && rows[0] ? 200 : 404);
  }

  // Subir un paquete nuevo (lo usa el script de despliegue; protegido por el mismo secreto)
  if (body.action === "put") {
    const content = String(body.content || "");
    if (content.length < 1000) return json({ error: "empty" }, 400);
    const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(content));
    const sha = [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, "0")).join("").slice(0, 16);
    const u = Deno.env.get("SUPABASE_URL"), k = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const r = await fetch(`${u}/rest/v1/linkveo_deploy?on_conflict=id`, {
      method: "POST",
      headers: { apikey: k!, authorization: "Bearer " + k, "content-type": "application/json", prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({ id: String(body.id || "current"), content, sha, created_at: new Date().toISOString() }),
    });
    return json({ ok: r.ok, status: r.status, sha, err: r.ok ? undefined : (await r.text()).slice(0, 300) });
  }

  // Trabajos de IA en segundo plano: siguen aunque se corte la conexión del Worker (idempotentes por id)
  if (body.action === "job_start" || body.action === "job_get") {
    const id = String(body.id || "");
    if (!/^[A-Za-z0-9_:.|-]{8,160}$/.test(id)) return json({ error: "bad_id" }, 400);
    const u = Deno.env.get("SUPABASE_URL"), k = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const H = { apikey: k!, authorization: "Bearer " + k, "content-type": "application/json" };
    const getRow = async () => { const r = await fetch(`${u}/rest/v1/linkveo_jobs?id=eq.${encodeURIComponent(id)}&select=status,code,body`, { headers: H }); const j = await r.json(); return j && j[0]; };
    if (body.action === "job_get") { const row = await getRow(); return json(row || { status: "missing" }); }
    const ex = await getRow();
    if (ex) return json({ ok: true, status: ex.status });
    // deno-lint-ignore no-explicit-any
    const payload: any = body.payload || {};
    if (!ALLOWED.has(String(payload.model))) return json({ error: "model_not_allowed" }, 400);
    payload.max_tokens = Math.min(Number(payload.max_tokens) || 2000, 16000);
    delete payload.stream;
    const key = Deno.env.get("ANTHROPIC_API_KEY");
    if (!key) return json({ error: "no_key" }, 500);
    await fetch(`${u}/rest/v1/linkveo_jobs`, { method: "POST", headers: { ...H, prefer: "return=minimal,resolution=ignore-duplicates" }, body: JSON.stringify({ id, status: "running" }) });
    const work = (async () => {
      let code = 0, txt = "";
      try {
        const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" }, body: JSON.stringify(payload) });
        code = r.status; txt = await r.text();
      } catch (e) { code = 599; txt = String(e); }
      await fetch(`${u}/rest/v1/linkveo_jobs?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", headers: { ...H, prefer: "return=minimal" }, body: JSON.stringify({ status: "done", code, body: txt, done_at: new Date().toISOString() }) });
      // limpieza: trabajos de más de 2 días
      await fetch(`${u}/rest/v1/linkveo_jobs?created_at=lt.${new Date(Date.now() - 2 * 864e5).toISOString()}`, { method: "DELETE", headers: H }).catch(() => {});
    })();
    // deno-lint-ignore no-explicit-any
    (globalThis as any).EdgeRuntime?.waitUntil ? (globalThis as any).EdgeRuntime.waitUntil(work) : await work;
    return json({ ok: true, status: "running" });
  }

  if (body.action === "yt") {
    const vid = String(body.video_id || "");
    const lang = String(body.lang || "en");
    const log: string[] = [];
    let text = await transcript(vid, lang);
    log.push("direct: " + (text ? text.length : 0));
    if (!text) {
      const r = await scrapingbee(vid, lang, log);
      if (r) text = r;
    }
    if (!text) text = await supadata(vid, lang, log);
    return json({ text, log });
  }

  if (!ALLOWED.has(String(body.model))) return json({ error: "model_not_allowed" }, 400);
  body.max_tokens = Math.min(Number(body.max_tokens) || 2000, 8000);
  delete body.stream;

  const key = Deno.env.get("ANTHROPIC_API_KEY");
  if (!key) return json({ error: "no_key" }, 500);

  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify(body),
  });
  return new Response(await r.text(), {
    status: r.status,
    headers: { "content-type": "application/json" },
  });
});
