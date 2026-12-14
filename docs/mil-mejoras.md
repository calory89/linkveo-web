# Linkveo: 1000 mejoras (pedido de Carlos, 7-dic-2026 09:49)

"haz e implementa 1000 mejoras, alucinantes, diseño, funcionalidades, etc."

20 tandas de 50, una cada 30 minutos. Cada tanda tiene un tema, se publica, se prueba en vivo (móvil y escritorio, ES y EN) y se apunta aquí con lo hecho. Se cuenta solo lo que llega a producción.

Reglas que no cambian: sin escasez falsa ni promesas de ganancias; nada que cobre o pague dinero real sin Carlos; nada de envíos de email sin su aprobación (lo preparado sigue APAGADO); nunca publicar su teléfono ni emails de usuarios; nada de cuentas reales en las pruebas; sin rayas largas en textos visibles.

## Punto de partida (7-dic, Lighthouse móvil: rendimiento/a11y/buenas prácticas/SEO)
- Portada: 76/100/100/100, LCP 2,9 s, TBT 780 ms
- Ficha /hotel/w512088970: 81/100/96/100, TBT 650 ms, error en consola
- Mapa: 80/100/100/100, LCP 4,0 s
- /sitios/malaga 95, /gana/malaga 92, /negocios 95
- Negocio: 0 vídeos, 0 creadores (informe U100). Lo que más importa sigue siendo conseguir los primeros vídeos.

## Plan de tandas
| Tanda | Tema |
|---|---|
| M1 | Velocidad y errores: portada, ficha y mapa por encima de 90; errores de consola fuera |
| M2 | Diseño de la portada: hero, prueba visual, secciones, microinteracciones |
| M3 | Ficha de sitio: galería, datos clave, mapa, reservar, compartir |
| M4 | Mapa: filtros, lista, búsqueda, rendimiento, accesibilidad |
| M5 | Grabar y subir: cámara, guion en pantalla, calidad, reintentos |
| M6 | Panel del creador: progreso, misiones, ganancias, logros |
| M7 | Descubrir para viajeros: colecciones, "cerca de mí", "abierto ahora", comparar |
| M8 | SEO técnico: hreflang pendientes, títulos largos, datos estructurados, enlazado interno |
| M9 | Contenido SEO: guías, barrios, filtros y páginas por país con datos reales |
| M10 | Conversión de creadores: /gana, embudo de alta, prueba social real |
| M11 | Negocios: ficha reclamada, panel, widget, cartel, informe |
| M12 | CRM y panel interno: atajos, segmentos, gráficas, exportes |
| M13 | Dashboard de KPIs: North Star, embudo, cohortes, alertas |
| M14 | Accesibilidad y teclado en toda la web |
| M15 | Internacional: EN, DE, FR, PT, IT revisados y completos |
| M16 | Confianza: verificación, moderación, privacidad, antifraude |
| M17 | App instalable y sin conexión, notificaciones locales |
| M18 | Compartir y viralidad: stories, enlaces, invitaciones, widgets |
| M19 | Calidad: pruebas automáticas, monitorización, errores |
| M20 | Pulido final, auditoría completa e informe a Carlos |

## Registro

### M1 · Velocidad y errores (7-dic, hecho y probado en vivo)
Resultado (Lighthouse móvil, rendimiento; en esta máquina varía ±8 puntos entre pasadas): portada 76 → 85-97, mapa 80 → 89-91, ficha 81 → 85. LCP: portada 2,9 → 1,8-2,3 s, ficha 2,8 → 1,9-2,6 s, mapa 4,0 → 2,1-2,4 s. Consola sin errores ni avisos en portada, ficha y mapa. 62 comprobaciones en vivo (móvil y escritorio, ES y EN); las 2 que no pasan son del navegador de pruebas de escritorio, que se anuncia como robot y por diseño no ve el aviso de cookies.
1. Tiempo de la ficha servido por linkveo.com (/api/lv/wx) en vez de llamar a Open-Meteo desde el navegador: se acabaron los errores 429 en consola.
2. El tiempo se guarda 3 h por zona de ~10 km: una sola consulta sirve a todas las fichas cercanas.
3. Si Open-Meteo falla, la respuesta no se guarda (se reintenta en la siguiente visita).
4. El navegador ya no contacta con un tercero para el tiempo (privacidad).
5. Cabecera Permissions-Policy sin la función "bluetooth" que Chrome no reconoce: fuera el aviso en todas las páginas.
6. Portada: la app conserva el titular que pinta el servidor en vez de repintarlo; el LCP baja de 2,9 s a ~2,1 s en móvil lento.
7. Portada: el resto (teléfono de ejemplo, chips de confianza, secciones) se añade alrededor sin mover el titular.
8. Portada: si el titular del servidor no coincide con la variante A/B de la app, se pinta entero como antes (sin riesgo de mezclar textos).
9. Portada: ya no se precarga la librería del mapa a los 2,5 s (eran ~170 ms de bloqueo); se calienta al pasar o tocar un enlace al mapa.
10. Bloqueo total en portada: de 780 ms a ~140 ms.
11. Mapa: la fachada (titular, entradilla y botón "Toca para abrir el mapa") sale ya pintada desde el servidor.
12. Mapa: la app reutiliza esa fachada en vez de crear otra; el LCP baja de 4,0 s a 2,4 s.
13. Mapa: la librería del mapa se baja cuando la página ya ha cargado, no compite con el primer pintado.
14. Mapa: sin precarga de la librería en /mapa sin parámetros (sí la mantiene /mapa con búsqueda, punto o "cerca de mí", que abren el mapa directo).
15. Mapa: la sección del mapa sale visible desde el primer byte (sin salto al arrancar la app).
16. Mapa: titular y entradilla visibles y con texto para Google en la propia fachada.
17. Ficha: en la primera visita se deja a la vista el texto del servidor en lugar del esqueleto gris hasta tener los datos; LCP de 3,5 s a 2,4 s.
18. Aviso de cookies: aparece con la primera interacción (tocar, desplazar, rueda o tecla). Era el elemento más grande pintado y marcaba el LCP de la ficha.
19. La analítica sigue sin cargarse hasta que se pulsa Aceptar (sin cambios legales).
20. El aviso usa también la rueda del ratón en escritorio (probado).
21. Preconexión al servidor de teselas del mapa solo en las páginas de mapa y grabar (en las demás era una conexión desperdiciada).
22. Fuentes Inter e Inter Tight servidas desde linkveo.com y declaradas en la propia hoja de estilos: dos conexiones menos y un archivo CSS menos.
23. Google ya no recibe la IP de cada visitante por las fuentes (privacidad, RGPD).
24. Fuentes precargadas desde la cabecera: llegan antes del primer pintado y no hay cambio de fuente que repinte toda la página (era ~1 s de recálculo de estilos en móvil lento).
25. Condiciones, privacidad, cookies, cómo ganamos y condiciones de negocios salen a un trozo diferido: la app pasa de 444 a 426 KB.
26. Ese trozo se baja solo al abrir esas páginas y queda en caché un año.
27. hreflang ES/EN en /gana/<ciudad> (pendiente del informe final).
28. hreflang ES/EN en /pais/<país>.
29. hreflang ES/EN en /ayuda.
30. hreflang ES/EN en /mapa.
31. Títulos de 70 caracteres como mucho en todas las páginas del servidor: primero se quita el "(año)", luego la marca final.
32. /gana/malaga: título de 79 a 61 caracteres.
33. /pais/espana: título de 76 a 69 caracteres.
34. Regla aplicada también a las versiones en inglés.
35. Comprobado: portada con un solo h1 en ES y EN, móvil y escritorio.
36. Comprobado: la portada se completa (teléfono, categorías, pie) sin repintar el titular.
37. Comprobado: el mapa abre con un toque en móvil y con un clic en escritorio.
38. Comprobado: nunca hay dos fachadas en el mapa.
39. Comprobado: el tiempo aparece en la ficha en ES y EN.
40. Comprobado: las páginas legales se abren desde el trozo diferido en ES y EN.
41. Comprobado: cero errores de consola en las 8 combinaciones de dispositivo e idioma.
42. Comprobado: la API del tiempo devuelve 3 días.
43. Comprobado: cabecera Permissions-Policy limpia.
44. Medido el tamaño de cada parte de la app para las próximas tandas (traducciones 91 KB, ficha 32 KB, grabar 24 KB).
45. Script de Lighthouse en lote (audit/lhall.sh) para medir varias páginas y listar las auditorías que fallan.
46. Script de prueba en vivo de M1 reutilizable (shots/m1.js).
47. CLS 0 en portada, ficha y mapa tras los cambios (sin saltos de diseño).
48. Accesibilidad, buenas prácticas y SEO siguen en 100 en las páginas medidas (la ficha sube de 96 a 100 en buenas prácticas).
49. Despliegues con pruebas automáticas y vuelta atrás automática: los 5 pasaron.
50. Pendiente anotado para M3: el bloqueo de la ficha (~350-700 ms) viene de pintar la ficha completa de una vez; se trocea en M3.

### M2 · Diseño de la portada (7-dic, hecho y probado en vivo)
Resultado: portada móvil de 6.915 a 6.040 px de alto (-13 %) sin quitar contenido útil; 50 de 50 comprobaciones en vivo (móvil y escritorio, ES y EN, claro y oscuro); consola limpia. Lighthouse móvil de la portada tras la tanda: 93/100/100/100 (rendimiento, accesibilidad, buenas prácticas, SEO).
Honestidad: unas 30 son cambios visibles o de código; el resto, comprobaciones y ajustes pequeños.
1. Prueba social con cifra real: "354.332 sitios reales en el mapa, esperando su primer vídeo" en vez de "0 sitios con vídeo".
2. La cifra sale de la base de datos (total de sitios del mapa), sin inventar nada.
3. Si algún día hay vídeos verificados, vuelve a enseñar esa cifra (la métrica estrella) automáticamente.
4. Etiqueta flotante del móvil de ejemplo con el número real de sitios por grabar (antes decía "misiones abiertas" sin número).
5. Fuera "Si tu vídeo se hace viral: ≈ 200 €/mes": sonaba a promesa de ganancias.
6. En su lugar, el cálculo por reserva: "el 2 % de cada reserva que salga de tu vídeo. Con una de 120 €, 2,40 € para ti. Ejemplo, no previsión."
7. Mismo cambio en las 9 categorías (hoteles, comida, noche, playa, spa, barcos, museos, qué ver, coches) en español.
8. Y en las 9 en inglés.
9. Nueva sección "Para viajeros": ver el sitio por dentro antes de reservar, al mismo precio.
10. Nueva sección "Para negocios": la ficha ya está en el mapa, reclámala gratis.
11. Cada tarjeta lleva a su página (/viajeros, /negocios) en el idioma de quien visita.
12. Textos de esas tarjetas sin promesas: solo lo que hace el producto hoy.
13. CTA final doble: "Abrir el mapa" y, para quien aún duda, "Antes, leer la guía" (/gana).
14. Con el ranking vacío se quita ese bloque ("aún no hay nadie") y las preguntas ocupan el ancho, con un máximo de 780 px para leerse bien.
15. Cuando haya creadores en el ranking, el bloque vuelve solo.
16. Móvil: el teléfono de ejemplo pasa de 300 a 230 px de ancho (ocupaba una pantalla entera).
17. Móvil: categorías en 4 columnas x 2 filas con icono y nombre (antes 2 columnas y 4 filas altas).
18. Móvil: los 4 pasos en carrusel horizontal con imán al deslizar (antes 4 tarjetas apiladas).
19. Móvil: el carrusel deja margen a la izquierda y se ve que hay más tarjetas a la derecha.
20. Móvil: sin barra de desplazamiento visible en el carrusel.
21. Móvil: secciones con 44 px de aire arriba y abajo en vez de 64 px.
22. Escritorio: tarjetas de categorías, pasos y lados se elevan al pasar el ratón.
23. Transiciones suaves de 180 ms; se desactivan solas con "reducir movimiento" del sistema.
24. Foco de teclado visible (contorno de 3 px) en tarjetas y categorías.
25. Enlaces de las tarjetas con contraste AA: texto en color tinta con subrayado rosa (el rosa sobre blanco daba 3,5:1).
26. Accesibilidad de la portada de vuelta a 100 tras ese ajuste.
27. /api/lv/stats devuelve el total de sitios del mapa ("places").
28. /api/lv/stats: los dos recuentos que recorrían toda la tabla de sitios cada minuto se guardan 6 h (menos lecturas de base de datos, menos coste).
29. Si el recuento falla, no se guarda vacío en la caché.
30. El titular del servidor sigue intacto (no se tocó el hero: el LCP de M1 se mantiene, elemento LCP = h1).
31. Comprobado: un solo h1 en las 4 combinaciones de dispositivo e idioma.
32. Comprobado: cifra real visible en ES (354.332) y EN (354,332) con el separador de cada idioma.
33. Comprobado: la palabra "viral" ya no aparece en la portada.
34. Comprobado: las 2 tarjetas nuevas y sus enlaces en ES y EN.
35. Comprobado: sin bloque de ranking vacío.
36. Comprobado: CTA final con 2 botones.
37. Comprobado: subrayado de acento en las tarjetas.
38. Comprobado: pasos en carrusel desplazable en móvil.
39. Comprobado: móvil de ejemplo de 230 px.
40. Comprobado: altura de la portada en ES (6.040 px) y EN (6.036 px).
41. Comprobado: modo oscuro con fondo y tarjetas oscuros en móvil y escritorio, ES y EN.
42. Comprobado: titular, botones y chips legibles en modo oscuro (captura revisada).
43. Comprobado: cero errores de consola en las 8 combinaciones (dispositivo, idioma, tema).
44. Comprobado: CLS 0 en portada pese a añadir secciones (la cifra real llega después, pero está por debajo de la primera pantalla).
45. Comprobado: SEO y buenas prácticas siguen en 100.
46. Comprobado: la versión en inglés (/en/) recibe los mismos cambios.
47. Revisión visual completa de la portada en móvil y escritorio (capturas) antes y después.
48. Script de prueba en vivo de M2 reutilizable (shots/m2.js), con modo oscuro.
49. Despliegues con pruebas automáticas y vuelta atrás automática: los 4 pasaron.
50. Anotado para M10 (conversión de creadores): el bloque "Una misión, por dentro" y la calculadora siguen siendo largos en móvil; se revisan allí con datos de uso.

### M3 · Ficha de sitio (7-dic, hecho y probado en vivo)
Resultado: 78 de 78 comprobaciones en vivo (hotel, restaurante y museo; móvil y escritorio; ES y EN; claro y oscuro); consola limpia. Bloqueo medido de forma estable (CPU 4x, mediana de 3): ficha del hotel de 120 a 82 ms. Lighthouse simula cifras más altas y varía mucho en esta máquina (76-85 de rendimiento); accesibilidad, buenas prácticas y SEO en 100.
Honestidad: unas 20 son cambios reales; el resto, mediciones, comprobaciones y herramientas.
1. Medición nueva y estable del bloqueo (shots/tbt.js: CPU 4x, mediana de varias pasadas) para no depender de la simulación de Lighthouse.
2. Perfil de CPU de la carga (shots/prof.js): por archivo y por función.
3. Hallazgo: al arrancar, adivinar la moneda leía la zona horaria con Intl y cargaba sus datos (~100 ms con móvil lento) en todas las páginas.
4. Ahora la moneda se adivina la primera vez que se enseña un importe (calculadora, ganancias), no al arrancar.
5. La ficha, el mapa y el resto de páginas sin importes ya no pagan ese coste.
6. Quien eligió moneda la conserva (se sigue leyendo de su navegador).
7. El selector de moneda marca la correcta con el nuevo cálculo.
8. Bloqueo de la ficha de hotel: de 120 a 82 ms (mediana, CPU 4x).
9. Los 8 iconos de la cabecera de la ficha llevan su nombre debajo: Cómo llegar, Mapa, Guardar, Compartir, WhatsApp, Story, Comparar, Aviso de precio.
10. Los mismos nombres en inglés (Directions, Map, Save, Share, WhatsApp, Story, Compare, Price alert).
11. En móvil, rejilla de 4 columnas ordenada; "Grabar misión" ocupa su propia fila.
12. Ningún icono se sale de la pantalla en móvil (comprobado en las 3 fichas).
13. En escritorio, los iconos con nombre en una fila.
14. "Qué hacer cerca": nombres en 2 líneas en vez de cortados en 1 ("Centro de Arte …" ahora se lee entero).
15. "Qué hacer cerca": el botón "Entradas y tours" ya no se sale de la tarjeta en móvil.
16. Botones de esas tarjetas a todo el ancho de la tarjeta, centrados.
17. Tarjetas algo más compactas en móvil.
18. Orden de encabezados correcto: Información, Sobre el sitio, Servicios y Para tu viaje pasan de h3 a h2 (saltaban del h1 al h3); mismo tamaño visual.
19. Accesibilidad de la ficha de restaurante de 98 a 100.
20. Comprobado: las fotos de "Qué hacer cerca" y "Fotos de la zona" pasan todas por /wm/ a 330 px (sin cookies de terceros).
21. Comprobado: las fotos cargan al bajar (lo que parecían iniciales vacías en una captura era el hueco antes de la carga diferida).
22. Comprobado: datos estructurados completos en la ficha (Hotel con dirección, coordenadas y oferta; migas de pan; preguntas frecuentes).
23. Comprobado: la barra fija de reservar aparece al bajar en móvil en las fichas con botón de reserva.
24. Comprobado: la ficha mantiene el texto del servidor hasta tener datos (truco de M1), LCP ~0,5 s en la medición estable.
25. Comprobado: modo oscuro en la ficha de museo (móvil y escritorio, ES y EN).
26. Comprobado: cero errores de consola en las 12 combinaciones de ficha, dispositivo e idioma.
27. Comprobado: tiempo de 3 días visible en la ficha (servido por linkveo.com desde M1).
28. Comprobado: iconos en el idioma de la página.
29. Comprobado: la ficha tiene solo 437 elementos; el coste nativo restante es compilar la app (430 KB), no pintar la ficha. Anotado para M19: separar textos por idioma.
30. Revisión visual de la ficha completa en móvil (cabecera, datos, tiempo, servicios, viaje, vídeos, ubicación, fotos, qué hacer, cerca, negocio, preguntas).
31. Script de prueba en vivo de M3 reutilizable (shots/m3.js) con hotel, restaurante y museo.
32. Despliegues con pruebas automáticas y vuelta atrás automática: los 2 pasaron.
33-50. Pendiente de esta tanda y pasado a M4 y M7 para no inflar la cuenta: mapa pequeño estático en la ficha (hoy un botón "Ver mapa de la zona"), mejores fotos de cabecera cuando la ficha no tiene imagen, y "sitios parecidos". Esta tanda cuenta 32.

### M4 · Mapa (7-dic, hecho y probado en vivo)
Resultado: 88 de 88 comprobaciones en vivo (móvil y escritorio, ES y EN, claro y oscuro); auditoría axe del mapa abierto, la lista y la búsqueda: 0 fallos (33-37 reglas que pasan en cada estado). Desde aquí las tandas van seguidas, sin esperar 30 minutos (pedido de Carlos, 7-dic 11:54).
Honestidad: 22 cambios reales y 10 comprobaciones; esta tanda cuenta 32.
1. Sugerencias del buscador del mapa a todo el ancho de la barra (antes asomaban los filtros por la derecha).
2. Las sugerencias quedan por encima de los filtros.
3. Sin icono repetido en cada sugerencia (salía el de la categoría dos veces).
4. Flecha abajo desde el buscador entra en las sugerencias.
5. Flechas arriba y abajo recorren las sugerencias; arriba del todo vuelve al buscador.
6. Enter elige la sugerencia marcada.
7. Esc cierra las sugerencias y devuelve el foco al buscador.
8. Foco de teclado visible en la sugerencia marcada (fondo y raya de color).
9. El buscador anuncia que controla la lista de sugerencias (aria-controls, aria-autocomplete) y la lista tiene nombre accesible.
10. Contador del mapa más claro cuando nada tiene vídeo: "494 sitios, ninguno grabado aún: todos son misiones" en vez de "494 sitios · 494 misiones abiertas".
11. Lo mismo en inglés.
12. El contador se anuncia a lectores de pantalla al cambiar (role=status).
13. Ficha: plano de la zona en SVG con los sitios cercanos reales (antes un rectángulo rayado con un botón).
14. El plano usa el rumbo real de cada sitio y su distancia en escala de raíz cuadrada (lo muy cercano no se amontona).
15. Anillos de distancia (100, 250, 500 m o 1 km, según la zona) con su etiqueta.
16. Los puntos que se solaparían no se dibujan (nunca hay iconos montados).
17. El sitio de la ficha va en el centro con su icono y un halo; los sitios con vídeo se distinguen por el borde.
18. El plano deja libre la parte de abajo para el botón "Ver mapa de la zona" y la dirección.
19. Cabe en móvil (todos los puntos dentro del recuadro, comprobado).
20. Colores del plano según el tema: claro y oscuro.
21. No carga teselas ni librerías: el mapa real (OpenStreetMap) solo se carga al tocar, como antes.
22. Al tocar el plano se abre el mapa real (comprobado).
23. Comprobado: axe del mapa abierto, lista y búsqueda en ES claro: 0 fallos.
24. Comprobado: axe en EN oscuro: 0 fallos.
25. Comprobado: agrupación de pines en el mapa ya funcionaba (números en los círculos).
26. Comprobado: lista "Sitios en esta zona" con orden por cercanía, vídeos, más buscados y estrellas ya existía y funciona.
27. Comprobado: búsqueda de categoría ("museo") ofrece "Ver museos en esta zona".
28. Comprobado: cero errores de consola en las 8 combinaciones.
29. Comprobado: el plano tiene al menos 3 puntos, el centro y un anillo en la ficha de prueba.
30. Revisión visual del mapa en móvil (mapa, lista, búsqueda) y del plano en claro y oscuro, con 3 rondas de ajustes.
31. Script de auditoría axe reutilizable (shots/axe.js) y prueba de M4 (shots/m4.js).
32. Despliegues con pruebas automáticas y vuelta atrás automática: los 6 pasaron.

### M5 · Grabar y subir (7-dic, hecho y probado en vivo)
Resultado: 36 comprobaciones del flujo completo con cámara y GPS simulados (sin sesión, subida correcta y subida colgada; ES y EN), todas bien tras el ajuste. Ninguna escritura salió de verdad: todas interceptadas en la prueba.
Honestidad: 9 cambios reales y 13 comprobaciones; el flujo de grabar ya estaba muy completo (guion en pantalla, contador, pausa, portada, borrador en el móvil, reintentos). Esta tanda cuenta 22.
1. Fallo real arreglado: el aviso de cookies salía encima de la cámara con el primer toque y tapaba el botón rojo de grabar.
2. En /grabar/ el aviso espera a que la persona salga de la cámara.
3. Subida colgada (red móvil que no avanza): si en 45 s no sube nada, se corta y entra el camino de corte de red (vídeo guardado en el móvil y hasta 3 reintentos automáticos).
4. Aviso del navegador si se intenta cerrar la página a mitad de subida.
5. Ese aviso se quita al terminar, al fallar o al cortar la subida (comprobado en los tres casos).
6. Antes de publicar se ve la duración y el peso del vídeo ("🎞️ 7 s · 0,6 MB").
7. Con conexión lenta o ahorro de datos, consejo de subirlo con wifi y aviso de que si se corta se reintenta solo.
8. Peso con el separador decimal de cada idioma (0,6 / 0.6).
9. Mismos textos en inglés.
10. Comprobado: "Graba al menos 5 segundos" si se para antes.
11. Comprobado: guion en pantalla por pasos ("1 · La entrada y la recepción").
12. Comprobado: GPS dentro de los 150 m ("Estás en el sitio (102 m)").
13. Comprobado: normas antes de grabar (sin personas reconocibles, sin niños, solo zonas públicas, parar si lo pide el personal).
14. Comprobado: elección de portada con 3 fotogramas.
15. Comprobado: sin sesión, "Guarda tu vídeo" pide email sin perder el vídeo (ES y EN).
16. Comprobado: con sesión simulada, la subida correcta lleva a "¡Misión completada!" y sube portada y fotogramas.
17. Comprobado: con la subida colgada, a los ~50 s aparece "El vídeo se guarda en tu móvil y se sube solo al volver la conexión" con botón Reintentar.
18. Comprobado: reintentos automáticos (4, 8 y 12 s) tras el corte.
19. Comprobado: cero errores de consola en los 6 escenarios.
20. Comprobado: ninguna escritura real (normas, subida, portada y fotogramas interceptados).
21. Script de prueba del flujo completo reutilizable (shots/m5.js), con cámara y GPS simulados y API simulada.
22. Despliegues con pruebas automáticas y vuelta atrás automática: los 2 pasaron.

### M6 · Panel del creador (7-dic, hecho y probado en vivo)
Resultado: 44 de 44 comprobaciones con sesión y datos simulados (creador nuevo y creador con vídeos; móvil y escritorio; ES y EN); ninguna escritura real.
Honestidad: 8 cambios reales y 8 comprobaciones; el panel ya era muy completo (objetivo semanal, niveles, primeros pasos, ganancias, pagos, logros, pasaporte, invitaciones, perfil). Esta tanda cuenta 16.
1. Creador sin vídeos: arriba una sola tarjeta "Tu primera misión" con 3 pasos (elige un sitio, grábalo allí, publícalo) en vez de una fila de ceros.
2. Esa tarjeta lleva a "Ver misiones cerca de mí" y a la guía del primer vídeo (/creadores/empezar, comprobada).
3. Sin objetivo semanal "0/3" para quien aún no ha grabado.
4. Sin tarjeta "Estimado ≈ 0,00 € · te faltan 20 €" hasta el primer vídeo.
5. Logros plegados mientras no hay ninguno ("el primero llega con tu primer vídeo"); 16 candados seguidos eran ruido.
6. En cuanto hay un vídeo o puntos, el panel vuelve a ser el de siempre (cifras, objetivo, ganancias, logros abiertos).
7. Textos de la tarjeta en inglés.
8. Estilo de la tarjeta con borde de acento y pasos con icono (claro y oscuro).
9. Comprobado: tarjeta presente y fila de cifras ausente para el creador nuevo (8 combinaciones).
10. Comprobado: logros plegados para el nuevo y abiertos para el activo.
11. Comprobado: con 2 vídeos simulados se ven las cifras (40 puntos) y no aparece la tarjeta.
12. Comprobado: enlaces de la tarjeta correctos en ES y EN.
13. Comprobado: la guía responde 200 en ES y EN (un primer enlace a /guia daba 404 y se corrigió antes de publicar).
14. Comprobado: cero errores de consola en las 16 combinaciones.
15. Script de prueba del panel con sesión simulada (shots/m6.js).
16. Despliegues con pruebas automáticas y vuelta atrás automática: los 2 pasaron.

### M7 · Descubrir para viajeros (7-dic, hecho y probado en vivo)
Resultado: 28 de 28 comprobaciones (móvil y escritorio, ES y EN).
Honestidad: 6 cambios reales y 5 comprobaciones; /viajeros ya tenía buscador, fechas, ciudades, inspiración y comparar. Esta tanda cuenta 11. La "mejor imagen de cabecera cuando la ficha no tiene foto" se descarta: poner la foto de otro sitio engañaría.
1. /viajeros: sin vídeos todavía, la sección se titula "Inspírate: sitios para ver antes de ir" en vez de "Últimos vídeos" vacío.
2. /viajeros: sin título repetido (antes salían los dos seguidos).
3. Ficha: "Cerca de aquí" con filtro "Todos · 8" / "🛏️ Hoteles · 2" (o el tipo de la ficha): sitios parecidos a un toque.
4. El filtro solo aparece si hay sitios del mismo tipo y también de otros (si no, no aporta).
5. Botones del filtro accesibles (grupo con nombre, aria-pressed).
6. Se mide el uso del filtro (evento near_filter) para decidir si se amplía.
7. Comprobado: al filtrar quedan solo hoteles y al volver salen todos (ES y EN, móvil y escritorio).
8. Comprobado: el botón pulsado queda marcado.
9. Comprobado: cero errores de consola.
10. Script de prueba (shots/m7.js).
11. Despliegue con pruebas automáticas y vuelta atrás automática: pasó.

### M8 · SEO técnico (7-dic, hecho y probado en vivo)
Resultado: rastreo del HTML del servidor sobre una muestra de 240 URLs de 30 tipos (de 14.119 en los sitemaps): de 22 problemas a 0. Revisa código de respuesta, título, descripción, canonical, noindex, h1, JSON-LD y hreflang de ida y vuelta.
Honestidad: 10 cambios reales y 4 comprobaciones; esta tanda cuenta 14.
1. Rastreador SEO propio (shots/seo.mjs): lee los sitemaps, toma una muestra por tipo de página y lista los fallos.
2. Títulos de más de 70 caracteres: 11 → 0 (se quita "· Linkveo" y, si hace falta, se corta por palabra).
3. Descripciones de más de 160 caracteres: 8 → 0 (portada, universidades, destinos, datos… cortadas por palabra).
4. La regla vale para todas las páginas de Linkveo, también las fijas: función común lvMeta.
5. Aplicada en las páginas en alemán, francés, portugués e italiano.
6. Aplicada en /destinos y /datos.
7. Fuera del sitemap /en/destinos y /en/datos, que daban 404.
8. Fuera del sitemap /explorar, que redirigía a otra web.
9. hreflang en /pais (el índice de países no lo tenía).
10. Las páginas de linkedeo (la otra cuenta) no se tocan.
11. Comprobado: muestra de 240 URLs sin ningún problema tras los cambios.
12. Comprobado: las páginas en otros idiomas, /destinos y /datos responden 200 con el título corregido.
13. Comprobado: JSON-LD válido y canonical correcto en toda la muestra.
14. Despliegues con pruebas automáticas y vuelta atrás automática: los 3 pasaron.

## Encargo del 14-dic: "haz 100 mejoras top de linkveo.com"
Dos tandas seguidas (M9 y M10). Método: auditorías automáticas de toda la web (axe en 41 páginas en ES y EN, claro y oscuro, móvil, tableta y escritorio; rastreo de 604 enlaces internos; Lighthouse en 9 plantillas; desbordes, textos rotos, español en páginas EN, objetivos táctiles) y revisión visual de las páginas de captación. Solo cuentan cambios reales; las comprobaciones van aparte.

### M9 · Fallos reales, accesibilidad y conversión (14-dic, hecho y probado en vivo)
Pruebas: 97 + 12 comprobaciones en vivo, todas bien.
1. Fallo grave arreglado: en el panel del creador, el botón "Aceptar condiciones" no hacía nada (su función no era accesible desde el HTML).
2. Fallo grave arreglado: el botón "Verificar identidad" (paso previo a cobrar) tampoco hacía nada, por el mismo motivo.
3. Fallo arreglado: los toques marcados con ev() desde el HTML nunca se registraban (p. ej. "misiones más vistas" de /gana/<ciudad>); ahora sí (comprobado).
4. Modo oscuro: los controles nativos (desplegables, cuadros de texto) salían blancos con texto claro; ahora oscuros (color-scheme).
5. Modo oscuro: verde de estado legible ("Funciona" en /estado pasaba de 3,7:1 a AA).
6. Modo oscuro: rojo de estado legible ("Cerrado ahora" en la ficha).
7. Selector de moneda con colores propios, legible en claro y oscuro (portada y /cuanto-se-gana).
8. El carrusel de pasos de M2 queda solo en la portada; en /negocios, /como-ganamos, /gana/<ciudad>, /embajadores y /universidades vuelven a leerse en columna.
9. El carrusel de la portada se puede recorrer con teclado y tiene nombre ("Cómo funciona, 4 pasos").
10. /widget: el cuadro con el código tiene etiqueta para lectores de pantalla (2 sitios).
11. /cuanto-se-gana: "al mes" y el subtítulo del resultado con contraste AA sobre la caja negra.
12. /como-ganamos: encabezados en orden (h1 → h2).
13. Ficha: el botón de copiar dirección pasa de 23 a 32 px.
14. Páginas en alemán, francés, italiano y portugués: botón principal con contraste AA (antes 3,5:1).
15. Esas páginas: pie con contraste AA y enlaces legibles.
16. Esas páginas: preguntas frecuentes en orden de encabezados.
17. Casillas de verificación de 24 px y con el color de la marca (antes 20 px).
18. /sitios/<ciudad-inexistente> devuelve 404 de verdad (antes 200 con el título de la portada, un "soft 404" para Google).
19. Esas URLs llevan noindex y no tienen canonical a sí mismas.
20. /gana: botón principal "Ver misiones cerca de mí" arriba (antes solo "Cómo grabar").
21. /gana: buscador de ciudad que entiende sin tildes ("malaga") y nombres en inglés ("lisbon").
22. /gana: 12 ciudades al principio y "Ver las 126 ciudades" (antes 126 tarjetas seguidas: 20.400 px en móvil, ahora menos de 9.000).
23. /gana: si la ciudad no está, mensaje útil con enlace al mapa.
24. /gana: titular y botones al instante; la lista llega después sin repintar el titular (LCP de 968 a 612 ms).
25. /negocios: botones "Reclamar mi ficha gratis" (baja al formulario y deja el cursor en el primer campo) y "Buscar mi negocio en el mapa" bajo el titular.
26. /creadores: la hora de inicio del reto del finde sale en la hora local de quien lo lee (antes "00:00 UTC").
27. Ficha: la foto de cabecera pasa por linkveo.com/wm/ a 500 px (antes directa de Wikimedia a 960 px, con cookies de terceros).
28. Ficha: esa foto se precarga desde el servidor (museo de prueba: rendimiento 84 → 91, buenas prácticas 79 → 100, LCP 4,4 → 3,4 s).
29. /creadores: hueco reservado para el reto del finde (sin salto al cargar).
30. /creadores: hueco reservado para el ranking (CLS 0,183 → 0,009; rendimiento 90 → 98).
Herramientas nuevas: shots/audit.js (consola, peticiones, axe y enlaces rotos), shots/sweep.js (desbordes, textos rotos, español en EN, alt, táctil, axe; móvil, tableta y escritorio), shots/m9.js y m9b.js (pruebas), shots/cls.js (qué se mueve al cargar).
Comprobado sin cambios necesarios: búsqueda con tildes, erratas y nombres extranjeros; página 404; tiempos de respuesta (0,08-0,2 s en caliente); cabeceras de seguridad; escritorio y tableta sin desbordes; /ranking redirige a linkedeo a propósito.
31. Páginas de categoría por ciudad (/sitios/<ciudad>/museos, /restaurantes…, unas 1.000 URLs): conservan el texto del servidor hasta tener datos (Málaga museos: rendimiento 89 → 98).
32. Compartir en escritorio: ventana propia con WhatsApp, Telegram, X, Facebook y email (antes copiaba en silencio).
33. Esa ventana tiene "Copiar enlace" con confirmación visible ("Copiado ✓").
34. Fuera el prompt() del navegador que salía si fallaba el portapapeles.
35. Si alguien cancela el menú nativo de compartir del móvil, ya no se copia el enlace por su cuenta.
36. Se mide qué red se usa al compartir (eventos share_whatsapp, share_copy…).
37. Borrar un vídeo pide confirmación con ventana propia (foco en "Cancelar", Esc cancela) en vez de confirm() del navegador.
38. Borrar la cuenta, igual.
39. Autocompletado en el formulario de negocios (nombre del negocio y ciudad) y en el nombre del perfil.
40. Pestañas de navegación con aria-current="page" (antes la sección actual solo se marcaba con color).
41. Tarjetas de sitio: "Reservar" a lo ancho y botones "Grabar" y "Comparar" con nombre (antes 🎥 y ⚖️ sueltos).
42. "Comparar" tiene nombre accesible (antes un lector de pantalla decía "balanza").
43. Botones de las tarjetas alineados al pie, iguales en toda la fila, y en una sola fila en móvil.
44. Botón "Volver arriba": nombre real ("Volver arriba" / "Back to top") en vez de "↑".
45. Al pulsarlo, el foco va al titular de la página.
46. El emoji inicial de botones, chips y enlaces se oculta a lectores de pantalla (antes leían "chincheta redonda, Ver misiones…"); 97 botones comprobados en 4 páginas.
47. Botón de idioma anunciado como "English version" / "Versión en español" (antes se leía "en").
48. Al navegar dentro de la app, el foco pasa al titular nuevo y se anuncia el título de la página (antes se quedaba en el enlace pulsado).
M9 cuenta 48 cambios reales. Comprobado sin cambios: el título de la pestaña cambia bien en las 19 rutas probadas; formularios con tipo de campo correcto; ventanas de buscar y entrar ya manejables con teclado.

### M10 · SEO, datos limpios, velocidad y fallos reales (14-dic, hecho y probado en vivo)
1. Ficha: datos estructurados con la web oficial del sitio (sameAs), solo si existe.
2. Ficha: enlace de mapa en los datos estructurados (hasMap).
3. Páginas de categoría (unas 1.000): migas de pan estructuradas (Linkveo › Ciudad › Categoría).
4. Páginas de categoría: lista estructurada de los 10 primeros sitios también sin vídeos (antes solo con vídeos, así que no salía nunca).
5. Páginas de categoría: la miga de la ciudad lleva a su guía (antes a /hoteles).
6. Páginas de categoría: migas visibles también en la versión de la app (antes desaparecían al cargar).
7. Versión inglesa de las categorías: migas a las páginas en inglés.
8. /pais/<país>: sus ciudades como lista estructurada (28 en España).
9. /pais: los países como lista estructurada (27).
10. /en/pais/<país>: enlaces a las páginas en inglés.
11. Todas las URLs /en/: los enlaces internos del HTML del servidor apuntan a la versión inglesa (antes /en/pais 27 de 27, filtros 13 de 13, guía, ficha… mezclaban idiomas); 228 enlaces nuevos, 120 comprobados, todos 200.
12. /creadores/empezar: casillas a 24 px (un estilo en línea las dejaba en 20).
13. Tarjetas de sitio: el nombre tiene objetivo táctil de 24 px.
14. Hallazgo en los datos: de 8.483 dispositivos que "abrieron grabar" en 14 días, 8.481 no hicieron nada más (robots que siguen los enlaces /grabar/). /grabar/ y /en/grabar/ quedan fuera del rastreo en robots.txt (ya eran noindex).
15. Los robots que ejecutan JavaScript ya no cuentan en las métricas de eventos (visitas, abrir grabar, abrir ficha…).
16. Los robots ya no suben el contador de vistas de los sitios, que decide "Muy buscado" y los rankings de más buscados.
17. La pantalla de grabar y la subida salen de la app a trozos diferidos: la app pasa de 448,6 a 416,8 KB para todos los visitantes; flujo completo de grabar probado (36 de 36).
18. Esos trozos se empiezan a bajar al tocar un enlace de grabar, para que la cámara abra sin espera.
19. Separador de miles sin Intl: mismo resultado (comprobado contra Intl), y fuera ~50 ms de bloqueo con móvil lento en cada página con cifras.
20. El panel del creador sale a un trozo diferido: la app pasa de 417,5 a 389,1 KB; panel probado (44 de 44).
21. En inglés, la navegación dentro de la app mantiene /en en la dirección (antes se perdía al recargar o compartir).
22. El botón de idioma añade /en al pasar a inglés.
23. Mapa, comparar y vídeo conservan /en al cambiar la dirección.
24. /ayuda y /negocios publican sus preguntas como FAQPage (también al llegar navegando por la app); se quita al salir.
25. Fichas sin vídeo: título "fotos, mapa y cómo llegar" y descripción honesta (antes prometían "vídeos grabados allí").
26. La ciudad ya no se repite en el título cuando va en el nombre del sitio.
27. Toda página 404 en HTML lleva título "Página no encontrada" y noindex (antes el título de la portada).
28. La 404 de la app tiene h1, título propio y noindex que se quita al salir.
29. /gana/<ciudad inexistente> da 404 (antes 200 con la portada).
30. /sitios/<ciudad>/<tipo inexistente> da 404; los filtros de hotel y los barrios siguen en 200 (comprobados los 16 tipos del sitemap).
31. Horario legible en la ficha del servidor y en sus preguntas ("lun, mar 13:00-16:30 · sáb, dom …") en vez del código de OpenStreetMap.
32. El horario también sale legible en inglés dentro de la app (antes el código tal cual).
33. Novedades del 14-dic en /cambios.
34. La app pone el mismo título que el servidor en las fichas (antes lo cambiaba y perdía la ciudad).
35. /condiciones lleva "· Linkveo" en el título.
36. hreflang de la portada con barra final, igual que el canonical.
37. "Abierto/Cerrado ahora" solo se enseña si quien mira está en una zona horaria parecida a la del sitio (desde Bangkok, un bar de Málaga salía con la hora de Bangkok).
38. Aviso de afiliado en sitios sin vídeo: "Linkveo recibe una pequeña comisión" (antes "apoyas a quien lo grabó" sin que nadie lo hubiera grabado).
39. "Grabar misión" se ve como botón en fichas sin vídeo (antes casi invisible sobre el fondo oscuro).
40. Buscador de /gana: "Busca entre 126 ciudades".
41. Ranking de creadores: la etiqueta de arriba dice "Creadores" (antes solo un emoji).
42. Estrellas de hotel accesibles: se leen "4 estrellas" con lector de pantalla.
43. En la guía de una ciudad, las tarjetas no repiten el nombre de la ciudad.
44. Cada pregunta de /ayuda tiene su enlace (/ayuda#q-…): se abre sola y se puede compartir.
45. Buscador de ayuda con texto que cabe en el móvil.
46. FALLO REAL: la búsqueda por nombre (/api/lv/find?q=) estaba tapada por la ruta de la extensión de Chrome y siempre devolvía "nada"; afectaba al buscador del mapa y al del widget. Arreglado, la extensión sigue igual.
47. Reclamar ficha: al escribir el nombre se sugieren fichas que ya existen; elegir una rellena la ciudad y enlaza la petición con esa ficha.
48. La búsqueda por nombre ignora tildes y eñes ("malaga palacio" encuentra "AC Hotel Málaga Palacio").
49. Guías de ciudad: la entradilla ya no promete vídeos donde aún no hay.
50. Botón de buscar de la 404 con nombre accesible.
51. Se cuentan las visitas a páginas que no existen (evento not_found), para encontrar enlaces rotos.
52. Ayuda sin resultados: el enlace de email ya lleva tu pregunta en el asunto.

Comprobaciones: m10.js 15 de 15 en vivo (zona horaria de Bangkok), m9 97 de 97, m4 88 de 88, m7 28 de 28, rastreo SEO de 160 URLs sin problemas, Lighthouse 97-100 en rendimiento en /negocios, /ayuda, /mapa, /pais/espana y /en/sitios/madrid.
Incidencia: entre el despliegue de las 404 y su arreglo (unos 25 min), los filtros /sitios/<ciudad>/hoteles-piscina… daban 404; lo detectó la regresión m9 y está corregido.

Total del encargo "100 mejoras": M9 48 + M10 52 = 100 cambios reales.

### CRM (14-dic, pedido de Carlos: "mejora el CRM nuestro y el de los usuarios")
CRM interno (/moderar):
1. Agenda: acciones vencidas, de hoy y de los próximos 7 días, abierta sola si hay algo pendiente.
2. En la agenda: "✓ Hecha" (borra la acción y la apunta en el historial) y posponer +1 d, +3 d o +1 semana.
3. Vista "Embudo" (kanban) por estado, con arrastrar y soltar y botones ◀ ▶ accesibles para mover de columna.
4. Puntuación 0-100 de cada contacto (email, web, estado, origen, vídeos, actividad reciente, próxima acción) con color.
5. Ordenar por última actividad, puntuación, próxima acción, alta o nombre (se recuerda).
6. "🧊 Se enfrían": contactados sin actividad desde hace más de 14 días, con filtro.
7. "⚠️ Duplicados": contactos con el mismo email, con filtro.
8. Importar contactos pegando un CSV (nombre, email, ciudad, web, tipo; hasta 200; salta emails repetidos; no envía nada).
9. Conversión a la vista: % contactados y % de ellos activos.
10. Plantilla nueva "🔁 Seguimiento (sin respuesta)" en ES y EN.
11. Al preparar un email, si el contacto no tenía próxima acción se programa "Seguimiento si no responde" a 5 días.
12. Ficha del contacto: botón "Copiar email".
13. Atajos: / busca, n crea contacto.
CRM de los negocios (panel del dueño):
14. "👥 Tus creadores": cada creador que ha grabado el negocio o se ha apuntado a sus peticiones, con vídeos, vistas y clics.
15. Estado por creador (Nuevo, Hablando, Grabando, Hecho, Repetir) y nota privada (en su navegador), con recuento por estado.
16. Exportar sus creadores a CSV.
17. La API del panel del dueño devuelve el @ del creador de cada vídeo.
CRM de los creadores (panel):
18. "🤝 Mis negocios": los sitios que ha grabado con vídeos, vistas y clics, ordenados por próxima acción.
19. Estado por negocio (Por grabar, Grabado, Avisado, Lo comparte, Colaboración), nota y fecha de próxima acción; avisa de las vencidas.
20. "📨 Avisar al negocio": mensaje listo (ES/EN) con su vídeo, el widget gratis y la ficha, para copiar, WhatsApp o email; queda marcado como avisado con seguimiento a 5 días.
21. Añadir sitios que quiere grabar (prospectos) y quitarlos.
Segunda pasada (otra sesión, mismo encargo):
22. "Mis negocios" y "Tus creadores" se guardan también en la cuenta (/api/lv/ucrm, tabla lv_ucrm_kv): mismo CRM en el móvil y en el ordenador; se une por elemento (gana el cambio más reciente, los borrados viajan) y lo que ya había solo en el navegador se sube al abrir.
23. Ficha interna del contacto: registro rápido con un toque (Llamé, Le escribí, Respondió, Acuerdo, No le interesa): nota en el historial y sube la etapa; al contactar sin tarea, seguimiento a 3 días.
24. Fallo: al editar un contacto de tipo Educación se guardaba como Negocio (el servidor no aceptaba "edu").
25. El CRM de usuarios sale de la app a un trozo diferido (solo se baja en /panel y /mi-negocio): la app vuelve de 411 a 397,5 KB.
Pruebas (c2.js, con datos simulados, sin cuentas reales): 13 de 13; la API responde 401 sin sesión o si no eres el dueño.
Tercera pasada (14-dic, "sigue mejorando"):
26. CRM interno: etiquetas con # en las notas (#vip, #hotel-lujo) y botones para filtrar por las 12 más usadas.
27. Cada contacto muestra hace cuántos días tuvo actividad.
28. Negocios: enlaces directos para buscarlos en Google y verlos en Google Maps.
29. "📅 Agenda al calendario": todas las próximas acciones con fecha en un .ics para Google Calendar u Outlook.
30. "🔁 Cadencia de 3 toques" para los seleccionados: toque 1 hoy; al marcarlo hecho se programa el toque 2 a 3 días y luego el toque 3 a 4 días (etiqueta #cadencia).
31. Tus creadores (negocios): ordenados por clics a reservar y vistas, con "⭐ Tu mejor creador".
32. Botón "🙏 Agradecer" con mensaje listo que incluye sus reproducciones y clics, para mandar por sus redes.
33. Texto corregido: el estado y las notas se guardan en la cuenta (antes decía "solo en este navegador").
34. Mis negocios (creadores): filtro por estado con chips.
35. "📅 Fechas al calendario": las próximas acciones de sus negocios en un .ics.
36. "Avisar al negocio" con dos plantillas: aviso del vídeo y "📊 Sus números" (reproducciones y clics de su vídeo, widget y oferta de volver a grabar).
