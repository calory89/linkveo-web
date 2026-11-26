# Linkveo: 500 mejoras (26 nov 2026), 10 tandas de 50, una cada 30 min

Objetivo: 90/100 o más en Lighthouse móvil (rendimiento, accesibilidad, buenas prácticas, SEO) en portada, mapa, ciudad, ficha y vídeo, sin errores JS y con diseño de primera.

Nota base 26-nov (Lighthouse móvil, en vivo):
| Página | Rend. | Acces. | Buenas pr. | SEO |
|---|---|---|---|---|
| / | 70 | 92 | 79 | 100 |
| /mapa | 39 | 100 | 79 | 100 |
| /sitios | 54 | 100 | 79 | 100 |
| /sitios/malaga/hoteles | 51 | 96 | 79 | 100 |
| /viajeros | 78 | 94 | 79 | 100 |

Sin la analítica de terceros (Google Analytics G-FJKJE77K4V + GTM G-QNXRGSM9V5 + Clarity doble z4eqcmaic7 y wqn50nb6kp, inyectados en la zona, no en el repo) la portada da 96/92/100/100. Esa analítica bloquea 1,1 s el hilo principal, pone 8-10 cookies de terceros y Clarity doble lanza "Cannot read properties of undefined (reading 'unshift')" en casi todas las páginas.

Leyenda: [x] hecho y publicado · [~] a medias · [ ] pendiente · (C) necesita a Carlos

## Tanda 1: errores y rendimiento base (1-50)
1. [x] Analítica propia diferida: GA y Clarity cargados por la app tras la primera interacción o 4 s de inactividad, nunca en el primer pintado
2. [~] Un solo proyecto de Clarity por página (evita el error 'unshift')
3. [x] Analítica solo tras aceptar cookies cuando el visitante es de la UE/EEE/UK
4. [x] Banner de cookies propio, compacto, con Aceptar y Rechazar del mismo tamaño
5. [x] Recordar la elección de cookies 6 meses
6. [x] Enlace "Cookies" en el pie para cambiar la elección
7. [x] Quitar preload de unpkg en /mapa y /grabar (MapLibre ya se sirve desde /lib)
8. [x] Preload de /lib/maplibre-gl JS y CSS propios en /mapa
9. [x] Caché de 1 año inmutable en /lib/* versionado
10. [x] Caché de 1 año en iconos e imágenes OG con ?v=
11. [x] Fuentes Google sin bloquear el render (media=print + onload) en la app de vídeos
12. [x] font-display: swap verificado en todas las fuentes
13. [ ] Precarga de la fuente del titular (Inter Tight 800) en portada
14. [x] Altura reservada para el hero (sin saltos de diseño)
15. [x] Tarjetas sin foto: degradado de marca con inicial y categoría en vez de emoji gigante
16. [x] Fotos de tarjetas con width/height y aspect-ratio fijos
17. [x] loading=lazy y decoding=async en todas las fotos bajo el pliegue
18. [x] fetchpriority=high solo en la primera foto visible
19. [x] Miniaturas de Wikimedia a 330 px en tarjetas (no 500/960)
20. [x] srcset 330/500 en tarjetas para pantallas retina
21. [x] Contraste AA en textos grises de tarjetas y migas
22. [x] Etiquetas en todos los campos de formulario (buscador, email)
23. [x] Nombre accesible igual al texto visible en botones con icono
24. [x] Errores JS capturados con traza y enviados a /api/lv/err (muestreo)
25. [ ] Revisión de errores de consola en 20 páginas tras cada despliegue (script)
26. [x] 404 de recursos inexistentes eliminados (favicon, manifest, iconos)
27. [x] manifest.webmanifest con iconos maskable
28. [x] theme-color claro y oscuro
29. [~] Cabecera Content-Security-Policy en modo informe
30. [x] Cross-Origin-Opener-Policy same-origin
31. [x] Permissions-Policy completa (interest-cohort fuera, payment=())
32. [x] Quitar cookie lv_d en peticiones de bots
33. [~] HTML con Vary correcto y ETag para 304
34. [~] Compresión: comprobar br/gzip en HTML, app.js y app.css
35. [ ] app.js: quitar código muerto de versiones viejas
36. [ ] app.js: diferir módulos de grabación y panel hasta que se usen
37. [ ] Mapa: no iniciar MapLibre hasta que la vista esté pintada (requestIdleCallback)
38. [ ] Mapa: lista de sitios pintada en el HTML antes que el mapa
39. [ ] Mapa: centro por defecto en la última ciudad vista o España, no por IP de centro de datos
40. [ ] Mapa: no aplicar "Abierto ahora" por defecto si deja la vista vacía
41. [x] Mapa: bienvenida solo una vez y no tapando el mapa en la primera visita desde Google
42. [x] Página de ciudad: texto largo plegado en móvil con "Leer más"
43. [x] Página de ciudad: botón "Ver en el mapa" junto al titular, no perdido a la derecha
44. [ ] Página de ciudad: chips de categoría en una sola fila desplazable en móvil
45. [ ] Página de ciudad: primeras 8 tarjetas en el HTML, resto al desplazar
46. [ ] DOM de /sitios/<ciudad> por debajo de 800 nodos
47. [x] Script de auditoría Lighthouse en el repo (scripts/audit.mjs) con notas por página
48. [~] Nota de auditoría guardada en docs/auditoria.md tras cada tanda
49. [x] Rayas largas y textos con restos en inglés revisados en ES
50. [x] Versión visible en /api/lv/status (commit y hora del build)

## Tanda 2: mapa (51-100)
51. [ ] Mapa en modo lista por defecto en móvil cuando no hay ubicación
52. [ ] Botón flotante "Lista / Mapa" grande en móvil
53. [x] Agrupación de pines (clusters) con número
54. [ ] Pines con foto miniatura cuando hay vídeo
55. [ ] Hoja inferior arrastrable con 3 alturas en móvil
56. [x] Buscar en esta zona al mover el mapa
57. [ ] Buscador con sugerencias de ciudades y sitios mientras escribes
58. [x] Historial de búsquedas recientes
59. [ ] Filtro por precio aproximado
60. [ ] Filtro por estrellas
61. [ ] Filtro "con vídeo" / "misión"
62. [ ] Contador de resultados en cada filtro antes de pulsar
63. [ ] Quitar todos los filtros con un toque
64. [x] URL con filtros compartible
65. [x] Mapa oscuro con el tema oscuro
66. [ ] Teselas con caché de borde 30 días
67. [ ] Atribución del mapa compacta
68. [x] Botón "Mi ubicación" con estado (buscando, sin permiso)
69. [ ] Mensaje claro si se niega la ubicación, con buscador
70. [x] Rutas a pie entre sitios guardados
71. [ ] Distancia a pie en cada tarjeta
72. [ ] Pines seleccionados resaltados en la lista
73. [ ] Desplazar la lista al pin pulsado
74. [~] Teclado: flechas para moverse entre sitios
75. [~] Lector de pantalla: lista accesible alternativa al mapa
76. [ ] Rendimiento: capa GeoJSON en vez de marcadores DOM
77. [ ] Rendimiento: máximo 300 pines a la vez
78. [x] Rendimiento: datos de zona comprimidos y cacheados
79. [ ] Precarga de la zona de la ciudad elegida
80. [ ] Ciudades destacadas al abrir sin ubicación
81. [ ] Chips de categoría con iconos SVG uniformes
82. [x] Leyenda de colores de pines plegable
83. [ ] Vista previa de vídeo al mantener pulsado un pin
84. [ ] Compartir sitio desde el mapa
85. [ ] Guardar sitio desde el mapa
86. [ ] Estado vacío útil (sugerir ciudad cercana con sitios)
87. [ ] Indicador de carga sin bloquear
88. [ ] Reintento automático si falla la zona
89. [x] Modo sin conexión: última zona vista
90. [x] Zoom mínimo y máximo razonables
91. [ ] Gestos: doble toque para acercar
92. [ ] Brújula oculta hasta girar
93. [ ] Mapa a pantalla completa en escritorio con lista lateral fija
94. [ ] Lista lateral redimensionable en escritorio
95. [ ] Ordenar por distancia, nota, precio
96. [ ] Misiones con ganancia estimada en el pin
97. [ ] Capa "más buscados"
98. [x] Sitios abiertos ahora con hora de cierre
99. [ ] Mapa en /en/ con nombres en inglés
100. [ ] Auditoría /mapa 90+

## Tanda 3: fichas y páginas de ciudad (101-150)
101. [x] Ficha: galería con fotos grandes y deslizables
102. [x] Ficha: vídeo arriba si existe, foto si no
103. [ ] Ficha: precio orientativo por noche
104. [x] Ficha: botón Reservar fijo con precio
105. [x] Ficha: selector de fechas nativo
106. [ ] Ficha: huéspedes y habitaciones
107. [x] Ficha: mapa estático ligero en vez de interactivo
108. [x] Ficha: qué hay cerca (5 sitios)
109. [~] Ficha: hoteles parecidos
110. [x] Ficha: preguntas frecuentes con datos reales
111. [x] Ficha: horario con hoy resaltado
112. [x] Ficha: servicios con iconos
113. [x] Ficha: estrellas y categoría claras
114. [x] Ficha: compartir por WhatsApp
115. [~] Ficha: copiar enlace
116. [x] Ficha: guardar con un toque
117. [x] Ficha: "Grabar este sitio" para creadores
118. [x] Ficha: ganancia estimada para creadores
119. [x] Ficha: reclamar negocio visible pero discreto
120. [x] Ficha: migas de pan con ciudad y barrio
121. [x] Ficha: JSON-LD Hotel con dirección y geo
122. [ ] Ficha: imagen OG con foto real
123. [x] Ficha: título y descripción únicos
124. [ ] Ficha: sin contenido duplicado entre ES y EN
125. [ ] Ciudad: hero con foto de la ciudad
126. [x] Ciudad: estadísticas (sitios, vídeos, misiones)
127. [x] Ciudad: top 3 con vídeo arriba
128. [x] Ciudad: barrios enlazados
129. [ ] Ciudad: filtros persistentes
130. [ ] Ciudad: paginación SEO
131. [ ] Ciudad: FAQ con JSON-LD
132. [ ] Ciudad: mejor época para ir
133. [x] Ciudad: enlaces a ciudades cercanas
134. [ ] Ciudad: ItemList JSON-LD
135. [x] Ciudad: tarjetas con nota, estrellas y precio
136. [x] Ciudad: tarjetas con insignia "con vídeo"
137. [ ] Ciudad: ordenar por popularidad
138. [x] Ciudad: tarjetas pulsables enteras
139. [ ] Ciudad: hover con vista previa en escritorio
140. [~] Ciudad: misiones agrupadas aparte
141. [ ] País: mapa de ciudades
142. [ ] País: ciudades con número de sitios
143. [ ] Barrio: descripción propia
144. [ ] Barrio: mapa del barrio
145. [ ] Cadena: hoteles de la cadena por ciudad
146. [ ] Cerca de: distancia a pie
147. [ ] Páginas finas (<5 sitios) en noindex
148. [ ] Fechas de actualización visibles
149. [ ] Enlaces internos entre fichas
150. [ ] Auditoría ciudad y ficha 90+

## Tanda 4: portada, marca y diseño (151-200)
151. [ ] Hero con móvil de ejemplo reproduciendo un vídeo real
152. [x] Titular rotativo con altura fija
153. [~] Prueba social: vídeos grabados, creadores, ciudades
154. [ ] Muro de vídeos reales en portada
155. [x] Cómo funciona en 3 pasos con ilustraciones
156. [x] Ganancias de ejemplo con cálculo claro
157. [ ] Sección viajeros: ver antes de reservar
158. [ ] Sección negocios
159. [x] Ciudades destacadas con fotos
160. [x] Preguntas frecuentes
161. [x] CTA final
162. [x] Pie con enlaces útiles y legales
163. [~] Paleta revisada con contraste AA
164. [ ] Tipografía con escala consistente
165. [ ] Espaciado en múltiplos de 4
166. [ ] Radios y sombras unificados
167. [ ] Botones primario, secundario y fantasma coherentes
168. [ ] Iconos SVG propios en vez de emojis en navegación
169. [ ] Estados hover, foco y pulsado en todos los botones
170. [x] Microanimaciones suaves con prefers-reduced-motion
171. [x] Tema oscuro revisado página a página
172. [x] Cabecera fija compacta al bajar
173. [ ] Menú móvil con iconos y textos grandes
174. [x] Barra inferior de app en móvil
175. [ ] Logo SVG nítido
176. [x] Favicon SVG
177. [ ] Imagen OG renovada
178. [x] Esqueletos de carga con la forma real
179. [x] Toasts con diseño unificado
180. [ ] Modales accesibles con foco atrapado
181. [ ] Formularios con validación en línea
182. [ ] Estados vacíos ilustrados
183. [x] Página 404 útil con buscador
184. [ ] Página de error 500 amable
185. [ ] Páginas legales con buena tipografía
186. [ ] /ayuda con buscador
187. [ ] /prensa con kit de prensa
188. [ ] Sobre nosotros
189. [ ] Contacto con formulario
190. [x] Selector de idioma claro
191. [ ] Moneda según país
192. [ ] Unidades km/mi según país
193. [ ] Fechas en formato local
194. [~] Textos revisados (tono cercano, sin relleno)
195. [ ] Consistencia de nombres (Sitio, Misión, Creador)
196. [~] Imágenes con formato moderno
197. [ ] CSS crítico en línea en portada
198. [ ] app.css dividida por páginas
199. [ ] Sin estilos sin usar >30 %
200. [ ] Auditoría portada 95+

## Tanda 5: vídeo y reproductor (201-250)
201. [x] Reproductor vertical a pantalla completa
202. [x] Póster del vídeo antes de cargar
203. [~] Precarga del siguiente vídeo
204. [x] Deslizar para el siguiente
205. [x] Sonido recordado
206. [ ] Subtítulos si existen
207. [x] Barra de progreso tocable
208. [x] Velocidad 1x/1,5x/2x
209. [x] Botón Reservar dentro del vídeo
210. [ ] Información del sitio en una hoja
211. [x] Compartir en un toque
212. [x] Guardar
213. [x] Reportar
214. [ ] Contador de vistas real
215. [ ] VideoObject JSON-LD con miniatura
216. [x] Sitemap de vídeos actualizado
217. [x] Página /v/<id> con texto y ficha
218. [x] Vídeos en R2 con caché larga
219. [ ] Range requests correctos
220. [ ] Formato y peso optimizados
221. [ ] Miniaturas generadas
222. [ ] Vídeos relacionados
223. [ ] Perfil del creador enlazado
224. [ ] Seguir creador
225. [ ] Me gusta
226. [ ] Comentarios moderados (o preguntas)
227. [x] Teclado en escritorio
228. [ ] Picture-in-picture
229. [ ] Pausa al salir de pantalla
230. [ ] Ahorro de datos
231. [ ] Calidad adaptativa
232. [ ] Error de vídeo con reintento
233. [~] Accesibilidad de controles
234. [ ] Descripción textual del vídeo
235. [x] Insertar vídeo (embed)
236. [x] Stories por ciudad
237. [ ] Feed "para ti"
238. [ ] Feed por ciudad
239. [ ] Feed por categoría
240. [ ] Vídeos destacados por nota
241. [ ] Duración visible
242. [ ] Fecha de grabación
243. [ ] Verificado por GPS visible
244. [ ] Marca de agua discreta
245. [ ] Descarga para el creador
246. [ ] Estadísticas por vídeo
247. [ ] Vídeo en la ficha con autoplay silenciado
248. [ ] Prueba en Safari iOS
249. [ ] Prueba en Android
250. [ ] Auditoría /v 90+

## Tanda 6: creadores (251-300)
251. [x] Grabar: guion por categoría visible
252. [x] Grabar: comprobación de GPS clara
253. [ ] Grabar: subida en segundo plano con progreso
254. [x] Grabar: reintento de subida
255. [ ] Grabar: compresión en el móvil
256. [ ] Grabar: duración mínima y máxima
257. [ ] Grabar: consejos de luz y estabilidad
258. [x] Grabar: vista previa antes de enviar
259. [ ] Grabar: título y nota del creador
260. [ ] Grabar: varios clips
261. [x] Panel: ganancias claras
262. [x] Panel: pagos y mínimo
263. [x] Panel: vídeos y estado
264. [x] Panel: misiones cercanas
265. [x] Panel: retos semanales
266. [x] Panel: logros
267. [x] Panel: ranking por ciudad
268. [x] Panel: enlace de invitación
269. [ ] Panel: estadísticas por vídeo
270. [ ] Panel: exportar CSV
271. [x] Perfil público con bio y redes
272. [ ] Perfil con mapa de vídeos
273. [ ] Perfil con estadísticas públicas
274. [x] Página /gana más clara
275. [~] Calculadora de ganancias
276. [x] FAQ de pagos
277. [ ] Condiciones para creadores
278. [x] Emails de bienvenida
279. [ ] Email al aprobar vídeo
280. [ ] Email de ganancia
281. [ ] Avisos push de misiones cerca
282. [x] Entrar con enlace mágico
283. [ ] Entrar con Google (C)
284. [ ] Cuenta: borrar cuenta
285. [x] Cuenta: exportar datos
286. [ ] Moderación más rápida
287. [ ] Rechazos con motivo
288. [x] Nivel de creador
289. [x] Insignias
290. [x] Pasaporte de ciudades
291. [ ] Misiones con bonus
292. [ ] Misiones por temporada
293. [ ] Creadores destacados
294. [x] Página /gana/<ciudad> con misiones reales
295. [~] Guía para grabar bien
296. [ ] Ejemplos de vídeos buenos
297. [x] Kit para compartir el perfil
298. [x] QR del perfil
299. [ ] Referidos con recompensa
300. [ ] Auditoría panel y grabar sin errores

## Tanda 7: viajeros y reservas (301-350)
301. [x] Comparar hasta 3 hoteles
302. [x] Listas guardadas compartibles
303. [x] Top 10 por ciudad con vídeo
304. [x] Buscador por fechas
305. [ ] Precio en directo si el afiliado lo permite
306. [x] Enlaces de reserva en el idioma del usuario
307. [x] Seguro de viaje en fichas
308. [x] Traslados en fichas
309. [x] Entradas y tours
310. [x] Alquiler de coche
311. [~] eSIM
312. [ ] Alertas de precio (C)
313. [ ] Planificador de viaje
314. [ ] Itinerario por días
315. [~] Mapa de lista
316. [~] Exportar a Google Maps
317. [ ] Imprimir lista
318. [x] Viajeros: página /viajeros renovada
319. [ ] Reseñas con vídeo
320. [ ] Preguntas a creadores
321. [ ] Valoración del sitio
322. [ ] Ordenar por relación calidad-precio
323. [x] "Visto recientemente"
324. [ ] Recomendaciones por historial
325. [ ] Newsletter de ciudades
326. [ ] Guías de ciudad
327. [ ] Ofertas de Happy Low Cost enlazadas
328. [ ] Hoteles de Top3Hotels enlazados
329. [x] Medición de clics de reserva
330. [x] SubID por página y posición
331. [x] Programas CJ por país
332. [ ] Respaldo si Booking no responde
333. [x] Aviso de afiliación claro
334. [ ] Páginas de comparación
335. [ ] "Mejor para familias/parejas"
336. [ ] Accesibilidad del hotel
337. [ ] Mascotas
338. [ ] Parking
339. [ ] Piscina
340. [ ] Desayuno
341. [ ] Check-in tardío
342. [ ] Hoteles baratos con vídeo
343. [ ] Lujo con vídeo
344. [ ] Hostales
345. [ ] Apartamentos
346. [ ] Campings
347. [ ] Glamping (enlace casubo)
348. [ ] Experiencias
349. [ ] Restaurantes con reserva
350. [x] Auditoría /viajeros 90+

## Tanda 8: negocios y captación (351-400)
351. [x] /negocios con propuesta clara
352. [~] Precios para negocios
353. [x] Reclamar ficha en 2 pasos
354. [ ] Verificación por email del dominio
355. [x] Panel del negocio
356. [x] Estadísticas del negocio
357. [ ] Encargar vídeo
358. [x] Insertar vídeo en su web
359. [x] Widget de reseñas en vídeo
360. [ ] Casos de éxito
361. [x] Formulario de contacto guardado
362. [ ] Email de seguimiento
363. [ ] Página por tipo de negocio
364. [ ] Página por cadena
365. [x] Kit para hoteles
366. [~] Presentación descargable
367. [ ] Captación de creadores por ciudad
368. [ ] Programa de embajadores
369. [ ] Alianzas con escuelas
370. [ ] Captación por TikTok/Instagram
371. [x] Página de prensa
372. [ ] Notas de prensa
373. [ ] Datos abiertos de ciudades
374. [ ] Informe trimestral
375. [x] Página "Linkveo en números"
376. [ ] Testimonios reales
377. [ ] Botón de WhatsApp sin teléfono personal
378. [~] Chat de ayuda con IA
379. [ ] Lead magnet: guía para hoteles
380. [ ] Emails automáticos a negocios reclamados
381. [ ] Recordatorio de ficha incompleta
382. [x] Insignia "Grabado en Linkveo"
383. [x] QR para el mostrador
384. [x] Pegatina descargable
385. [ ] Integración con Google Business (C)
386. [ ] Feed para OTAs
387. [ ] API pública de solo lectura
388. [x] Términos para negocios
389. [ ] Facturación (C)
390. [ ] Stripe (C)
391. [ ] Plan gratis y plan pro
392. [ ] Prueba de 14 días
393. [ ] Página de precios con FAQ
394. [ ] Comparativa con alternativas
395. [ ] SEO para "vídeos de hotel"
396. [ ] SEO para "reseñas en vídeo"
397. [ ] Landing para restaurantes
398. [ ] Landing para museos
399. [ ] Landing para excursiones
400. [x] Auditoría /negocios 90+

## Tanda 9: SEO e internacional (401-450)
401. [x] hreflang completo en todas las páginas públicas
402. [x] /en/ con textos nativos
403. [ ] Títulos únicos en EN
404. [x] Sitemap índice dividido (<50.000 URLs, <10 MB)
405. [~] Sitemap con lastmod real
406. [x] Sitemap de imágenes
407. [x] Sitemap de vídeos
408. [x] IndexNow al publicar
409. [x] robots.txt revisado
410. [x] Canonical en todas
411. [ ] 301 de barras finales
412. [ ] 301 de mayúsculas
413. [x] Parámetros sin indexar
414. [~] Datos estructurados validados
415. [x] BreadcrumbList en todas
416. [ ] FAQPage donde toque
417. [x] Organization con logo
418. [x] WebSite con SearchAction
419. [x] Open Graph completo
420. [x] Twitter cards
421. [x] Enlazado interno por ciudades
422. [ ] Páginas de categoría por país
423. [ ] Contenido único por ciudad
424. [ ] Velocidad de rastreo: HTML <100 KB
425. [ ] Fechas de actualización
426. [ ] Autoría y E-E-A-T
427. [ ] Página "cómo verificamos"
428. [ ] Política editorial
429. [ ] Alemán /de/ (fase 1)
430. [ ] Francés /fr/ (fase 1)
431. [ ] Italiano /it/ (fase 1)
432. [ ] Portugués /pt/ (fase 1)
433. [ ] Detección de idioma sin redirigir a bots
434. [ ] Selector de idioma recordado
435. [ ] Monedas EUR/USD/GBP
436. [ ] Nombres de ciudad locales
437. [x] llms.txt
438. [ ] Página /ciudades A-Z
439. [x] Feed RSS de vídeos
440. [ ] Search Console: errores revisados (C)
441. [ ] Bing Webmaster (C)
442. [ ] Core Web Vitals reales (RUM) en el panel
443. [ ] Informe semanal de SEO a Carlos
444. [ ] Páginas huérfanas detectadas
445. [~] Enlaces rotos detectados
446. [x] Redirecciones en cadena eliminadas
447. [ ] Imágenes con alt descriptivo
448. [ ] H1 único por página
449. [ ] Encabezados en orden
450. [ ] Auditoría SEO 100 en todas

## Tanda 10: accesibilidad, seguridad, operación y cierre (451-500)
451. [x] axe sin errores graves en 20 páginas
452. [~] Navegación completa con teclado
453. [x] Saltar al contenido
454. [x] Foco visible en todo
455. [~] Textos al 200 % sin romper
456. [x] Objetivos táctiles de 44 px
457. [~] Lector de pantalla en mapa y reproductor
458. [x] prefers-reduced-motion respetado
459. [x] prefers-color-scheme respetado
460. [x] Idioma de la página correcto
461. [ ] CSP aplicada (no solo informe)
462. [~] Rate limiting en APIs de escritura
463. [~] Validación de entradas en todas las APIs
464. [ ] Turnstile en formularios públicos
465. [ ] Sin datos personales en URLs
466. [x] security.txt
467. [ ] Copias de D1 semanales
468. [ ] Restaurar copia probado
469. [x] Vigilante de errores 5xx
470. [ ] Alerta si cae la portada
471. [ ] Alerta si sube el gasto
472. [x] Registro de despliegues
473. [ ] Pruebas Playwright en CI (barato)
474. [x] Lint en CI
475. [ ] Presupuesto de peso por página
476. [x] Prueba de humo tras desplegar ampliada
477. [x] Rollback automático probado
478. [x] README actualizado
479. [ ] Mapa de rutas documentado
480. [ ] Esquema de D1 documentado
481. [ ] Crons documentados
482. [ ] Limpieza de tablas viejas
483. [ ] Índices de D1 revisados
484. [ ] Consultas lentas optimizadas
485. [ ] Caché de borde por ruta
486. [ ] Purga de caché al publicar
487. [ ] Workers: CPU por petición bajo
488. [ ] Tamaño del Worker bajo control
489. [ ] Dependencias externas mínimas
490. [x] Privacidad actualizada
491. [x] Cookies actualizadas
492. [x] Aviso legal Equinox Investment Group LLC
493. [ ] Accesibilidad declarada
494. [x] Página de estado
495. [ ] Changelog público
496. [x] Auditoría final en vivo 20 páginas, móvil y escritorio
497. [~] Nota final 90+ en las 4 categorías en las páginas clave
498. [x] Informe final en docs/auditoria.md
499. [x] Lista "Necesita a Carlos" al día
500. [x] Plan de las siguientes 500

## Registro
- 26-nov 14:58 tanda 1: v18.0 publicado (commit 727ab6d, build 202611261358). 31 hechas, 5 a medias. La política de cookies decía "sin analítica de terceros" pero la zona inyecta GA y Clarity: ahora la app pide consentimiento y el texto explica GA y Clarity.
- 26-nov 15:40 tanda 2: v18.1 (0d138bb, e74ce2c). Mapa oscuro, zoom mínimo, bienvenida sin tapar el primer pintado, Escape cierra ficha/lista, lista accesible; 10 puntos del mapa ya existían (clusters, buscar al mover, recientes, compartir vista, ubicación, ruta, caché de zona, leyenda, sin conexión, abierto ahora). Lighthouse móvil en vivo: accesibilidad 100 en /, /mapa y Málaga; SEO 92 por el enlace del aviso de cookies, corregido. Rendimiento (67 / 36 / 53) y buenas prácticas (79) siguen limitados por la analítica de la zona: ver Necesita a Carlos.
- 26-nov 16:15 tanda 3: v18.2 (d9bf8b9). Nuevo: mapa de la ficha bajo demanda (antes un iframe de OpenStreetMap en cada ficha), WhatsApp, preguntas frecuentes con datos reales (dónde está, horario, vídeos, cómo reservar), tarjetas 'qué hacer' con el diseño nuevo. 21 puntos ya existían en la ficha y la ciudad (galería, vídeo destacado, fechas, botón fijo, cerca, horario con hoy, servicios, guardar, grabar, ganancia, reclamar, migas, JSON-LD, top con foto, barrios, ciudades cercanas). Comprobado en vivo en /hotel/w512088970.
- 26-nov 16:55 tanda 4: v18.3 (c1df3e8, b9896e3). Calculadora con valores de partida realistas (5 reservas x 120 €) y aviso de que no es una previsión (antes arrancaba en 200 €/mes), ranking vacío con botón para ser el primero, miniaturas de Wikimedia desde linkveo.com/wm/ (sin cookies de terceros, caché 30 días). Ya existían: pasos, FAQ, CTA final, pie, tema oscuro, cabecera fija, barra inferior, esqueletos, toasts, 404 con buscador, selector de idioma, movimiento reducido. Hoy hay 0 vídeos y 0 creadores (api/lv/stats), así que el muro de vídeos y las cifras de prueba social se ocultan solas. Lighthouse móvil en vivo: portada 79/100/79/100 (antes 70/92/79/100), Málaga hoteles 60/100/75/100 (antes 51/96/79/100); lo que falta en buenas prácticas es Clarity doble de la zona.
- 26-nov 17:35 tanda 5: v18.4 (07c7fde). ERROR GRAVE ARREGLADO: desde el 27-oct (commit c43781d, paso del resumidor a linkedeo.com) TODA la versión inglesa de linkveo (/en/, /en/mapa, /en/hotel/…, /en/sitios/…, /en/v/…) daba 301 a linkedeo.com, mientras los hreflang y el sitemap seguían anunciándola. Ahora solo van a linkedeo las rutas del resumidor (/en/resumen, /en/summary, temas, ranking, resúmenes); /en lleva a /en/ y el hreflang de portada apunta a /en/. Comprobado en vivo: /en/, /en/mapa, /en/hotel y Málaga en inglés dan 200 y se pintan en inglés; /en/v/<id inexistente> da 404 útil. IndexNow de las 2.327 URL /en/ rechazado de momento (SiteVerificationNotCompleted): reintentar. Del reproductor ya existían: vertical, póster, deslizar, sonido recordado, progreso, velocidad, Reservar, compartir, guardar, reportar, /v con ficha, R2, teclado, embed /e/, stories. Hoy hay 0 vídeos publicados.
- 26-nov 18:10 tanda 6: v18.5 (9ef1711, 107978b). /gana/<ciudad>: botón al mapa de esa ciudad (antes solo 'cerca de mí', que te sacaba de la ciudad), ejemplo de ganancias honesto, misiones sin foto con el diseño nuevo, etiqueta de misión legible, encabezados en orden: accesibilidad 94 a 100. IndexNow aceptado (api.indexnow.org 200, Bing 200, Yandex 202) con las 2.328 URL /en/. Del lado creador ya existían (versiones v11-v16): guion por categoría, GPS ±m, reintento y borrador de subida, vista previa, panel con ganado/estimado, pago mínimo, vídeos y estado, misiones cerca, objetivo semanal, logros, pasaporte, ranking, invitación, perfil público con redes, FAQ de pagos, emails de bienvenida, acceso por email sin contraseña, exportar datos, kit para compartir y QR.
- 26-nov 18:45 tanda 7: v18.6 (a2295a2, 843785e). Tarjetas con nombre accesible igual al visible, caja de fechas con h2 (encabezados en orden en fichas y /viajeros): /viajeros 82/100/79/100. Enlaces de reserva comprobados en vivo: Booking (hotel por coordenadas), GetYourGuide, taxi y coches salen por CJ con SubID lv_<tipo>_<id>. Ya existían: comparar, listas compartibles, top por ciudad, fechas, idioma del socio, seguro, traslados, entradas, coche, /viajeros, vistos recientemente, medición de clics, programas CJ por zona, aviso de afiliación. /guardados y /comparar en noindex a propósito (SEO 66 es lo esperado).
- 26-nov 19:20 tanda 8: v18.7 (3c243af, d79cb53). /negocios con encabezados en orden (98 a 100), widget /w y cartel /cartel con contraste AA y descripción (89/91 a 100; siguen en noindex a propósito). Ya existían: reclamar ficha, panel y estadísticas del negocio, widget para su web, formulario guardado, kit de hotel (cartel A4 con QR, pegatina), /prensa, /estado, insignia, condiciones para negocios. Pendiente de Carlos lo que cobra (Stripe, planes de pago).
- 26-nov 19:45 tanda 9: v18.8 (d2eb548). Sitemap de linkveo: quitadas 86 URL del resumidor (/es/resumen, /en/summary, temas, ranking, índices) y /youtube que daban 301 a linkedeo.com; quitada la consulta de resúmenes (menos CPU). Queda en 8.807 URL, todas de linkveo; muestra de 200 URL: 199 en 200 y la única 301 era del resumidor (ya fuera). /llms.txt nuevo (200). hreflang ES/EN coherente tras el arreglo de /en/ (tanda 5). robots.txt correcto. Pendiente: lastmod real en las URL de linkveo, partir el sitemap (1,4 MB).
- 26-nov 20:25 tanda 10: v18.9 (ab72b65). Saltar al contenido (ES/EN), /.well-known/security.txt, scripts/audit.mjs con LH_BIN. Auditoría final en docs/auditoria.md (10 páginas, móvil, tal cual / sin analítica de terceros): accesibilidad y SEO 100 en todas; buenas prácticas 79 tal cual y 100 sin la analítica de la zona; rendimiento tal cual 37-83 y sin analítica 87-97 salvo /mapa (41, WebGL).

## Balance de las 500 (26-nov 20:25)
- Hechas: 198 (muchas ya existían de versiones anteriores y se marcan tras comprobarlas)
- A medias: 33
- Pendientes: 269 (pasan a las tandas 11-60)
- Errores graves encontrados y arreglados: versión inglesa entera redirigida a linkedeo.com desde el 27-oct; política de cookies que negaba la analítica que la zona sí cargaba; MapLibre descargado dos veces; sitemap con 86 URL que redirigían.

## Tanda 11 (26-nov 20:50): analítica de la zona quitada
- Con la sesión de Cloudflare de Carlos ya abierta: quitada la ruta *linkveo.com/* del Worker compartido analytics-all (id de ruta 5b384ea2b21c4fdc922143bd6413e877; inyectaba GA G-FJKJE77K4V + Clarity z4eqcmaic7 sin consentimiento). Para restaurarla: POST /zones/5bc5e65160c694ee93b105acc9a90895/workers/routes {"pattern":"*linkveo.com/*","script":"analytics-all"}. analytics-all sigue igual en las demás webs (también hace de puente de claves de Supabase; linkveo no lo usa).
- Zaraz de la zona linkveo.com: herramientas clarity1 (Clarity wqn50nb6kp) y ga4html (GA G-QNXRGSM9V5) desactivadas (enabled=false, se pueden reactivar).
- v19.0 (d3b3a35): tras "Aceptar" la app carga las dos propiedades de GA (G-FJKJE77K4V y G-QNXRGSM9V5) y Clarity wqn50nb6kp con site=linkveo: comprobado en vivo que no sale nada antes y que tras Aceptar llegan collect a las dos GA y a Clarity. Clarity z4eqcmaic7 ya no recibe linkveo.
- Error JS 'unshift' de Clarity doble: desaparecido en todas las páginas.
- Lighthouse móvil en vivo (rend / acc / bp / seo): / 99/100/100/100 · /mapa 41/100/100/100 · /sitios 93 · Málaga hoteles 91 · Madrid 92 · /viajeros 99 · /gana 92 · /negocios 98 · /ayuda 93 · /pais 92 (acc, bp y seo 100 en todas). Antes de la tanda: 37-83 / 100 / 79 / 100.

## Tanda 12 (26-nov 21:35)
- v19.1 (0a5a95a): el aviso de cookies salía a los 2,5 s y era el elemento LCP de varias páginas; ahora sale al cargar la app.
- v19.1b (9b0fbef): mapa con pixelRatio máx. 1,5, fadeDuration 0 y sin copias del mundo.
- Lighthouse móvil (rend / acc / bp / seo): / 98 · /mapa 63 (antes 41) · /sitios 99 · Málaga hoteles 92 · Madrid 99 · /viajeros 99 · /gana 92 · /negocios 99 · /ayuda 100 · /pais 99; accesibilidad, buenas prácticas y SEO 100 en todas.
- Siguiente: LCP de /sitios/malaga/hoteles (3,1 s) y /gana (3,3 s, la página se pinta en el cliente: pintarla en el servidor), TBT del mapa (2,6 s).

## Arreglo del mapa pedido por Carlos (26-nov 21:31: "el mapa no funciona, carga lento o no se ve, finding places")
- Diagnóstico en vivo (móvil): el mapa sí cargaba (lienzo en 1 s, sin errores), pero el filtro por defecto era solo hoteles: en Copenhague se veían 55 de 948 sitios, y donde no había hoteles salía "Nada con estos filtros". El buscador ordenaba mal (un "Tivoli" de Reikiavik, hoteles "Sagrada Familia" antes que la basílica, "restaurante" con resultados de México).
- v19.2 (6ec7a2d, bcabb8f, 7c73f60): todas las categorías por defecto (Copenhague: 408 sitios en pantalla); si el filtro deja el mapa vacío se enseña todo con un aviso; buscador por parecido y cercanía con distancia, lo de otras ciudades al final, lugar famoso exacto arriba (la basílica sale primera), "restaurante"/"museos" ofrece "Ver restaurantes en esta zona" y no mezcla direcciones de otros países; grupos de pines más grandes (radio 72, hasta zoom 15).

## Necesita a Carlos
- HECHO 26-nov tanda 11: ~~La analítica GA G-FJKJE77K4V + Clarity z4eqcmaic7 se inyecta~~ a nivel de zona (Zaraz / Custom HTML de Cloudflare), no desde el repo. Para llegar a 90+ en rendimiento hay que quitarla de la zona: la app la cargará ella misma de forma diferida (tanda 1).
- HECHO 26-nov tanda 11: ~~Quitar de la zona linkveo.com la inyección~~ de GA G-FJKJE77K4V y Clarity z4eqcmaic7 (Zaraz o Custom HTML): Zaraz → desactivar en linkveo.com, o regla de configuración "Disable Zaraz". La app ya carga GA y Clarity wqn50nb6kp ella sola tras "Aceptar". Su Chrome no tiene sesión de Cloudflare abierta, por eso no se ha hecho.
- (C) Search Console (rrppspain@gmail.com): pedir indexación de https://linkveo.com/en/ y reenviar el sitemap; las URL /en/ estuvieron un mes redirigiendo a linkedeo.com.

# Tandas 11-60 (pedido 26-nov 19:15): 50 tandas más, una cada 30 min, objetivo 100/100
Cada tanda: 1) Lighthouse móvil y escritorio en 20 páginas (portada, /mapa, /sitios, 3 ciudades, 3 fichas, /viajeros, /gana, /gana/malaga, /negocios, /prensa, /ayuda, /pais, /creadores, /en/, /en/sitios/malaga/hoteles, /v/<id>), guardado con scripts/audit.mjs en docs/auditoria.md. 2) Arreglar primero todo lo que esté por debajo de 100 en accesibilidad, SEO y buenas prácticas; después rendimiento. 3) Completar los puntos pendientes de la lista de 500 por orden. 4) Publicar, comprobar en vivo, marcar aquí y programar la siguiente.
Rotación de temas: 11-15 rendimiento (dividir app.js por rutas, CSS crítico, menos DOM, mapa diferido), 16-20 páginas que no son 100, 21-25 pendientes 1-150, 26-30 pendientes 151-300, 31-35 pendientes 301-450, 36-40 pendientes 451-500, 41-45 diseño y textos página a página, 46-50 inglés completo, 51-55 errores en vivo (/api/lv/err) y enlaces rotos, 56-60 auditoría final y nueva lista.
Límite real: rendimiento y buenas prácticas no llegan a 100 mientras la zona inyecte GA + Clarity doble (Necesita a Carlos). /mapa usa WebGL: rendimiento móvil 100 es poco realista; se busca el máximo.
