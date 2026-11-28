# Linkveo · deck para inversores (BORRADOR)

Borrador para Carlos. No se ha enviado a nadie. Cifras sacadas en directo de linkveo.com/inversores y /api/lv/numbers el 28-nov-2026 a las 18:17 UTC. Lo que está a 0 está a 0. Las marcas [DATO PENDIENTE] y [A RELLENAR POR CARLOS] hay que completarlas antes de enviarlo.

---

## 1. Problema

- Quien reserva un hotel, un restaurante o un museo decide con fotos retocadas o de hace años y con reseñas de texto.
- No hay una forma fiable de ver cómo es el sitio hoy, por dentro, antes de pagar.
- Los vídeos de viajes en redes no están atados a un sitio concreto ni verificados: no sirven para decidir una reserva.

## 2. Solución

- Vídeos cortos verticales grabados dentro del sitio por viajeros que están allí.
- Cada vídeo lleva GPS y fecha: solo se puede grabar a menos de 150 m del sitio y desde la app, no se aceptan vídeos de la galería.
- Cada vídeo está atado a un sitio del mapa (OpenStreetMap) y enlaza a su reserva.

## 3. Cómo funciona

1. El creador abre el mapa y elige una misión: un sitio sin vídeo o con un vídeo viejo.
2. Graba en el sitio desde la app. El GPS y la hora quedan registrados.
3. El vídeo se revisa y se publica en la ficha del sitio.
4. Quien lo ve y reserva desde ahí genera comisión de afiliación. El creador cobra el 2 % del importe de la reserva (por ejemplo, 1,60 € de una noche de hotel a 80 €).
5. Los usuarios también pueden pedir vídeo de un sitio concreto (solicitudes).

## 4. Producto hoy

- App web en producción en linkveo.com, en seis idiomas (es, en, de, fr, pt, it).
- Mapa cargado, misiones, solicitudes de vídeo, páginas por ciudad, páginas por país para creadores (México, Argentina, Colombia, EE. UU.), calculadora de ganancias, página de transparencia con cifras públicas.
- Páginas para negocio: destinos y oficinas de turismo (/destinos), datos para agencias online y equipos de IA (/datos), informe por ciudad (/informe).
- Infraestructura propia (Cloudflare Workers, D1, R2), sin coste fijo relevante.

## 5. Métricas reales (28-nov-2026, 18:17 UTC)

| Métrica | Valor |
|---|---|
| Sitios en el mapa | 354.267 |
| de ellos, restaurantes y cafés | 200.021 |
| bares y noche | 60.249 |
| hoteles | 58.185 |
| sitios que ver | 12.497 |
| museos | 11.226 |
| spas | 7.277 |
| alquiler de coches | 3.503 |
| paseos en barco | 1.211 |
| playas y beach clubs | 98 |
| Ciudades con guía propia | 126 |
| Vídeos publicados | 0 |
| Sitios grabados por dentro | 0 |
| Creadores con al menos un vídeo | 0 |
| Vídeos en los últimos 30 días | 0 |
| Negocios que han verificado su ficha | 0 |
| Solicitudes de vídeo de usuarios | 0 |
| Contactos de negocio (hoteles, destinos, datos) | 0 |
| Reservas atribuidas | 0 |

Lectura honesta: el producto y el mapa están hechos; la tracción (vídeos, creadores, reservas) todavía no ha empezado. La primera meta es tener creadores grabando en 2 o 3 ciudades y medir conversión de vídeo a reserva.

## 6. Modelo de ingresos

- Comisión de afiliación por cada reserva que sale de un vídeo (partners de reserva de hoteles y actividades). Linkveo se queda la comisión menos el 2 % del importe que paga al creador.
- Más adelante, y solo si se activa: misiones patrocinadas por hoteles o destinos, alerta de vídeo en 48 h de pago, y licencia del archivo de vídeos verificados a agencias online y equipos de IA (depende del acuerdo con los creadores, que está en borrador).
- Hoy todo eso está preparado pero apagado. Ingresos actuales: 0.

## 7. Mercado

- Tamaño del mercado de reservas de viaje online: [DATO PENDIENTE, con fuente].
- Gasto en marketing de afiliación de viajes: [DATO PENDIENTE, con fuente].
- Peso del vídeo corto en la decisión de viaje: [DATO PENDIENTE, con fuente].
- Mercado de datos de vídeo verificado para IA: [DATO PENDIENTE, con fuente].

Nota: no poner cifras sin fuente enlazada.

## 8. Competencia

- Plataformas de reseñas con fotos y vídeos de usuarios (Tripadvisor, Google Maps): contenido sin verificar dónde ni cuándo se grabó.
- Agencias de reservas online (Booking, Expedia, Airbnb): fotos puestas por el propio negocio.
- Creadores de viajes en TikTok, Instagram y YouTube: alcance alto, pero sin atar a un sitio concreto ni a una reserva verificable.
- Diferencia de Linkveo: vídeo grabado in situ, con GPS y fecha, atado a un sitio del mapa y a su reserva, y pagando al creador por resultado.

## 9. Riesgos

- Arranque de creadores: sin vídeos no hay reservas que medir.
- Dependencia de los programas de afiliación de los partners de reserva (cambios de comisión o de condiciones).
- Calidad, privacidad (caras de terceros) y moderación del contenido grabado por usuarios.
- Pagos a creadores en cada país: hoy se hacen a mano por PayPal o IBAN y hay que confirmar que funcionan en cada mercado.
- Licencia del contenido: depende de que los creadores acepten el acuerdo.

## 10. Equipo y petición

- Equipo: [A RELLENAR POR CARLOS].
- Cuánto se busca y para qué: [A RELLENAR POR CARLOS].
- Hitos con ese dinero: [A RELLENAR POR CARLOS].
- Contacto: hola@linkveo.com · linkveo.com/inversores (métricas en directo).
