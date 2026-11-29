# Auditoría U99 de linkveo.com (29-nov-2026, 00:45 a 01:15 UTC)

Hecha contra la web en vivo con solo peticiones GET. No se ha hecho ningún clic a /go ni a /goh ni se ha enviado ningún formulario. Las cifras son las medidas en este momento, sin redondear al alza.

## Qué se revisó

- **Sitemap:** 11.272 URL en total (6.417 fichas /hotel, 1.923 /sitios, 2.169 /en, 128 por cada idioma de/fr/it/pt, 126 /gana, 41 /cerca, 28 /pais y 28 /cadena).
- **Muestra pedida:** 1.130 páginas, con 8 peticiones a la vez. Incluye todas las URL del sitemap que no son /hotel, /sitios ni /en, 120 de cada uno de esos tres grupos elegidas al azar y 21 rutas fijas (/, /en/, /mapa, /creadores, /negocios, /inversores, /estado, /universidades, /widget, /embajadores, feeds, robots, llms y 404 provocados).
- **Enlaces internos:** 400 enlaces internos encontrados en esas páginas.
- **Consola:** con Playwright en móvil (390 px) y escritorio (1366 px), 14 rutas. Se miraron errores de JS, errores de consola, respuestas 4xx/5xx y desbordamiento horizontal. Se usó una sola pestaña cada vez y se cerró al terminar.
- **Lighthouse** en móvil y escritorio: portada, /mapa, /sitios/madrid/hoteles y una ficha de hotel.

## Resultados

### Códigos de estado
- 1.523 respuestas 200 (páginas y enlaces internos), 6 respuestas 404 y 1 redirección 301.
- Los 404 provocados a propósito (/no-existe-xyz, /hotel/n000, /c/noexiste123) dan 404 de verdad. Bien.
- /explorar devuelve 301 a linkedeo.com (el resumidor de YouTube que se movió). Es intencionado.
- **Fallo:** 3 URL del sitemap daban 404: /en/graba-y-gana/{mexico,argentina,colombia}. Además el sitemap generaba /en/en/film-and-earn/usa. Arreglado.
- El "enlace roto" /w/c/ en /destinos era un falso positivo: es un trozo de JavaScript (`"/w/c/"+ciudad`), no un enlace real.

### SEO en el HTML (sin JavaScript)
- 0 páginas sin título, 0 sin descripción y 0 sin canonical.
- **Fallo grave:** con 8 peticiones a la vez, 134 de 1.130 páginas salieron con la portada genérica: título de portada, canonical a "/" y sin h1. Eran 22 de 120 fichas /hotel, 25 de 120 /sitios y 80 /en. Pedidas una a una, las mismas URL salían bien.
  - Causa: si algo fallaba al construir la ficha (base de datos ocupada), el error se tragaba y se servía la portada con 200. Encima se guardaba 10 minutos en la caché del borde. Para Google eso es un duplicado de la portada.
  - Arreglo: ahora esas rutas dan 503 con Retry-After (Google vuelve a pasar) y la caché solo guarda 200 y 404.
  - Tras el deploy, 300 fichas al azar con 8 a la vez: 300 bien, 0 genéricas y 0 de tipo 503.
- **Fallo:** /mapa, /creadores, /estado, /viajeros, /como-ganamos y /privacidad tenían el título genérico de la portada y no tenían h1 en el HTML. Arreglado: ahora tienen título, descripción y h1 propios, en ES y en EN.
- **Fallo:** /en/ y las páginas /en/... salían con el título en español. Arreglado.
- **Pendiente (no es fallo):** 404 títulos de más de 70 caracteres y 40 descripciones de más de 170. Google los corta, pero no penaliza.
- **Pendiente:** 170 páginas indexables sin hreflang (/gana/*, /pais/*, /destinos, /datos, /ayuda, /mapa). Las que tienen versión en inglés deberían enlazarla.

### Consola y diseño
- 0 errores de JavaScript, 0 errores de consola, 0 respuestas 4xx/5xx propias y 0 desbordamientos horizontales, en 14 rutas en móvil y escritorio.

### Lighthouse (antes de los arreglos de U99)

| Página | Dispositivo | Rend. | Accesib. | Buenas prác. | SEO | LCP | TBT |
|---|---|---|---|---|---|---|---|
| / | móvil | 84 | 97 | 100 | 100 | 3,1 s | 397 ms |
| / | escritorio | 100 | 100 | 100 | 100 | 0,7 s | 0 |
| /mapa | móvil | 88 | 96 | 100 | 100 | 3,1 s | 294 ms |
| /mapa | escritorio | 99 | 100 | 100 | 100 | 0,9 s | 0 |
| /sitios/madrid/hoteles | móvil | 90 | 100 | 100 | 100 | 3,2 s | 194 ms |
| /sitios/madrid/hoteles | escritorio | 100 | 100 | 100 | 100 | 0,4 s | 0 |
| /hotel/w765615634 | móvil | 74 | 96 | 77 | 100 | 5,7 s | 225 ms |
| /hotel/w765615634 | escritorio | 95 | 96 | 77 | 100 | 1,5 s | 0 |

- Accesibilidad: el contraste de la etiqueta activa de la barra inferior y del enlace del tiempo en las fichas era rosa sobre blanco (3,4:1). Arreglado: ahora tienen el color del texto.
- Buenas prácticas en fichas (77): las fotos se cargan directamente de Wikimedia, que pone cookies de terceros. **Pendiente:** servir las fotos desde linkveo.com (un proxy con caché) o cargarlas con `crossorigin="anonymous"` después de comprobar que todos los hosts de fotos aceptan CORS. No se ha tocado porque, si un host no acepta CORS, las fotos dejarían de verse.
- LCP de la ficha en móvil (5,7 s): **pendiente**. Al cambiar de servidor de fotos también mejoraría.

## Arreglado en U99 (commit c243544)
1. 503 con Retry-After en vez de portada genérica cuando falla la construcción de una ficha, y la caché solo guarda 200 y 404.
2. Títulos, descripciones y h1 propios en 7 páginas fijas, también en inglés.
3. Sitemap sin las 4 URL /en/ rotas.
4. Dos fallos de contraste.
5. e2e: 34 comprobaciones (1 nueva).

## Queda pendiente (ordenado por impacto)
1. Fotos de Wikimedia servidas desde nuestro dominio: quita las cookies de terceros y mejora el LCP de las fichas.
2. hreflang en /gana/*, /pais/*, /destinos, /datos, /ayuda y /mapa.
3. Acortar títulos de más de 70 caracteres y descripciones de más de 170.
4. Rendimiento móvil de la portada (TBT de 397 ms): JavaScript inicial de la app.
