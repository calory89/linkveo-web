# Linkveo: 100 mejoras de crecimiento (antes 50) (26-nov 21:44), una cada 30 min

Pedido de Carlos: "vamos a ser un unicornio en 1 año": más funcionalidad, velocidad y UX, pensando como los mejores marketers, copywriters y gente de negocio, con CRM interno y dashboard.

Punto de partida real (26-nov): 0 vídeos y 0 creadores publicados, ~9.000 páginas indexables, 126 ciudades, afiliación CJ (Booking, GetYourGuide, coches, traslados) funcionando, Lighthouse 91-100. El cuello de botella no es la web: es tener los primeros 100 creadores y los primeros 1.000 vídeos. Por eso el orden pone primero oferta (creadores), después medición (dashboard y CRM) y después demanda (viajeros y negocios).

Regla en cada una: publicar, comprobar en vivo (móvil y escritorio, ES y EN), sin romper la nota de Lighthouse, apuntar aquí con commit. Sin escasez falsa ni promesas de ganancias. Nada que cobre dinero real sin Carlos.

## A. Medir (sin datos no hay unicornio)
U1. [x] Dashboard interno /admin/kpis: visitas, altas, vídeos, clics de reserva, ingresos estimados CJ, embudo por día y semana, por ciudad y fuente (UTM)
U2. [x] Eventos del embudo completos: ver mapa → abrir ficha → grabar → subir → aprobado → primera reserva; tabla en D1
U3. [x] North Star visible: "vídeos que generan al menos 1 clic de reserva" por semana
U4. [x] Alertas automáticas a Carlos (email semanal ya existe): añadir caídas de tráfico, picos de error y primer vídeo de cada ciudad

## B. CRM interno
U5. [x] CRM /admin/crm: creadores, negocios que reclaman ficha, leads de /negocios y contactos de prensa en una sola tabla con estado (nuevo, contactado, activo, perdido), notas y próxima acción
U6. [x] Ficha de cada contacto con historial (altas, vídeos, clics, emails enviados)
U7. [x] Importar leads de negocios desde OSM (hoteles con web y email público) por ciudad, solo para contacto B2B legítimo
U8. [x] Plantillas de email (sin envío masivo automático: Carlos aprueba) y registro de respuestas
U9. [x] Exportar CSV y segmentos (ciudad, tipo, estado)

## C. Oferta: los primeros 100 creadores
U10. [x] Landing /gana reescrita por copy: promesa clara, prueba, objeciones, ejemplo honesto
U11. [x] Primera misión en 60 segundos: alta sin contraseña directa desde el mapa
U12. [x] Retos de lanzamiento por ciudad ("primeros 10 vídeos de Málaga") con contador real
U13. [x] Programa de embajadores por ciudad (código propio, ranking, sin pagos prometidos)
U14. [x] Kit para universidades y escuelas de turismo (página + PDF)
U15. [x] Plantillas para TikTok/Reels: el vídeo de Linkveo exportado en vertical con marca
U16. [x] Emails de activación: 1 h, 1 día, 3 días tras el alta sin vídeo
U17. [x] Página /creadores/empezar con guía de grabación en 5 pasos y ejemplos
U18. [x] Invita y gana visibilidad: el que invita sale destacado en su ciudad

## D. Demanda: viajeros
U19. [x] Portada reescrita para viajeros y creadores con test A/B de titular
U20. [x] "Antes de reservar, míralo": comparador de 3 hoteles con vídeo, fotos y precio
U21. [x] Guías por ciudad generadas con datos reales (top barrios, top 10 hoteles, qué ver)
U22. [~] Alertas de precio por email (C: proveedor de email)
U23. [x] Listas compartibles bonitas ("Mi viaje a Lisboa") con imagen OG propia
U24. [x] Widget "¿Cómo es por dentro?" para blogs de viajes (afiliados)
U25. [x] Páginas "mejores hoteles con piscina en X", "con parking", "para familias" con datos

## E. Negocios (ingresos B2B)
U26. [x] /negocios reescrita con propuesta de valor y precios orientativos (sin cobrar todavía)
U27. [x] Panel del negocio: vistas de su ficha, clics, vídeos, comparación con la zona
U28. [ ] Encargar vídeo profesional a un creador local (marketplace, flujo sin pago)
U29. [ ] Informe mensual automático al negocio que reclama su ficha
U30. [ ] Página de casos de uso por sector (hotel, restaurante, museo, excursión)

## F. Velocidad y UX
U31. [ ] Mapa: pines y lista sin bloquear (Web Worker) y lista lateral en escritorio
U32. [ ] Búsqueda instantánea global (ciudades, sitios, barrios) con teclado
U33. [ ] Navegación instantánea: precarga al pasar el dedo o el ratón
U34. [ ] App instalable mejorada (icono, pantalla de inicio, accesos directos)
U35. [ ] Modo sin conexión para la lista guardada
U36. [ ] Microcopys revisados en toda la app (botones, vacíos, errores)
U37. [ ] Onboarding de 3 pantallas con valor en 10 segundos
U38. [ ] Fichas más bonitas: cabecera con foto grande, datos clave y CTA claro

## G. Distribución y SEO
U39. [ ] Páginas por barrio y tipo en 20 ciudades más
U40. [ ] Versión alemana /de/ y francesa /fr/ de las páginas clave
U41. [ ] Datos estructurados de vídeo y FAQ en todas las fichas
U42. [ ] Notas de prensa y página /prensa con cifras reales actualizadas solas
U43. [ ] Linkveo en números (página pública con métricas reales)

## H. Confianza y operación
U44. [ ] Moderación de vídeos más rápida (cola, atajos, motivo de rechazo)
U45. [ ] Verificación GPS visible y explicada en cada vídeo
U46. [ ] Página de estado y registro de cambios públicos
U47. [ ] Copias de seguridad de D1 comprobadas y restauración probada
U48. [ ] Protección anti-fraude de clics y altas (límites, señales)
U49. [ ] Pruebas automáticas de los flujos clave en CI (barato)
U50. [ ] Revisión final: auditoría de todo, informe a Carlos y siguiente plan

## Ampliación a 100 (Carlos, 27-nov 12:37: "mejora todo")
Tras la U50 se sigue con estas, una cada ~30 min, con las mismas reglas. (C) = necesita a Carlos (dinero, cuenta o firma): dejarlo preparado y listo para activar, sin cobrar ni pagar nada real.

### I. Economía y confianza del creador
U51. [ ] Página /cuanto-se-gana con el cálculo honesto: comisión de Booking vía CJ, parte del creador, ejemplos con reservas reales medias por ciudad (sin prometer ingresos)
U52. [ ] Modelo híbrido preparado: cantidad fija por vídeo aprobado + % de reservas, con interruptor en el panel (apagado hasta que Carlos lo apruebe) (C)
U53. [ ] Verificación de identidad antes del primer cobro con Didit (flujo listo, llamada solo si hay clave) (C)
U54. [ ] Historial de pagos y "pendiente / confirmado / pagado" en el panel del creador con fechas
U55. [ ] Página pública /transparencia: vídeos, creadores, clics a socios y comisiones confirmadas del mes, leídas de D1
U56. [ ] Rachas semanales y niveles visibles en el perfil (sin dinero, solo visibilidad y orden en el mapa)

### J. Privacidad y legal (lo que puede tumbar el proyecto)
U57. [ ] Difuminado automático de caras y matrículas antes de publicar (en el navegador, sin servicios de pago)
U58. [ ] Normas de grabación obligatorias en la cámara la primera vez: sin huéspedes, sin niños, sin zonas privadas
U59. [ ] "No me graben": formulario para que un negocio pida no aparecer; el sitio sale del mapa de misiones en 24 h y queda registrado
U60. [ ] Retirada de vídeo a petición en un clic desde la ficha con cola en /moderar
U61. [ ] Términos de cesión de licencia del vídeo revisados y aceptados con fecha y versión guardadas por usuario
U62. [ ] Bloqueo de sitios sensibles (hospitales, colegios, guarderías, centros religiosos) como misiones

### K. Producto con IA (barato: Haiku, solo con lo que ya hay)
U63. [ ] Etiquetas automáticas de cada vídeo aprobado a partir de 3 fotogramas (piscina, vistas, terraza, baño reformado)
U64. [ ] Filtros del mapa y de las páginas por esas etiquetas
U65. [ ] Resumen en una línea de lo que se ve en los vídeos de cada sitio
U66. [ ] Índice de "lo que ves es lo que hay": fotos oficiales frente a vídeos reales cuando haya 2+ vídeos
U67. [ ] Comprobación de calidad antes de subir (oscuridad, temblor, duración) con consejo concreto

### L. Distribución
U68. [ ] Bloque "Míralo por dentro" para Happy Low Cost: tarjeta embebible en cada chollo de hotel (código listo para su web)
U69. [ ] Campaña de captación de creadores en Happy Low Cost: textos de 5 publicaciones y landing /hlc con UTM (C: publicar)
U70. [ ] Bot de WhatsApp (Zernio): mandas un hotel y te devuelve sus vídeos o la misión para grabarlo (C: número)
U71. [ ] Extensión de Chrome mínima: en Booking muestra si ese hotel tiene vídeo en Linkveo (código y ficha de la tienda listos) (C: cuenta de desarrollador)
U72. [ ] Kit de Product Hunt: textos, imágenes y fecha propuesta (C: lanzar)
U73. [ ] Notas de prensa con datos propios ("X % de hoteles de Málaga sin vídeo real") listas para enviar (C: enviar)
U74. [ ] Shorts automáticos: montaje vertical semanal "Hoteles de <ciudad> por dentro" con los vídeos aprobados (C: publicar)

### M. Negocios (ingresos B2B)
U75. [ ] "Vídeo en 48 h": un hotel pide su vídeo y la misión sale destacada con aviso a creadores cercanos (sin pago aún) (C: precio)
U76. [ ] Misiones patrocinadas: el negocio marca su misión como prioritaria (preparado, apagado) (C)
U77. [ ] Paquete para oficinas de turismo: página /destinos con propuesta "toda tu ciudad grabada" y formulario
U78. [ ] Página /datos para OTAs y empresas de IA: qué ofrecemos (vídeo verificado con GPS y fecha, licenciado) y formulario de contacto
U79. [ ] Informe en PDF por ciudad para enviar a hoteles (vistas, búsquedas, competidores con vídeo)

### N. Internacional
U80. [ ] Portugués /pt/ de las páginas clave
U81. [ ] Italiano /it/ de las páginas clave
U82. [ ] Monedas EUR/USD/GBP en estimaciones según país del visitante
U83. [ ] Landings por país de creadores (México, Argentina, Colombia, EE. UU.)

### O. Inversión y escala
U84. [ ] Página /inversores (noindex) con métricas reales en vivo, tesis y contacto
U85. [ ] Deck de 10 diapositivas con datos reales de D1 (doc en docs/, para Carlos) (C: enviar)
U86. [ ] Métrica estrella "sitios con vídeo verificado" en portada, panel y email semanal
U87. [ ] Cohortes de creadores (semana de alta → vídeos a 7 y 30 días) en el panel
U88. [ ] Previsión simple: a este ritmo, cuándo llegamos a 1.000 vídeos y 100 creadores

### P. Calidad y velocidad
U89. [ ] /mapa: Lighthouse móvil por encima de 80 (TBT bajo 1 s)
U90. [ ] Titulares pintados en el servidor en todas las páginas que aún salen solo con JS
U91. [ ] Pruebas de extremo a extremo de grabar → publicar → moderar → ver, en CI
U92. [ ] Copia de seguridad semanal de D1 a R2 con restauración probada
U93. [ ] Antifraude de GPS (saltos imposibles, emuladores) y de clics repetidos
U94. [ ] Página de estado con historial de caídas y tiempos

### Q. Retención
U95. [ ] Email "un sitio cerca de ti no tiene vídeo" a creadores inactivos (C: proveedor y envío)
U96. [ ] Notificaciones push web con permiso (misión cerca, vídeo aprobado) (C: claves VAPID)
U97. [ ] Resumen mensual para el creador con su mapa de conquistas
U98. [ ] Retos de fin de semana por ciudad con ranking

### R. Cierre
U99. [ ] Auditoría completa: enlaces, 404, rendimiento, accesibilidad, SEO, móvil y escritorio, ES y EN
U100. [ ] Informe final a Carlos: qué se hizo, métricas antes y después, lo que necesita de él, y siguiente plan

## Registro
- 26-nov 22:10 U1 (v19.3, ab92e16 + b): dashboard de KPIs arriba de /moderar (título Panel interno), solo con la clave de administración (API /api/lv/admin/kpis, 401 sin clave). Visitantes únicos, clics de reserva, altas, vídeos, comisiones CJ, negocios interesados, sitios y ciudades, North Star aproximada; semana contra semana con ▲▼; gráfico de 30 días con puntos de días con clics de reserva; embudo de 7 días con conversión por paso; eventos de la semana. Probado en vivo con datos simulados (sin errores); los datos reales los ve Carlos al entrar con su clave.
- 26-nov 22:45 U2 (v19.4, 954f422): visita diaria por dispositivo con origen (utm_source/medium/campaign, buscador = organic, redes = social, otras webs = referral, directo) en la tabla nueva lv_src (se crea sola); place_open al abrir una ficha y place_card al tocar un pin; el panel cuenta visitantes reales, añade vídeos aprobados y reservas confirmadas por CJ al embudo y una tabla "De dónde vienen". Comprobado en D1: en los primeros minutos 31 visitas con origen y 16 fichas abiertas (hoy 642 aperturas del mapa). Fila de prueba borrada.
- 26-nov 23:15 U3 (v19.5, d6590ed): tabla lv_clicks (se crea sola) con cada clic de reserva fechado: /go/<vídeo> y /goh/<sitio>?to=<destino>, sin robots. Panel: ⭐ North Star = vídeos con al menos 1 clic de reserva esta semana (vs la anterior), clics a socios por destino (book, tours, taxi, coche…), top 10 vídeos y top 10 sitios por clics en 30 días. Probado en vivo con un clic a /goh/w512088970?to=tours (guardado y borrado después).
- 26-nov 23:45 U4 (v19.6, ad4777e + 105e86c): resumen semanal (lunes 8 UTC, mismo destinatario) con North Star, semana contra semana (visitantes, altas, clics a socios, errores), fichas abiertas, orígenes y bloque ⚠️ de alertas si algo cae más del 30 %; vigilante horario con pico de errores JS (25+/hora), caída de visitantes de ayer bajo la mitad de la media y email del primer vídeo de cada ciudad (una vez por ciudad). Los errores opacos ("Script error.") y de navegadores automáticos ya no se guardan ni cuentan. Datos reales al probar las consultas: 35.180 visitantes únicos en 7 días (unos 3.000-4.800 al día desde el 20-nov; el 26-nov 10.758 porque la visita diaria nueva de U2 cuenta también a quien no hace nada más). Trampa: `node scripts/lint.mjs | tail -1` oculta el fallo del lint (el commit se publicó y GitHub paró el despliegue); usar el código de salida.
- 27-nov 00:30 U5 (v19.7, 3b8d862): CRM en /moderar (encima de la moderación): creadores (usuarios, con nº de vídeos), negocios del formulario de /negocios y contactos añadidos a mano (hotel, prensa, socio, creador a captar); estado (nuevo, contactado, activo, perdido) editable en la tabla, notas, próxima acción con fecha (vencidas en rojo y contador "Acciones para hoy"), tarjetas por estado que filtran, búsqueda, filtro por tipo y CSV. API /api/lv/admin/crm (GET y POST, solo con clave, 401 sin ella), tabla lv_crm que se crea sola. Hoy hay 2 usuarios y 0 negocios en la base: el CRM está listo para empezar a cargar prospectos. Probado en vivo con datos simulados (alta, búsqueda, filtros), sin errores.
- 27-nov 01:05 U6 (v19.8, 1268e00): al pulsar el nombre de un contacto del CRM se abre su ficha: datos, próxima acción, notas, cuadro para añadir una nota fechada y botón de editar; historial con alta, vídeos (enlazados, con estado, vistas y clics), clics de reserva por día desde sus vídeos (lv_clicks), cambios de estado y próximas acciones (se registran solos al guardar) y notas. Tabla lv_crm_log; API GET /api/lv/admin/crm?k=… y POST {k, note}. Probado en vivo con datos simulados, sin errores.
- 27-nov 01:40 U7 (v19.9, 604945f): botón "🏨 Importar prospectos" en el CRM: elige ciudad (las 150 con más negocios con email o web; arriba Budapest 1.204 con email, Berlín 1.188, Viena 810, Múnich 806, Londres 741), tipo de negocio, cantidad (10/25/50) y solo con email; crea contactos tipo negocio con source osm, estado Nuevo, web, email público, teléfono, dirección, estrellas y enlace a la ficha, con entrada en el historial; sin duplicar (clave m:h<id>) y sin enviar nada. Datos en D1: 58.144 hoteles, 23.607 con web, 8.636 con email. API /api/lv/admin/crm/import (GET ciudades, POST importar; 401 sin clave). Probado con datos simulados.
- 27-nov 02:10 U8 (v20.0, 393a58a): plantillas de email en el CRM (CRM_TPL en videos.html): hotel (ficha + widget gratis), restaurante, museo/atracción, creador a captar, prensa y socio, en español e inglés; cortas, personales, un beneficio claro, una sola petición y sin promesas de ganancias. Botón ✉️ Escribir en la ficha del contacto: elige plantilla e idioma, rellena nombre, ciudad, enlace a su ficha y a su widget, se edita y se abre en el correo de Carlos (mailto) o se copia. Se apunta "Email preparado" en el historial y el contacto pasa de Nuevo a Contactado. Sin envíos automáticos. Probado con datos simulados.
- 27-nov 02:45 U9 (v20.1, b9b2139): CRM con filtros por tipo, estado, ciudad, origen (web, osm, manual) y con email; contador del filtro; segmentos guardados con nombre (en el navegador, hasta 12); selección múltiple (todos los del filtro de una vez) con acciones en lote: cambiar estado, poner próxima acción con fecha y CSV de la selección (máx. 300, uno a uno con progreso, nunca envía emails); embudo por semana de alta (añadidos, contactados, activos, conversión). Probado con datos simulados.
- 27-nov 03:20 U10 (v20.2, ea3fefa): /gana y /gana/<ciudad> reescritas en ES y EN: titular "Graba <ciudad> por dentro y cobra por cada reserva", subtítulo con la cifra real de sitios sin vídeo (Málaga 1.072), pasos más claros, 7 objeciones respondidas (seguidores, cuánto de verdad con ejemplo 3 x 120 € = 7,20 € y "muchos vídeos no generan reservas, sin mínimo garantizado", qué grabar, cómo y cuándo se cobra, si es legal, galería, coste). Evento earn_cta en el botón principal (comparar con earn_view en el panel). Lighthouse móvil: /gana 90/100/100/100, /gana/malaga 91/100/100/100.
- 27-nov 03:55 U11 (v20.3, 7e4268e): el flujo ya permitía grabar sin cuenta y pedir solo el email al guardar (sin contraseña, sin perder el sitio). Añadido: medición paso a paso (rec_tap en cualquier botón Grabar, rec_open, rec_start, rec_auth_shown, rec_auth_ok, upload_ok) y bloque "🎥 Primera misión" en el panel con conversión por paso; botón Grabar destacado en fichas sin vídeo. Probado en móvil simulado (iPhone, cámara y GPS simulados) en /hotel/w512088970: del toque a poder grabar 3,9 s con GPS confirmado; a 433 m el botón queda bloqueado con el aviso "Tienes que estar allí".
- 27-nov 03:40 U12 (7ef0827): reto de lanzamiento por ciudad en /gana/<ciudad> y /sitios/<ciudad> (ES y EN): "Reto: los primeros 10 vídeos de <ciudad>", barra con el dato real de D1 (solo vídeos publicados en la zona de la ciudad), pioneros por orden de llegada (solo handle y nº de vídeos), 3 misiones más vistas para empezar (evento chal_tap) y escalones 10, 25, 50, 100... ("Reto de 10 cumplido ✓ · Siguiente reto: 25"). API pública /api/lv/challenge?city= (caché 2 min). Sin premios ni plazos. Probado en móvil y escritorio, y con datos simulados (13/25 con 4 pioneros). Lighthouse /gana/malaga móvil 91/100/100/100.
- 27-nov 04:15 U13 (952e641): programa de embajadores sobre los referidos que ya existían (users.ref_by, /?ref=usuario). Página /embajadores y /en/embajadores (indexable, en sitemap, título propio): qué hace un embajador, 3 pasos, ranking real (invitados que publican vídeo, desempate por vídeos), preguntas claras (sin sueldo ni premios en dinero, sin plazas limitadas, sin spam). API pública /api/lv/ambassadors[?city=] (solo handle y números). Panel del usuario: tarjeta con su enlace, invitados, cuántos graban y vídeos traídos (insignia 🤝 cuando alguno graba). Página de ciudad: embajadores de la ciudad o invitación a serlo. Panel interno: tabla de embajadores con su clave de CRM (u:<id>). Enlace en el pie. Probado móvil y escritorio, ES y EN, con datos reales (vacío) y simulados; panel con sesión simulada. Lighthouse /embajadores móvil 92/100/100/100.
- 27-nov 04:50 U14 (af2dabc): /universidades y /en/universidades (indexables, sitemap, hreflang) para profesores de turismo, hostelería, audiovisual y marketing: por qué funciona en clase, en qué asignaturas encaja, guía del profesor en 6 pasos con su enlace de embajador como ranking del grupo, normas (18+, sin caras, respetar el no del negocio, solo vídeos del sitio) y un apartado honesto sobre el dinero (no plantearlo como ganancia). Kit imprimible /universidades/kit (objetivos, plan de 3 sesiones, guion de 60 s, rúbrica de 10 puntos, normas) con botón Descargar PDF (@media print, sin dependencias; probado: PDF A4 de 2 páginas). Formulario: crea un contacto tipo edu en lv_crm con próxima acción "Responder con el kit" a 2 días y entrada en el historial; no envía emails; trampa para bots y límite 3 por IP y 60 al día. Plantilla de email Universidad en el CRM (ES y EN) y tipo 🎓 Educación en los filtros. Probado móvil y escritorio, ES y EN, con el envío simulado. Lighthouse móvil 92/100/100/100 y kit 91/100/100/100.
- 27-nov 05:25 U15 (eddf164): "Descargar para TikTok y Reels" (botón 📲 en el reproductor cuando el vídeo es tuyo y en Mis vídeos del panel). Se hace en el móvil, sin subir nada: canvas 720x1280 + MediaRecorder con el audio original; rótulo arriba con el sitio y la ciudad, abajo logo, linkveo.com/v/<id> y "Vídeo real grabado en el sitio". MP4 donde el navegador lo permite (Chrome y Safari), si no WebM con aviso; compartir directo con la hoja del móvil o descarga. Alternativas: vídeo original y portada PNG con marca. Texto sugerido con hashtags del sitio y la ciudad. Eventos tt_open, tt_made, tt_png, tt_orig, tt_copy. Probado con vídeo de prueba y sesión simulada en móvil (ES) y escritorio (EN): MP4 720x1280 con audio, 4 s, sin errores. Lighthouse móvil: home 96, /gana/malaga 89-92 según la pasada (LCP 3,3-3,6 s); la app ha crecido de 382 a 420 KB en U12-U15: pendiente una U de velocidad (cargar en diferido el código de panel, CRM y exportación).
- 27-nov 06:05 U16 (652feb9): emails de activación a 1 h, 1 día y 3 días del alta (email verificado y sin vídeo, máx. 7 días), ES y EN según el idioma del usuario. 1) "Tu primer vídeo cabe en un minuto" (pin rosa cerca, 30-60 s, el GPS confirma). 2) "Qué grabar en tus 60 segundos" (guion de 4 planos). 3) "¿Te ayudamos con el primero?" (qué te frenó, escríbenos; último de la serie). Una sola acción: la misión más cercana (/mapa?near=1 con utm). Sin dinero ni urgencias. Baja firmada con lvMail; se saltan las bajas. Cron cada hora de 8 a 20 UTC, máx. 50 por hora. **APAGADOS**: solo se envían si existe extras k='act:on'; lo enciende Carlos en el panel interno (tarjeta "✉️ Emails de activación": estado, candidatos por paso, enviados, vista previa ES/EN de cada email y botón que muestra cuántos lo recibirían; el servidor exige confirmar ese número exacto). Comprobado en D1: act:on no existe, 0 enviados, 0 candidatos hoy. La serie antigua (lvCreatorMails, a creadores que aceptaron condiciones) se calla si se encienden; su asunto "Tienes una misión a 3 minutos" (no era cierto para todos) pasa a "Tu primera misión sigue esperando". Panel probado con datos simulados (vista previa, cancelar y encender simulado). Lighthouse móvil home 97, /gana/malaga 91. Pendiente: cargar en diferido el código interno (panel, CRM, exportación) para aligerar la app.
- 27-nov 06:45 U17 (fd83dd1): /creadores/empezar y /en/creadores/empezar (indexables, sitemap, hreflang): 5 pasos (elegir misión, llegar y GPS, 4 planos en 60 s, errores típicos, publicar y compartir con la descarga TikTok), guion de 4 planos con dibujos SVG propios (puerta, cama, detalle, vistas; sin fotos de personas), 5 errores típicos con su arreglo, lista antes de grabar con casillas que se recuerdan e imprimible (PDF), enlaces a la misión más cercana, /gana y /embajadores. Enlazada desde /gana, /gana/<ciudad>, /creadores, el panel sin vídeos y el email de activación 2. Velocidad: el panel interno (KPIs, CRM, emails de activación, moderación, 51 KB) sale a /lvadmin.js y solo se baja al abrir /moderar (eval directo dentro de la app para que vea sus funciones; build.mjs lo separa entre los marcadores /*@ADM*/); app.js baja de 433 a 382 KB. Panel probado con datos simulados tras el cambio. Lighthouse móvil: guía 99, /gana/malaga 92 (LCP 3,2 s), home 92; accesibilidad, buenas prácticas y SEO 100.
- 27-nov 07:20 U18 (f965953): "Invita y gana visibilidad". 1) Vídeos: la API añade by.ref (handle de quien invitó al creador) y el reproductor muestra "(traído por @x)". 2) Perfil /c/<handle>: insignia 🤝 Embajador · trajo a N, chip "Traído por @x" y tarjeta con los traídos que ya publican (handle y nº de vídeos; nada personal). 3) Tarjeta de invitación (panel y /embajadores): QR de linkveo.com/?ref=<handle>, enviar por WhatsApp con texto listo, copiar texto para Instagram, descargar QR y compartir; eventos amb_card, amb_wa, amb_ig, amb_qr, amb_share. Probado móvil (ES) y escritorio (EN) con perfil y sesión simulados; API real de perfil comprobada. Lighthouse móvil /embajadores 88-92 según pasada (LCP 3,3 s), /c/carlos 90; resto 100. Idea para una U de velocidad: pintar en el servidor el titular de las páginas que hoy salen solo con JavaScript (/gana, /embajadores, /creadores/empezar, /c/) para bajar el LCP.
- 27-nov 07:55 U19 (b4ac99c): test A/B del titular de la portada con 3 variantes honestas ES/EN: A "Graba hoteles. Gana con cada reserva." (la de siempre), B "Míralo por dentro antes de ir." (viajero primero), C "60 segundos. Un sitio más en el mapa." (utilidad del creador). El servidor elige al azar y la pinta ya en el HTML (sin parpadeo ni peor LCP), guarda la cookie lv_ab (90 días, legible por la app, añadida a la política de cookies); bots y Lighthouse ven siempre A. La app pinta la misma y manda ab_view_<v>, ab_cta_<v> (botón principal), ab_how_<v> y ab_su_<v> (altas). Panel interno: tarjeta "🧪 Test A/B" con visitas, clics, tasa, Cómo funciona y altas por variante; marca ganadora solo con 100+ visitas por variante y z > 1,96 frente a las demás. Comprobado en vivo con curl y Playwright (servidor y app coinciden, eventos llegan a D1; 2 vistas y 2 clics de prueba por variante). Lighthouse móvil home 89-92 (TBT 300-380 ms por el peso de la app), /en/ 97; resto 100. Pendiente de velocidad: bajar TBT de la home y pintar en servidor los titulares de /gana, /embajadores, /creadores/empezar.
- 27-nov 08:35 U20 (a892e3d): "Antes de reservar, míralo". El comparador ya existía (/comparar, botón ⚖️ en tarjetas y ficha, botón flotante, compartir, modo deslizar en móvil); se completa con distancia al centro de su ciudad, "✓ mejor" en cada fila (más cerca, más estrellas, más vídeos, más buscado), dirección, botón "Ver precio y reservar" que va al socio por /goh/ con la nota de que el precio es el del socio (no hay precio real en nuestros datos, así que no se inventa ninguno), puntos de posición al deslizar en móvil y eventos cmp_open, cmp_book (además de cmp_add y cmp_view). Velocidad: las páginas poco visitadas (guía de creadores, universidades, embajadores, tarjeta de invitación y exportación TikTok, 44 KB) salen a /lz/x.js, que solo se baja al abrirlas (mismo sistema que el panel interno, con marcadores /*@LZ:nombre:funciones*/ en videos.html y comprobación node /tmp/lzchk.cjs); app.js baja de 387 a 346 KB y la home no lo pide. Probado en vivo: comparador con 3 hoteles reales de Málaga en móvil y escritorio, las 4 páginas diferidas, exportación TikTok y tarjeta de invitación, sin errores. Lighthouse móvil: home 99 (TBT de 310 a 100 ms), /gana/malaga 92, /embajadores 91; resto 100.
- 27-nov 09:05 U21 (a05e4cb): /sitios/<ciudad> pasa de hub a guía con datos reales de D1 (función lvGuide y API /api/lv/guide?city=, caché 30 min): titular "Guía de <ciudad>: dónde dormir, qué ver y hoteles por dentro", cifras reales (Málaga: 1.160 sitios, 177 hoteles, 118 museos y monumentos, 608 restaurantes), índice con anclas, Dónde dormir (barrios de BARRIOS ordenados por hoteles a menos de ~900 m: Centro histórico 108, Soho 103, La Malagueta 32, Pedregalejo 7), top 10 hoteles (vídeos, búsquedas en Linkveo y estrellas), Qué ver, reto, y 3-4 preguntas frecuentes con esas cifras. Sin datos de clima ni transporte porque no tenemos fuente fiable. Todo se pinta ya en el servidor (H1, intro, barrios, top 10, qué ver, FAQ) con schema FAQPage, BreadcrumbList e ItemList, y la app no lo tapa con un esqueleto. Probado móvil y escritorio, ES y EN (Málaga, Madrid, Copenhague sin barrios). Lighthouse móvil: /sitios/malaga 96 (LCP 2,0 s, antes ~3,3 s), /en/sitios/madrid 99; resto 100.
- 27-nov 09:45 U22 (f403384, d2746d2, d02fc58, 20a187c): alertas de precio SIN envío. Botón 🔔 "Avísame si baja de precio" en la ficha de hotel: hoja con email, fechas del viaje si las hay, casilla de consentimiento obligatoria y texto honesto ("aún no enviamos avisos de precio; te escribiremos cuando esté listo"). Se guarda en D1 (tabla lv_alerts, sin duplicados, máx. 10 por IP y día; /api/lv/alert). No se envía ningún email. Panel interno: tarjeta "🔔 Alertas de precio guardadas" por hotel y ciudad con la nota de que falta tu aprobación y el proveedor. **Necesita a Carlos** para enviar. Arreglos encontrados al probar: el aviso de cookies tapaba los botones de las hojas en móvil (z-index 75, por debajo de las hojas); la ficha llamaba a la API de Wikimedia desde el navegador (errores 429) y cargaba fotos sin el proxy /wm/ (cookies de terceros): ahora /api/lv/gal desde el servidor con caché de 1 día y todas las fotos por /wm/. Ficha /hotel/w512088970 móvil: buenas prácticas de 75 a 100, LCP 1,9 s. Probado móvil (ES) y escritorio (EN) con el envío simulado.
- 27-nov 10:30 U23 (cc43dc7, 1431000, bc1c357): listas compartibles. En Guardados, "Compartir lista" abre un constructor (en el trozo diferido): título editable, orden como lo guardaste o por cercanía (ruta del más cercano al siguiente) o a mano con ↑↓, y una nota por sitio (80 caracteres). Todo va en el enlace (/lista?ids=…&t=…&n=…), sin cuenta. La página /lista: portada con la foto o vídeo del primer sitio que la tenga, sitios numerados con miniatura, nota y botón de reservar, guardar todos, compartir y "haz la tuya". En el servidor: título y descripción reales para WhatsApp ("3 sitios en Málaga: Museo Picasso Málaga, Eurostars Astoria, Hotel Brö…"), og:image con la foto del primer sitio (no se genera un PNG propio: los Workers no tienen dónde dibujarlo sin añadir una librería pesada; la foto real queda mejor en WhatsApp) y la portada pintada ya en el HTML. Eventos list_share, list_view, list_save. Probado móvil (ES) y escritorio (EN) con guardados simulados: orden por cercanía, nota y página abierta desde el enlace, sin errores. Lighthouse móvil 94-97 / 100 / 100 / 69: el SEO baja solo porque /lista es noindex a propósito (listas personales con parámetros, contenido duplicado).
- 27-nov 11:15 U24 (bbf309c, b66881b): widget para blogs. /w/<id> ya existía (rejilla de vídeos para negocios); se añaden formatos para blogs: f=card (tarjeta con vídeo o foto, estrellas, nº de vídeos reales, "Míralo por dentro" y "Ver precio" en hoteles), f=button (botón compacto) y /w/c/<ciudad> (los 5 hoteles más buscados con datos de lvGuide y enlace a la guía), en ES/EN y tema claro/oscuro. ref=<usuario> atribuye los clics de reserva al blogger (/goh/<id>?w=<usuario>, queda en lv_clicks como dest w_<usuario>). Aviso de afiliado visible en el widget. Solo recursos de linkveo.com (fotos por /wm/), sin cookies de terceros; cuenta vistas con el evento widget_view. Generador /widget y /en/widget (indexable, sitemap, hreflang, en el pie, en el trozo diferido): buscar sitio, formato, idioma y tema, vista previa en vivo y copiar código (widget_copy); preguntas honestas (no prometemos ingresos). **Fallo grave encontrado y arreglado**: la zona de Cloudflare añade X-Frame-Options: SAMEORIGIN a todo, así que ni el widget de negocios ni el vídeo incrustable /e/<id> se podían incrustar en webs de fuera desde siempre; ahora esas respuestas llevan Content-Security-Policy: frame-ancestors * (que los navegadores priorizan sobre X-Frame-Options). Probado incrustando los 3 formatos en una página de otro dominio: se ven y funcionan. Lighthouse móvil /widget 90 y /en/widget 91, resto 100.
- 27-nov 12:05 U25 (b2a2521, 1d54515, c21c55a, bc51818): páginas de filtros de hotel /sitios/<ciudad>/<filtro>. Revisado con D1: piscina, parking y mascotas casi no tienen datos en OpenStreetMap (Málaga 0/0/1, Madrid 0/1/3), pero estaban indexadas y en el sitemap para unas 150 ciudades (páginas vacías para Google). Ahora: recuento real por ciudad y filtro (lvFiltCounts, una consulta por filtro y reparto por ciudad en memoria, caché 24 h en extras 'filt:counts'); con menos de 3 hoteles, noindex, fuera del sitemap (quedan piscina 14 URL, parking 12, mascotas 18), sin enlaces y mensaje honesto ("aún no tenemos datos fiables… mira todos los hoteles"). Con datos: H1 y entradilla con la cifra real y el criterio ("113 hoteles de Madrid son accesibles en silla de ruedas según OpenStreetMap; puede faltar alguno"), top 10 por vídeos, búsquedas y estrellas, FAQ con schema y cifras, enlaces a filtros con datos, guía de la ciudad y barrios, chips de filtro con su número. Arreglada una miga de pan rota (usaba variables de otra página y cortaba el JSON-LD). Sin filtro de familias: OSM no tiene ese dato. Velocidad: la cabecera e intro se pintan en el servidor y la app ya no la vuelve a pintar (solo cambia lo de debajo): Lighthouse móvil de 85-89 a 97-98 (LCP de 3,5 a 2,0 s); a11y, buenas prácticas y SEO 100. Mismo truco aplicable a /gana, /embajadores y otras páginas de cliente.
- 27-nov 12:30 U26 (073d2a1): /negocios reescrita. Titular "Que te vean por dentro antes de elegirte." y entradilla con la propuesta (los viajeros graban vídeos reales de sitios como el tuyo; ficha gratis, responder a vídeos, widget, cartel QR), pintados en el servidor con título y descripción propios (antes salían los de la portada); la app añade el resto sin repintarlos. Prueba social solo con dato real: 354.263 hoteles, restaurantes, museos y planes en el mapa. Planes ORIENTATIVOS y marcados "aún no se cobra nada": Gratis (ficha, respuestas, widget, cartel, informe), Destacado 19 €/mes y Profesional 49 €/mes (orientativos, sin IVA, pueden cambiar); sin botones de pago. "Me interesa" abre un formulario que crea un contacto tipo business en el CRM (fuente web-plan, próxima acción "avisar cuando exista el plan") sin enviar emails, con trampa para bots y límite por IP (/api/lv/biz). El formulario de contacto de siempre sigue igual. Probado carga directa móvil ES y escritorio EN y navegación interna, con envío simulado. Lighthouse móvil /negocios 99 y /en/negocios 99 (LCP 2,0 s); resto 100. **Carlos**: revisar si los precios orientativos (19 y 49 €/mes) te encajan antes de enseñarlos más.
- 27-nov 13:05 U27 (93da908): panel del negocio /mi-negocio/<id> (noindex, en el trozo diferido). Lo que ya había: el dueño reclama la ficha con email de su dominio (extras own:<id>), puede destacar y responder vídeos desde la ficha y recibe un informe mensual por email. Nuevo: botón "📊 Panel de tu negocio" en su ficha y una página con datos reales de D1: visitas únicas por día de los últimos 30 días (de las claves lvh:<id>:<dispositivo> que ya se guardaban en usage, desde el 23-oct), clics a reservar por día (lv_clicks de la ficha y de sus vídeos), vídeos con reproducciones, clics, reservas y su respuesta, comparación con su zona (mismo tipo a menos de 1 km: percentil de visitas, media de visitas y de vídeos; solo cifras agregadas, nunca otros negocios con nombre) y herramientas gratis (cartel QR, widget, ficha). API /api/lv/owner/<id>/stats solo para el dueño verificado o el admin (401/403 si no). Consultas comprobadas en D1 con un hotel real de Málaga; pantalla probada móvil ES y escritorio EN con sesión simulada, y el bloqueo sin sesión. Sin cobros.
