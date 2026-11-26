# Linkedeo.com: 500 mejoras (26 nov 2026), 10 tandas de 50, una cada 30 min

Web: linkedeo.com (resumidor de YouTube que sirve el Worker linkveo con ldFetch en src/worker.js).
Objetivo: 90/100 o más en Lighthouse móvil y escritorio, sin errores, diseño de primera.
La otra cuenta trabaja a la vez linkveo.com en docs/mejoras-500-26nov.md: no tocar lo suyo.

Nota base 26-nov (Lighthouse portada linkedeo.com, en vivo):
| | Rend. | Acces. | Buenas pr. | SEO |
|---|---|---|---|---|
| Móvil | 65 | 98 | 79 | 100 |
| Escritorio | 96 | 98 | 78 | 100 |

Lo que más resta: analítica inyectada por Zaraz en la zona (2 Google Analytics G-H5TGZJ1KNG y G-FJKJE77K4V + Clarity, 8 cookies de terceros, 840 ms de bloqueo) y fuentes de Google que bloqueaban el pintado.

Leyenda: [x] hecho y publicado · (C) necesita a Carlos

## Tanda 1: errores, SEO y rendimiento base (1-50)
1. [x] Sitemap propio: de 2.390 URLs (2.300 eran fichas de hoteles de linkveo duplicadas con otra marca) a 87, todas 200
2. [x] /en/<rutas de linkveo> en linkedeo.com redirigen 301 a linkveo.com (fin del contenido duplicado)
3. [x] Otras rutas de linkveo (/w/, /cartel/, /media/, /baja, /qr.svg, sitemap-videos, og-videos) redirigen a linkveo
4. [x] Feed RSS propio /feed.xml con los 50 últimos resúmenes (antes era el feed de hoteles con marca Linkedeo)
5. [x] Feed RSS /en/feed.xml en inglés
6. [x] Manifest propio: la app instalada abre el resumidor (antes abría el mapa de hoteles de linkveo)
7. [x] Atajos de la app instalada: nuevo resumen, biblioteca, explorar, ranking
8. [x] robots.txt de linkedeo: fuera /admin, /hoy, /login, /verify, /share, /plan, /mix, /embed
9. [x] /s/<id> inexistente da 404 + noindex (antes 200)
10. [x] /canal/<id> inexistente da 404 + noindex
11. [x] Fuentes Google servidas desde el propio dominio (/lib/gf), sin cookies ni conexiones a terceros
12. [x] Fuentes sin bloquear el primer pintado (preload + media print) en la portada
13. [x] Lo mismo en artículos, ranking y temas
14. [x] preconnect a i.ytimg.com para las miniaturas
15. [x] Miniaturas en WebP con respaldo JPG automático
16. [x] width/height en miniaturas (sin saltos de diseño)
17. [x] decoding async en miniaturas
18. [x] Orden de encabezados correcto (h2 en Recientes, FAQ, Cómo funciona)
19. [x] "Cómo funciona" con título y lista ordenada semántica
20. [x] "Graba y gana" traducido en inglés (Film & earn)
21. [x] Pie: solo el enlace de resúmenes del idioma actual + RSS
22. [x] Cabecera de escritorio alineada con el contenido (antes se salía por la derecha)
23. [x] Contenido centrado en pantallas anchas; recientes y explorar aprovechan 1.040 px
24. [x] Tarjetas recientes con altura uniforme (título máx. 3 líneas)
25. [x] Tarjetas con efecto al pasar el ratón (respeta "reducir movimiento")
26. [x] color-scheme light dark (formularios correctos en modo oscuro)
27. [x] Enlace RSS en el head de portada y artículos
28. [x] Menú de artículos traducido (Explore) y con "Resumir un vídeo" antes que el enlace a linkveo
29. [x] 404 propio de linkedeo (antes salía el 404 de hoteles "Graba sitios y gana")
30. [x] Nota única /10 con un decimal en el ranking (antes /100)
31. [x] Nota /10 en cada artículo y en su caja de nota
32. [x] Barras de criterios en /10
33. [x] Método y descripciones del ranking con escala 0-10
34. [x] "Saltar al contenido" en artículos, ranking y temas
35. [x] <main> en las páginas de artículo
36. [x] og:locale por idioma
37. [x] twitter:title y twitter:description
38. [x] Pie de artículos con Todos, Ranking, Explorar, RSS e idioma
39. [x] Botón "Resumir un vídeo" destacado en el menú de artículos
40. [x] Menú móvil de artículos con degradado que indica que se desliza
41. [x] Foco visible y color de selección en artículos
42. [x] Embed en el idioma del resumen
43. [x] Embed con noindex
44. [x] Móvil: subtítulo más ligero (15,5 px)
45. [x] Móvil: ventajas en 2 columnas, máx. 4 (el botón Resumir sube)
46. [x] Móvil: caja de texto más baja y herramientas en una fila
47. [x] Contador de resúmenes con punto verde "en vivo"
48. [x] FAQ con +/− y hover
49. [x] Chips con hover; botones desactivados con cursor y opacidad
50. [x] Color de selección de marca y scrollbar-gutter estable (sin saltos)

## Tanda 2: sin saltos de diseño, móvil y conversión (51-100)
51. [x] Fuentes servidas en local con font-display optional y preload (CLS escritorio 0,47 a 0; escritorio 79 a 99)
52. [x] Título, subtítulo, ventajas, etiqueta y botón Resumir ya pintados en el HTML (antes vacíos hasta el JS)
53. [x] Ese HTML sale en el idioma del visitante (cookie lv_lang o Accept-Language), html lang correcto
54. [x] La app guarda el idioma elegido en cookie para que el servidor acierte la próxima vez
55. [x] Hueco reservado para el contador de resúmenes (sin salto al cargarlo)
56. [x] Menú superior (Amigos, Explorar, Graba y gana) pintado en el HTML

## Necesita a Carlos
- (C) Zaraz de la zona linkedeo.com carga 2 Google Analytics (G-H5TGZJ1KNG y G-FJKJE77K4V) y Clarity en el primer pintado: es lo que más baja el rendimiento móvil. Dejar uno solo y cargarlo tras consentimiento (desde la sesión no se puede tocar Zaraz).
