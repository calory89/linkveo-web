# Linkveo: informe final de las 100 mejoras (29-nov-2026, 01:30 UTC)

## Resumen en 5 líneas
1. De las 100 mejoras del plan hay 99 hechas y publicadas en linkveo.com (entre el 26-nov 21:44 y el 29-nov 01:30). La U22, alertas de precio, está a medias: falta el proveedor de envío.
2. Toda la web funciona y está medida: panel de KPIs, CRM, embudo, cohortes, previsión, estado público con historial y 34 pruebas automáticas en cada deploy.
3. Hoy hay 0 vídeos publicados y 0 creadores. La web está lista, pero sin oferta no hay negocio: lo que más importa ahora es conseguir los primeros creadores reales.
4. Todo lo que envía emails a terceros, cobra o paga está preparado y APAGADO. Necesita una decisión tuya, con un paso exacto (lista abajo).
5. Siguiente plan (30 días): primeros 20 creadores en Málaga, Madrid y Barcelona, primeros 100 vídeos verificados y primer clic de reserva desde un vídeo.

## Métricas antes y después (medidas, no estimadas)

| Métrica | 26-nov (antes) | 29-nov (ahora) |
|---|---|---|
| Vídeos publicados | 0 | 0 |
| Creadores con vídeo | 0 | 0 |
| Sitios con vídeo verificado (métrica estrella) | 0 | 0 |
| Sitios en el mapa | (no medido ese día) | 354.267 |
| Ciudades con guía | 126 | 126 |
| URL en el sitemap | ~9.000 indexables | 11.272 |
| Idiomas con páginas propias | ES, EN | ES, EN, DE, FR, PT, IT |
| Lighthouse móvil /mapa (rendimiento / accesibilidad) | 40 / 41 | 88 / 96 |
| Lighthouse móvil portada | 91-100 | 84 / 97 / 100 / 100 |
| Lighthouse móvil ficha de hotel | (no medido) | 74 / 96 / 77 / 100 |
| Pruebas automáticas en el deploy | build + smoke | build + lint + 34 pruebas de extremo a extremo + smoke + vuelta atrás automática |
| Disponibilidad medida (/estado) | no había historial | 100 % (3 muestras horarias desde el 28-nov 23:05) |
| Páginas que salían como portada genérica con peticiones en paralelo | 134 de 1.130 (auditoría U99) | 0 de 300 |
| Solicitudes, leads de negocios y reservas | 0 | 0 |

El cuello de botella sigue siendo el mismo que el 26-nov: los primeros 100 creadores y los primeros 1.000 vídeos.

## Qué se hizo, por áreas

### Crecimiento y creadores
- Landing /gana reescrita, primera misión en 60 segundos sin contraseña, retos de lanzamiento por ciudad y reto del fin de semana con ranking (U98).
- Embajadores con código propio y ranking, invita y gana visibilidad, rachas y niveles, kit para universidades con PDF, guía /creadores/empezar.
- Landings por país (México, Argentina, Colombia, EE. UU.) y /cuanto-se-gana con el cálculo honesto (2 % de cada reserva).
- Exportar el vídeo en vertical para TikTok y Reels, comprobación de calidad antes de subir, onboarding de 3 pantallas.
- Mapa de conquistas en el perfil del creador (U97), panel con historial de cobros, cohortes y misiones cerca.
- Preparado y APAGADO: emails de activación (1 h, 1 día, 3 días), email "sitio cerca sin vídeo", resumen mensual, avisos push, bot de WhatsApp y modelo híbrido (fijo por vídeo + 2 %).

### Negocios e ingresos
- /negocios reescrita con precios orientativos (sin cobrar), casos por sector, panel del negocio con vistas, clics y comparación con la zona.
- Encargar vídeo a un creador local, "Vídeo en 48 h", informe mensual al dueño y PDF por ciudad (/informe/<ciudad>) para enviar a hoteles.
- /destinos para oficinas de turismo, /datos para OTAs y empresas de IA, widget para blogs, bloque "Míralo por dentro" para Happy Low Cost.
- Afiliación CJ (Booking, GetYourGuide, coches, traslados) intacta, con antifraude de clics.
- Preparado y APAGADO: misiones patrocinadas y aviso de "48 h" a creadores cercanos.

### Confianza y antifraude
- Verificación GPS visible en cada vídeo, antifraude de GPS (saltos imposibles, precisión 0, mismas coordenadas) y clics repetidos que cuentan una vez cada 6 h.
- Difuminado de caras y matrículas en el navegador, normas de grabación obligatorias, bloqueo de sitios sensibles, "No me graben", retirada de vídeo en un clic.
- Moderación rápida con atajos, motivos de rechazo y señales de GPS. Condiciones con versión y fecha guardadas por usuario.
- /transparencia y /numeros con cifras reales. Lo que es 0 no se presume en ninguna parte.
- Preparado e INERTE: verificación de identidad con Didit antes del primer cobro.

### SEO y rendimiento
- Páginas por barrio, tipo y filtro en 126 ciudades, versiones DE, FR, PT e IT de las páginas clave, datos estructurados de vídeo y FAQ.
- Titulares pintados en el servidor, títulos propios en todas las páginas fijas (también en inglés) y hreflang cruzado.
- Mapa con fachada: Lighthouse móvil de 40 a 88. Mapa con Web Worker, búsqueda instantánea, precarga, app instalable y modo sin conexión.
- Auditoría U99: 503 en vez de portada genérica cuando falla una ficha, sitemap sin URL rotas y contraste arreglado.

### Operación y fiabilidad
- Panel /admin/kpis con embudo, North Star, alertas, cohortes y previsión. CRM con fichas, historial, importación de OSM, plantillas y CSV.
- Copia diaria de D1 a R2 con restauración probada en memoria (simulacro en CI). /estado con historial horario de 90 días.
- Deploy con 34 pruebas de extremo a extremo, comprobación en vivo y vuelta atrás automática si algo falla. Sin workflows nuevos.

### Inversores
- /inversores (noindex) con métricas en vivo y deck de 10 diapositivas en docs/deck-inversores-BORRADOR.md (sin enviar).

## Lo que necesito de ti, por orden de impacto

1. **Conseguir los primeros creadores reales (lo que más mueve la aguja).**
   - Paso: revisa y publica en la página de Facebook de Happy Low Cost las 5 publicaciones de la U69 (docs del repo).
   - Paso: graba tú, o alguien del equipo, los primeros 3 a 5 vídeos en Málaga para que la web deje de estar en 0.
2. **Encender los emails de activación (U16).**
   - Panel interno, tarjeta "✉️ Emails de activación": mira la vista previa, pulsa el botón y confirma el número que te enseña.
   - Sin vídeos ni altas hoy no saldría ninguno, pero quedan listos para los primeros que se registren.
3. **Enviar el deck de inversores (U85).**
   - Rellena los huecos [A RELLENAR POR CARLOS] (equipo, ronda) y [DATO PENDIENTE] (mercado) en docs/deck-inversores-BORRADOR.md antes de mandarlo a nadie.
4. **Notas de prensa (U42 y U73).**
   - Revisa docs/notas-prensa-BORRADOR.md: las citas son tuyas y van marcadas BORRADOR, y hay que rellenar [DATO PENDIENTE] (email de prensa, fecha).
   - Mejor enviarlas cuando haya algún vídeo publicado.
5. **Avisos push (U96).**
   - Ejecuta `npx web-push generate-vapid-keys` y mete las dos claves como secrets del Worker en Cloudflare: VAPID_PUBLIC y VAPID_PRIVATE.
   - Al siguiente deploy aparece "Activar avisos" en el panel del creador.
6. **Email "sitio cerca sin vídeo" (U95).**
   - Abre GET /api/lv/admin/near con la clave de admin y, si te convence, enciéndelo con POST {"on":true,"confirm":<total>}.
7. **Resumen mensual del creador (U97).**
   - Abre GET /api/lv/admin/monthly y enciéndelo con POST {"on":true,"confirm":<total>}.
8. **Aviso de "48 h" a creadores cercanos (U75).**
   - POST /api/lv/admin/rqmail {"on":true,"confirm":"ACTIVAR"}.
9. **Misiones patrocinadas (U76).**
   - Decide si y cuánto cobrar. Para encender: POST /api/lv/admin/sponsor {"on":true,"confirm":"ACTIVAR"}.
   - Hoy no cobra nada; el cobro sería aparte.
10. **Modelo híbrido, fijo por vídeo (U52).**
    - En /moderar pon un importe (0 a 20 €) y escribe ACTIVAR. Cuesta dinero real: decide el presupuesto antes.
11. **Verificación de identidad con Didit (U53).**
    - Crea la cuenta en Didit y mete sus claves como secrets. Hace falta antes del primer pago a un creador.
12. **Cómo se paga a los creadores por país (U83).**
    - Confirma si PayPal o IBAN funcionan para recibir en México, Argentina y Colombia antes de prometerlo a nadie.
13. **Bot de WhatsApp (U70).**
    - Número o proveedor (Zernio), el secreto WA_WEBHOOK_SECRET y encenderlo con POST /api/lv/admin/wa {"on":true,"confirm":"ACTIVAR"}.
14. **Extensión de Chrome (U71).**
    - Cuenta de desarrollador de Chrome (pago único de Google) y publicar el paquete del repo.
15. **Product Hunt (U72).**
    - Crea la ficha y lánzala con el kit del repo, cuando haya vídeos que enseñar.
16. **Shorts semanales (U74).**
    - Se generan solos los lunes cuando una ciudad tenga 3 o más hoteles con vídeo; publicarlos en redes es cosa tuya.
17. **Alertas de precio (U22).**
    - Elige proveedor de envío y apruébalo. Hoy solo se guardan las suscripciones con consentimiento, sin enviar nada.
18. **Revisión nativa de las versiones DE, FR, PT e IT (U40, U80, U81).**
    - Están escritas por mí: que las lea un nativo antes de empujarlas.
19. **Textos legales.**
    - Las condiciones están en versión 1 y cualquier cambio legal va como BORRADOR: que lo revise un abogado.
20. **Prueba real de restauración en Cloudflare (U92).**
    - Crea un token de wrangler con permiso de D1 y R2 para hacer el simulacro contra una base aparte (linkveo-restore), sin tocar producción.
21. **e2e en el deploy (U91).**
    - Tarda menos de 1 s y va dentro del job que ya existía. Si prefieres no tenerlo, se quita una línea y queda como `npm run e2e`.
22. **Mapa en móvil (U89).**
    - Para ganar velocidad, en móvil el mapa se carga al primer toque. Si prefieres que salga sin tocar, se quita, pero vuelve la nota de 40.

## Riesgos y lo que falta
- **Sin vídeos, todo lo demás no se nota.** Retos, rankings y emails están listos, pero hoy enseñan 0.
- **Fotos de Wikimedia (auditoría U99).** Ponen cookies de terceros (buenas prácticas 77 en fichas) y la ficha tarda 5,7 s en cargar lo principal en móvil. Arreglo: servirlas desde linkveo.com con caché.
- **Otros pendientes de la auditoría.** Faltan hreflang en /gana, /pais, /destinos, /datos, /ayuda y /mapa. Hay títulos de más de 70 caracteres. La portada en móvil tiene 397 ms de TBT.
- **Pagos.** Stripe de Equinox no puede cobrar en vivo (26-nov). Cualquier cobro a negocios necesita otra vía o arreglarlo.
- **Afiliación.** Las comisiones dependen de CJ: si un programa se cae, las reservas no se cobran (hay comprobación diaria de programas).
- **Datos del mapa.** Vienen de OSM y Wikidata y algún sitio puede estar cerrado. Hay botón de "corregir" y "No me graben".

## Plan para los próximos 30 días
1. **Semana 1.** 20 creadores en Málaga, Madrid y Barcelona por contacto directo: universidades con el kit U14, Happy Low Cost con la campaña U69 y embajadores. Objetivo: 50 vídeos verificados.
2. **Semana 2.** Encender los emails de activación y el "sitio cerca sin vídeo". Medir en /admin/kpis el paso de alta a primer vídeo y arreglar el paso que más pierde.
3. **Semana 3.** Con 3 o más hoteles con vídeo por ciudad: shorts semanales, notas de prensa locales con cifras reales y primer contacto a hoteles con el PDF de su ciudad.
4. **Semana 4.** Primer clic de reserva desde un vídeo (North Star). Revisar la previsión del panel. Decidir si se enciende el fijo por vídeo con un presupuesto cerrado.
5. **Técnico, en paralelo.** Fotos desde nuestro dominio, hreflang pendiente y títulos largos (lista de U99).

Registro completo de cada mejora: docs/unicornio-50.md. Auditoría: docs/auditoria-u99.md.
