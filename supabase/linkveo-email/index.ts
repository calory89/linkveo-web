// Linkveo: emails transaccionales por Brevo (remitente hola@linkveo.com). Desplegada en el proyecto Supabase oykcsmextclpdnugixqz.
// Secretos: BREVO_API_KEY (ya existía), LINKVEO_EMAIL_SECRET (= PROXY_SECRET del Worker). verify_jwt: false.
Deno.serve(async (req) => {
  const j = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json" } });
  const sec = Deno.env.get("LINKVEO_EMAIL_SECRET") || "";
  if (!sec || req.headers.get("x-lv-secret") !== sec) return j({ error: "forbidden" }, 403);
  let b: any = {};
  try { b = await req.json(); } catch { return j({ error: "bad_json" }, 400); }
  if (b.action === "ping") return j({ ok: true, brevo: !!Deno.env.get("BREVO_API_KEY") });
  const to = String(b.to || "").trim();
  if (!/^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i.test(to)) return j({ error: "bad_to" }, 400);
  if (!b.subject || !b.html) return j({ error: "missing" }, 400);
  const r = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": Deno.env.get("BREVO_API_KEY") || "", "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ sender: { name: "Linkveo", email: "hola@linkveo.com" }, replyTo: { email: "hola@linkveo.com", name: "Linkveo" }, to: [{ email: to, name: String(b.name || "").slice(0, 70) || undefined }], subject: String(b.subject).slice(0, 200), htmlContent: String(b.html), textContent: b.text ? String(b.text) : undefined, tags: ["linkveo", String(b.tag || "tx")] }),
  });
  const t = await r.text();
  return j({ ok: r.ok, status: r.status, detail: r.ok ? undefined : t.slice(0, 300) }, r.ok ? 200 : 502);
});
