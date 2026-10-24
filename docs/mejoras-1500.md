# Linkveo: 1500 mejoras de UX, funcionalidad, SEO y clientes (24 oct, actualizado v14.9)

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
14. ✅ Recordar la última ciudad vista y abrir ahí.
15. Modo invitado completo hasta el momento de subir.
16. ✅ Checklist "Primeros pasos" en el panel (perfil, primer vídeo, invitar).
17. Recompensa de bienvenida: 50 puntos al completar el perfil.
18. Formulario de registro de 1 paso (el usuario se sugiere solo).
19. ✅ Validar el email en línea mientras se escribe.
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
39. ✅ Filtro "Gratis" (museos y miradores sin entrada).
40. ✅ Ordenar la lista por distancia, puntos o popularidad.
41. Lista en pantalla dividida mapa/lista en escritorio.
42. ✅ Al pasar el ratón por la lista se resalta el pin.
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
54. ✅ Misiones del día destacadas con aro dorado.
55. Misiones caducables (24 h) con contador.
56. ✅ Búsqueda de sitios por nombre en todo el mundo, no solo en lo cargado.
57. ✅ Búsqueda por categoría ("sushi en Málaga").
58. ✅ Historial de búsquedas recientes.
59. ✅ Sugerencias de ciudades populares en la búsqueda vacía.
60. Búsqueda por voz.
61. Atajos: "Cerca de mí", "Mi hotel", "Guardados".
62. ✅ Compartir la vista del mapa con un enlace.
63. ✅ Botón de pantalla completa del mapa en escritorio.
64. Teclado: flechas para moverse, + y -, Enter abre el sitio.
65. Accesibilidad: lista alternativa navegable por lector de pantalla.
66. Clústeres con anillo de progreso (% grabado de la zona).
67. ✅ Contador "Málaga: 12 % grabado".
68. Barrios con barra de progreso de conquista.
69. ✅ Escala del mapa y botón de norte.
70. ✅ Leyenda plegable de colores de pines.
71. Ocultar pines con vídeo ya visto.
72. Aviso de "estás fuera de cobertura" con reintento.
73. ✅ Modo sin conexión con los sitios guardados.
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
84. ✅ Etiquetas automáticas de los vídeos (piscina, vistas, terraza).
85. Resumen con IA de lo que se ve en los vídeos.
86. Preguntas y respuestas de la comunidad.
87. ✅ Botón "¿Sigue abierto?" para corregir datos.
88. ✅ Reportar datos erróneos (nombre, ubicación).
89. ✅ Horario con "Abierto ahora / Cierra a las 19:00".
90. ✅ Accesibilidad del sitio (wheelchair de OSM).
91. ✅ Wifi, aparcamiento y mascotas (tags de OSM).
92. ✅ Enlace a la carta del restaurante.
93. Reservar mesa (C: TheFork).
94. Entradas exactas del museo (C: Tiqets, GetYourGuide).
95. Comparador de precios del hotel en 2-3 webs (C).
96. ✅ Clima del sitio hoy.
97. Mejor hora para ir (afluencia).
98. Traducir la descripción al idioma del usuario.
99. ✅ Botón de llamar en restaurantes y spas.
100. ✅ WhatsApp del negocio si OSM lo tiene.
101. Compartir la ficha como story con la foto.
102. ✅ Código QR de la ficha para el negocio.
103. ✅ "Reclamar este negocio" en la propia ficha.
104. ✅ Insignia "Negocio verificado" cuando lo reclaman.
105. ✅ Historial: "Primer vídeo por @x el 12 oct".
106. ✅ Contador de vistas de la ficha.
107. "Ranking de este sitio": mejor vídeo de la semana.
108. ✅ Vídeo destacado en grande arriba.
109. ✅ Reproducción automática silenciada del mejor vídeo.
110. ✅ Datos estructurados de reseñas cuando haya valoraciones.
111. ✅ Breadcrumbs: País > Ciudad > Categoría > Sitio. (también en JSON-LD)
112. ✅ Páginas SEO por ciudad y categoría (/malaga/restaurantes).
113. ✅ Ficha en inglés con hreflang.
114. ✅ Enlaces internos a sitios cercanos para SEO.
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
137. ✅ Miniatura elegible entre 3 fotogramas.
138. ✅ Título y nota del vídeo (opcional). (nota corta)
139. ✅ Etiquetar lo que sale (zonas) con un toque.
140. ✅ Valoración rápida del sitio (1-5) al terminar.
141. ✅ Precio pagado (opcional) para la comunidad.
142. Misión doble: hotel + restaurante del hotel.
143. Retos: "graba 3 sitios en 1 hora".
144. ✅ Cámara frontal para comentar.
145. Modo selfie con el sitio de fondo.
146. ✅ Indicador de GPS con precisión en metros.
147. ✅ Explicar por qué no deja grabar (lejos, sin GPS).
148. Modo interior: aceptar GPS con peor precisión si estuvo cerca antes.
149. Verificación extra con la wifi o el nombre del sitio (anti-fraude).
150. Marca de agua opcional para cuentas Pro.

## 5. Vídeo y reproductor
151. ✅ Feed vertical infinito tipo TikTok en /viajeros.
152. ✅ Doble toque para dar like con corazón animado.
153. ✅ Barra de progreso fina arriba.
154. ✅ Silenciar y activar con un toque.
155. ✅ Precargar el siguiente vídeo.
156. Calidad adaptativa (HLS) (C: Cloudflare Stream).
157. Subtítulos en el reproductor.
158. Comentarios en los vídeos.
159. Guardar un vídeo.
160. ✅ Compartir el vídeo con el enlace de referido del creador.
161. Descargar el vídeo propio sin marca para el creador.
162. ✅ Velocidad 1,5x.
163. Pantalla completa horizontal en escritorio.
164. ✅ "Ver la ficha" desde el vídeo.
165. ✅ Botón de reservar que aparece a los 3 s (más clics).
166. ✅ Contador "X personas reservaron desde este vídeo".
167. ✅ Insertar en otras webs (/e/:id) con un botón visible.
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
190. ✅ Robar el título: notificación al rey destronado.
191. Cofre diario con puntos sorpresa.
192. Ruleta de bonus al subir 5 vídeos.
193. Multiplicadores de puntos por hora punta.
194. ✅ Insignia "Pionero" para los 1.000 primeros.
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
208. ✅ Enlace de referido para cada vídeo.
209. Atribución automática de reservas por la API de CJ (C).
210. Webhook o importación diaria de comisiones de CJ (C).
211. ✅ Notificación "Has ganado 4,20 € con tu vídeo de X".
212. Email semanal con ganancias y ranking (✅ existe, mejorar diseño).
213. ✅ Comparativa con la media de creadores.
214. ✅ Consejos automáticos para mejorar cada vídeo.
215. ✅ Análisis de qué categorías pagan más.
216. Misiones mejor pagadas destacadas.
217. ✅ Bonus por primer vídeo de un sitio sin vídeos.
218. Programa de referidos con 10 % de lo que ganen tus invitados.
219. Plan Pro para creadores (estadísticas avanzadas) (C: Stripe).
220. ✅ Página pública del creador estilo link-in-bio.
221. ✅ Conectar TikTok o Instagram al perfil.
222. Publicar directamente en TikTok (C: API de TikTok).
223. ✅ Plantillas de texto para Instagram con el enlace.
224. Kit de prensa del creador.
225. Marketplace: negocios que pagan por vídeos (C).

## 8. Viajeros (lado comprador)
226. ✅ Home de viajero: "¿A dónde vas?" con fechas. (fechas en /viajeros)
227. ✅ Planificador de viaje con sitios guardados.
228. ✅ Listas compartibles ("Mi Málaga"). (/lista)
229. ✅ Comparar 2-3 hoteles con sus vídeos lado a lado. (/comparar)
230. Alertas de precio en hoteles guardados (C).
231. ✅ Itinerario por días generado con IA.
232. ✅ "Lo mejor de X en vídeos" (top 10 por ciudad). (Top 10 en /sitios)
233. Vídeos por tipo de viaje: pareja, familia, negocios.
234. ✅ Filtro "con piscina", "con vistas" según etiquetas.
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
248. ✅ Modo "estoy aquí ahora": qué hay abierto cerca.
249. ✅ Recomendaciones según el tiempo (lluvia → museos).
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
272. ✅ Widget de vídeos para la web del negocio.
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
319. ✅ Página de estado del servicio.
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
355. ✅ Corrección de ubicación por la comunidad.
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
379. ✅ Exportar y borrar mis datos (RGPD).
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
396. ✅ Página de prensa con cifras en vivo.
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
417. ✅ Editar fichas a mano.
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

# Mejoras 501–1000 (24 oct 2026): SEO, clientes y máquina automática
Mismo formato: ✅ = hecho.

## 21. SEO técnico
501. ✅ HTML servido desde el servidor en fichas de sitio
502. ✅ HTML servido desde el servidor en páginas de ciudad
503. ✅ 126 ciudades × 9 tipos en el sitemap
504. Sitemap índice partido por tipo (ciudades, sitios, vídeos, artículos)
505. lastmod real en cada URL del sitemap
506. ✅ Etiqueta hreflang es/en en fichas
507. ✅ Versión /en/ de las páginas de ciudad
508. ✅ Títulos con año ("2026") en páginas de ciudad
509. ✅ Meta description única por ciudad y tipo
510. ✅ Canonical sin parámetros de seguimiento
511. ✅ Quitar ?utm_ de las URLs indexadas
512. ✅ Breadcrumbs JSON-LD en páginas de ciudad
513. ✅ FAQPage JSON-LD en páginas de ciudad
514. ✅ VideoObject con duración y fecha exactas
515. ✅ Hotel JSON-LD con estrellas (starRating)
516. AggregateRating cuando haya 3+ valoraciones
517. Imagen OG por ciudad generada al vuelo
518. Imagen OG por sitio con su nombre
519. ✅ Robots: noindex en /lista y /comparar
520. Robots: noindex en fichas vacías sin datos
521. Paginación de ciudades grandes (/sitios/x/hoteles/2)
522. ✅ Enlaces internos ciudad ↔ ciudades cercanas
523. ✅ Enlaces internos sitio → mismo tipo en la ciudad
524. ✅ Página /sitios con todas las ciudades
525. ✅ Página /sitios/<ciudad> con todos los tipos
526. Páginas por barrio (/sitios/malaga/centro)
527. Páginas por país (/pais/espana)
528. ✅ Páginas "hoteles con piscina en X"
529. ✅ Páginas "hoteles que admiten mascotas en X"
530. ✅ Páginas "hoteles con parking en X"
531. ✅ Páginas "hoteles accesibles en X"
532. ✅ Páginas "hoteles baratos en X" (hostels, pensiones)
533. ✅ Páginas "hoteles de 5 estrellas en X"
534. Páginas "qué ver gratis en X"
535. Páginas "restaurantes abiertos ahora en X"
536. Páginas de vídeo con transcripción (voz a texto)
537. Encabezados H2 con preguntas reales de búsqueda
538. ✅ Texto único por ciudad generado con IA y revisado
539. Contador "N sitios grabados" visible en texto
540. Fecha de actualización visible en páginas de ciudad
541. Enlaces a Wikipedia de la ciudad
542. ✅ Página de autor por creador con Person JSON-LD
543. ✅ Perfil de creador indexable con sus vídeos
544. Evitar contenido duplicado entre /hotel/ y /v/
545. ✅ 404 reales (código 404) para sitios inexistentes
546. 410 para vídeos borrados
547. Redirección 301 de www y barra final
548. Cabecera Link: preload de la fuente
549. Core Web Vitals: LCP < 2,5 s en fichas
550. CLS 0 en tarjetas de vídeo
551. INP < 200 ms en el mapa
552. Comprimir JSON de la API
553. Imágenes de Wikipedia con tamaño fijo
554. ✅ IndexNow para Bing al publicar vídeo
555. Ping de sitemap a Google al añadir ciudad
556. Search Console: enviar sitemap de vídeos
557. Bing Webmaster Tools
558. Yandex y Naver para mercados grandes
559. Google Discover: imágenes grandes (max-image-preview)
560. Etiqueta article:modified_time en fichas
561. ✅ Schema Organization en la home
562. ✅ Schema WebSite con SearchAction
563. ✅ Caja de búsqueda de sitios en Google
564. ✅ Microdatos de horarios (openingHours)
565. ✅ Microdatos de dirección completa
566. Microdatos geo en todas las fichas
567. ✅ Microdatos de teléfono
568. Precio desde (priceRange) cuando se sepa
569. Etiqueta noindex en páginas de prueba
570. Lista de cambios SEO en el README
571. Informe semanal SEO por email al admin
572. Detectar páginas sin tráfico y mejorarlas
573. Detectar enlaces rotos internos
574. Texto alternativo en fotos de Wikipedia
575. Atributo lang correcto en cada página
576. Fuentes autoalojadas
577. Quitar JS no usado en páginas de ciudad
578. Precarga de la primera miniatura
579. Etiquetas de vídeo para Google Vídeos (thumbnail obligatoria)
580. Sitemap de imágenes
581. Marcado de lista de vídeos por ciudad
582. Páginas "mejores vistas de X en vídeo"
583. Páginas "rooftops de X"
584. Páginas "beach clubs de X" con mapa
585. Páginas "spas de X" con precios
586. Páginas "barcos en X" por horas
587. Glosario de viajes (SEO de cola larga)
588. Guías "primera vez en X" con vídeos
589. Comparativas "hotel A vs hotel B"
590. ✅ Páginas de cadenas hoteleras (NH, Meliá…)
591. ✅ Páginas de aeropuertos con hoteles cerca
592. ✅ Páginas de estaciones con hoteles cerca
593. Páginas de estadios y eventos con hoteles cerca
594. Páginas de playas con hoteles cerca
595. Datos estructurados de evento (cuando haya calendario)
596. Revisión SEO automática antes de cada despliegue

## 22. Captación de clientes (negocios)
597. Página /negocios con casos y cifras reales
598. ✅ Formulario de reclamar ficha precargado desde la ficha
599. ✅ Email automático al negocio que reclama
600. Verificación del negocio por email de su dominio
601. Insignia "Negocio verificado" en ficha y mapa
602. Panel del negocio con vistas, clics y vídeos
603. ✅ El negocio destaca su mejor vídeo
604. ✅ Respuesta del propietario bajo cada vídeo
605. Oferta del negocio ("10 % con Linkveo")
606. Widget de vídeos para la web del hotel (iframe)
607. ✅ Botón "Mira nuestro hotel en vídeo" para su web
608. ✅ QR imprimible para recepción
609. ✅ Cartel A4 "Grábanos y gana" en PDF
610. ✅ Informe mensual automático al negocio
611. Comparar su hotel con 3 cercanos
612. ✅ Alerta al negocio cuando hay vídeo nuevo
613. Alerta cuando su ficha se pone muy buscada
614. Pedir vídeo a creadores de la zona (bounty del negocio)
615. Precio del bounty sugerido por categoría
616. Misión patrocinada marcada como tal
617. Plan Pro de negocio (estadísticas avanzadas)
618. Plan para cadenas con varias fichas
619. API para cadenas hoteleras
620. Importar hoteles de una cadena por CSV
621. Página de prensa para negocios
622. Testimonios reales de negocios (sin inventar)
623. Calculadora "cuánto te ahorras frente a un vídeo profesional"
624. ✅ Llamada a la acción en fichas sin reclamar
625. Email frío a hoteles con ficha muy buscada (con aviso de baja)
626. Lista de hoteles más vistos sin reclamar (admin)
627. ✅ Seguimiento de leads en el panel de moderación
628. ✅ Estados del lead: nuevo, contactado, verificado
629. Plantillas de respuesta a negocios
630. Página para agencias de viajes
631. Página para oficinas de turismo
632. Página para inmobiliarias (futuro)
633. Página para coches de alquiler
634. Página para restaurantes con reservas
635. Página para museos con entradas
636. Programa de partners con comisión
637. Kit de marca para negocios (logos, textos)
638. Integración con Google Business Profile (enlace al vídeo)
639. Enlace "Míranos en Linkveo" para su Instagram
640. Código de descuento del negocio en el botón de reservar
641. ✅ Contador público "N negocios verificados"
642. Ranking de negocios mejor valorados en vídeo
643. Sello anual "Verificado por Linkveo"
644. ✅ Retirada de vídeo en 24 h documentada
645. ✅ Soporte por email con respuesta en 24 h
646. ✅ Base de conocimiento para negocios

## 23. Captación de viajeros y creadores
647. Landing por ciudad para anuncios (/c/malaga)
648. Landing para creadores por ciudad
649. Anuncios de Meta por ciudad con vídeo real
650. Google Ads en "hotel X por dentro"
651. Programa de embajadores con enlace propio
652. Doble recompensa por invitar el fin de semana
653. Reto semanal por ciudad con premio
654. Compartir vídeo con marca de agua y enlace
655. Plantilla de story automática al publicar
656. Enlace corto linkveo.com/v/id en la marca de agua
657. ✅ Email de bienvenida con la primera misión
658. ✅ Email a los 3 días si no ha grabado
659. Email cuando un sitio cerca se pone muy buscado
660. Email mensual con ganancias
661. Notificaciones push web (cuando haya VAPID)
662. Grupos de WhatsApp por ciudad (enlace)
663. Página "cómo grabar un buen vídeo"
664. Tutorial en vídeo de 15 s
665. Preguntas frecuentes de creadores
666. Preguntas frecuentes de viajeros
667. Calculadora de ganancias en la home
668. ✅ Cifras en vivo en la home (vídeos, ciudades)
669. ✅ Muro de últimos vídeos en la home
670. Testimonios de creadores reales
671. Página de prensa con cifras en vivo
672. Colaboraciones con universidades
673. Programa para nómadas digitales
674. Programa para guías turísticos
675. Programa para azafatas y tripulación
676. Integración con Happy Low Cost (chollo + vídeo)
677. Integración con top3hotels (top 3 + vídeo)
678. Integración con RealHunt (casas en vídeo)
679. Integración con MejorCrucero (puertos y barcos)
680. Widget para bloggers de viajes
681. Enlace de afiliado de Linkveo para bloggers
682. Newsletter semanal "lo nuevo en vídeo"
683. Ranking público semanal de creadores
684. Premio mensual al mejor vídeo
685. Liga de ciudades en la home
686. Vídeo del día en la home

## 24. Automatización (la máquina)
687. ✅ Despliegue automático por GitHub Actions
688. ✅ Comprobación en vivo tras cada despliegue
689. ✅ Siembra automática de una ciudad por hora
690. ✅ Siembra al visitar una ciudad vacía
691. ✅ Recarga de datos de OSM cada 30 días
692. ✅ Enriquecer con Wikipedia en segundo plano
693. ✅ Ciudad y país automáticos por coordenadas
694. ✅ Comisiones de CJ cada hora
695. ✅ Atribución automática de reservas a vídeos
696. ✅ Email semanal automático a creadores
697. ✅ Revisión automática a los 3 reportes
698. Alerta al admin por fraude de GPS
699. ✅ Alerta al admin por pico de clics de una IP
700. Alerta al admin si cae la API
701. ✅ Copia de seguridad semanal de D1 a R2
702. Limpieza de vídeos borrados en R2
703. ✅ Limpieza de contadores antiguos (usage)
704. ✅ Recalcular rankings cada hora
705. Recalcular muy buscados cada hora
706. Generar texto de ciudad con IA una vez
707. Traducir textos de ciudad al inglés
708. Generar imagen OG por ciudad
709. Avisar a Google (IndexNow) al publicar
710. Sitemap regenerado cada hora
711. ✅ Informe diario de métricas al admin
712. Informe semanal de ingresos
713. Detección de vídeos duplicados por hash
714. ✅ Detección de vídeos oscuros o cortos
715. Miniatura automática si falta
716. Moderación con IA de desnudos/violencia (C)
717. ✅ Etiquetas automáticas de lo que sale en el vídeo (IA)
718. Resumen de la ficha con IA a partir de vídeos
719. Respuesta automática a negocios que escriben
720. Seguimiento automático de leads a los 3 días
721. Pagos mensuales calculados solos
722. Factura del creador generada sola
723. Recordatorio de datos de cobro pendientes
724. ✅ Reintentos de Overpass con espejos
725. ✅ Caché de búsquedas de ciudades
726. ✅ Monitor de errores JS en clientes (beacon)

## 25. UX y funcionalidad
727. Bottom sheet arrastrable en la tarjeta del mapa
728. Modo lista a pantalla completa en móvil
729. Recordar el filtro de categoría por ciudad
730. ✅ Botón "volver arriba" en páginas largas
731. ✅ Esqueletos de carga en todas las vistas
732. Errores amables con botón de reintentar
733. ✅ Modo sin conexión con guardados
734. Compartir ficha con imagen bonita
735. ✅ Copiar dirección con un toque
736. ✅ Abrir en Google Maps / Apple Maps a elegir
737. Calendario en el selector de fechas propio
738. ✅ Recordar huéspedes por viaje
739. Moneda local en estimaciones
740. ✅ Unidades en millas para EE. UU.
741. Idioma portugués
742. Idioma francés
743. Idioma italiano
744. Idioma alemán
745. Selector de idioma con banderas
746. Detección de idioma por país
747. ✅ Atajos de teclado en la web
748. Búsqueda por voz
749. ✅ Historial de sitios vistos
750. Notas privadas en sitios guardados
751. Carpetas de guardados por viaje
752. ✅ Exportar guardados a Google Maps (KML)
753. Planificador de día con ruta
754. ✅ Itinerario de 1-3 días con IA
755. Modo familias
756. Modo mascotas
757. Modo lujo
758. Modo low cost
759. Modo nómada (wifi y coworking)
760. Modo "estoy aquí ahora"
761. Tiempo del día en la ficha
762. Mejor hora para grabar (luz)
763. ✅ Avisar si el sitio está cerrado al grabar
764. ✅ Grabación con cámara frontal
765. Recortar el vídeo antes de subir
766. ✅ Elegir miniatura entre 3
767. Subida en segundo plano
768. Reintento de subida automático
769. Cola de subidas sin conexión
770. Comprimir antes de subir
771. Subtítulos automáticos
772. ✅ Feed vertical infinito en /viajeros
773. Vídeos relacionados al terminar
774. Comentarios en vídeos
775. Reacciones con emojis
776. Seguir ciudades
777. Feed de "siguiendo" mejorado
778. ✅ Perfil público estilo link-in-bio
779. ✅ Conectar Instagram y TikTok al perfil
780. Mapa de conquistas en el perfil
781. Tarjeta anual "Tu año en Linkveo"
782. Ligas semanales con ascenso
783. Cofre diario de puntos
784. Rey del barrio en el mapa
785. Duelos entre amigos
786. ✅ Misiones del día con aro dorado
787. Misiones caducables de 24 h
788. Retos "3 sitios en 1 hora"
789. Insignia Pionero (1.000 primeros)
790. Comisión mayor por nivel (2 % → 3 %)
791. Historial de pagos
792. Datos fiscales del creador
793. 2FA para cuentas con ganancias
794. Exportar y borrar mis datos (RGPD)
795. Bloquear y silenciar usuarios
796. Verificación de perfil
797. Modo texto grande
798. Lectura en voz alta de la ficha
799. Contraste AA revisado
800. Navegación completa por teclado
801. Etiquetas aria en todos los iconos
802. Respetar reducir movimiento en todo
803. Animaciones de transición entre páginas

## 26. Errores y calidad
804. Revisar textos en inglés de todas las vistas
805. Quitar mensajes de error técnicos al usuario
806. Arreglar fechas en zona horaria del usuario
807. Arreglar formato de números en inglés
808. Arreglar desbordes en móviles pequeños (320 px)
809. Arreglar teclado tapando el buscador en iPhone
810. Arreglar vídeo en Safari (Range y tipos)
811. Arreglar reproducción automática bloqueada
812. Arreglar mapa en blanco sin WebGL (aviso)
813. Arreglar ubicación denegada (ayuda clara)
814. Arreglar doble carga del mapa al volver atrás
815. Arreglar memoria del reproductor al pasar vídeos
816. ✅ Arreglar foco atrapado en hojas modales
817. ✅ Arreglar Escape en todas las hojas
818. ✅ Arreglar scroll del fondo con hoja abierta
819. Arreglar enlaces externos sin rel=noopener
820. Arreglar títulos de página en todas las vistas
821. Arreglar canonical en páginas con parámetros
822. Arreglar 404 de la API con mensaje claro
823. Tests automáticos de las páginas principales en CI
824. Test de humo tras cada despliegue
825. ✅ Registro de errores JS en el servidor
826. Página de estado del servicio
827. Límite de tamaño en todas las entradas de texto
828. ✅ Validar coordenadas en todas las APIs
829. ✅ Validar IDs de sitio en todas las APIs
830. Limitar peticiones por IP en APIs de escritura
831. Evitar inyección de HTML en nombres de OSM
832. ✅ Escapar JSON-LD (</script>)
833. ✅ Cabeceras de seguridad (CSP, HSTS, X-Frame)

## 27. Rendimiento e infraestructura
834. ✅ Caché en el borde de páginas de ciudad (10 min)
835. ✅ Caché en el borde de fichas sin sesión
836. Caché de la API de sitios por cuadrícula
837. Compresión Brotli del HTML
838. Separar el JS del mapa
839. Cargar MapLibre solo en el mapa
840. Service worker con caché de la app
841. Precargar la ficha al pasar el ratón
842. Imágenes WebP para miniaturas
843. Vídeos con faststart (moov al principio)
844. Índices de D1 revisados
845. Consulta del mapa limitada a 2.000 sitios
846. Agrupar en el servidor a zoom bajo
847. Medir Web Vitals reales
848. Presupuesto de rendimiento en CI
849. Alertas de coste de Cloudflare
850. Tope de gasto de IA diario
851. Copia de seguridad de R2
852. Plan de recuperación documentado
853. Entorno de pruebas (staging)

## 28. Ingresos y afiliación
854. ✅ Fechas del viaje pasadas a Booking
855. ✅ Huéspedes y habitaciones pasados a Booking
856. Booking con el hotel exacto por ID cuando exista
857. Expedia como segunda opción (C)
858. Hotels.com para EE. UU. (C)
859. Agoda para Asia (C)
860. Trip.com para China (C)
861. Elegir el socio que más paga por país
862. ✅ GetYourGuide con enlace profundo exacto
863. Civitatis para España y Latinoamérica (C)
864. Tiqets para museos (C)
865. TheFork para restaurantes (C)
866. Click&Boat para barcos (C)
867. DiscoverCars para coches (C)
868. Airalo eSIM en la ficha (C)
869. Heymondo seguro de viaje (C)
870. Omio trenes entre ciudades (C)
871. ✅ Booking Taxi desde el aeropuerto (ya activo)
872. ✅ Vuelos a la ciudad (ya activo)
873. ✅ Panel de ingresos por socio y día
874. ✅ Ingresos por ciudad y tipo
875. Ingresos por creador
876. ✅ Test A/B del texto del botón
877. Test A/B del color del botón
878. ✅ Botón de reservar fijo en móvil
879. ✅ Recordatorio de fechas al volver
880. Precio desde en la tarjeta (C: API)
881. Aviso de cancelación gratis (C)
882. Etiqueta "patrocinado" para misiones pagadas
883. Suscripción Linkveo Plus (C)
884. Programa de afiliados de Linkveo para webs
885. Venta de licencias de vídeo a OTAs (C)
886. Datos agregados para destinos (C)
887. Marketplace de campañas de hoteles (C)
888. Bounties pagados por viajeros (C: Stripe)
889. Propinas a creadores (C: Stripe)
890. Pagos a creadores con Stripe Connect (C)
891. Umbral de pago configurable
892. Retención de comisiones canceladas
893. Informe fiscal anual del creador

## 29. Datos y contenido
894. ✅ Campings, chalets y refugios como alojamiento
895. Cafeterías y heladerías
896. Rooftops
897. Discotecas aparte de bares
898. Playas como misiones
899. Miradores aparte
900. Mercados y tiendas emblemáticas
901. Bodegas y catas
902. Parques temáticos aparte
903. Surf, buceo y kayak
904. Clases de cocina
905. Coworkings
906. Gimnasios de hotel
907. ✅ Sitios cerrados fuera
908. ✅ Nombres en mayúsculas arreglados
909. ✅ Duplicados nodo/edificio unidos
910. Estrellas desde Wikidata
911. Web oficial desde Wikidata
912. Fotos de Wikimedia Commons
913. Cadenas hoteleras detectadas
914. Corrección de ubicación por la comunidad
915. ✅ Reportar datos erróneos en la ficha
916. Devolver correcciones a OpenStreetMap
917. Bloquear hospitales y colegios
918. ✅ Lista negra de sitios sin grabación
919. Puntuación de calidad de cada ficha
920. Registro de cambios de cada ficha
921. ✅ Historial de vídeos por ficha
922. Mejor vídeo de la semana por ficha
923. ✅ Etiquetas de zonas en cada vídeo
924. ✅ Valoración del creador por vídeo
925. ✅ Precio pagado por vídeo
926. ✅ Nota corta del creador
927. Resumen IA de los vídeos de un sitio
928. Preguntas y respuestas por sitio
929. Fotos oficiales del negocio
930. Horario corregido por el negocio
931. Servicios corregidos por el negocio
932. Idiomas que se hablan en el sitio
933. Métodos de pago aceptados
934. Ruido y ambiente (según vídeos)
935. Accesibilidad real en vídeo
936. Wifi medido por creadores
937. Distancia a la playa o al centro
938. Distancia al aeropuerto
939. Transporte público cercano
940. Aparcamiento cercano
941. Sitios para niños
942. Sitios pet-friendly
943. Datos abiertos de accesibilidad

## 30. Internacional y mercados
944. Inglés completo en todas las páginas
945. Portugués (Brasil y Portugal)
946. Francés
947. Italiano
948. Alemán
949. Neerlandés
950. Árabe con RTL
951. Japonés
952. Coreano
953. Chino simplificado
954. ✅ URLs por idioma (/en/, /pt/)
955. ✅ hreflang en todas las páginas
956. Monedas locales
957. Formatos de fecha locales
958. Millas y Fahrenheit en EE. UU.
959. Landing México
960. Landing Argentina
961. Landing Colombia
962. Landing EE. UU.
963. Landing Reino Unido
964. Páginas SEO de 300 ciudades
965. Páginas SEO de 1.000 ciudades
966. Socios de reserva por mercado
967. Textos legales por país
968. Impuestos de creadores por país
969. Pagos a creadores en moneda local
970. Soporte en varios idiomas
971. Traducción automática de títulos
972. Nombres de sitios en dos idiomas
973. Búsqueda multilingüe
974. Detección de país por IP
975. Horarios en zona horaria local
976. Moderación por idioma
977. Embajadores por país
978. Comunidades por idioma
979. Prensa por país
980. Alianzas con turismo por país
981. Datos de turismo por país
982. Ranking mundial de ciudades
983. Mapa mundial de conquistas
984. Torneo internacional de creadores
985. Estudio anual de hoteles reales
986. Índice de honestidad hotelera
987. Premios Linkveo por país
988. Guía impresa anual
989. Preparar métricas para inversores
990. Informe trimestral público

## 31. Medición
991. Microsoft Clarity con etiqueta linkveo
992. Cloudflare Web Analytics revisado
993. Embudo completo: visita → ficha → clic → reserva
994. Cohortes de creadores por semana
995. Retención D1/D7/D30 de creadores
996. Tablero de métricas para Carlos
997. ✅ Alertas si caen las reservas
998. Objetivos semanales en el panel admin
999. Revisión mensual de esta lista
1000. Hoja de ruta pública

# Mejoras 1001–1500 (24 oct 2026, tras auditoría en vivo)

## 32. Rendimiento real (auditoría 24-oct)
1001. ✅ Sacar el JS de la app del HTML a /app.js con versión y caché de 1 año (HTML pasa de 338 KB a ~40 KB)
1002. ✅ Sacar el CSS a /app.css con caché larga
1003. ✅ Preconnect a tiles.openfreemap.org y unpkg.com
1004. ✅ Cargar MapLibre desde el propio dominio (sin unpkg)
1005. Fuente Inter autoalojada en WOFF2 con subset latino
1006. ✅ Imágenes de Wikipedia con srcset y ancho 640
1007. Miniaturas de vídeo en WebP generadas al subir
1008. ✅ Lazy hydration de secciones de la home fuera de pantalla
1009. ✅ Prefetch de /mapa al pasar por "Ver misiones"
1010. Prefetch de fichas al pasar el ratón por tarjetas
1011. ✅ Reducir el tamaño de /api/lv/hotels (nombres de campo cortos)
1012. Respuesta de /api/lv/hotels con ETag y 304
1013. Caché en el navegador de fichas 5 min
1014. Quitar código del resumidor de YouTube del bundle de la app
1015. Dividir el diccionario de textos por idioma
1016. Medir LCP/INP/CLS reales y guardarlos en D1
1017. Alerta si el LCP mediano pasa de 2,5 s
1018. Imagen de la home con dimensiones fijas (sin saltos)
1019. Skeletons con la misma altura que el contenido
1020. Evitar reflows al cargar el mapa en móvil

## 33. Diseño y marca
1021. Sistema de iconos SVG propio en lugar de emojis en botones clave
1022. Pines del mapa en SVG nítidos en pantallas retina
1023. Escala tipográfica revisada (títulos más compactos en móvil)
1024. Espaciado vertical uniforme entre secciones
1025. Estado vacío ilustrado en Guardados
1026. Estado vacío ilustrado en Siguiendo
1027. Estado vacío ilustrado en el panel sin vídeos
1028. ✅ Tarjetas de sitio con foto de Wikipedia cuando no hay vídeo
1029. Hero de ficha con degradado más suave y legible
1030. Botón de reservar con precio "desde" cuando exista
1031. Animación de entrada de las tarjetas (respeta reducir movimiento)
1032. Microanimación al guardar (corazón)
1033. Microanimación al subir el vídeo (barra con brillo)
1034. Toasts con icono según tipo (éxito, error, info)
1035. Modo oscuro revisado en todas las páginas nuevas
1036. Contraste AA de chips grises en modo oscuro
1037. Tamaño mínimo de texto 13 px en todo
1038. ✅ Pie de página más compacto en móvil (acordeón)
1039. ✅ Navegación superior con indicador de página activa
1040. Favicon adaptado al modo oscuro
1041. Imagen OG por ciudad con su nombre (pre-generadas)
1042. Imagen OG por cadena hotelera
1043. ✅ Plantilla de story para compartir una ficha
1044. ✅ Página 404 con ilustración y búsqueda
1045. Logo animado sutil en la carga
1046. Guía de estilo en /estilo para el equipo
1047. Cabecera que se oculta al bajar en móvil
1048. Barra inferior con etiqueta activa en negrita
1049. ✅ Chips de filtros con contador
1050. Leyenda del mapa como chip plegable

## 34. Errores encontrados
1051. ✅ 404 de /hotel/:id inexistente muestra la app sin mensaje claro hasta cargar
1052. Fichas creadas al vuelo desde el mapa no tienen URL indexable hasta guardarse
1053. El mapa abre en la IP del servidor (EE. UU.) en bots y previsualizaciones
1054. ✅ "0 % grabado" desanima: ocultar con menos de 5 vídeos en la zona
1055. Contador de sitios en la home cuenta 1 ciudad como "1 ciudades" (revisar todos los plurales)
1056. Los textos de IA de ciudad pueden salir en inglés en /en/ antes de generarse
1057. La caché de borde comparte HTML entre builds del mismo minuto
1058. Fechas en el panel en formato del sistema en vez del idioma elegido
1059. ✅ El buscador global puede devolver sitios cerrados (cat closed)
1060. El widget /w/ no tiene tema oscuro automático
1061. ✅ El cartel A4 depende de un servicio externo de QR (generarlo propio)
1062. ✅ El email diario no se envía si PROXY_SECRET falta (avisar en /estado)
1063. ✅ Los emails no tienen enlace de baja (añadir)
1064. ✅ Al cambiar de idioma no se traduce la ficha abierta hasta recargar
1065. ✅ El scroll se queda bloqueado si se cierra la hoja con el botón atrás
1066. ✅ El botón atrás del móvil no cierra las hojas modales
1067. ✅ Doble envío posible del formulario de negocios con red lenta
1068. ✅ Subida de vídeo sin reintento si se corta la conexión
1069. El reproductor no libera memoria al pasar muchos vídeos
1070. ✅ El SW guarda páginas con sesión iniciada (limpiar al salir)
1071. ✅ Los enlaces de Booking no llevan idioma (lang=es/en)
1072. ✅ GetYourGuide siempre en locale es-es aunque la web esté en inglés
1073. ✅ Taxi y vuelos de Booking sin idioma ni moneda
1074. El filtro de estrellas se mantiene oculto al cambiar de categoría
1075. ✅ La lista de cercanos incluye sitios marcados como no grabables
1076. ✅ El texto alternativo de miniaturas sin nombre del sitio en el feed
1077. ✅ El título de /v/ no cambia al pasar de vídeo en el reproductor
1078. ✅ El canonical de /v/ al pasar de vídeo no se actualiza
1079. ✅ Los errores de la API se muestran como "Algo ha fallado" sin reintento
1080. ✅ La hoja de ubicación no explica cómo activarla en Firefox

## 35. Conversión y reservas
1081. ✅ Idioma y moneda del usuario en todos los enlaces de Booking
1082. ✅ Locale de GetYourGuide según idioma
1083. Botón de reservar en cada tarjeta de vídeo del feed
1084. ✅ Fechas recordadas en la tarjeta del mapa
1085. "Precio para tus fechas" en la tarjeta (abre Booking con fechas)
1086. ✅ Recordatorio "¿Sigues buscando hotel en X?" al volver
1087. Comparar con un toque desde la tarjeta del mapa
1088. ✅ Lista de "Hoteles con vídeo" primero en cada ciudad
1089. Sello "Visto por dentro" en hoteles con 3+ vídeos
1090. ✅ Banner de traslado al aeropuerto en fichas de hotel
1091. ✅ Banner de tours en fichas de hotel
1092. ✅ Coche de alquiler en fichas de aeropuerto
1093. eSIM en páginas de aeropuerto (cuando haya socio)
1094. ✅ Seguro de viaje en páginas de ciudad (cuando haya socio)
1095. ✅ Bloque "Qué hacer cerca" con tours de GetYourGuide
1096. Medir clics por socio y posición del botón
1097. Atribución por página de origen (sid con tipo de página)
1098. Mostrar reservas confirmadas como prueba social ("12 reservas desde Linkveo")
1099. Botón flotante de reservar en el reproductor de escritorio
1100. Abrir reservas en la misma pestaña en apps instaladas

## 36. Crecimiento y SEO (fase 2)
1101. ✅ Páginas por barrio en las 20 ciudades grandes
1102. Páginas "qué ver gratis en X"
1103. Páginas "rooftops en X" cuando haya datos
1104. Páginas de playas con hoteles cerca
1105. Páginas de estadios con hoteles cerca
1106. Páginas de hospitales con hoteles cerca (familias de pacientes)
1107. Páginas de universidades con alojamiento cerca
1108. Páginas de centros de congresos con hoteles cerca
1109. Páginas de puertos de cruceros con hoteles (enlace a MejorCrucero)
1110. ✅ Páginas por país con sus ciudades
1111. Sitemap índice partido por tipo
1112. lastmod real por URL
1113. ✅ Imágenes en el sitemap
1114. ✅ Ping a IndexNow al crear páginas de ciudad
1115. Enlazado interno desde artículos del resumidor a ciudades
1116. ✅ Bloque "Ciudades cercanas" en cada ciudad
1117. Bloque "Cadenas en esta ciudad"
1118. FAQ por cadena hotelera
1119. FAQ por aeropuerto
1120. ✅ Breadcrumbs JSON-LD en cadenas y aeropuertos
1121. Texto IA también para cadenas y aeropuertos
1122. Títulos con número real de sitios
1123. ✅ Meta robots max-image-preview:large
1124. Paginación de listas largas con rel next
1125. ✅ Hreflang x-default en todas
1126. Páginas en portugués (/pt/) para las ciudades
1127. Páginas en francés (/fr/)
1128. Páginas en alemán (/de/)
1129. Páginas en italiano (/it/)
1130. Glosario de alojamiento (hostal, aparthotel, B&B…)
1131. Guías "primera vez en X" con IA y vídeos
1132. Comparativas "hotel A vs hotel B" indexables para pares populares
1133. Ranking "los 10 hoteles más vistos por dentro del mes"
1134. Página "nuevos vídeos de hoy" (contenido fresco)
1135. ✅ Feed RSS de vídeos nuevos
1136. Cuenta de Pinterest automática con portadas (C)
1137. YouTube Shorts automáticos con marca de agua (C)
1138. Newsletter semanal pública con lo nuevo
1139. Programa de afiliados para bloggers con widget de ciudad
1140. Widget de ciudad para webs de viajes (/w/ciudad)

## 37. Creadores (fase 2)
1141. Mapa de mis conquistas en el panel
1142. Misiones sugeridas según mis ciudades
1143. ✅ Objetivo semanal con barra (3 vídeos)
1144. Recordatorio si mi racha está a punto de perderse
1145. Ranking de amigos
1146. Duelos 24 h con enlace
1147. Liga semanal con ascenso (bronce, plata, oro)
1148. Comisión 3 % para nivel oro (cuando haya volumen)
1149. Cofre diario con puntos
1150. Historial de puntos por acción
1151. Historial de pagos y facturas descargables
1152. Datos fiscales del creador (formulario)
1153. Exportar mis vídeos en ZIP
1154. Descargar mi vídeo sin marca
1155. Estadísticas por vídeo (vistas por día)
1156. Consejo de IA por vídeo con el fotograma
1157. Retos temáticos mensuales
1158. Insignia de verificador por correcciones aprobadas
1159. Perfil con fondo de su mejor vídeo
1160. ✅ Código QR de mi perfil

## 38. Negocios (fase 2)
1161. Panel de negocio en /negocio/:id con estadísticas
1162. Inicio de sesión del propietario con enlace mágico al email verificado
1163. Subir fotos oficiales
1164. Editar horario y web desde el panel del negocio
1165. Oferta "10 % con Linkveo" visible en la ficha
1166. Pedir vídeos a creadores cercanos (aviso a creadores de la zona)
1167. Comparativa con 3 negocios cercanos
1168. Informe PDF mensual descargable
1169. Widget de ciudad para oficinas de turismo
1170. Página de casos de éxito (con datos reales)

## 39. Automatización (fase 2)
1171. ✅ Siembra de 2 ciudades por hora hasta completar las 126
1172. Regenerar textos de ciudad cada 6 meses
1173. Detectar fichas sin ciudad y rellenarla con Nominatim por lotes
1174. Detectar enlaces web rotos de fichas y quitarlos
1175. Purgar caché de borde al publicar vídeo de una ficha
1176. ✅ Alerta si la tasa de error de la API supera 2 %
1177. Alerta si Overpass falla 6 horas seguidas
1178. ✅ Alerta si la sincronización de CJ falla 24 h
1179. ✅ Resumen semanal de SEO (páginas nuevas, indexadas)
1180. Conectar automáticamente nuevos programas de CJ por categoría

## 40. Seguridad y legal (fase 2)
1181. Política de privacidad también para el resumidor de YouTube
1182. Enlace de baja en todos los emails
1183. Registro de consentimiento de condiciones con fecha
1184. Rate limit en /api/lv/find
1185. Rate limit en /api/lv/itinerary por IP además de dispositivo
1186. Content-Security-Policy en modo informe
1187. Revisión de permisos del token de Cloudflare cada trimestre
1188. Copia de seguridad de lv_hotels mensual a R2
1189. Prueba de restauración de copia trimestral
1190. Aviso de vídeo con personas detectadas por la IA (revisión)

## 41. Mapa (fase 2)
1191. ✅ Pedir la ubicación con botón propio que lanza el aviso nativo también en el mapa
1192. Recordar si el usuario dijo "Ahora no" y no insistir en 24 h
1193. Centrar en la ciudad aproximada (por IP) en la primera visita
1194. Pines con miniatura del vídeo a zoom alto
1195. Clúster con icono de la categoría dominante
1196. Animación al aparecer pines
1197. Mapa oscuro de noche
1198. Botón "Buscar en esta zona" al mover mucho el mapa
1199. Tiempo andando real en la tarjeta (OSRM a pie)
1200. Ruta a pie dibujada al elegir una misión
1201. Brújula hacia la misión
1202. Vibración al llegar a 150 m de una misión
1203. Modo paseo: seguir mi posición
1204. Ocultar pines con vídeos ya vistos
1205. Filtro de cocina en restaurantes
1206. Filtro "a menos de 10 min andando"
1207. Filtro "con vídeo" y "sin vídeo" separado
1208. Capa de conquistas propias
1209. Corona del rey de la ciudad en el mapa
1210. Misiones caducables de 24 h con contador
1211. Teclado: flechas y Enter en el mapa
1212. Lista alternativa accesible del mapa
1213. Mapa más ligero en móviles lentos
1214. Aviso sin cobertura con reintento
1215. Precargar teselas vecinas
1216. Guardar zona para usar sin conexión
1217. Atajo "Mis guardados en el mapa"
1218. Atajo "Mi hotel" (sitio reservado)
1219. Compartir un sitio con mi posición relativa
1220. Etiquetas de nombres solo a zoom 16+ para despejar

## 42. Ficha (fase 2)
1221. ✅ Galería de fotos de Wikimedia Commons
1222. Mejor vídeo de la semana destacado
1223. "También grabado por" otros creadores
1224. Resumen IA de lo que se ve en los vídeos
1225. Preguntas y respuestas de la comunidad
1226. Pedir un vídeo con una pregunta concreta
1227. ✅ Horario con "cierra a las 19:00"
1228. Precio medio pagado por los creadores
1229. Idiomas que se hablan
1230. Métodos de pago
1231. ✅ Distancia a playa y centro
1232. Transporte cercano (metro, bus)
1233. Aparcamiento cercano
1234. Ficha imprimible para el negocio
1235. ✅ Compartir ficha como story
1236. Traducir la descripción
1237. Mapa de sitios cercanos en la ficha
1238. Enlace a la web del negocio con UTM
1239. Botón llamar destacado en restaurantes
1240. Reservar mesa (cuando haya TheFork)
1241. Entradas exactas (cuando haya Tiqets)
1242. Valoración por aspectos (limpieza, ubicación) de creadores
1243. Sello "Visto por dentro" con 3+ vídeos
1244. Fecha del último vídeo ("grabado hace 3 días")
1245. Aviso si los vídeos tienen más de 1 año
1246. Botón seguir este sitio (aviso de vídeo nuevo)
1247. Historial de cambios de la ficha
1248. Vista previa del vídeo al pasar el ratón
1249. Ficha en modo compacto para escritorio a dos columnas
1250. Volver a la lista del mapa conservando la posición

## 43. Grabación (fase 2)
1251. Guía de planos con siluetas en pantalla
1252. Aviso de movimiento brusco
1253. Pausa y varios clips unidos
1254. Recortar principio y final
1255. Texto superpuesto con nombre y precio
1256. Subtítulos automáticos de la voz
1257. Voz en off guiada
1258. Desenfocar caras automáticamente
1259. Desenfocar matrículas
1260. 1080p si hay buena red
1261. Subida en segundo plano
1262. Reintento automático de subida
1263. Subida por trozos
1264. Compresión en el móvil
1265. Cola de subidas sin conexión
1266. Etiquetas sugeridas por IA antes de publicar
1267. Retos de 3 sitios en 1 hora
1268. Misión doble hotel + restaurante
1269. Modo interior con GPS menos preciso si estuvo cerca
1270. Verificación extra por wifi del sitio
1271. Contador de vídeos que faltan para subir de nivel
1272. Consejos de luz en tiempo real
1273. Previsualización a pantalla completa antes de subir
1274. Guardar borrador automático cada 10 s
1275. Elegir música libre de derechos

## 44. Reproductor (fase 2)
1276. Subtítulos en el reproductor
1277. Comentarios
1278. Guardar vídeo
1279. Vídeos relacionados al terminar
1280. Ocultar vídeos que no quiero ver
1281. Pantalla completa horizontal en escritorio
1282. ✅ Título y URL actualizados al pasar de vídeo
1283. Contador de reservas desde el vídeo visible
1284. Precarga inteligente según red
1285. Calidad adaptativa (HLS)
1286. Miniaturas WebP
1287. Vídeos en caché del CDN
1288. Gestos: deslizar a la izquierda abre la ficha
1289. Mantener pulsado para pausar
1290. ✅ Silenciar recordado entre sesiones
1291. Botón de reservar fijo arriba en escritorio
1292. Compartir minuto exacto del vídeo
1293. Atajo de teclado para guardar
1294. Indicador de vídeo verificado con explicación
1295. Reportar con captura del momento

## 45. Social y comunidad
1296. Muro de actividad de seguidos
1297. Seguir ciudades
1298. Reacciones con emojis
1299. Mencionar amigos
1300. Grupos por ciudad
1301. Chat entre creadores de la misma ciudad
1302. Retos entre amigos con enlace
1303. Invitar contactos (Contact Picker)
1304. ✅ Vista previa bonita en WhatsApp de cada ficha
1305. Bloquear y silenciar usuarios
1306. Verificación de perfil
1307. Página de creadores por ciudad
1308. Embajadores por ciudad
1309. Eventos presenciales de creadores
1310. Foro de dudas de creadores

## 46. Accesibilidad
1311. Revisión completa con lector de pantalla
1312. Etiquetas aria en todos los iconos
1313. Navegación por teclado en el mapa
1314. Contraste AA en modo oscuro
1315. Texto grande opcional
1316. Lectura en voz alta de la ficha
1317. Subtítulos obligatorios en vídeos con voz
1318. ✅ Reducir movimiento en todas las animaciones
1319. Foco visible en el reproductor
1320. Alternativa textual a los gráficos del panel

## 47. App y PWA
1321. Pantalla de inicio de la app con la misión más cercana
1322. ✅ Accesos directos del icono (Grabar, Mapa, Guardados)
1323. ✅ Compartir hacia Linkveo un enlace de Google Maps
1324. Notificaciones push web (cuando haya claves VAPID)
1325. App Android TWA en Google Play
1326. App iOS con Capacitor
1327. Widget de pantalla de inicio
1328. Modo coche solo audio
1329. Atajos de Siri
1330. Instalación guiada en iPhone con capturas

## 48. Datos y contenido (fase 2)
1331. Cafeterías y heladerías
1332. Rooftops
1333. Discotecas aparte
1334. Playas como misiones
1335. Miradores aparte
1336. Mercados
1337. Bodegas
1338. Parques temáticos aparte
1339. Surf y buceo
1340. Coworkings
1341. Estrellas desde Wikidata
1342. Web oficial desde Wikidata
1343. Detectar cadenas en todos los nombres
1344. Puntuación de calidad de ficha
1345. Rellenar ciudad con Nominatim por lotes
1346. Fotos de Commons
1347. Accesibilidad real en vídeo
1348. Datos abiertos de accesibilidad
1349. Devolver correcciones a OSM
1350. Bloquear hospitales y colegios

## 49. Internacional (fase 2)
1351. Portugués completo
1352. Francés completo
1353. Italiano completo
1354. Alemán completo
1355. Neerlandés
1356. Danés (mercado de Carlos)
1357. Árabe con RTL
1358. Japonés
1359. Coreano
1360. Chino
1361. Moneda local en estimaciones
1362. Millas en EE. UU.
1363. Fechas locales
1364. Socios por país
1365. Textos legales por país

## 50. Administración (fase 2)
1366. Panel de métricas para Carlos en /moderar (embudo, retención)
1367. Gestión de usuarios (banear, verificar)
1368. Gestión de pagos a creadores
1369. Ajustar puntos sin desplegar
1370. Feature flags por porcentaje
1371. Tests A/B genéricos
1372. Logs de errores del servidor en el panel
1373. Ver vídeo con su GPS en el mapa
1374. Exportar todo a CSV programado
1375. Informe mensual para inversores

## 51. Experiencia de primera visita
1376. Home distinta para quien llega desde un anuncio de hotel
1377. Home distinta para quien llega desde una ficha compartida
1378. Demo del mapa en la home sin cargar MapLibre
1379. Prueba social en la home con vídeos reales cercanos al visitante
1380. Explicación de 15 s en vídeo
1381. Tour guiado de 4 pasos en el mapa
1382. Recompensa de bienvenida por completar el perfil
1383. Registro en un paso con Google (C)
1384. Enlace mágico que abre la app instalada
1385. "¿Cómo nos conociste?" opcional
1386. ✅ Recordar la última ciudad
1387. Modo invitado hasta subir
1388. Mensaje de bienvenida personalizado por ciudad del visitante
1389. Página de "Cómo funciona" con ejemplos reales
1390. ✅ Preguntas frecuentes con buscador

## 52. Retención
1391. Email semanal rediseñado con vídeos de su ciudad
1392. Resumen mensual del creador con gráfico
1393. Recordatorio de racha por email
1394. Aviso "tu vídeo tiene 100 vistas"
1395. Aviso "alguien guardó tu sitio"
1396. Aviso "nuevo vídeo en un sitio que guardaste"
1397. Aviso de bajada de precio (C)
1398. Colecciones de sitios compartibles por ciudad
1399. Tarjeta anual "Tu año en Linkveo"
1400. Logros compartibles automáticamente
1401. Insignias de temporada
1402. Reto del mes con tablero
1403. Recompensa por 7 días seguidos
1404. Ruleta de bonus tras 5 vídeos
1405. Cofre de bienvenida al volver tras 14 días

## 53. Calidad del código y operación
1406. Tests automáticos de la API con D1 local en CI
1407. Tests de interfaz con Playwright en CI antes de desplegar
1408. Lint de JS en CI
1409. ✅ Comprobación de textos ES/EN sin claves duplicadas en CI
1410. ✅ Comprobación de rayas largas en textos en CI
1411. ✅ Tamaño máximo del bundle en CI
1412. Separar lv.js en módulos por área
1413. Separar videos.html en vistas
1414. Tipos con JSDoc en funciones de la API
1415. Documentación de la API en /api/docs (admin)
1416. Entorno staging en workers.dev
1417. Despliegue gradual por porcentaje de versiones
1418. Registro de cambios público (/novedades)
1419. Panel de salud en /estado con historial
1420. Alertas a email si el workflow de despliegue falla

## 54. Ideas grandes (fase 2)
1421. Linkveo Live: emitir en directo desde el sitio
1422. Reservas dentro de la app (C: Booking Demand)
1423. Cashback para viajeros (C)
1424. Puntos canjeables por noches en Eco Beach City
1425. Pasaporte de viajero con niveles
1426. Mapa mundial de conquistas
1427. IA que monta el vídeo resumen de cada ciudad
1428. Rutas guiadas en vídeo de 1 hora
1429. Tours 360°
1430. Realidad aumentada sobre el edificio
1431. Linkveo para inmobiliaria con RealHunt
1432. Linkveo para cruceros con MejorCrucero
1433. Linkveo para eventos (C)
1434. Vídeos de habitaciones por número
1435. Índice de honestidad hotelera (fotos frente a vídeo)
1436. Premios Linkveo anuales por ciudad
1437. Guía impresa anual con QR
1438. Widget para pantallas de hoteles
1439. Programa para universidades
1440. Misiones patrocinadas por marcas (C)
1441. Modo familias
1442. Modo mascotas
1443. Modo lujo
1444. Modo low cost con Happy Low Cost
1445. Modo nómada con wifi medido
1446. Garantía "como en el vídeo" (C)
1447. Seguro "no es como en las fotos" (C)
1448. Tarjeta co-branded (C)
1449. Suscripción de viajes (C)
1450. Informe de tendencias para destinos (C)

## 55. Marketing propio
1451. Campaña de Google Ads "hotel X por dentro" con landing por ciudad (C)
1452. Campaña de Meta para captar creadores en 5 ciudades (C)
1453. Kit para influencers con enlace propio
1454. Concurso mensual con viaje (C)
1455. Alianza con oficinas de turismo (C)
1456. Notas de prensa automáticas con cifras
1457. Página "Linkveo en los medios"
1458. Programa de embajadores universitarios
1459. Retos virales con hashtag
1460. Bot del vídeo del día en redes (C)
1461. Publicar en Shorts y Reels automáticamente (C)
1462. Directorio de creadores para marcas
1463. Blog con guías por ciudad
1464. Podcast de viajes con creadores
1465. Webinar mensual para negocios

## 56. Medición (fase 2)
1466. Embudo por fuente de tráfico
1467. Coste por creador captado
1468. Ingresos por visita
1469. LTV del creador
1470. Mapa de calor de clics (Clarity) revisado cada semana
1471. Grabaciones de sesión en el flujo de grabar
1472. Encuesta de una pregunta a viajeros
1473. NPS de creadores
1474. Cohortes de negocios verificados
1475. ✅ Panel de objetivos semanales

## 57. Remate de conversión y soporte
1476. ✅ Botón de reservar en la tarjeta del mapa con fechas guardadas
1477. ✅ Tarjeta del mapa con foto de Wikipedia
1478. Hoteles con vídeo primero en la lista del mapa
1479. ✅ Orden por "visto por dentro" en ciudades
1480. Comparar desde la lista del mapa
1481. Guardar desde la lista del mapa
1482. Indicador de "nuevo" en sitios con vídeo de esta semana
1483. Contador de vídeos por barrio
1484. Sugerencia "graba este sitio" a viajeros alojados (tras reservar)
1485. Email tras la estancia pidiendo un vídeo (con enlace de afiliado atribuido)
1486. Puntos extra por grabar el hotel donde reservaste desde Linkveo
1487. Vídeo del hotel en el email de confirmación (C)
1488. Enlace corto linkveo.com/h/ciudad/hotel legible
1489. Redirección de URLs antiguas del resumidor a la app nueva
1490. ✅ Página de ayuda /ayuda con buscador
1491. Chat de ayuda con IA para creadores
1492. Chat de ayuda con IA para negocios
1493. Respuestas automáticas a emails frecuentes
1494. Plantillas de email a negocios en 5 idiomas
1495. Panel de negocio en inglés
1496. Ficha de negocio con horario de check-in editable
1497. Política de cancelación visible (C)
1498. Mostrar si el hotel admite niños
1499. Mostrar si tiene ascensor (OSM)
1500. Mostrar si es solo adultos
