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

## Necesita a Carlos
- (C) La zona linkedeo.com sigue inyectando Google Analytics y Clarity sin consentimiento (Worker analytics-all y/o Zaraz). La app ya los carga sola tras "Aceptar"; falta quitar la inyección de la zona como se hizo en linkveo el 26-nov. El entorno me bloqueó hacerlo desde su Chrome.
