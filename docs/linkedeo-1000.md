# Linkedeo.com: 1000 mejoras (desde el 7-dic-2026)

Pedido de Carlos (7-dic-2026): "haz e implementa 1000 mejoras, alucinantes, diseño, funcionalidades, etc."
Ritmo: 20 tandas de 50, una cada 30 min; cada tanda programa la siguiente. Todo se publica (push a main → GitHub Actions).
Base anterior: docs/linkedeo-500.md (500 hechas el 26-nov).

Punto de partida 7-dic (Lighthouse portada): móvil 70/100/79/100, escritorio 100/100/78/100. Lo que resta es la analítica que inyecta la zona (Google Tag Manager ~820 ms + Clarity ~215 ms de bloqueo).

Leyenda: [x] hecho y publicado · (C) necesita a Carlos

## Tanda 1: funciones nuevas grandes (M1-M50)
1. [x] Analítica (GA + Clarity) solo tras "Aceptar", en la propia app
2. [x] Cargada tras la primera interacción o 5 s (no compite con el primer pintado)
3. [x] Aviso de cookies propio de Linkedeo (ES/EN), encima de la barra inferior en móvil
4. [x] Botón Rechazar con el mismo peso que Aceptar
5. [x] "Ajustes de cookies" en el pie para cambiar la elección
6. [x] Si la zona ya inyecta la analítica, la app no la carga dos veces
7. [x] Listas de reproducción de YouTube: pega youtube.com/playlist?list=... y se analizan sus 20 primeros vídeos con nota y el mejor
8. [x] Respaldo por RSS para listas
9. [x] Pista en la portada: también canales (@nombre) y listas
10. [x] Resumen: "Post para redes" con texto para LinkedIn
11. [x] Y un hilo de X ya troceado (máx. 275 caracteres por mensaje)
12. [x] Botones de copiar en cada texto
13. [x] Resumen: "Mapa mental" con las ideas clave alrededor del título
14. [x] Mapa mental en una columna en móvil
15. [x] Explorar por tema (8 temas)
16. [x] Filtro por tema en la API (/api/explore?topic=)
17. [x] Temas en ES y EN
18. [x] Botón "🎲 Sorpréndeme": abre un resumen al azar de los mejor valorados
19. [x] Solo elige entre vídeos con nota 6/10 o más
20. [x] Biblioteca: racha de días seguidos resumiendo (🔥)
21. [x] El relleno de "esta semana" respeta el tema elegido
22. [x] Comparador de dos resúmenes en /comparar?a=&b=
23. [x] Resalta el ganador por nota
24. [x] Veredicto "Si solo tienes tiempo para uno"
25. [x] Botón "Comparar los 2" en la biblioteca al seleccionar 2
26. [x] Comparador en una columna en móvil
27. [x] /comparar sin indexar
28. [x] Comparador movido a /versus (/comparar chocaba con el comparador de hoteles de linkveo y redirigía)
29. [x] Reto de 7 días: una acción al día sacada de los hábitos o ideas del vídeo
30. [x] Casillas por día guardadas en el navegador
31. [x] Barra de progreso del reto y confeti al completar 7/7
32. [x] El botón muestra el avance (🎯 3/7, 🏅 al terminar)
33. [x] Recordatorios del reto en el calendario (.ics, 7 avisos a las 9:00)
34. [x] Empezar el reto de nuevo
35. [x] Al seleccionar texto del resumen aparece una barra: copiar cita con enlace
36. [x] Compartir la cita en X
37. [x] Compartir la cita en LinkedIn
38. [x] La barra se oculta con Escape o al desplazarse y no pierde la selección
39. [x] Mapa mental descargable como imagen PNG (1600x1000, radial)
40. [x] Mapa mental copiable como esquema de texto
41. [x] Post: contador de caracteres de LinkedIn (x/3000, en rojo si se pasa)
42. [x] Post: botón "Abrir LinkedIn" con el texto ya puesto
43. [x] Post: "Publicar el primero" del hilo en X
44. [x] Biblioteca exportable a CSV (Excel / Google Sheets, con BOM para acentos)
45. [x] Atajo m: mapa mental
46. [x] Atajo p: post para redes
47. [x] Atajo c: reto de 7 días; s: Sorpréndeme en Explorar (y en la ayuda ?)
48. [x] /versus: copiar enlace de la comparación
49. [x] /versus: "Comparar otros dos" vuelve a la biblioteca
50. [x] /versus: fila con nº de ideas, hábitos y citas de cada vídeo

## Tanda 2: modo 30 segundos, logros, objetivo semanal, copia de seguridad (M51-M100)
51. [x] El resumen en 30 segundos: las ideas a pantalla completa, una a una (botón ⚡ en cada resumen)
52. [x] Avance automático cada 6 s con barras de progreso arriba
53. [x] Tocar a la derecha avanza, a la izquierda vuelve
54. [x] Pausa y reanudar (botón y tecla p); parado por defecto si el sistema pide menos movimiento
55. [x] Flechas, espacio y Escape con teclado; el foco queda dentro y vuelve al botón al cerrar
56. [x] Pantalla final: compartir, convertir en reto de 7 días o verlo otra vez
57. [x] Atajo i para abrirlo
58. [x] "Comparar con…" desde cualquier resumen: eliges otro de tu biblioteca
59. [x] Si no tienes otro guardado, te lleva a Explorar
60. [x] Atajo v para comparar
61. [x] Botón de copiar en cada idea (idea, por qué importa y enlace)
62. [x] Atajos j / k para moverte idea a idea
63. [x] La idea activa queda centrada y marcada
64. [x] Dictar la pregunta del chat con el micrófono (donde el navegador lo permite)
65. [x] El micrófono se pone rojo mientras escucha y se para con otro toque
66. [x] Aviso claro si el micrófono no tiene permiso
67. [x] Barra de progreso de lectura arriba del resumen
68. [x] Botón de volver arriba al bajar mucho
69. [x] Ninguno de los dos sale al imprimir
70. [x] Objetivo semanal en la biblioteca (x/5 esta semana)
71. [x] Toca para cambiarlo: 3, 5, 7 o 10 por semana
72. [x] Celebra una sola vez por semana al cumplirlo
73. [x] Las estadísticas de la biblioteca pasan a 4 casillas (2x2 en móvil estrecho)
74. [x] Idea de hoy en la portada, sacada de tus propios resúmenes
75. [x] Cambia cada día y enlaza al resumen de origen
76. [x] Botón "Otra" para ver una idea distinta
77. [x] Panel "Tus números y logros" (botón 🏅 en la biblioteca, atajo l)
78. [x] Horas ahorradas aproximadas
79. [x] Racha, acciones hechas, ideas favoritas y retos completados
80. [x] 12 logros con su avance (1, 10, 25 y 50 resúmenes, rachas de 3 y 7 días, reto, favoritas, acciones, comparación, repasos, 30 segundos)
81. [x] Aviso con confeti al conseguir un logro nuevo
82. [x] Los logros ya ganados no vuelven a avisar
83. [x] "Compartir mis números" (menú del móvil o copiar)
84. [x] Copia de seguridad: descarga tu biblioteca en un archivo
85. [x] Restaurar la copia en otro navegador o dispositivo
86. [x] Al restaurar se suma a lo que ya hay, sin pisar nada
87. [x] La copia solo acepta datos de la biblioteca y rechaza archivos que no son suyos
88. [x] "Novedades" en el pie con las últimas funciones
89. [x] Punto rojo hasta que las abres
90. [x] Novedades en español e inglés
91. [x] linkedeo.com/azar abre un resumen al azar con nota 6/10 o más
92. [x] /azar respeta el idioma elegido y, si no hay candidatos, cae en cualquier resumen o en Explorar
93. [x] Enlace "Un resumen al azar" en el pie
94. [x] /azar fuera de buscadores (robots y noindex)
95. [x] /versus: botón Compartir con el menú del móvil
96. [x] La primera comparación cuenta como logro
97. [x] La ayuda de atajos (?) incluye i, v, j/k y l
98. [x] Los atajos de la página no se disparan mientras ves el modo 30 segundos
99. [x] Todos los botones nuevos con texto para lectores de pantalla
100. [x] Todo lo nuevo en español e inglés

## Tanda 3: paleta Ctrl+K, Tu 2026, actividad, lectura, nube de palabras, recomendados (M101-M150)
101. [x] Paleta "Buscar y acciones" con Ctrl+K (o Cmd+K en Mac)
102. [x] Busca a la vez en tu biblioteca, tus ideas favoritas y todas las acciones
103. [x] Si no lo tienes, busca en todos los resúmenes de Linkedeo con Enter
104. [x] Navegación con flechas, Enter y Escape; agrupada por secciones
105. [x] Acciones del resumen abierto (30 segundos, mapa, nube, post, reto, comparar, copiar)
106. [x] Búsqueda sin tildes ni mayúsculas
107. [x] Botón "Buscar Ctrl K" en la cabecera (ordenador) y en el pie (móvil)
108. [x] La paleta incluye idioma, tema, novedades, logros y atajos
109. [x] Tu 2026: tu año en Linkedeo en formato historias
110. [x] Tu 2026: número de resúmenes y horas ahorradas del año
111. [x] Tu 2026: tu mes más activo y tu día favorito de la semana
112. [x] Tu 2026: tu vídeo con mejor nota y tus ideas favoritas del año
113. [x] Tu 2026: compartir tu año al final
114. [x] Tu 2026 desde el pie, la paleta y el panel de logros
115. [x] Si aún no hay datos del año, te lleva a Explorar
116. [x] Mapa de actividad de 6 meses (estilo GitHub) en "Tus números"
117. [x] Leyenda de intensidad y nº de días activos
118. [x] Gráfico "Lo que más aprendes" por temas
119. [x] La API devuelve el tema de cada resumen (/api/s y /api/explore)
120. [x] Tu biblioteca guarda tema, autor y nota de cada resumen para las estadísticas
121. [x] Ajustes de lectura: letra normal, serif o muy legible
122. [x] Interlineado amplio
123. [x] Ancho de texto estrecho para leer más cómodo
124. [x] 6 colores de acento para toda la app
125. [x] Velocidad de la voz de "Escuchar" (0,8x a 2x)
126. [x] Botón restablecer y todo guardado en el navegador
127. [x] Atajo a: ajustes de lectura
128. [x] Nube de palabras de cada resumen (sin palabras vacías, en ES y EN)
129. [x] Tamaño y peso según la frecuencia
130. [x] Tocar una palabra te lleva a donde aparece en el resumen y la resalta
131. [x] Atajo w: nube de palabras
132. [x] Tiempo de lectura del resumen junto a la fecha (📖 3 min)
133. [x] "Copiar todo": el resumen completo como texto
134. [x] "Aplicar a mi caso" en cada idea: prepara la pregunta en el chat
135. [x] Dos sugerencias nuevas en el chat: "Explícamelo como si tuviera 12 años" y "Dame un plan de 7 días"
136. [x] Copiar la conversación del chat con el título y el enlace
137. [x] "Sigue aprendiendo": 3 resúmenes del mismo tema al final de cada resumen
138. [x] Excluye los que ya tienes y el mismo vídeo
139. [x] Atajo n: abrir el primer recomendado
140. [x] Recomendados en una columna con miniatura en móvil
141. [x] Menú "⋯ Más": las herramientas secundarias del resumen se agrupan y la barra queda limpia
142. [x] El menú Más abre cada herramienta igual que antes (atajos incluidos)
143. [x] Consejo de Ctrl+K dentro del menú Más
144. [x] Nada de lo nuevo sale al imprimir
145. [x] Animación de resaltado desactivada si el sistema pide menos movimiento
146. [x] La ayuda de atajos (?) incluye Ctrl+K, n, w y a
147. [x] Paleta accesible: combobox con opción activa anunciada al lector de pantalla
148. [x] Colores del mapa de actividad con texto alternativo
149. [x] Botones nuevos con etiqueta para lectores de pantalla
150. [x] Todo lo nuevo en español e inglés

## Tanda 4: para luego, mis ideas, colecciones, temas con recuento, recordatorio diario (M151-M200)
151. [x] "Para luego": botón 🔖 en cada tarjeta de Explorar
152. [x] Y en los resúmenes recomendados al final de cada resumen
153. [x] Lista "Para luego" en tu biblioteca con quitar uno a uno
154. [x] Al abrir un resumen guardado para luego sale solo de la lista
155. [x] Aviso al guardar o quitar
156. [x] "Para luego" también en la paleta Ctrl+K
157. [x] Botón 🔖 accesible (estado pulsado anunciado) y que no abre la tarjeta
158. [x] Nº de resúmenes junto a cada tema en Explorar
159. [x] Se ocultan los temas sin resúmenes
160. [x] Nueva API /api/topics con el recuento por idioma (caché 10 min)
161. [x] Etiqueta del tema en cada tarjeta de Explorar
162. [x] Filtro "⭐ Solo nota 7+" en Explorar (se recuerda)
163. [x] Mensaje claro si el filtro deja la lista vacía
164. [x] Vista de lista compacta en Explorar (se recuerda)
165. [x] Enlace a la página del tema (SEO interno) al elegir un tema
166. [x] "Sorpréndeme" respeta el tema elegido (/azar?topic=)
167. [x] /azar?topic= en el servidor, con caída a cualquier tema si no hay
168. [x] Página /mis-ideas: todas tus ideas favoritas de todos los resúmenes
169. [x] Buscador dentro de tus ideas (sin tildes)
170. [x] Copiar cada idea con su enlace
171. [x] Copiar todas o descargarlas en Markdown
172. [x] "Repasar 5 al azar" en modo historias
173. [x] El repaso cuenta para el logro de repasos
174. [x] Estado vacío que explica cómo marcar ideas con ☆
175. [x] "Mis ideas" en el pie, en la paleta y en los accesos directos de la app instalada
176. [x] Colecciones: selecciona 2 o más resúmenes en la biblioteca y "Compartir colección"
177. [x] Página /coleccion con portada, título y TL;DR de cada resumen (hasta 12)
178. [x] Título de la colección editable que viaja en el enlace
179. [x] Copiar enlace y compartir con el menú del móvil
180. [x] "Guardar todos en mi biblioteca" para quien recibe la colección
181. [x] "Compartir mis 6 últimos resúmenes" desde la paleta
182. [x] /mis-ideas y /coleccion fuera de buscadores
183. [x] Anterior / siguiente de tu biblioteca al final de cada resumen
184. [x] Con el título de cada uno
185. [x] Atajos [ y ] para moverte por tu biblioteca
186. [x] Solo aparece si tienes más de un resumen
187. [x] Recordatorio diario en tu calendario (se repite cada día, con aviso)
188. [x] Eliges la hora (de 7:00 a 22:00)
189. [x] El aviso enlaza a un resumen al azar; también desde la paleta
190. [x] Accesos directos de la app instalada: Un resumen al azar y Mis ideas favoritas
191. [x] Nube de palabras con las palabras originales (con tildes)
192. [x] Botón Buscar de la cabecera compacto en pantallas medianas (ya no empuja ES/EN fuera)
193. [x] Colores de acento con versión clara para el tema oscuro
194. [x] El color de acento por defecto es el verde de Linkedeo
195. [x] Cambiar de tema reaplica el color de acento
196. [x] La ayuda de atajos (?) incluye [ y ]
197. [x] Tarjetas de colección en una columna en móvil
198. [x] Lista "Para luego" con títulos recortados que no rompen el diseño
199. [x] Nada nuevo rompe la impresión (se oculta lo interactivo)
200. [x] Todo lo nuevo en español e inglés

## Tanda 5: seguir leyendo, ideas aplicadas, reflexión, buscar, imagen de cita, carrusel (M201-M250)
201. [x] Se guarda por dónde vas leyendo cada resumen
202. [x] Al volver a un resumen a medias: "Lo dejaste al 45 %" con botón "Seguir leyendo"
203. [x] El aviso desaparece solo si no lo usas
204. [x] Tarjeta "Sigue leyendo" en la portada con miniatura y barra de progreso
205. [x] Solo muestra lecturas a medias (entre 8 % y 92 %) de las últimas 2 semanas
206. [x] La posición viaja en la copia de seguridad
207. [x] Botón 🛠️ en cada idea: "la he aplicado"
208. [x] La idea aplicada queda marcada con un fondo suave
209. [x] Mensaje y vibración breve en el móvil al aplicar una idea
210. [x] Nuevo número en "Tus números": ideas aplicadas
211. [x] Nuevo logro: 10 ideas aplicadas
212. [x] Sección "Reflexiona: 3 preguntas para fijarlo" al final de cada resumen
213. [x] Una de las preguntas usa la primera idea del propio vídeo
214. [x] Las respuestas se guardan solas mientras escribes
215. [x] Copiar tus respuestas con el título y el enlace
216. [x] Se abre sola si ya habías contestado, con el recuento x/3
217. [x] Buscar dentro del resumen (botón y tecla f)
218. [x] Coincidencias marcadas en amarillo, sin tildes ni mayúsculas
219. [x] Saltar entre coincidencias con Enter, Mayús+Enter o flechas
220. [x] Contador de coincidencias anunciado al lector de pantalla
221. [x] Al seleccionar texto: botón "🖼️ Imagen" que crea una imagen cuadrada con la cita
222. [x] La imagen lleva el título del vídeo y linkedeo.com
223. [x] El texto de la cita se ajusta de tamaño para caber
224. [x] Usa el color de acento que hayas elegido
225. [x] Carrusel para redes: portada, una imagen por idea y cierre (1080×1350)
226. [x] Vista previa de todas las imágenes del carrusel
227. [x] Descargar cada imagen o todas de una vez
228. [x] Compartir el carrusel directamente desde el móvil (donde se puede)
229. [x] Portada con el TL;DR y numeración x/total en cada imagen
230. [x] Imagen final con llamada a la acción y enlace al resumen
231. [x] "Desliza →" en cada imagen para animar a pasar
232. [x] El carrusel usa tu color de acento
233. [x] Atajos de dos teclas: g e (Explorar), g b (Biblioteca), g i (Mis ideas), g r (Ranking)
234. [x] No se disparan mientras escribes ni con una ventana abierta
235. [x] Tecla f para buscar en el resumen
236. [x] La ayuda de atajos (?) los incluye
237. [x] Etiqueta "NUEVO" en las tarjetas de Explorar de las últimas 48 h
238. [x] "NUEVO" oculto al lector de pantalla para no repetir
239. [x] Explorar: nuevo orden "👁️ Más vistos"
240. [x] La API de Explorar acepta sort=views
241. [x] /explorar?sort=views se puede enlazar
242. [x] Copiar el resumen en Markdown (para Notion, Obsidian, etc.)
243. [x] Biblioteca: ordenar por "Más antiguos"
244. [x] Biblioteca: ordenar por "Mejor nota"
245. [x] Las herramientas nuevas entran en el menú "⋯ Más"
246. [x] Nada de lo nuevo sale al imprimir; la reflexión no se corta entre páginas
247. [x] Tema oscuro cuidado en el botón "Seguir leyendo"
248. [x] Botones nuevos con etiqueta para lectores de pantalla
249. [x] Ideas aplicadas, reflexiones y "Para luego" incluidos en la copia de seguridad
250. [x] Todo lo nuevo en español e inglés

## Tanda 6: repaso diario, semanas, más de este canal, tuit, tareas, fijar, colecciones (M251-M300)
251. [x] Repaso diario en /mis-ideas con repetición espaciada (cajas de Leitner)
252. [x] Primero piensas la idea y luego la descubres
253. [x] "Sí" la manda más lejos (1, 3, 7, 16 y 35 días); "No" vuelve mañana
254. [x] Hasta 10 ideas al día, con barra de progreso
255. [x] Resultado final ("recordabas 7 de 10") y confeti si aciertas todas
256. [x] Si no toca nada hoy, lo dice y explica cuándo vuelve
257. [x] El repaso cuenta para el logro de repasos y entra en la copia de seguridad
258. [x] Gráfico de resúmenes por semana (12 semanas) en "Tus números"
259. [x] Media semanal y total de esta semana
260. [x] Semanas vacías en gris para ver los huecos
261. [x] Valores del gráfico disponibles para el lector de pantalla
262. [x] "Más de este canal" en cada resumen: otros vídeos del mismo autor con su nota
263. [x] Con miniatura y enlace a todos en Explorar
264. [x] Solo aparece si hay otros vídeos del mismo canal
265. [x] No se repite si ya está en pantalla
266. [x] "En un tuit": el TL;DR recortado a 280 caracteres con el enlace
267. [x] Contador real de X (los enlaces cuentan 23) y botón para publicar
268. [x] Versión corta para LinkedIn o WhatsApp con las 3 ideas clave
269. [x] "Copiar como lista de tareas" (- [ ]) con acciones, hábitos e ideas para Todoist, Notion u Obsidian
270. [x] Fijar resúmenes arriba de tu biblioteca (📌)
271. [x] Los fijados salen primero con cualquier orden
272. [x] Fijar y quitar desde el resumen y aviso al hacerlo
273. [x] Marca ⤓ en la biblioteca para los resúmenes disponibles sin conexión
274. [x] El icono de la app instalada muestra cuántos tienes "Para luego"
275. [x] Explorar: sugerencias al escribir (canales y títulos de tu biblioteca)
276. [x] Explorar recuerda tu último orden y tema
277. [x] Flechas del teclado para moverte entre tarjetas de Explorar
278. [x] La ayuda de atajos lo incluye
279. [x] Mis ideas: pestañas Todas, Aplicadas y Sin aplicar
280. [x] Las pestañas se combinan con el buscador
281. [x] Colecciones: "Guardar esta colección" en tu navegador
282. [x] Lista "Mis colecciones" en /coleccion con su nº de resúmenes
283. [x] Borrar una colección guardada
284. [x] /coleccion sin parámetros muestra tus colecciones
285. [x] Colecciones y fijados entran en la copia de seguridad
286. [x] Paleta Ctrl+K: "Repaso diario de ideas" y "Mis colecciones"
287. [x] Las herramientas nuevas van al menú "⋯ Más"
288. [x] Carrusel: el título largo del pie acaba en "…" en vez de cortarse
289. [x] Comprobado en vivo: seguir leyendo guarda y muestra la posición (36 %)
290. [x] Comprobado en vivo: buscar en el resumen encuentra y salta (1/13)
291. [x] Comprobado en vivo: ideas aplicadas, reflexión y carrusel de 10 imágenes
292. [x] Comprobado en vivo: orden "Más vistos" en Explorar
293. [x] Las preguntas del repaso se anuncian al lector de pantalla
294. [x] Foco al botón correcto en cada paso del repaso
295. [x] Botones de borrar con el nombre de lo que borran
296. [x] Barras y tarjetas nuevas adaptadas al tema oscuro
297. [x] Tarjetas de "Más de este canal" compactas en móvil
298. [x] Datos solo en tu navegador, sin cuentas ni servidores nuevos
299. [x] Sin cookies ni scripts de terceros nuevos
300. [x] Todo lo nuevo en español e inglés

## Tanda técnica: offline, vigilancia, velocidad real, almacenamiento, actualizaciones (M301-M350, 18-dic)
301. [x] Service worker propio de Linkedeo (antes usaba el de Linkveo y sin conexión caía en /youtube)
302. [x] Páginas: red primero con copia guardada; sin conexión abre la última versión o la portada
303. [x] Resúmenes (/api/s): se abren al instante desde la copia y se refrescan por detrás
304. [x] Explorar funciona sin conexión con la última lista vista
305. [x] Miniaturas de YouTube guardadas en el dispositivo (máx. 300, se podan solas)
306. [x] El script versionado (ld.js) se guarda una vez y no se vuelve a bajar
307. [x] Al activarse borra las cachés antiguas (incluida la de Linkveo en este dominio)
308. [x] La portada y Explorar se guardan al instalar, listas para el modo sin conexión
309. [x] /healthz: estado del servicio (base de datos, tiempo de respuesta y versión) para vigilancia externa
310. [x] /api/ld/report recoge errores de la app e informes del navegador (CSP, avisos), anónimos y agrupados por día
311. [x] Cabeceras Reporting-Endpoints y report-to en la CSP de la app
312. [x] /api/ld/vitals recoge la velocidad real de los usuarios (Web Vitals)
313. [x] Métricas por móvil y escritorio, con la ruta normalizada (sin ids de resumen)
314. [x] Tope diario de muestras para no llenar la base de datos
315. [x] Tablas ld_err y ld_rum creadas solas en D1 la primera vez
316. [x] /api/ld/health (solo con clave de admin): p75 de cada métrica en 7 días y errores más repetidos
317. [x] Si el navegador se queda sin espacio, borra primero copias de resúmenes que ya no están en tu biblioteca
318. [x] La poda conserva la biblioteca y "Para luego"
319. [x] Reintenta el guardado tras podar, sin perder lo que estabas haciendo
320. [x] Pide almacenamiento persistente al llegar a 5 resúmenes (el navegador no borra tu biblioteca)
321. [x] Varias pestañas abiertas se sincronizan (BroadcastChannel)
322. [x] La otra pestaña repinta la biblioteca sola, sin recargar
323. [x] Aviso "Hay una versión nueva de Linkedeo" con botón Actualizar
324. [x] Detecta service worker nuevo y lo activa al aceptar, con recarga única
325. [x] Comprueba si hay despliegue nuevo cada 20 min con la pestaña abierta (sin molestar si estás escribiendo)
326. [x] Busca actualizaciones del service worker cada 30 min solo con la pestaña visible
327. [x] El aviso se puede cerrar y no sale al imprimir
328. [x] Errores de JavaScript enviados al servidor (máx. 5 por visita, sin repetir)
329. [x] Promesas rechazadas sin capturar también se registran
330. [x] Ignora ruido de terceros (analítica, extensiones, ResizeObserver)
331. [x] Sin datos personales: rutas de resumen anonimizadas
332. [x] Usa sendBeacon: no frena la página
333. [x] Medición de LCP real
334. [x] Medición de CLS por ventanas (como Google)
335. [x] Medición de INP (respuesta a toques y clics)
336. [x] FCP y TTFB
337. [x] Solo 1 de cada 4 visitas, enviado al ocultar o cerrar la página
338. [x] Sin cookies ni scripts de terceros para medir
339. [x] Modo ligero con "ahorro de datos" o conexión 2G: sin confeti ni transiciones
340. [x] Miniaturas más pequeñas en modo ligero
341. [x] Transiciones suaves entre pantallas (View Transitions), desactivadas si el sistema pide menos movimiento
342. [x] Miniaturas de YouTube en WebP (unos 30 % menos de peso)
343. [x] Vuelta automática a JPG si un vídeo no tiene miniatura WebP
344. [x] Imágenes con descodificación asíncrona (no bloquean el scroll)
345. [x] Listas largas con content-visibility: el navegador no pinta lo que no se ve
346. [x] Explorar cancela la petición anterior al cambiar de filtro (sin resultados cruzados)
347. [x] Cargar un resumen tiene tiempo máximo (15 s) y un reintento si falla la red
348. [x] Al volver la conexión, Explorar se recarga si estaba vacío; el modo 30 segundos se pausa con la pestaña oculta
349. [x] La pantalla no se apaga mientras escuchas un resumen en voz alta (Wake Lock)
350. [x] Precarga del script y conexión previa a las miniaturas en la cabecera HTTP (Link); y Linkedeo entra en las pruebas de humo de cada despliegue (portada, Explorar, API, estado, service worker, sitemap)

## Necesita a Carlos
- (C) La zona linkedeo.com sigue inyectando Google Analytics y Clarity sin consentimiento (Worker analytics-all y/o Zaraz). La app ya los carga sola tras "Aceptar"; falta quitar la inyección de la zona como se hizo en linkveo el 26-nov. El entorno me bloqueó hacerlo desde su Chrome.
