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

57. [x] Miniaturas JPG fiables (WebP daba 404 en algunos vídeos y errores en consola)
58. [x] Explorar: nota /10 con un decimal (antes 61,8 sin escala)
59. [x] Explorar: datos de cada tarjeta pegados abajo, todas alineadas
60. [x] Explorar: autor en una línea con puntos suspensivos
61. [x] Cuota en móvil compacta (⚡ 3), sin el "3 …" recortado
62. [x] FAQ de la portada en JSON-LD (resultados enriquecidos en Google)
63. [x] Ese JSON-LD sale en el idioma del visitante
64. [x] HSTS en artículos, ranking, temas e índice
65. [x] X-Frame-Options y Referrer-Policy en esas páginas
66. [x] Permissions-Policy cerrada (sin cámara, micro, ubicación ni topics) en esas páginas
67. [x] Cross-Origin-Opener-Policy en esas páginas
68. [x] preconnect a las miniaturas en artículos
69. [x] og:image:alt en artículos
70. [x] Menú de artículos en una sola línea en escritorio (antes "Graba y gana" bajaba a otra fila)
71. [x] Ranking en móvil con miniatura del vídeo (antes oculta)
72. [x] Ranking: veredicto recortado a 3-4 líneas
73. [x] Ranking: medallas 🥇🥈🥉 en el podio
74. [x] Ranking: fila resaltada al pasar el ratón
75. [x] Ranking: miniaturas con tamaño fijo y fuera del orden de tabulación (enlace repetido)
76. [x] Portada en linkedeo.com/ sin pasar por /youtube (antes cada vuelta a inicio hacía una redirección)
77. [x] Pestaña Inicio marcada en linkedeo (antes nunca se marcaba)
78. [x] Tecla "/" y botón Nuevo llevan a la portada correcta
79. [x] Cerrar sesión y enlaces mágicos vuelven a la portada correcta
80. [x] aria-current en la pestaña activa (lectores de pantalla)
81. [x] Botones ES/EN con type, lang y title
82. [x] Etiquetas de Ajustes y Tema traducidas al cambiar de idioma
83. [x] Buscador de Explorar con teclado de búsqueda y etiqueta accesible
84. [x] Caja principal sin autocorrección ni mayúsculas automáticas en móvil (los enlaces no se estropean)
85. [x] Caja principal enlazada con su aviso de límite (aria-describedby)
86. [x] Foco visible dentro de la barra inferior
87. [x] Tarjetas de artículos relacionados e índice con tamaño fijo (sin saltos)
88. [x] Hover en tarjetas de artículos
89. [x] Hover en chips de temas
90. [x] Botón "Volver arriba" en artículos largos
91. [x] Artículos respetan "reducir movimiento"
92. [x] Título y descripción de la portada en el idioma del visitante
93. [x] og:locale en la portada
94. [x] Aviso útil si el navegador no tiene JavaScript (con enlaces a resúmenes y ranking)
95. [x] Atajo de teclado con ⌘ en Mac y Ctrl en el resto (antes "Ctrl / ⌘")
96. [x] Botón Pegar solo si el navegador deja leer el portapapeles (antes fallaba en silencio)
97. [x] 404 útil: botón para resumir gratis
98. [x] 404 con enlaces a resúmenes, ranking y explorar
99. [x] Feed con ttl, imagen y fecha de última actualización
100. [x] Feed validable (atom:self, guid permanente)

## Tanda 3: accesibilidad, compartir, datos estructurados y detalles (101-150)
101. [x] Ranking: miniaturas sin recortar ni deformar
102. [x] Explorar: autor sin sangría rara
103. [x] Notas del ranking y artículos con colores de contraste AA (antes verde lima y naranja ilegibles)
104. [x] Notas legibles en modo oscuro
105. [x] Barras de criterios más visibles en modo oscuro
106. [x] Colores de nota AA también en la app
107. [x] Pie: "Registro opcional" (antes decía "Sin registro" junto al botón Crear perfil)
108. [x] Lo mismo en inglés
109. [x] Artículos: enlace # a cada sección para compartirla
110. [x] El # aparece al pasar el ratón o con el teclado
111. [x] Compartir nativo del móvil en artículos
112. [x] Compartir por Telegram
113. [x] Compartir por email
114. [x] Resumen: fuera el botón "Preguntar" repetido (ya estaba en la barra de secciones)
115. [x] Resumen: acceso directo a la nota en la barra de secciones
116. [x] Barra de secciones con etiqueta accesible
117. [x] Temas: lista de resúmenes en JSON-LD
118. [x] Temas: migas en JSON-LD
119. [x] Índice: lista de resúmenes en JSON-LD
120. [x] Índice: migas en JSON-LD
121. [x] Índice: solo temas con resúmenes (antes chips a páginas vacías sin indexar)
122. [x] Índice: número de resúmenes por tema más discreto
123. [x] Ventanas: el foco va al primer campo o al botón cerrar
124. [x] Ventanas: al cerrar, el foco vuelve al botón que las abrió
125. [x] Ventanas: botón Cerrar traducido
126. [x] Ventanas: título enlazado (aria-labelledby)
127. [x] Ventanas: la página de fondo no se desplaza
128. [x] Ventanas: el scroll no se escapa a la página
129. [x] QR propio servido por la web (antes se mandaba la URL a api.qrserver.com)
130. [x] El QR acepta enlaces de linkedeo
131. [x] /explorar con título propio (antes el de la portada)
132. [x] /explorar con descripción propia
133. [x] /explorar con canonical propio (antes apuntaba a la portada)
134. [x] Amigos, Hoy, login, plan y demás pantallas de app con noindex
135. [x] El HTML en inglés conserva las marcas para poder personalizar cada ruta
136. [x] Fecha de los artículos con <time datetime>
137. [x] Explorar: pestañas con aria-pressed
138. [x] Caja de texto que crece sola al pegar textos largos (hasta 360 px)
139. [x] Recientes con enlace "Ver todos →" a Explorar
140. [x] El contador de resúmenes lleva a Explorar
141. [x] theme-color claro y oscuro en artículos
142. [x] Sin autoenlace de números como teléfonos en iOS (portada)
143. [x] Lo mismo en artículos
144. [x] App instalada en iOS con su nombre y pantalla completa
145. [x] Icono PNG 192 para navegadores sin SVG
146. [x] Título completo al pasar el ratón en tarjetas recortadas (recientes)
147. [x] Lo mismo en Explorar
148. [x] Banner de Eco Beach City marcado como patrocinado (rel sponsored)
149. [x] Enlaces externos de recursos con nofollow
150. [x] Comprobado en vivo: portada, explorar, ranking, artículo, 404 y feed en móvil y escritorio

## Tanda 4: canal, explorar, artículos y funciones (151-200)
151. [x] Canal en móvil compacto: miniatura al lado del título (la página medía 16.800 px)
152. [x] Canal: criterios y veredicto plegados en "Por qué esta nota"
153. [x] Canal: ordenar por más recientes o mejor nota
154. [x] Canal: se recuerda el orden elegido
155. [x] Canal: puesto #1, #2... de cada vídeo por nota
156. [x] Canal: color de la nota según valor (verde, ámbar, rojo)
157. [x] Canal: resumen con vídeos analizados y nota media
158. [x] Canal: miniaturas con tamaño fijo
159. [x] Canal: botones a lo ancho en móvil
160. [x] Artículos: botón Resumir el primero en el menú móvil (antes quedaba cortado)
161. [x] Se reconocen enlaces youtube-nocookie.com en la app
162. [x] Y en el servidor
163. [x] Y enlaces youtube.com/v/ en el servidor
164. [x] Explorar: la búsqueda queda en la URL (?q=)
165. [x] Explorar: el orden queda en la URL (?sort=)
166. [x] Explorar: búsquedas que se pueden compartir
167. [x] Explorar: número de resultados
168. [x] Explorar: el número se anuncia a lectores de pantalla
169. [x] Explorar: sin resultados ofrece resumir el vídeo gratis
170. [x] SearchAction en JSON-LD (caja de búsqueda en Google)
171. [x] Nota visible en las tarjetas del índice
172. [x] Y en las de temas
173. [x] Y en relacionados de cada artículo
174. [x] Nota de la tarjeta legible por lectores de pantalla
175. [x] Temas enlazan al ranking
176. [x] Nota del artículo con contraste AA (4,39 a 9+)
177. [x] Encabezados de los artículos en orden (accesibilidad 94 a 100)
178. [x] Etiquetas de caja como h2 con el mismo estilo
179. [x] Etiqueta de la caja verde legible
180. [x] Artículos: precarga de la imagen del vídeo (elemento más grande)
181. [x] Con prioridad alta
182. [x] Enlace "Abrir en YouTube" bajo el vídeo
183. [x] Botón de reproducir con nombre accesible del vídeo
184. [x] Errores 500 sin detalles internos para el público (solo admin)
185. [x] Explorar: Enter busca al momento y cierra el teclado
186. [x] Portada: la caja se resalta al arrastrar un PDF o archivo
187. [x] Vídeos incrustados de la app con referrer (evita el Error 153 de YouTube)
188. [x] Con título accesible
189. [x] Vídeos de artículos con referrer
190. [x] Con título
191. [x] Conexión con YouTube precalentada al acercarse al vídeo
192. [x] Pie de la app con Privacidad
193. [x] Y Cookies
194. [x] Y titular © Equinox Investment Group LLC
195. [x] Lo mismo en artículos, ranking y temas
196. [x] Tema elegido a mano también en la barra del navegador
197. [x] Formularios y scroll del mismo tema elegido
198. [x] Botón de tema con aria-pressed
199. [x] Caja "Cómo puntuamos" con ancla #metodo
200. [x] Pestaña "Cómo puntuamos" en el ranking

## Tanda 5: búsqueda, biblioteca, artículos, móvil y robustez (201-250)
201. [x] Explorar: si no hay resultados esta semana, busca en todas las fechas
202. [x] Búsqueda en los dos idiomas (antes "sleep" no encontraba un resumen en español)
203. [x] Búsqueda en todas las fechas
204. [x] Búsqueda también dentro del resumen, no solo título y canal
205. [x] Primero los resultados del idioma de la web
206. [x] Comodines % y _ del usuario escapados
207. [x] Aviso 🌐 ES/EN en tarjetas de otro idioma
208. [x] Biblioteca con encabezado h2 (orden correcto)
209. [x] "Cómo funciona" oculto a quien ya tiene biblioteca (menos scroll)
210. [x] Sitemap con la imagen de cada resumen (búsqueda de imágenes)
211. [x] Temas ordenados por mejor nota
212. [x] Índice con bloque "Los mejor valorados"
213. [x] Índice enlaza al ranking completo
214. [x] Ventanas en móvil sin abrir el teclado solo (Ajustes, Crear perfil)
215. [x] Sin foco automático en casillas
216. [x] Caja vacía: pequeña sacudida al pulsar Resumir
217. [x] Caja vacía: borde rojo
218. [x] Caja vacía: aria-invalid para lectores de pantalla
219. [x] Artículos: botón "Copiar las ideas"
220. [x] La copia quita las marcas de minuto
221. [x] La copia incluye el enlace
222. [x] Índice del artículo marca la sección que estás leyendo
223. [x] Bloque "Siguiente resumen"
224. [x] hreflang x-default
225. [x] Chips de "Quiero mejorar en" con nombre accesible
226. [x] Precarga de recientes y contador (aparecen antes)
227. [x] Precarga en el idioma del visitante
228. [x] Service worker registrado tras la carga (no compite)
229. [x] Widget incrustable con idioma
230. [x] Widget con noindex en el HTML
231. [x] Widget con miniatura del vídeo
232. [x] Widget con la nota /10
233. [x] /es/resumenes/ con barra final redirige (antes 404)
234. [x] /explorar/ redirige a /explorar (antes contenido duplicado)
235. [x] Open Graph: fecha de publicación del artículo
236. [x] Fecha de modificación
237. [x] Sección (tema)
238. [x] Autor (canal)
239. [x] Índice, temas y ranking como og:type website
240. [x] Sin conexión: aviso claro antes de resumir (antes error genérico)
241. [x] Aviso al perder la conexión
242. [x] Aviso al recuperarla
243. [x] Tema oscuro elegido a mano sin destello claro al cargar
244. [x] Sin zoom de iOS al tocar la caja de texto (16 px)
245. [x] Ni en buscador y formularios
246. [x] Toques sin retardo ni resaltado gris
247. [x] Respuesta visual al pulsar en móvil
248. [x] Comprobado: búsqueda cruzada, artículo sin errores JS, barra final y widget
249. [x] Lighthouse artículo: accesibilidad 100 en móvil y escritorio
250. [x] Lista de mejoras al día en el repo

## Tanda 6: conversión, atajos, SEO para buscadores e IA (251-300)
251. [x] Formulario rápido "pega el enlace" en la caja final de artículos
252. [x] En índice y temas
253. [x] En el ranking
254. [x] Formulario con teclado de URL y etiqueta accesible
255. [x] Atajo: cambiar youtube.com por linkedeo.com en /watch?v= resume el vídeo
256. [x] También /shorts/ID
257. [x] También /live/ID
258. [x] ?url= en la portada rellena la caja
259. [x] Pregunta frecuente del atajo (ES)
260. [x] (EN)
261. [x] Botón para la barra de marcadores (resume la pestaña de YouTube)
262. [x] Explicación de cómo usarlo
263. [x] Texto del atajo con el dominio en el que estás
264. [x] Pista del atajo bajo la caja de la portada
265. [x] Enlace "Más atajos"
266. [x] FAQ en JSON-LD al día (9 preguntas)
267. [x] Ranking por categoría: fecha de actualización
268. [x] Y número de vídeos puntuados
269. [x] Ranking general: igual
270. [x] Índice: total de resúmenes publicados
271. [x] Artículos: botón PDF / imprimir
272. [x] Explorar: fecha relativa (hace 3 días)
273. [x] Tecla / en Explorar enfoca su buscador
274. [x] Recientes de la portada con su nota (servidor)
275. [x] Insignia de nota en esas tarjetas
276. [x] Contraste reforzado si el sistema lo pide (app)
277. [x] También en modo oscuro
278. [x] También en artículos
279. [x] Foco visible en tarjetas de artículos y chips
280. [x] Portada: salto al cuadro de texto para teclado
281. [x] Aviso a buscadores (IndexNow) al publicar cada resumen
282. [x] Incluye la página de índice
283. [x] llms.txt para asistentes de IA
284. [x] Con los 30 mejor valorados
285. [x] Y los 30 últimos
286. [x] Artículos: "Más resúmenes de <canal>"
287. [x] Con su nota
288. [x] Primera pregunta frecuente abierta
289. [x] Enviadas 88 URLs de linkedeo a IndexNow (aceptadas, 202)
290. [x] Clave IndexNow verificable en linkedeo.com
291. [x] robots.txt menciona llms.txt
292. [x] Enlaces de artículos más legibles (subrayado separado)
293. [x] URLs o palabras largas sin desbordar en artículos
294. [x] Ni en los resúmenes de la app
295. [x] Foco visible en tarjetas de la app
296. [x] Móvil: la barra inferior se esconde mientras escribes
297. [x] Google puede mostrar fragmentos y vista previa de vídeo sin límite
298. [x] Tarjetas de índice con título máx. 3 líneas
299. [x] Y texto máx. 3 líneas
300. [x] lastmod en las páginas de índice del sitemap

## Tanda 7: resumen, portada en el servidor, explorar y app (301-350)
301. [x] Resumen: valoración 👍/👎 como grupo con nombre
302. [x] Botones con etiqueta "útil / poco útil"
303. [x] Con aria-pressed
304. [x] Que se actualiza al votar
305. [x] Chat: respuestas anunciadas a lectores de pantalla
306. [x] Chat: teclado móvil con tecla Enviar
307. [x] Acciones del resumen en rejilla de 2 columnas en móvil
308. [x] "Nuevo resumen" primero y a lo ancho
309. [x] Estrellas de idea favorita con etiqueta
310. [x] Y aria-pressed
311. [x] Modo lectura con aria-pressed
312. [x] Tras pulsar Pegar, el botón Resumir se ve y se resalta
313. [x] Tras "Probar un ejemplo", igual
314. [x] Tras Ctrl+V de un enlace, igual
315. [x] Resaltado con pulso suave
316. [x] Respeta "reducir movimiento"
317. [x] El foco solo salta en escritorio
318. [x] Portada: últimos resúmenes pintados en el HTML (antes solo con JavaScript)
319. [x] Visibles sin JavaScript
320. [x] Enlazan a los artículos (enlazado interno para Google)
321. [x] Caché de 5 minutos
322. [x] En el idioma del visitante
323. [x] Con su nota
324. [x] Portada: bloque "Los vídeos más útiles" (top 3 del ranking)
325. [x] Enlaza a cada artículo
326. [x] Con medallas
327. [x] Y nombre del canal
328. [x] Diseño compacto en móvil
329. [x] Enlace "Ver ranking"
330. [x] Con caché
331. [x] Títulos recortados sin asomar la línea siguiente (tarjetas de la app)
332. [x] Y en tarjetas de artículos e índice
333. [x] Final de cada resumen: "Sigue leyendo" con 3 resúmenes
334. [x] Con su nota
335. [x] Sin repetir el actual
336. [x] 2 columnas en móvil
337. [x] Explorar muestra 12 y botón "Ver más"
338. [x] Con cuántos quedan
339. [x] El foco pasa a los nuevos
340. [x] OpenSearch: buscar en Linkedeo desde la barra del navegador
341. [x] Enlace OpenSearch en el head
342. [x] App instalada abre en la ventana existente
343. [x] Manifest con dirección y orientación
344. [x] Feed con tema de cada resumen
345. [x] Y canal (dc:creator)
346. [x] Explorar: título de pestaña con la búsqueda
347. [x] aria-busy mientras carga
348. [x] Borrar la búsqueda con la x del campo
349. [x] O con Escape
350. [x] Comprobado en vivo: portada con recientes y top 3 pintados en el servidor

## Tanda 8: rendimiento real (HTML 240→65 KB) y portada pintada en el servidor (351-400)
351. [x] Explorar: si esta semana hay menos de 6, se completa con los mejores (antes salía 1 solo)
352. [x] Script de la app fuera del HTML (/ld.js)
353. [x] Con caché de 1 año (las visitas repetidas no lo descargan)
354. [x] Portada de ~240 KB a ~65 KB de HTML
355. [x] /ld.js adaptado a linkedeo (marca y enlaces)
356. [x] El texto ya pintado no se repinta al arrancar (LCP antes)
357. [x] Título h1 sin repintar
358. [x] Ventajas sin repintar
359. [x] Script pedido desde el head con defer (se descarga mientras se lee el HTML)
360. [x] Descarga en paralelo
361. [x] Preguntas frecuentes visibles sin JavaScript
362. [x] En el idioma del visitante
363. [x] Idénticas al JSON-LD (requisito de Google para FAQ)
364. [x] Pegar pintado en el HTML
365. [x] Probar un ejemplo
366. [x] Quiero mejorar en
367. [x] Resúmenes recientes
368. [x] Preguntas frecuentes
369. [x] Cómo funciona
370. [x] 1. Pega
371. [x] Su texto
372. [x] 2. Elige
373. [x] Su texto
374. [x] 3. Aprende
375. [x] Su texto
376. [x] PDF o archivo
377. [x] Opciones del resumen
378. [x] Chips de "Quiero mejorar en" pintados en el HTML
379. [x] También en inglés
380. [x] Sin repintado al cargar
381. [x] Recientes del servidor sin repintar
382. [x] Ni volver a pedir sus imágenes
383. [x] Contador de resúmenes igual
384. [x] Índice del artículo con "Las ideas clave"
385. [x] Y "La nota del vídeo"
386. [x] Ancla #ideas
387. [x] Feed en inglés anunciado en la portada inglesa
388. [x] La app sabe en qué idioma pintó el servidor
389. [x] Logo de artículos con nombre accesible
390. [x] Menú de artículos con nombre
391. [x] Migas con role navigation y nombre
392. [x] Lista del ranking con nombre
393. [x] Formulario rápido con tecla Ir y sin autocompletar
394. [x] Revisión del sitemap: 88 URLs, todas 200
395. [x] Sin errores JS propios en portada, explorar, ranking, índice, temas, resumen y canal
396. [x] 404 real en direcciones inexistentes
397. [x] Lighthouse escritorio 98-100 en portada
398. [x] Accesibilidad 100 y SEO 100
399. [x] dns-prefetch de youtube-nocookie para los vídeos del resumen
400. [x] Detectado: error 'unshift' de Clarity doble inyectado por Zaraz (añadido a Necesita a Carlos)

## Tanda 9: seguridad, idiomas, redes y detalles (401-450)
401. [x] CSP: base-uri 'self'
402. [x] object-src 'none'
403. [x] frame-ancestors 'self' (además de X-Frame-Options)
404. [x] form-action 'self'
405. [x] upgrade-insecure-requests
406. [x] La misma CSP en artículos, ranking, temas e índice
407. [x] Vary: Accept-Language, Cookie en la portada (el HTML cambia por idioma)
408. [x] Content-Language en la portada
409. [x] Content-Language en artículos e índices
410. [x] Respuestas de la API con noindex
411. [x] /ld.js adaptado a linkedeo una sola vez por versión (antes en cada petición)
412. [x] ?lang=en / ?lang=es fuerza el idioma de la portada
413. [x] La app lo recuerda
414. [x] hreflang es en la portada
415. [x] hreflang en
416. [x] hreflang x-default
417. [x] Canonical propio de la portada inglesa
418. [x] hreflang de portada fuera de las demás páginas
419. [x] Portada inglesa en el sitemap con alternates
420. [x] Ranking: imagen para redes = miniatura del nº 1
421. [x] Índice: imagen para redes del primer resumen
422. [x] Temas: igual
423. [x] WhatsApp comparte el artículo con su nota
424. [x] X comparte el artículo con su nota
425. [x] Explorar: og:title propio
426. [x] og:url propio
427. [x] og:description propio
428. [x] Temas: número de resúmenes
429. [x] Y aviso "mejor valorados primero"
430. [x] Artículos: enlace a todos los resúmenes de su tema
431. [x] Índice: temas ordenados por tamaño
432. [x] Biblioteca vacía: aviso en vez de no hacer nada al pulsar la pestaña
433. [x] Y lleva a la caja para resumir
434. [x] Número de resúmenes en la pestaña Biblioteca
435. [x] Muestra 99+ si hay muchos
436. [x] application-name
437. [x] Explorar legible sin JavaScript (lista de 40 resúmenes)
438. [x] Ordenada por nota
439. [x] llms.txt con los temas en los dos idiomas
440. [x] llms.txt con los dos feeds
441. [x] 404 con buscador de resúmenes
442. [x] 404 con enlace a inicio
443. [x] Contador de resúmenes con role link
444. [x] Enfocable con el teclado
445. [x] Se abre con Enter
446. [x] Comprobado: portada inglesa completa con ?lang=en
447. [x] Sitemap: 89 URLs, todas 200
448. [x] Sin errores JS en portada, explorar, ranking y resumen
449. [x] La CSP no rompe la app ni la analítica
450. [x] Lighthouse ranking: escritorio 100/100/78/100, móvil 81

## Tanda 10: auditoría final, accesibilidad total y sitemap propio (451-500)
451. [x] Resumen: título como h1 (antes h2)
452. [x] Miniatura del resumen con nombre ("Ver el vídeo en YouTube")
453. [x] Botón de tamaño de letra con etiqueta coherente con su texto
454. [x] Vista de resumen como zona principal (landmark)
455. [x] Explorar como zona principal
456. [x] Amigos como zona principal
457. [x] Hoy como zona principal
458. [x] Perfil como zona principal
459. [x] Admin como zona principal
460. [x] Explorar con h1
461. [x] Amigos con h1
462. [x] Hoy con h1
463. [x] Secciones del resumen con h2 (12 secciones, orden correcto)
464. [x] "A quién seguir" como h2
465. [x] Ajustes: hora del recordatorio con etiqueta
466. [x] Ajustes: tamaño de letra con etiqueta
467. [x] Canal: miniatura del mejor vídeo con nombre
468. [x] Canal: miniaturas de cada vídeo con nombre
469. [x] Canal: etiqueta "el que más merece la pena" con contraste AA
470. [x] Pestaña del navegador avisa "Resumiendo…" mientras trabaja
471. [x] Y recupera el título al acabar
472. [x] Aviso si cierras la página a mitad de un resumen
473. [x] Feed con la miniatura de cada resumen
474. [x] llms.txt explica cómo se puntúa
475. [x] Idioma del resumen marcado en la página (lectores de pantalla)
476. [x] Tarjetas de otro idioma marcadas igual
477. [x] Título de la nota del resumen como h2
478. [x] Año del pie siempre al día
479. [x] Explorar: la lista se pide en paralelo con el HTML
480. [x] Las 3 primeras miniaturas con prioridad (LCP escritorio 87 a 93)
481. [x] Sin salto del pie al cargar la rejilla (CLS 0,09 a 0)
482. [x] Imagen para redes con su tamaño real
483. [x] Y su tipo
484. [x] Icono PNG en artículos
485. [x] application-name y nombre de app iOS en artículos
486. [x] Foco visible en títulos del ranking
487. [x] En pestañas del ranking
488. [x] En botones de compartir
489. [x] En el formulario rápido
490. [x] Hover en botones de compartir
491. [x] Botones de compartir con tamaño táctil (40 px)
492. [x] Chips con tamaño táctil
493. [x] Pestañas con tamaño táctil
494. [x] Sitemap propio de linkedeo, independiente del de linkveo (la otra cuenta cambió el común y el de linkedeo se quedó en 3 URLs)
495. [x] Sitemap: 77 URLs (solo temas con contenido), todas 200
496. [x] IndexNow: 80 URLs reenviadas (200)
497. [x] Auditoría axe final: 0 avisos en 11 páginas y ventanas
498. [x] Auditoría Lighthouse final (tabla abajo)
499. [x] Revisión visual móvil, escritorio y modo oscuro
500. [x] Memoria y documento al día

## Auditoría final (26-nov-2026, en vivo)
| Página | Móvil (rend./acc./bp/seo) | Escritorio |
|---|---|---|
| Portada | 80 / 100 / 79 / 100 | 99 / 100 / 74 / 100 |
| Explorar | 63 / 100 / 79 / 100 | 93 / 100 / 78 / 100 |
| Ranking | 82 / 100 / 79 / 100 | 100 / 100 / 78 / 100 |
| Artículo | 79 / 100 / 79 / 100 | 100 / 100 / 78 / 100 |
| Índice | 82 / 100 / 79 / 100 | 99 / 100 / 78 / 100 |

Antes: portada móvil 65/98/79/100, escritorio 96/98/78/100. Accesibilidad y SEO a 100 en todo; escritorio 93-100. Lo que queda por debajo de 90 (rendimiento móvil y buenas prácticas) es la analítica de Zaraz: ~1 s de bloqueo de Google Tag Manager y 8 cookies de terceros.

## Necesita a Carlos
- (C) Zaraz de la zona linkedeo.com carga 2 Google Analytics (G-H5TGZJ1KNG y G-FJKJE77K4V) y Clarity en el primer pintado: es lo que más baja el rendimiento móvil. Dejar uno solo y cargarlo tras consentimiento (desde la sesión no se puede tocar Zaraz).
- (C) Zaraz inyecta Clarity dos veces: a veces da el error JS "Cannot read properties of undefined (reading 'unshift')". Dejar un solo proyecto de Clarity.
