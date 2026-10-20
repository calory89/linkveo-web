// linkveo-claude: puente seguro entre el Worker de linkveo.com y la API de Anthropic.
// La llave ANTHROPIC_API_KEY vive solo en los secretos de Supabase.
// Solo acepta peticiones con la cabecera x-linkveo-secret correcta.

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
