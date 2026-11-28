# linkveo.com

Pega un enlace de YouTube o un texto y Linkveo devuelve las mejores ideas, acciones para aplicar hoy, hábitos y un plan de 7 días con recordatorios (.ics). ES / EN.

## Cómo está montado
- **Cloudflare Worker `linkveo`** (cuenta Equinox, d275d2609c10aa655477fd7a47e9b443): sirve la web y la API. Dominios linkveo.com y www.linkveo.com (www redirige).
- **Cloudflare D1 `linkveo`** (0cf4008e-fa45-4ef8-88ce-ef390af7045f): tablas `summaries` y `usage` (ver `schema.sql`).
- **Claude**: el Worker llama a la función de Supabase `linkveo-claude` (proyecto gmdalfsvtfhzepyrdmjj), que tiene la `ANTHROPIC_API_KEY`. Si algún día se pone `ANTHROPIC_API_KEY` como secreto del Worker, llama directo y el puente deja de usarse.
  - Usuarios: claude-haiku-5-5 (respaldo haiku-4-5). Admin: claude-sonnet-5-5 (respaldo sonnet-4-5).
- **Despliegue (desde el 24-oct-2026)**: push a `main` → GitHub Actions `deploy.yml` (secretos de repo `CLOUDFLARE_API_TOKEN`, solo linkveo, y `CLOUDFLARE_ACCOUNT_ID`): foto del Worker (`scripts/cf-state.sh`), build, `wrangler deploy`, comparación de bindings/crons, comprobación en vivo y `wrangler rollback` automático si falla. A mano: Actions › deploy › Run workflow.
- **Despliegue antiguo (sin token de Cloudflare, ya no se usa)**: el paquete `dist/worker.js` se guarda en la tabla privada `linkveo_deploy` del Supabase gmdalfsvtfhzepyrdmjj (id `current`, con su sha256). Desde la sesión del panel de Cloudflare se pide con la acción `bundle` de `linkveo-claude` (cabecera x-linkveo-secret, CORS solo para dash.cloudflare.com), se comprueba la huella y se sube al Worker por la API del panel.
  Para subir un paquete nuevo: `npm run build` (o `node scripts/build.mjs`) y `LINKVEO_PROXY_SECRET=... node scripts/push-bundle.mjs` (acción `put`). Imprime el sha que hay que pasar a `pullDeploy(sha)` en el panel.
- **Imágenes** (logo, og.png 1200x630, iconos de la app): `python3 scripts/make_images.py assets`. El build las mete en el Worker en base64.
- **Coste**: cada resumen guarda tokens de entrada/salida, coste en USD y tiempo; el panel /admin enseña coste de hoy, del mes y medio por resumen. Usuarios con Haiku 5.5 (~$0.001–0.005), admin con Sonnet 5.5 (~$0.02–0.11).
  Alternativa: conectar el repo en Workers > linkveo > Settings > Build (build `npm run build`, deploy `npx wrangler@4 deploy`); Cloudflare crea su token de build y lo autoriza Carlos.
- **YouTube**: el Worker saca los subtítulos solo (clientes Android/iOS/TV/web). YouTube bloquea a ratos las IPs de centros de datos (~25%); entonces la función `linkveo-claude` (acción `yt`) prueba ScrapingBee con proxies residenciales (secreto `scrapingbee` ya guardado en ese Supabase). Si todo falla, la web pide pegar la transcripción. Diagnóstico admin: `/admin` > Probar subtítulos, o `/api/admin/yt?v=<id>`.

## Prueba de extremo a extremo (U91)
`npm run e2e` compila y ejecuta `scripts/e2e.mjs`: arranca el Worker de `dist/worker.js` en memoria con una D1 de verdad (SQLite de Node 22.5+, con `schema.sql`) y un R2 falso, sin red y sin `PROXY_SECRET` (no sale ningún email). Recorre: alta, hacerse creador, subida lejos (se rechaza por GPS), subida junto al sitio, el vídeo sale en moderación, se oculta (404), se aprueba (se ve en `/v/<id>` y cuenta en `/api/lv/stats`). Tarda menos de 1 s y corre también en el deploy, antes de publicar: si falla, no se despliega.

## Reglas
- 1 resumen al día por usuario (cuenta por IP y por cookie de dispositivo). Si la IA falla, no se gasta.
- Admin ilimitado: entrar en `https://linkveo.com/admin#k=<ADMIN_KEY>` una vez en cada navegador.
- Tope global de gasto: `GLOBAL_DAILY_CAP` resúmenes de usuarios al día (200).
- Texto máximo 120.000 caracteres (se corta).

## Secretos del Worker (no están en el repo)
`PROXY_SECRET` (igual que `LINKVEO_PROXY_SECRET` en Supabase), `ADMIN_KEY`, `IP_SALT`.

## Código
- `src/app.html`: la web (una sola página, ES/EN).
- `src/worker.js`: API y servidor. `scripts/build.mjs` junta los dos en `dist/worker.js`.
- `supabase/linkveo-claude/index.ts`: el puente a Anthropic.

## v4 (21-oct-2026)
- App: pantalla Hoy (/hoy), barra inferior en móvil, bienvenida de 3 pasos, ajustes (objetivos, hora, letra, borrar/exportar datos), atajos de teclado.
- Entrada: vídeos, webs/artículos por URL, PDF o .txt (pdf.js), varios enlaces a la vez, compartir desde el móvil (share_target /share).
- Caché: mismo vídeo, misma web o mismo texto (hash) = al instante y gratis. Si existe en el otro idioma se traduce (Haiku, ~$0.002) en vez de resumir de nuevo.
- Antes de resumir: /api/check dice si ya está resumido y si el vídeo tiene subtítulos.
- Resultado: minutos clicables ([m:ss] en la transcripción), chat con el vídeo (/api/ask), tarjetas de repaso, traducir, escuchar (voz del navegador), imagen para historias, notas, modo foco, pasar a mañana, deslizar para completar, confeti, glosario, recursos, valoración, LinkedIn, Markdown, insertar (/embed/:id).
- Biblioteca: buscar, ordenar, etiquetas por área, guardados, exportar Markdown, deshacer al quitar. Plan maestro con IA (/plan?ids=, /api/master).
- Explorar (/explorar, /api/explore): top de la semana, top, nuevos. Vistas y valoraciones en D1.
- Admin: fallos (tabla fails), activos y retención D1/D7 (tabla events).

## v5 SEO (21-oct-2026)
- Cada resumen público (vídeo de YouTube o web; los textos pegados nunca se publican) genera en segundo plano un artículo tipo resumen de libro en su idioma: `/es/resumen/:slug` y `/en/summary/:slug`.
- Una sola página por fuente e idioma (no se repiten). Si alguien lo pide en otro idioma, se traduce el resumen y se crea su página en ese idioma, enlazadas con hreflang.
- Página servida desde el servidor (Google la lee sin JS): H1, lead, ideas clave en 1 minuto, índice, capítulos con negritas, cita, minutos clicables que abren el vídeo en ese punto, checklist "Ponlo en práctica" con progreso, plan de 7 días, glosario, para quién es, FAQ, compartir, relacionados del mismo tema, CTA al plan interactivo.
- JSON-LD Article + FAQPage + BreadcrumbList, canonical, og:image con la miniatura del vídeo. /s/:id apunta su canonical al artículo.
- Temas: `/es/temas/:tema`, `/en/topics/:topic` (11 temas) e índices `/es/resumenes`, `/en/summaries`. Sitemap con todo y hreflang.
- Estilo: prompt de editor humano (sin muletillas de IA, sin rayas, negritas solo en lo clave), con comprobación de idioma y reintento.
- Coste: Haiku ~$0.002 por artículo (Sonnet si lo crea el admin). Backfill: `GET /api/admin/articles?n=2` (admin), `&fixlang=1` regenera los de idioma equivocado.

## v6 · Ranking "lo más útil" (0-100 con decimales)
- Cada resumen público recibe una **nota Linkveo** = suma de 5 criterios de 0 a 20 con un decimal: aplicable, profundidad, originalidad, evidencia, claridad (Haiku 5.5, salida JSON estricta, ~$0.001).
- Categoría automática: `biz` (emprendimiento) · `grow` (desarrollo personal y profesional) · `other` (no entra en ranking).
- Se calcula en segundo plano tras crear el resumen (`afterCreate` = artículo + nota). Backfill: `GET /api/admin/score?n=8` (o `&id=`).
- Páginas SEO: `/es/ranking`, `/es/ranking/emprendimiento`, `/es/ranking/desarrollo-personal-y-profesional` y `/en/ranking/...` (ItemList JSON-LD, hreflang, en el sitemap).
- La nota aparece en el artículo (con barras y puesto en el ranking), en la app (/100 🏆) y Explorar enlaza al ranking.
- `cheap:true` (solo admin) en `/api/summarize` = resumir con Haiku para sembrar barato.

## v6.1 · Sin plan de 7 días ni "Ponlo en práctica hoy" (22 oct)
- La IA ya no genera `apply_today` ni `plan_7_days`: salida más corta (max_tokens 3500/6000), más rápida y barata. El resumen va directo a las ideas clave.
- App: fuera esas secciones, el tiempo estimado, los recordatorios del plan y la pestaña Hoy (ahora 🏆 Ranking en el menú; /hoy redirige a /). Plan combinado = ideas + hábitos.
- Artículos SEO: fuera las cajas de acciones y plan. Resúmenes antiguos que aún tengan esos campos no los muestran.
- /ranking redirige a /es/ranking o /en/ranking según el idioma del navegador.

## v8 · Linkveo Vídeos en "/" (23 oct 2026)
- **linkveo.com** es ahora la app "Graba hoteles. Gana con cada reserva." (`src/videos.html` + `src/lv.js`). El resumidor de YouTube vive en **/youtube**; /s/:id, /@usuario, /i/usuario, /amigos, /explorar, artículos y ranking no cambian.
- Páginas: `/` landing creadores · `/mapa` misiones · `/hotel/:id` ficha · `/grabar/:id` grabadora · `/v/:id` vídeo · `/panel` · `/creadores` ranking · `/c/:usuario` · `/viajeros` · `/negocios` (formulario → tabla lv_leads) · `/condiciones` · `/moderar` (admin).
- **Mapa**: MapLibre GL 4.7 (unpkg) + OpenFreeMap (estilo liberty), sin claves. **Hoteles**: OpenStreetMap (tourism=hotel|hostel|guest_house|motel|apartment) en caché D1 por cuadrícula de 0,1° (`lv_tiles`, 30 días). Si una zona no está en caché, el navegador la pide a Overpass y la manda a `/api/lv/ingest` (src='c'); el servidor también la pide en segundo plano (src='s'). overpass-api.de da 521 a los Workers; maps.mail.ru sí responde (~20 s). Al subir un vídeo a un hotel src='c', el servidor lo confirma con OSM y si no cuadra pasa el vídeo a 'review'.
- **Vídeos**: R2 bucket `linkveo-videos` (binding `VIDEOS`, activado 23-oct, plan gratis 10 GB). Se graban en la app (MediaRecorder, máx. 60 s, 2,5 Mbps) con GPS: solo se aceptan a < 150 m del hotel (admin puede saltarlo, queda "no verificado"). Miniatura JPEG aparte. Se sirven por `/media/<key>` con Range.
- **Reservas**: `/go/:videoId` cuenta el clic y redirige a CJ + Booking (PID 101900924 de Happy Low Cost, AID 17288959, `sid=lv_<videoId>`; hotel sin vídeo: `sid=lv_h_<hotelId>`). Las reservas se apuntan a mano en /moderar (`lv_bookings`); el creador ve el 2 % en su panel.
- **Cuentas**: las mismas del resumidor (users, cookie lv_d, /api/signup, /api/email-login). El enlace del email vuelve a la página de la app de vídeos (`lv_next` en localStorage). Creador = `lv_creators` (18+, condiciones, PayPal/IBAN).
- **Puntos**: 10 por vídeo, +10 primero del hotel, +1 cada 20 vistas, +3 por clic, +50 por reserva.
- Despliegue: igual que siempre, pero `deployCode` lleva ahora el binding `{type:'r2_bucket', name:'VIDEOS', bucket_name:'linkveo-videos'}` y DAILY_LIMIT 3 / GLOBAL_DAILY_CAP 300.
- Imágenes: `python3 scripts/make_og_videos.py assets` (og-videos.png e iconos violeta).

## v10 · Hoteles que convierten (23 oct 2026)
- **Ficha** (`/hotel/:id`): selector de fechas y huéspedes (se guarda en `lv_trip`; atajos esta noche / finde / próximo finde / 1 semana) que viaja a Booking por `/goh/:id?ci=&co=&ad=&ch=&ro=` y `/go/:videoId?...` (`tripOf` + `bookingHotel` en `lv.js`). Botón Reservar fijo al bajar, servicios de OSM (wifi, parking, piscina, mascotas, accesibilidad, habitaciones, check-in/out, WhatsApp, email, carta → `osmEx`), vídeo destacado, mapa OSM, migas + BreadcrumbList, ⭐ media de los creadores, reclamar ficha (`/negocios?h=`) y QR.
- **Mapa**: filtro ⭐ 3+/4+/5, lista ordenable, recientes y ciudades populares, ⓘ leyenda + compartir vista, escala, % grabado, última zona en `lv_zone`, duplicados unidos (`dedupe`).
- **Viajeros**: `/comparar?ids=` (hasta 3, `lv_cmp`), `/lista?ids=&t=`, Top 10 en `/sitios/:ciudad/:tipo` con ItemList. API `GET /api/lv/places?ids=`.
- **Vídeo**: reproductor propio (progreso, doble toque, sonido, velocidad, teclado, precarga), `POST /api/lv/report/:id` (extras `rp:`; 3 = status `review`), `POST /api/lv/vmeta/:id` (nota/valoración/precio del creador, extras `vm:`).
- **Grabación**: guion por categoría (`rScript`), pausa, GPS ±m, aviso de poca luz.
- **Legal**: `/privacidad`, `/cookies`, `/como-ganamos`, `/negocios/condiciones`.
- Sin cambios de esquema D1: todo lo nuevo va en `extras` o en el JSON `ex` de `lv_hotels`. Los servicios nuevos aparecen cuando la zona se vuelve a cargar de OSM (caché de 30 días).
- Pruebas en local: `wrangler dev --local` con D1/R2 locales + Playwright (ver sesión).

## v11 · Creadores enganchados (23 oct 2026)
- Bienvenida en 3 pantallas + elección de categorías + "Tu primera misión está a X min" (`welcome`, `firstMission`). `lv_recorded` evita repetirla; `lv_visits` controla el banner de instalar.
- Panel: `stepsCard`, `earnCard` (estimado = clics × 3 % × 150 € × 2 %; mínimo 20 €), `chartCard` (30 días de `usage` `cv:<user>` vistas y `cc:<user>` clics), `badgesCard`, `passportCard`, consejos `vidTip`. La API `/api/lv/panel` devuelve `daily`, `avg`, `payMin`.
- Moderación: reportes por vídeo, enlace OSM con el GPS de grabación, cargar ciudad (4 cuadros de 0,1°), CSV, atajos J/K/A/H/Enter.
- Tema manual (`lv_theme`: auto/oscuro/claro) desde el pie.

## v12-v13 · Máquina SEO, clientes y automatización (24 oct 2026)
- **Despliegue automático**: `.github/workflows/deploy.yml` (push a main → build → `wrangler deploy` → comprobación en vivo). Necesita el secreto de repo `CLOUDFLARE_API_TOKEN` (Workers Scripts: Edit). Crons en `wrangler.toml`: `17 7 * * 1` y `7 * * * *`.
- **SEO**: 126 ciudades (`SEO_CITIES`) × 9 tipos + 6 filtros de hotel (`SEO_FILT`) + `/sitios`, `/sitios/<ciudad>`, 28 cadenas (`CHAINS`, `/cadena/<x>`), 40 aeropuertos/estaciones (`NEAR_POI`, `/cerca/<x>`). Todo con HTML de servidor (`ssr` en `lvPageBuild`), JSON-LD, FAQ, año en título, versión `/en/` con hreflang, caché de borde 10 min (`caches.default`, clave con `__VER__`). Texto de ciudad por IA (`cityText`, extras `ct:`). IndexNow (`INDEXNOW_KEY`, `/<clave>.txt`) al publicar vídeo. 404 reales.
- **Máquina (cron)**: `lvAutoSeed` (una ciudad por hora + al visitar ciudad vacía), `lvDaily` (informe a Carlos 7 UTC: vídeos, usuarios, leads, CJ, embudo, fraude de clics, errores JS), `lvCreatorMails` (bienvenida y recordatorio 3 días; extras `cm1:`/`cm3:`), `lvBackup` (domingo 3 UTC → R2 `backup/`), `lvCleanup`, `lvOwnerReport` (día 1). Lanzar a mano: `/api/lv/admin/run?task=daily|mails|backup|cleanup|seed|owners`.
- **Negocios**: `/w/<id>` widget iframe, `/cartel/<id>` A4 con QR, email automático al lead, estados del lead (extras `ls:`), verificar = `ex.cl` + propietario (extras `own:<hid>` con email) que puede destacar vídeo (`ex.fv`) y responder (extras `or:<vid>`).
- **Viajeros/creadores**: itinerario IA (`/api/lv/itinerary`), historial, KML, perfil link-in-bio (extras `so:`), portada entre 3 fotogramas, cámara frontal, RGPD (`/api/lv/me/export`, `/api/lv/me/delete`).
- **Calidad**: errores JS a `fails` (kind `js`), hojas modales accesibles, cabeceras HSTS/frame/permisos, ingresos 30 días en `/moderar` (`/api/lv/admin/revenue`).

## v14-v15 (24 oct 2026)
- Negocios: página /negocios con kit gratis y FAQ; propietario verificado destaca vídeo y responde; email al propietario por vídeo nuevo e informe mensual; bloquear grabación (`ex.nr`); editar fichas (admin) y correcciones de usuarios (extras `fx:`).
- Viajeros: buscador global por nombre (`/api/lv/find`), tiempo de 3 días (Open-Meteo, en el navegador), filtro Gratis, feed infinito, modo sin conexión (SW `lv-v5`), insertar vídeo.
- Creadores: misiones del día (`dayMission`, FNV-1a, igual en cliente y servidor, cuenta como "muy buscado"), corona por ciudad (extras `king:`), email "Has ganado X" (`lvEarnMail`), insignia Pionero, texto para Instagram/TikTok, etiquetas IA de la portada (`lvAutoTag`, extras `ai:`).
- Medición: test A/B del botón (`lv_ab`, eventos `book_view_a|b`, `book_click_a|b`), alerta de caída de clics, ingresos por socio/ciudad/tipo, /prensa, /estado (`/api/lv/status`).
