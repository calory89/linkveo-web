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

const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), {
    status,
    headers: { "content-type": "application/json" },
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
      const pick =
        tracks.find((t) => t.languageCode?.startsWith(lang) && t.kind !== "asr") ||
        tracks.find((t) => t.kind !== "asr") ||
        tracks.find((t) => t.languageCode?.startsWith(lang)) ||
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

Deno.serve(async (req) => {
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

  if (body.action === "yt") {
    const text = await transcript(String(body.video_id || ""), String(body.lang || "en"));
    return json({ text });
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
