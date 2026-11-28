# Copias de seguridad de Linkveo (D1)

Actualizado: 28-nov-2026 (U47).

## Qué se copia y cuándo

- **Cada día a las 3:05 UTC** (cron horario del Worker, `lvBackup` en `src/lv.js`) se copian a R2, bucket `linkveo-videos`, carpeta `backup/AAAA-MM-DD/`, las tablas que no se pueden regenerar:
  `users, lv_videos, lv_creators, lv_bookings, lv_leads, lv_cj, lv_likes, extras, follows, lv_crm, lv_crm_log, lv_requests, lv_req_offers, lv_alerts`.
  Antes de U47 la copia era solo los domingos y sin comprobar.
- Cada fichero se **vuelve a leer de R2 y se cuentan sus filas** después de escribirlo. El resultado va a `backup/AAAA-MM-DD/manifest.json` (filas, bytes y si se verificó cada tabla) y a `extras` con la clave `bk:last`.
- `/estado` enseña la fecha de la última copia y si salió bien (✓ o !). Sin cifras.
- Las copias antiguas **no se borran nunca** desde el código.
- `lv_hotels` (≈354.000 sitios de OpenStreetMap) no entra en la copia diaria: se puede volver a sembrar y además está cubierta por **D1 Time Travel** (abajo).
- La carpeta `backup/` es privada: `/media/` solo sirve `v/` y `t/`.

## Comprobar las copias

- Admin, con sesión: `GET https://linkveo.com/api/lv/admin/backups` lista los días que hay y el manifiesto del último.
- Forzar una copia ahora: `GET https://linkveo.com/api/lv/admin/run?task=backup` (devuelve el manifiesto).
- Desde un ordenador con wrangler y acceso a la cuenta:
  `npx wrangler r2 object get linkveo-videos/backup/AAAA-MM-DD/manifest.json --remote --pipe`

## Restaurar una tabla desde la copia (forma segura: primero en una base de prueba)

1. Bajar los ficheros del día:
   `for t in users lv_videos lv_creators lv_bookings lv_leads lv_cj lv_likes extras follows lv_crm lv_crm_log lv_requests lv_req_offers lv_alerts; do npx wrangler r2 object get linkveo-videos/backup/AAAA-MM-DD/$t.json --remote --file bk/$t.json; done`
2. Convertirlos a SQL: `node scripts/d1-restore.mjs bk > restore.sql`
   (genera `INSERT OR REPLACE` por tablas; probado con sqlite el 28-nov-2026).
3. Crear una base de prueba con el mismo esquema:
   `npx wrangler d1 create linkveo-restore`
   `npx wrangler d1 export linkveo --remote --no-data --output schema.sql`
   `npx wrangler d1 execute linkveo-restore --remote --file schema.sql`
4. Cargar la copia: `npx wrangler d1 execute linkveo-restore --remote --file restore.sql`
5. Comparar con producción y, solo si hace falta, pasar las filas concretas que falten. **No ejecutar `restore.sql` contra `linkveo` (producción) sin que lo decida Carlos.**

## Volver atrás toda la base (D1 Time Travel)

D1 guarda el historial de la base y permite volver a un minuto concreto (30 días en plan de pago, 7 en el gratuito).

- Ver el punto actual: `npx wrangler d1 time-travel info linkveo`
- Volver a un momento: `npx wrangler d1 time-travel restore linkveo --timestamp=2026-11-27T10:00:00Z`

Ojo: esto **sobrescribe toda la base de producción** (todo lo posterior a ese momento se pierde, aunque se puede deshacer con el bookmark que devuelve el propio comando). Solo con el OK de Carlos.

## Simulacro automático (U92, 28-nov-2026)

En cada despliegue, antes de publicar, `scripts/e2e.mjs` (paso "Prueba de extremo a extremo" del deploy) hace un simulacro completo en memoria: crea datos (usuario, creador, vídeo), ejecuta la copia real (`lvBackup`, la misma que corre cada día a las 3 UTC) contra un R2 falso, baja los JSON, los convierte con `scripts/d1-restore.mjs`, los carga en una D1 nueva y vacía con `schema.sql` y compara filas por tabla y el vídeo de prueba. Si algo no cuadra, el despliegue se para. No toca la D1 ni el R2 de producción. También se puede lanzar a mano con `npm run e2e`.

La copia es **diaria** (no semanal), que es mejor que lo que pedía el plan.

## Lo que falta / necesita a Carlos

- (C) Falta un simulacro contra Cloudflare de verdad (bajar de R2 y cargar en una base `linkveo-restore` aparte, pasos de arriba): hace falta wrangler con un token de la cuenta, que esta sesión no tiene. Todo lo demás (copia, conversión y carga en base vacía) está probado en cada despliegue con el simulacro en memoria.
