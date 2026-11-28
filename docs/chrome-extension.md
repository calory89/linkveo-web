# Extensión de Chrome "Linkveo: míralo por dentro" (U71) — lista, SIN publicar

En la página de un hotel de Booking.com (`https://www.booking.com/hotel/...`) muestra una pastilla abajo a la derecha:
- "🎥 N vídeos reales en Linkveo" → abre la ficha del hotel en Linkveo, si tiene vídeos;
- "🎥 Aún sin vídeo en Linkveo: grábalo y gana el 2 %" → abre la misión para grabarlo, si Linkveo tiene el hotel sin vídeo;
- nada, si Linkveo no encuentra el hotel con seguridad (no se enseña un hotel equivocado).
Se puede cerrar con ✕. Enlaces con utm_source=chrome_ext.

Código: carpeta `extension/` del repo (manifest v3 + `content.js`, sin permisos extra: solo un content script en www.booking.com/hotel/*).
Servidor: `GET https://linkveo.com/api/lv/find?name=&city=` (JSON, CORS abierto solo GET, sin cookies).

## Probarla sin publicar
1. Descargar la carpeta `extension/` del repo.
2. Chrome → `chrome://extensions` → activar "Modo de desarrollador" → "Cargar descomprimida" → elegir la carpeta.
3. Abrir cualquier hotel de Booking.com.

## Publicar (lo hace Carlos)
1. Cuenta de desarrollador de Chrome Web Store (pago único de registro de Google).
2. Iconos: añadir `icons` (16, 48, 128 px) al manifest; se pueden sacar de https://linkveo.com/icon-512.png.
3. ZIP: `cd extension && zip -r ../linkveo-extension.zip .`
4. Subir el ZIP, rellenar la ficha (abajo), capturas de pantalla (1280×800) y la política de privacidad.

## Ficha de la tienda

**ES — Nombre:** Linkveo: míralo por dentro
**Resumen (máx. 132):** Mira si el hotel que estás viendo en Booking tiene vídeos reales grabados por viajeros en Linkveo.
**Descripción:** Antes de reservar, mira cómo es de verdad. Cuando abres un hotel en Booking.com, esta extensión comprueba si hay vídeos reales de ese hotel en Linkveo, grabados en el sitio por viajeros y verificados por GPS, y te enseña un botón para verlos. Si aún no hay vídeo y vas a ir, puedes grabarlo tú y llevarte el 2 % de las reservas que salgan de tu vídeo. No lee nada más de la página, no guarda tu historial y no usa cookies.

**EN — Name:** Linkveo: see it inside
**Summary:** See whether the hotel you are viewing on Booking has real videos filmed by travelers on Linkveo.
**Description:** Before you book, see what it is really like. When you open a hotel on Booking.com, this extension checks whether Linkveo has real videos of that hotel, filmed on site by travelers and GPS-verified, and shows a button to watch them. If there is no video yet and you are going there, you can film it and earn 2% of the bookings made from your video. It reads nothing else on the page, keeps no history and uses no cookies.

**Categoría:** Viajes / Travel. **Idiomas:** español, inglés.

## Política de privacidad (BORRADOR, revisar antes de publicar)

La extensión "Linkveo: míralo por dentro" solo funciona en páginas de hoteles de www.booking.com. En esas páginas lee el nombre y la ciudad del hotel que se está mostrando y los envía a linkveo.com para saber si hay vídeos de ese hotel. No recoge ni envía ningún otro dato: ni el historial de navegación, ni datos personales, ni datos de reservas, ni cookies. Linkveo no guarda esas consultas asociadas a ninguna persona. La extensión no muestra anuncios ni vende datos. Contacto: el que figure en linkveo.com.

Declaraciones de la tienda: no recoge datos de usuario; uso de datos limitado a la funcionalidad descrita.

## Notas
- La extensión no está afiliada a Booking.com; revisar la marca en el nombre y la ficha antes de publicar.
- Si Booking cambia su página, la lectura va primero por los datos estructurados (schema.org Hotel) y después por el título.
