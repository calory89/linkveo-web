// Linkveo · extensión mínima (U71). Solo lee el nombre y la ciudad del hotel de la propia página de Booking.com
// (datos estructurados schema.org o el título), pregunta a linkveo.com si hay vídeos reales y pinta una pastilla.
// No lee nada más de la página, no guarda nada y no envía datos personales: la única petición es GET /api/lv/find.
(function () {
  if (window.__linkveo) return; window.__linkveo = 1;
  var es = (document.documentElement.lang || navigator.language || "es").toLowerCase().indexOf("es") === 0;
  function fromLd() {
    var s = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < s.length; i++) {
      try {
        var j = JSON.parse(s[i].textContent), arr = Array.isArray(j) ? j : [j];
        for (var k = 0; k < arr.length; k++) {
          var o = arr[k]; if (!o) continue;
          var t = [].concat(o["@type"] || []);
          if (t.indexOf("Hotel") >= 0 || t.indexOf("LodgingBusiness") >= 0) {
            var a = o.address || {};
            return { name: String(o.name || ""), city: String(a.addressLocality || "") };
          }
        }
      } catch (e) {}
    }
    return null;
  }
  function fromTitle() {
    var h = document.querySelector("h2.pp-header__title, [data-testid='property-header'] h2, h1");
    return h ? { name: h.textContent.trim(), city: "" } : null;
  }
  var info = fromLd() || fromTitle();
  if (!info || !info.name) return;
  var p = new URLSearchParams({ name: info.name.slice(0, 120), city: info.city.slice(0, 60), src: "chrome_ext" });
  fetch("https://linkveo.com/api/lv/find?" + p.toString(), { credentials: "omit" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.found) return;
      var a = document.createElement("a");
      a.target = "_blank"; a.rel = "noopener";
      a.href = d.videos ? d.url : d.record;
      a.textContent = d.videos
        ? "🎥 " + d.videos + (es ? (d.videos === 1 ? " vídeo real en Linkveo" : " vídeos reales en Linkveo") : (d.videos === 1 ? " real video on Linkveo" : " real videos on Linkveo"))
        : (es ? "🎥 Aún sin vídeo en Linkveo: grábalo y gana el 2 %" : "🎥 No video on Linkveo yet: film it and earn 2%");
      a.setAttribute("data-linkveo", "1");
      a.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:2147483647;background:#c8104b;color:#fff;font:700 14px/1.2 system-ui,sans-serif;padding:11px 16px;border-radius:999px;box-shadow:0 6px 20px rgba(0,0,0,.25);text-decoration:none;max-width:320px";
      var x = document.createElement("span"); x.textContent = " ✕"; x.title = es ? "Cerrar" : "Close"; x.style.cssText = "margin-left:8px;opacity:.8;cursor:pointer";
      x.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); a.remove(); });
      a.appendChild(x);
      document.body.appendChild(a);
    })
    .catch(function () {});
})();
