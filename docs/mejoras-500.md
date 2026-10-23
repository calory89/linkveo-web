# Linkveo: 500 mejoras de UX y funcionalidad (23 oct, actualizado v11.4)

Ordenadas por bloque y, dentro de cada bloque, por impacto. Las marcadas con ✅ ya están en producción (v8.4). (C) = necesita una cuenta o un acuerdo externo de Carlos.

## Hecho hoy (v8.4)
- ✅ Colores nuevos: blanco, gris tinta #222 y coral con degradado (estilo app de viajes). Fuera el lima.
- ✅ Logo, favicon, iconos de la app y la imagen al compartir (OG) en coral.
- ✅ Titular dinámico: "Graba hoteles / restaurantes / museos / spas / beach clubs / barcos / bares / excursiones". El móvil de ejemplo cambia a la vez.
- ✅ "Reservar" lleva al hotel exacto en Booking: búsqueda por coordenadas, el hotel sale el primero. Probado con CJ.
- ✅ Museos y atracciones: "Entradas y tours" lleva a las atracciones de esa ciudad en Booking, más el botón "Web oficial" del museo.
- ✅ Botón "Web oficial" (web, Instagram o Wikipedia del sitio). Si no tiene, "Google Maps" al sitio exacto.
- ✅ Ficha del sitio: foto y resumen de Wikipedia, horario legible (L-D), teléfono que se puede pulsar, cocina en español, dirección.
- ✅ Chips de categoría con contador de sitios en la vista. Solo se ven las categorías que hay en la zona.
- ✅ Pines nuevos: blanco con icono. Aro coral = misión, negro = con vídeo, naranja = muy buscado.
- ✅ Lista de sitios con icono de categoría y etiqueta corta.
- ✅ Textos para todo tipo de sitios, no solo hoteles (unas 70 frases ES/EN corregidas).
- ✅ "Negocios" en lugar de "Hoteles" en la página para empresas.
- ✅ Ganancia estimada por categoría: hoteles ~200 €, entradas ~25-30 €, coches ~250 €.
- ✅ El botón del reproductor dice Reservar, Entradas o Web según el sitio.
- ✅ Guardados con icono de su categoría y aviso de "Quitado de guardados".
- ✅ Escape cierra el vídeo y deja bien la URL.
- ✅ Arreglado un error JS en la home (requestIdleCallback) que salía en cada visita.
- ✅ Ficha para Google según el tipo: Museum, Restaurant, TouristAttraction…
- ✅ La foto de la ficha sirve de imagen al compartir si no hay vídeo.
- ✅ Ciudad y país se rellenan solos cuando OpenStreetMap no los trae.

## Hecho hoy (v11.0 – v11.4)
- ✅ Primer minuto: bienvenida deslizable, ubicación explicada, "tu primera misión está a X min", instalar desde la 2.ª visita, "Te invita @x".
- ✅ Panel del creador: primeros pasos, ganado frente a estimado, pago mínimo, gráfico de 30 días, media de Linkveo, consejos por vídeo, logros y pasaporte.
- ✅ Moderación: reportes, GPS de cada vídeo, cargar ciudad, CSV, teclado.
- ✅ Tema claro/oscuro a mano, botones de 44 px, textos alternativos y foco visible.

## Hecho hoy (v10.0 – v10.4)
- ✅ Ficha que convierte: fechas y huéspedes antes de Booking, botón Reservar fijo, servicios, vídeo destacado, mapa, migas, reclamar y QR.
- ✅ Mapa: estrellas, ordenar lista, recientes y ciudades, leyenda, compartir vista, escala, % grabado, caché de zona, sin duplicados.
- ✅ Viajeros: comparar hoteles, listas compartibles, Top 10 por ciudad, fechas en /viajeros.
- ✅ Reproductor y grabación: progreso, doble toque, sonido, velocidad, teclado, reportar, precarga; guion por categoría, pausa, GPS ±m, poca luz, nota del creador.
- ✅ Legal: privacidad, cookies, cómo ganamos dinero, condiciones para negocios.

## 1. Primer minuto (onboarding)
1. ✅ Bienvenida en 3 pantallas deslizables con mini-animación en lugar de lista.
2. ✅ Pedir ubicación con una explicación previa ("para enseñarte misiones a menos de 5 min").
3. Detectar el idioma por país y no solo por navegador.
4. Demo interactiva: "toca este pin" sobre un mapa falso antes del real.
5. ✅ Elegir intereses al entrar (comida, museos, noche…) y prefiltrar el mapa.
6. ✅ Mensaje "Tu primera misión está a 3 min" con la más cercana.
7. Cuenta solo con email o con Google/Apple (C).
8. ✅ Saltar la bienvenida para siempre si ya grabó.
9. Tour guiado de 4 pasos sobre la interfaz real (coach marks).
10. Explicar los puntos con un ejemplo visual antes de grabar.
11. Vídeo de 15 s "así se graba una misión" en la bienvenida.
12. ✅ Banner "Instala la app" solo tras la 2.ª visita.
13. Página de entrada distinta para viajero y para creador según el anuncio de origen.
14. Recordar la última ciudad vista y abrir ahí.
15. Modo invitado completo hasta el momento de subir.
16. ✅ Checklist "Primeros pasos" en el panel (perfil, primer vídeo, invitar).
17. Recompensa de bienvenida: 50 puntos al completar el perfil.
18. Formulario de registro de 1 paso (el usuario se sugiere solo).
19. Validar el email en línea mientras se escribe.
20. Enlace mágico que abre directamente la app instalada.
21. Aviso de cookies mínimo y bonito (si se añade analítica).
22. "¿Cómo nos conociste?" opcional para medir canales.
23. ✅ Código de invitación visible al registrarse si viene de ?ref.
24. ✅ Pantalla de "todo listo" con confeti y la primera misión. (confeti en la primera misión)
25. Pantalla de carga con skeleton en todas las vistas.

## 2. Mapa
26. Pines con foto miniatura del vídeo cuando el sitio tiene vídeo.
27. Agrupación por categoría: el clúster muestra el icono dominante.
28. Mapa 3D con edificios a zoom alto.
29. Modo oscuro del mapa de noche (estilo dark de OpenFreeMap).
30. Botón "Buscar en esta zona" al mover el mapa, en lugar de cargar solo.
31. Carga progresiva: los pines aparecen con animación.
32. Precargar las teselas vecinas al moverte.
33. Mapa de calor de "muy buscados".
34. ✅ Filtro "Abierto ahora" con el horario de OSM.
35. ✅ Filtro por estrellas en hoteles.
36. Filtro por precio (C: datos de Booking).
37. Filtro "Misiones a menos de X min andando".
38. Filtro por cocina en restaurantes.
39. Filtro "Gratis" (museos y miradores sin entrada).
40. ✅ Ordenar la lista por distancia, puntos o popularidad.
41. Lista en pantalla dividida mapa/lista en escritorio.
42. Al pasar el ratón por la lista se resalta el pin.
43. La tarjeta del sitio se arrastra hacia arriba para ver la ficha completa (bottom sheet).
44. ✅ Deslizar entre tarjetas de sitios cercanos (carrusel tipo Airbnb). (botones ‹ › y deslizar)
45. Rumbo hacia la misión con la brújula del móvil.
46. Línea de ruta real andando, no recta (C: OSRM/Valhalla).
47. Tiempo andando real en la tarjeta.
48. Mi posición con cono de dirección.
49. Seguimiento en vivo mientras caminas (modo paseo).
50. Vibración y sonido al entrar en el radio de 150 m.
51. Notificación push de misión cerca con la app cerrada (C: push).
52. Capa de "zonas conquistadas" por el usuario (territorios tipo juego).
53. Capa de rey del barrio con su avatar.
54. Misiones del día destacadas con aro dorado.
55. Misiones caducables (24 h) con contador.
56. Búsqueda de sitios por nombre en todo el mundo, no solo en lo cargado.
57. ✅ Búsqueda por categoría ("sushi en Málaga").
58. ✅ Historial de búsquedas recientes.
59. ✅ Sugerencias de ciudades populares en la búsqueda vacía.
60. Búsqueda por voz.
61. Atajos: "Cerca de mí", "Mi hotel", "Guardados".
62. ✅ Compartir la vista del mapa con un enlace.
63. Botón de pantalla completa del mapa en escritorio.
64. Teclado: flechas para moverse, + y -, Enter abre el sitio.
65. Accesibilidad: lista alternativa navegable por lector de pantalla.
66. Clústeres con anillo de progreso (% grabado de la zona).
67. ✅ Contador "Málaga: 12 % grabado".
68. Barrios con barra de progreso de conquista.
69. ✅ Escala del mapa y botón de norte.
70. ✅ Leyenda plegable de colores de pines.
71. Ocultar pines con vídeo ya visto.
72. Aviso de "estás fuera de cobertura" con reintento.
73. Modo sin conexión con los sitios guardados.
74. ✅ Cachear en el navegador los sitios de la última zona.
75. Mapa más ligero en móviles lentos (menos etiquetas).

## 3. Ficha del sitio
76. Galería de fotos (Wikimedia Commons y OSM).
77. ✅ Valoración media de los vídeos (útil o no). (valoración de los creadores)
78. Precio "desde" en hoteles (C: API de Booking/Expedia).
79. Disponibilidad por fechas (C).
80. ✅ Selector de fechas y huéspedes antes de ir a Booking.
81. ✅ Mapa pequeño con el pin y los sitios de alrededor. (mapa OSM en la ficha)
82. ✅ "Cerca de aquí": 6 sitios similares.
83. "También grabado por": otros creadores de la zona.
84. Etiquetas automáticas de los vídeos (piscina, vistas, terraza).
85. Resumen con IA de lo que se ve en los vídeos.
86. Preguntas y respuestas de la comunidad.
87. Botón "¿Sigue abierto?" para corregir datos.
88. Reportar datos erróneos (nombre, ubicación).
89. ✅ Horario con "Abierto ahora / Cierra a las 19:00".
90. ✅ Accesibilidad del sitio (wheelchair de OSM).
91. ✅ Wifi, aparcamiento y mascotas (tags de OSM).
92. Enlace a la carta del restaurante.
93. Reservar mesa (C: TheFork).
94. Entradas exactas del museo (C: Tiqets, GetYourGuide).
95. Comparador de precios del hotel en 2-3 webs (C).
96. Clima del sitio hoy.
97. Mejor hora para ir (afluencia).
98. Traducir la descripción al idioma del usuario.
99. ✅ Botón de llamar en restaurantes y spas.
100. ✅ WhatsApp del negocio si OSM lo tiene.
101. Compartir la ficha como story con la foto.
102. ✅ Código QR de la ficha para el negocio.
103. ✅ "Reclamar este negocio" en la propia ficha.
104. Insignia "Negocio verificado" cuando lo reclaman.
105. ✅ Historial: "Primer vídeo por @x el 12 oct".
106. ✅ Contador de vistas de la ficha.
107. "Ranking de este sitio": mejor vídeo de la semana.
108. ✅ Vídeo destacado en grande arriba.
109. ✅ Reproducción automática silenciada del mejor vídeo.
110. Datos estructurados de reseñas cuando haya valoraciones.
111. ✅ Breadcrumbs: País > Ciudad > Categoría > Sitio. (también en JSON-LD)
112. ✅ Páginas SEO por ciudad y categoría (/malaga/restaurantes).
113. Ficha en inglés con hreflang.
114. Enlaces internos a sitios cercanos para SEO.
115. Ficha imprimible o en PDF para el negocio.

## 4. Grabación
116. ✅ Guion por categoría (restaurante: entrada, mesa, plato, ambiente).
117. Guía de planos en pantalla con siluetas.
118. ✅ Avisar si el vídeo está oscuro o movido.
119. Estabilización y aviso de "más despacio".
120. ✅ Pausar y reanudar la grabación.
121. Varios clips en una misión (edición simple).
122. Recortar el principio y el final antes de subir.
123. Música libre de derechos opcional.
124. Texto encima con el nombre del sitio y el precio.
125. Subtítulos automáticos de la voz.
126. Voz en off guiada ("di qué te ha parecido").
127. Filtro de luz natural.
128. Desenfocar caras automáticamente (privacidad).
129. Desenfocar matrículas y pantallas.
130. Grabar en 1080p si la red lo permite.
131. Subida en segundo plano mientras sigues usando la app.
132. Reintento automático si se corta la conexión.
133. Subida por trozos para vídeos largos.
134. Comprimir en el móvil antes de subir.
135. Guardar el borrador si cierras la app.
136. Cola de subidas offline (grabar sin cobertura).
137. Miniatura elegible entre 3 fotogramas.
138. ✅ Título y nota del vídeo (opcional). (nota corta)
139. Etiquetar lo que sale (zonas) con un toque.
140. ✅ Valoración rápida del sitio (1-5) al terminar.
141. ✅ Precio pagado (opcional) para la comunidad.
142. Misión doble: hotel + restaurante del hotel.
143. Retos: "graba 3 sitios en 1 hora".
144. Cámara frontal para comentar.
145. Modo selfie con el sitio de fondo.
146. ✅ Indicador de GPS con precisión en metros.
147. ✅ Explicar por qué no deja grabar (lejos, sin GPS).
148. Modo interior: aceptar GPS con peor precisión si estuvo cerca antes.
149. Verificación extra con la wifi o el nombre del sitio (anti-fraude).
150. Marca de agua opcional para cuentas Pro.

## 5. Vídeo y reproductor
151. Feed vertical infinito tipo TikTok en /viajeros.
152. ✅ Doble toque para dar like con corazón animado.
153. ✅ Barra de progreso fina arriba.
154. ✅ Silenciar y activar con un toque.
155. ✅ Precargar el siguiente vídeo.
156. Calidad adaptativa (HLS) (C: Cloudflare Stream).
157. Subtítulos en el reproductor.
158. Comentarios en los vídeos.
159. Guardar un vídeo.
160. Compartir el vídeo con el enlace de referido del creador.
161. Descargar el vídeo propio sin marca para el creador.
162. ✅ Velocidad 1,5x.
163. Pantalla completa horizontal en escritorio.
164. "Ver la ficha" desde el vídeo.
165. ✅ Botón de reservar que aparece a los 3 s (más clics).
166. ✅ Contador "X personas reservaron desde este vídeo".
167. Insertar en otras webs (/e/:id) con un botón visible.
168. ✅ Reproductor accesible por teclado.
169. Vídeos relacionados al terminar.
170. Ocultar vídeos que el usuario no quiere ver.
171. ✅ Reportar vídeo (contenido inapropiado).
172. Moderación automática de desnudos y violencia (C: IA).
173. Detectar vídeos duplicados por imagen, no solo por hash.
174. Miniaturas en WebP o AVIF.
175. Vídeos en caché del CDN de Cloudflare.

## 6. Gamificación
176. Niveles con nombre y avatar que evoluciona.
177. XP por acciones pequeñas (guardar, compartir).
178. Rachas diarias con protección de 1 día.
179. ✅ Logros: 10 museos, 5 ciudades, 3 países… (15 logros)
180. Colecciones: "Todos los museos de Málaga".
181. ✅ Pasaporte digital con sellos por ciudad.
182. Ranking por ciudad, barrio y categoría.
183. Ranking de amigos.
184. Ligas semanales con ascenso y descenso (tipo Duolingo).
185. Torneos por ciudad con premio (C: patrocinador).
186. Eventos temáticos (semana de tapas, noche de museos).
187. Misiones de equipo.
188. Duelos 1 contra 1: quién graba más en 24 h.
189. Rey del barrio con corona en el mapa.
190. Robar el título: notificación al rey destronado.
191. Cofre diario con puntos sorpresa.
192. Ruleta de bonus al subir 5 vídeos.
193. Multiplicadores de puntos por hora punta.
194. Insignia "Pionero" para los 1.000 primeros.
195. Insignia de verificador (corrige datos).
196. Perfil con mapa de sus conquistas.
197. Tarjeta anual "Tu año en Linkveo".
198. Compartir el logro automáticamente al conseguirlo.
199. Niveles que desbloquean una comisión mayor (2 % → 3 %).
200. Tabla de premios en dinero por posición (C).

## 7. Creadores y dinero
201. ✅ Panel con gráfico de vistas y clics por día. (30 días)
202. ✅ Ganancias estimadas frente a confirmadas.
203. Historial de pagos.
204. Pago con PayPal o Stripe Connect (C).
205. ✅ Umbral mínimo de pago visible. (20 €)
206. Factura automática para el creador.
207. Datos fiscales (formulario W-8/W-9 o nacional) (C).
208. Enlace de referido para cada vídeo.
209. Atribución automática de reservas por la API de CJ (C).
210. Webhook o importación diaria de comisiones de CJ (C).
211. Notificación "Has ganado 4,20 € con tu vídeo de X".
212. Email semanal con ganancias y ranking (✅ existe, mejorar diseño).
213. ✅ Comparativa con la media de creadores.
214. ✅ Consejos automáticos para mejorar cada vídeo.
215. Análisis de qué categorías pagan más.
216. Misiones mejor pagadas destacadas.
217. Bonus por primer vídeo de un sitio sin vídeos.
218. Programa de referidos con 10 % de lo que ganen tus invitados.
219. Plan Pro para creadores (estadísticas avanzadas) (C: Stripe).
220. Página pública del creador estilo link-in-bio.
221. Conectar TikTok o Instagram al perfil.
222. Publicar directamente en TikTok (C: API de TikTok).
223. Plantillas de texto para Instagram con el enlace.
224. Kit de prensa del creador.
225. Marketplace: negocios que pagan por vídeos (C).

## 8. Viajeros (lado comprador)
226. ✅ Home de viajero: "¿A dónde vas?" con fechas. (fechas en /viajeros)
227. Planificador de viaje con sitios guardados.
228. ✅ Listas compartibles ("Mi Málaga"). (/lista)
229. ✅ Comparar 2-3 hoteles con sus vídeos lado a lado. (/comparar)
230. Alertas de precio en hoteles guardados (C).
231. Itinerario por días generado con IA.
232. ✅ "Lo mejor de X en vídeos" (top 10 por ciudad). (Top 10 en /sitios)
233. Vídeos por tipo de viaje: pareja, familia, negocios.
234. Filtro "con piscina", "con vistas" según etiquetas.
235. Reseña rápida tras la estancia (email).
236. Reservar vuelo + hotel (C: Kiwi o Booking).
237. ✅ Traslados del aeropuerto (C: Booking Taxi 17322565, ya aprobado).
238. ✅ Coche de alquiler en la ficha del hotel (Holiday Autos, ya activo).
239. eSIM para el viaje (C: Airalo).
240. Seguro de viaje (C: Heymondo).
241. Consigna de equipaje cerca (C: Radical Storage).
242. Trenes y buses entre ciudades (C: Omio).
243. ✅ Experiencias y tours (C: GetYourGuide o Civitatis). (GetYourGuide activo al 18 %)
244. Barcos por horas (C: Click&Boat).
245. Mesas en restaurantes (C: TheFork).
246. Conciertos y planes (C: Fever).
247. Mapa offline de la ciudad para el viaje.
248. Modo "estoy aquí ahora": qué hay abierto cerca.
249. Recomendaciones según el tiempo (lluvia → museos).
250. Widget de reserva en el email de confirmación.

## 9. Social
251. Seguir creadores (✅ existe): feed "siguiendo" mejor.
252. Perfil con seguidores y seguidos.
253. Mencionar amigos en un vídeo.
254. Grupos o clubes por ciudad.
255. Chat entre creadores de la misma ciudad.
256. Retos entre amigos con enlace.
257. Invitar contactos del móvil (Contact Picker).
258. Compartir a WhatsApp con vista previa bonita.
259. Muro de actividad: "@x ha conquistado El Pimpi".
260. Reacciones con emojis en los vídeos.
261. Bloquear o silenciar usuarios.
262. Verificación de perfil (check azul) para los mejores.
263. Página "Creadores de Málaga".
264. Embajadores por ciudad con comisión extra.
265. Eventos presenciales de creadores (C).

## 10. Negocios
266. Panel del negocio: vídeos de su sitio y clics.
267. El negocio puede destacar su mejor vídeo.
268. Responder a los vídeos como "propietario".
269. Subir su propia oferta ("10 % con Linkveo").
270. Pagar para que su sitio sea misión destacada (C: Stripe).
271. Recompensa directa del negocio al creador (comida gratis).
272. Widget de vídeos para la web del negocio.
273. QR en la mesa: "grábanos y gana".
274. Informe mensual por email al negocio.
275. Verificación del negocio por teléfono o email.
276. Corregir datos del negocio (horario, web).
277. Fotos oficiales del negocio.
278. Plan Pro de negocios (C: Stripe).
279. API para cadenas hoteleras (C).
280. Páginas para agencias y destinos (turismo).

## 11. Afiliación y monetización
281. Conectar GetYourGuide o Civitatis a museos y atracciones (C).
282. Tiqets para entradas exactas (C).
283. TheFork para restaurantes (C).
284. Click&Boat para barcos (C).
285. DiscoverCars en lugar de Holiday Autos (más comisión) (C).
286. ✅ Booking Taxi en hoteles y aeropuertos (ya aprobado: añadir botón).
287. ✅ Booking Vuelos (17288982, ya aprobado): botón "Llegar" en ciudades.
288. Expedia como segunda opción de hotel (C).
289. Comparar Booking y Expedia y mandar al que más paga.
290. Deep link al hotel exacto con su ID de Booking (C: API o feed de Booking).
291. Etiquetar subID por creador, vídeo y categoría (✅ sid existe).
292. Panel de ingresos por programa.
293. Test A/B de textos del botón de reservar.
294. ✅ Botón de reservar fijo en la ficha al hacer scroll.
295. Aviso de cancelación gratis cuando se sepa.
296. Precios en la moneda local.
297. Programa de afiliados de Linkveo para otras webs.
298. Patrocinios de ciudades (C).
299. Anuncios nativos de marcas de viaje (C).
300. Suscripción "Linkveo Plus" sin anuncios con ventajas (C).

## 12. Diseño y marca
301. Tipografía propia para titulares (Cal Sans o similar).
302. Iconos SVG propios en lugar de emojis (consistentes en todos los móviles).
303. Ilustraciones de categorías para los vacíos.
304. ✅ Microanimaciones al guardar, dar like o completar. (corazón, confeti, sellos)
305. Transiciones entre páginas (View Transitions API).
306. Haptics en botones clave.
307. Sonidos sutiles opcionales.
308. ✅ Modo oscuro manual (además del automático).
309. ✅ Botón de tema en el panel. (en el pie)
310. Fotos reales de ciudades en la home.
311. Logo animado al cargar.
312. Guía de estilo publicada (Design System).
313. Sombra y radio consistentes en todo.
314. ✅ Estados hover y foco revisados. (foco visible)
315. Botones con estado de carga (spinner).
316. Empty states con llamada a la acción en todas las listas.
317. Errores amables con reintento.
318. ✅ 404 con mapa y misiones cercanas.
319. Página de estado del servicio.
320. Favicon con contador de notificaciones.

## 13. Rendimiento
321. Separar el JS del mapa en otro archivo (carga diferida).
322. Comprimir el HTML (Brotli ya en Cloudflare: revisar).
323. Cargar fuentes con font-display swap y subset.
324. Precargar la API del usuario.
325. Cache-control en las fichas públicas.
326. Respuestas de /hotels comprimidas y con campos cortos.
327. Teselas vectoriales propias de los sitios (PMTiles en R2).
328. Imágenes de Wikipedia redimensionadas por un proxy.
329. Lazy loading en todo lo que está fuera de pantalla.
330. Service worker con caché de la shell (✅ existe, mejorar).
331. Medir Core Web Vitals reales (web-vitals).
332. Precalcular las 100 ciudades top (seed nocturno).
333. Cola de Overpass por cron en lugar de en la petición del usuario.
334. Índices de D1 revisados (lat/lng compuesto).
335. Paginación del feed.
336. Limitar la consulta del mapa a 2.000 sitios con prioridad por categoría.
337. Agrupar en el servidor a zoom bajo.
338. Reducir el CSS sin usar.
339. HTTP/3 y early hints (Cloudflare).
340. Presupuesto de rendimiento en CI.

## 14. Datos y calidad
341. ✅ Quitar duplicados (mismo sitio como nodo y como vía).
342. ✅ Ignorar sitios cerrados (disused, abandoned).
343. ✅ Normalizar nombres raros (mayúsculas, códigos).
344. ✅ Más categorías: cafeterías, heladerías, rooftops, discotecas, campings, glampings. (campings, chalets y refugios)
345. Categorías de experiencias: surf, buceo, kayak, yoga, clases de cocina.
346. Bodegas y catas (craft=winery).
347. Parques temáticos y acuáticos aparte.
348. Playas (natural=beach) como misiones de "vídeo de la playa".
349. Miradores aparte de atracciones.
350. Mercados y tiendas emblemáticas.
351. Unir datos de Wikidata (estrellas, web, fotos).
352. Rellenar las webs que faltan con búsqueda (C: API de búsqueda).
353. Detectar cadenas hoteleras.
354. Puntuación de calidad de cada ficha.
355. Corrección de ubicación por la comunidad.
356. Exportar correcciones a OpenStreetMap (devolver a la comunidad).
357. Actualizar los datos cada 30 días por cron.
358. Registro de cambios de cada ficha.
359. Bloquear sitios sensibles (hospitales, colegios).
360. Lista negra de sitios donde no se puede grabar.

## 15. Confianza, seguridad y legal
361. Normas de grabación claras en la cámara.
362. Botón "el personal me ha pedido parar".
363. ✅ Política de privacidad completa.
364. ✅ Página de cookies.
365. ✅ Términos para negocios.
366. ✅ Retirada de vídeo a petición del negocio en 24 h.
367. Formulario de derechos de imagen.
368. Verificación de edad suave sin mencionar el 18+ en grande.
369. Antifraude de clics (IP, dispositivo, velocidad).
370. Antifraude de GPS (saltos imposibles, emuladores).
371. Revisión manual de los primeros 3 vídeos de cada creador.
372. Puntuación de confianza del creador.
373. ✅ Bloqueo automático por reportes. (3 reportes = revisión)
374. Registro de auditoría de moderación.
375. Cumplir la DSA europea (aviso de contenido).
376. ✅ Aviso de afiliación en cada botón de reservar.
377. ✅ Datos de contacto y empresa en el pie. (contacto en el pie; falta razón social)
378. ✅ Página "Cómo ganamos dinero".
379. Exportar y borrar mis datos (RGPD).
380. 2FA opcional para cuentas con ganancias.

## 16. Crecimiento
381. ✅ Páginas SEO automáticas por ciudad × categoría (miles de URLs). (396 páginas)
382. ✅ Sitemap por ciudad.
383. Schema VideoObject en cada vídeo (✅ existe).
384. Blog con "Los 10 mejores X en vídeo".
385. Vídeos de Linkveo en YouTube Shorts y TikTok automáticos (C).
386. Bot que publica el vídeo del día en X e Instagram (C).
387. Programa de embajadores universitarios.
388. Retos virales con hashtag.
389. Concursos mensuales con premio en viaje (C).
390. Alianzas con oficinas de turismo (C).
391. Integración en Happy Low Cost: "mira el hotel en vídeo" en cada chollo.
392. Widget para bloggers de viajes.
393. Email de reenganche a quien no graba en 7 días.
394. Notificación "Un sitio cerca de ti se ha puesto muy buscado".
395. Invitación con recompensa doble los fines de semana.
396. Página de prensa con cifras en vivo.
397. Landing por país (es, mx, ar, co).
398. Versión en portugués, francés, italiano y alemán.
399. Campañas de Meta para captar creadores por ciudad (C).
400. Google Ads en "hotel X vídeo" (C).

## 17. App y plataforma
401. App en Google Play como TWA (C: cuenta de desarrollador).
402. App en App Store con Capacitor (C).
403. Notificaciones push web (C: VAPID).
404. Accesos directos en el icono (✅ manifiesto).
405. Compartir hacia Linkveo desde otras apps (share target, ✅ básico).
406. Widget de pantalla de inicio con la misión más cercana.
407. Apple Watch y Wear OS: aviso de misión.
408. Modo coche: solo audio.
409. Integración con Google Maps "Guardar en Linkveo".
410. API pública para desarrolladores.

## 18. Administración
411. Panel de moderación con cola de revisión.
412. ✅ Aprobar o rechazar con un atajo de teclado.
413. Métricas del embudo por día (✅ 7 días).
414. Panel de ingresos y comisiones por día.
415. Alertas en Slack o email por fraude.
416. ✅ Ver un vídeo con su GPS en el mapa.
417. Editar fichas a mano.
418. ✅ Lanzar el seed de una ciudad desde el panel.
419. Ver los errores del servidor (logs) en el panel.
420. ✅ Exportar datos a CSV.
421. Gestión de usuarios (banear, verificar).
422. Gestión de pagos a creadores.
423. Ajustar puntos y multiplicadores sin desplegar.
424. Feature flags para probar cosas con un % de usuarios.
425. Tests A/B integrados.

## 19. Accesibilidad e internacional
426. Contraste AA revisado con los colores nuevos.
427. ✅ Tamaños táctiles de 44 px mínimo en todo.
428. Navegación completa por teclado.
429. Etiquetas aria en todos los iconos.
430. Respetar "reducir movimiento" (✅ parcial).
431. ✅ Texto alternativo en miniaturas.
432. Subtítulos en todos los vídeos.
433. Modo texto grande.
434. Formatos de fecha y número por país (✅ es/en).
435. ✅ Unidades en millas para EE. UU. y Reino Unido. (escala del mapa)
436. Monedas locales en las estimaciones.
437. Idioma árabe con RTL.
438. Traducción automática de títulos de los vídeos.
439. Nombres de sitios en su idioma y en el del usuario.
440. Lectura en voz alta de la ficha.

## 20. Ideas grandes (siguientes versiones)
441. "Linkveo Live": emitir en directo desde el sitio.
442. Reservas dentro de la app sin salir (C: API de Booking Demand).
443. Cashback para viajeros que reservan desde un vídeo.
444. Puntos canjeables por noches en Eco Beach City.
445. Pasaporte de viajero con niveles y descuentos.
446. Mapa mundial de "conquistas" de todos los usuarios.
447. IA que monta un vídeo resumen de cada ciudad con los mejores clips.
448. Recorridos guiados en vídeo (rutas de 1 hora).
449. Tours virtuales 360°.
450. Realidad aumentada: apuntar con la cámara y ver los vídeos del edificio.
451. Linkveo para inmobiliaria: grabar pisos en venta (C).
452. Linkveo para eventos: grabar conciertos y festivales (C: Fever).
453. Linkveo para coches de alquiler: estado del coche.
454. Linkveo Reviews: reseñas solo en vídeo verificado.
455. Sello "Verificado por Linkveo" para hoteles.
456. Licenciar los vídeos a OTAs (C).
457. Vender datos agregados de tendencias a destinos (C).
458. Marketplace de creadores para campañas de hoteles (C).
459. Programa de creadores Pro con sueldo base (C).
460. Fondo de premios mensual para los mejores (C).
461. Torneo mundial anual de creadores con viaje final (C).
462. Liga de ciudades: qué ciudad graba más.
463. Integrar Global Padel Tour: grabar pistas de pádel.
464. Integrar Happy Low Cost: chollo + vídeo del hotel.
465. Integrar top3hotels: el top 3 de cada ciudad con vídeos.
466. Vídeos de habitaciones concretas (número de habitación).
467. ✅ "Antes de reservar, pide un vídeo": un viajero pide y un creador cercano lo graba (bounty). (botón "Quiero verlo por dentro")
468. Bounties pagados por viajeros (2-5 €) (C: Stripe).
469. Preguntas en vídeo: "¿cómo es la piscina?" y un creador responde.
470. IA que contesta dudas del hotel viendo los vídeos.
471. Detección de "fotos falsas" comparando con los vídeos reales.
472. Índice de "realidad" del hotel (fotos frente a vídeos).
473. Ranking de hoteles más honestos.
474. Premios Linkveo anuales por ciudad.
475. Guía impresa anual con QR a los vídeos.
476. Partner con aerolíneas: vídeos en el entretenimiento a bordo (C).
477. Widget para pantallas de hoteles (lobby).
478. Linkveo para colegios y universidades: misiones culturales.
479. Misiones patrocinadas por marcas (C).
480. Linkveo Kids no (privacidad): bloquear explícitamente.
481. Modo voluntariado: grabar accesibilidad de sitios.
482. Mapa de accesibilidad real en vídeo.
483. Datos abiertos de accesibilidad para la comunidad.
484. Investigación con universidades sobre turismo.
485. Linkveo para ayuntamientos: promoción de barrios (C).
486. Rutas gastronómicas en vídeo con reservas.
487. Pack "fin de semana en X" con hotel + cena + tour en vídeo.
488. Suscripción de viajes con Linkveo (C).
489. Tarjeta de crédito co-branded (C).
490. Seguro de "no es como en las fotos" (C).
491. Garantía Linkveo: si no es como en el vídeo, te devolvemos (C).
492. Programa de fidelidad entre negocios Linkveo.
493. Mapa de "joyas ocultas" con pocos vídeos y muy valoradas.
494. Calendario de eventos por ciudad.
495. Modo "nómada digital": coworkings y wifi en vídeo.
496. Modo familias: sitios para niños en vídeo.
497. Modo mascotas: sitios pet-friendly en vídeo.
498. Modo lujo: solo 5 estrellas y experiencias premium.
499. Modo low cost: lo mejor gratis o barato (enlace con Happy Low Cost).
500. Exit: preparar métricas e informes para inversores y compradores.
