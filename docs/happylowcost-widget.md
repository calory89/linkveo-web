# Tarjeta "Míralo por dentro" para los chollos de hotel de Happy Low Cost (U68)

Listo para pegar. NO está puesto en happylowcost.com: lo decide y lo pega Carlos.

## Código (una vez por página)

```html
<script src="https://linkveo.com/w/embed.js" data-src="happylowcost" async></script>
```

## En cada chollo de hotel

```html
<div data-linkveo-name="Nombre del hotel" data-linkveo-city="Ciudad"></div>
```

Opcional por chollo: `data-linkveo-lat` y `data-linkveo-lng` (más preciso que la ciudad), `data-linkveo-f="button"` (botón pequeño en vez de tarjeta), `data-linkveo-lang="en"`, `data-linkveo-theme="dark"`. Lo mismo se puede poner una vez en el `<script>` (`data-lang`, `data-theme`, `data-f`).

Sin script (por ejemplo en una plantilla que no admite JS): iframe directo

```html
<iframe src="https://linkveo.com/w/find?name=Hotel%20Molina%20Lario&city=M%C3%A1laga&src=happylowcost" width="100%" height="170" style="border:0;max-width:520px" loading="lazy" title="Linkveo"></iframe>
```

## Qué enseña (sin inventar nada)

- Si Linkveo tiene ese hotel con vídeo real: tarjeta con la portada, nº de vídeos reales, "Míralo por dentro" y "Ver precio" (enlace de afiliado de Linkveo, con aviso).
- Si tiene el hotel pero sin vídeo: tarjeta con foto (si hay) y "Aún sin vídeo: sé el primero en grabarlo".
- Si no lo encuentra con seguridad: "Aún no hay vídeo real de este sitio en Linkveo" y "Buscarlo en el mapa". Prefiere no enseñar nada antes que enseñar el hotel equivocado (nombres muy genéricos como "Hotel Málaga Centro" pueden no encontrarse: con lat/lng va mejor).

## Medición y dinero

- `data-src="happylowcost"` pone utm_source=happylowcost en todos los enlaces: así se ve en Linkveo cuántas visitas manda HLC.
- Los clics a reservar van por /goh/ de Linkveo (afiliado de Linkveo). Si se quiere atribuir esos clics a un usuario de Linkveo (p. ej. una cuenta @happylowcost), crear esa cuenta y añadir `data-ref="happylowcost"`: hoy no existe esa cuenta, por eso no se ha puesto.
- Sin cookies de terceros: todo se sirve desde linkveo.com.

## Dónde está

- Tarjeta por nombre: `GET /w/find` (lvWidgetFind / lvFindHotel en src/lv.js).
- Script: `GET /w/embed.js` (LV_EMBED_JS en src/lv.js, ruta en src/worker.js).
- Explicación pública: linkveo.com/widget, sección "Para webs de chollos: por el nombre del hotel".
