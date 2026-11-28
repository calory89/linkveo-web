# BORRADOR · Licencia de los vídeos de Linkveo (no está publicado)

Estado: **BORRADOR para que lo revise Carlos o un abogado**. No está en vigor. Lo que está en vigor es la versión 1 de /condiciones (24-oct-2026).

Lo ha preparado Claude el 28-nov-2026 (U61). No es asesoramiento legal.

## Qué dice hoy /condiciones (versión 1)

> El vídeo es tuyo. Al subirlo nos das una licencia mundial, no exclusiva y gratuita para alojarlo, mostrarlo en Linkveo, adaptarlo de formato y usarlo para promocionar Linkveo y el establecimiento. Puedes borrarlo cuando quieras desde tu panel. Podemos retirar cualquier vídeo que incumpla estas normas.

## Huecos y ambigüedades detectados

1. **Duración.** No dice hasta cuándo dura la licencia. Tampoco aclara si termina al borrar el vídeo.
2. **Uso promocional ya publicado.** Si el vídeo se ha usado en un anuncio o una publicación y el creador lo borra, ¿hay que retirar también esas piezas?
3. **El establecimiento.** "Promocionar el establecimiento" no aclara quién lo puede usar. El widget (/w/<sitio>) ya permite que el negocio lo muestre en su web. ¿Puede el negocio descargarlo o usarlo en sus redes?
4. **Copias de seguridad.** No menciona que puede quedar una copia técnica durante un tiempo después de borrar el vídeo.
5. **Terceros.** No dice que el creador responde de tener derecho a lo que graba (música de fondo, obras de arte, personas).
6. **Pago mínimo.** El panel enseña un pago mínimo de 20 € antes de cobrar (payMin), pero /condiciones no lo menciona.
7. **Cambios de condiciones.** No dice cómo se avisa de un cambio. Desde la U61 la app ya pide volver a aceptar cuando sube la versión.

## Propuesta de texto (ES) para una versión 2

> **3. Tus vídeos.** El vídeo es tuyo. Al subirlo concedes a Equinox Investment Group LLC (Linkveo) una licencia mundial, no exclusiva, gratuita y sublicenciable solo a lo necesario para prestar el servicio para:
> a) alojarlo, mostrarlo y reproducirlo en Linkveo y en el widget que el establecimiento pone en su web;
> b) adaptar su formato (recortes, calidad, subtítulos, miniatura, marca de agua de Linkveo);
> c) usarlo, citando tu usuario, para promocionar Linkveo y el establecimiento grabado en redes, anuncios y prensa.
> La licencia dura mientras el vídeo esté publicado. Si lo borras o lo retiramos, en un plazo de 30 días:
> - lo quitamos de Linkveo y del widget;
> - borramos las copias técnicas;
> - dejamos de usarlo en piezas promocionales nuevas.
>
> Las piezas promocionales ya publicadas antes del borrado pueden seguir publicadas. No vendemos tu vídeo a terceros ni dejamos que el establecimiento lo descargue sin tu permiso.
> Al subirlo confirmas que lo has grabado tú, en el sitio, y que no infringe derechos de otras personas (imagen, música, obras protegidas). Podemos retirar cualquier vídeo que incumpla estas normas o que nos pida retirar alguien que sale en él (ver "Pide que se retire").
>
> **4. Comisiones** (añadir al final): Se paga cuando lo acumulado y confirmado llega a 20 €. Lo que no llegue se acumula para el mes siguiente.
>
> **7. Cambios.** Si cambiamos estas condiciones, subimos el número de versión y te pedimos que las vuelvas a aceptar en tu panel. La versión que aceptaste y la fecha quedan guardadas.

(La versión EN se traduce igual una vez aprobada la ES.)

## Cómo publicarla cuando esté aprobada

1. Cambiar el texto en `renderTerms()` (src/videos.html), en ES y EN.
2. Subir `LV_TERMS` en src/lv.js a `{ v: 2, date: "AAAA-MM-DD" }`.
3. Cambiar "Versión 1 · última actualización" en las dos lenguas.
4. Desplegar.

Desde ese momento, cada creador que aceptó la versión 1 verá en su panel la tarjeta "Hemos actualizado las condiciones (versión 2)". Al aceptarla se guarda en extras `tv:<id>` la versión 2 y la fecha.
