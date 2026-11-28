# Shorts semanales "Hoteles de <ciudad> por dentro" (U74)

Estado: preparado y APAGADO para publicar. No se sube nada a TikTok, YouTube ni Instagram.

## Qué hace solo
- Cada lunes a las 7:17 UTC el cron mira cada ciudad de la lista SEO y, si hay vídeos aprobados de al menos 3 hoteles distintos en la zona (unos 9 km alrededor del centro), guarda una lista de hasta 6 clips (uno por hotel).
- Solo entran vídeos publicados y verificados, sin ninguna denuncia y de hoteles que no han pedido "no me graben".
- Con 0 vídeos (hoy) no genera nada.
- Guarda también el título y un texto para la publicación. La única cifra del texto es el número de hoteles de ese short.

## Cómo sacar el vídeo
1. Abre https://linkveo.com/lv-shorts habiendo entrado como admin (o pon la clave admin en la casilla).
2. Elige ciudad y semana. "Vista previa" lo reproduce; "Grabar y descargar" baja un .webm vertical 1080x1920 sin sonido (unos 12-25 s).
3. "Generar ahora" arma los shorts en el momento sin esperar al lunes.

## Lo que decide o hace Carlos (C: publicar)
- Revisar la licencia de vídeos (docs/licencia-videos-BORRADOR.md): republicar el vídeo de un creador en redes debe estar cubierto antes de subir nada.
- Elegir cuentas (TikTok, YouTube Shorts, Instagram Reels) y subir a mano, poniendo música desde la propia red si se quiere.
- Si algún día se quiere subida automática: hace falta cuenta de cada red y su API (YouTube Data API, TikTok Content Posting API) con sus claves; no está hecho.
- Si TikTok o Instagram no aceptan .webm, convertirlo a .mp4 antes de subir.
