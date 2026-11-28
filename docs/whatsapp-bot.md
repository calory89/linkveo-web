# Bot de WhatsApp de Linkveo (U70) — preparado y APAGADO

Qué hace: alguien escribe por WhatsApp un hotel y su ciudad ("Hotel Molina Lario en Málaga") y el bot contesta con:
- la ficha del hotel y cuántos vídeos reales tiene, si tiene;
- si no tiene vídeo: la misión para grabarlo (enlace a /grabar) y que quien graba se lleva el 2 % de cada reserva desde su vídeo;
- si no lo encuentra seguro: lo dice y manda un enlace para buscarlo en el mapa.
Todos los enlaces llevan utm_source=whatsapp&utm_medium=bot. No inventa nada: usa la misma búsqueda por nombre que la tarjeta de la U68.

NO hay ningún número conectado ni se ha tocado Zernio. Linkveo nunca envía mensajes por su cuenta: devuelve el texto de la respuesta y quien lo envía es el proveedor de WhatsApp (o un pequeño adaptador).

## Endpoints

- `POST https://linkveo.com/api/lv/wa/webhook`
  - Solo existe si el Worker tiene el secreto `WA_WEBHOOK_SECRET` (si no, 404).
  - Cabecera `x-webhook-secret: <secreto>` (o `?s=<secreto>`); si no coincide, 401.
  - Solo contesta si está encendido (si no, 503 `{"off":true}`).
  - Cuerpo JSON genérico: `{"from": "+34600000000", "text": "Hotel Molina Lario en Málaga", "lang": "es"}` (también acepta `message` o `body` en vez de `text`).
  - Respuesta: `{"to": "+34600000000", "reply": "🏨 Hotel Molina Lario (Málaga)\n..."}`.
- `GET /api/lv/admin/wa?q=Hotel Molina Lario en Málaga` (solo admin): devuelve `{secret, on, reply}` con la respuesta que se mandaría, sin enviar nada. Sirve para probarlo hoy mismo.
- `POST /api/lv/admin/wa` con `{"on": true, "confirm": "ACTIVAR"}` lo enciende; `{"on": false}` lo apaga.

## Cómo lo activaría Carlos

1. Elegir el número y el proveedor (Zernio u otro: Twilio, 360dialog, WhatsApp Cloud API…).
2. Crear el secreto en Cloudflare: `wrangler secret put WA_WEBHOOK_SECRET` (en el Worker `linkveo`).
3. Adaptador (POR RELLENAR según el proveedor; aquí no se ha supuesto ninguna API concreta de Zernio):
   - recibe el mensaje entrante del proveedor,
   - llama a `POST /api/lv/wa/webhook` con `{from, text}` y la cabecera del secreto,
   - envía `reply` a `to` con la API de envío del proveedor.
   Si el proveedor deja configurar directamente una URL de webhook y responder con el cuerpo de la respuesta, puede apuntarse a nuestra URL y solo hay que traducir campos.
4. Probar con `/api/lv/admin/wa?q=...` y luego encender con `{"on": true, "confirm": "ACTIVAR"}`.

## Pendiente de decidir

- Número y proveedor; si el bot contesta también en inglés (se usa `lang`).
- Política de mensajes de WhatsApp Business (plantillas para iniciar conversaciones): este bot solo contesta a quien escribe primero.
