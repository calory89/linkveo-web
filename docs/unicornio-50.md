# Linkveo: 50 mejoras de crecimiento (26-nov 21:44), una cada 30 min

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
U18. [ ] Invita y gana visibilidad: el que invita sale destacado en su ciudad

## D. Demanda: viajeros
U19. [ ] Portada reescrita para viajeros y creadores con test A/B de titular
U20. [ ] "Antes de reservar, míralo": comparador de 3 hoteles con vídeo, fotos y precio
U21. [ ] Guías por ciudad generadas con datos reales (top barrios, top 10 hoteles, qué ver)
U22. [ ] Alertas de precio por email (C: proveedor de email)
U23. [ ] Listas compartibles bonitas ("Mi viaje a Lisboa") con imagen OG propia
U24. [ ] Widget "¿Cómo es por dentro?" para blogs de viajes (afiliados)
U25. [ ] Páginas "mejores hoteles con piscina en X", "con parking", "para familias" con datos

## E. Negocios (ingresos B2B)
U26. [ ] /negocios reescrita con propuesta de valor y precios orientativos (sin cobrar todavía)
U27. [ ] Panel del negocio: vistas de su ficha, clics, vídeos, comparación con la zona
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
