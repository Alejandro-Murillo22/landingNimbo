# Capas culturales

Cada módulo define código BCP 47, paleta secundaria, cabeza, prenda, detalles y renderizado compartido. El registro se comprueba contra los idiomas existentes; no mantiene otro estado regional.

Los anclajes usan las mismas unidades y orientación que los píxeles de la anatomía base. `.` es transparente; o/s/b/l/a/t corresponden a contorno, sombra, base, luz, acento y tejido. Las prendas quedan dentro del ancho del abdomen. El muestreo inverso conserva bordes definidos al girar.

La transición de 400 ms usa el reloj de la araña, conserva mezclas al interrumpirse y no modifica su modelo. Movimiento reducido o desactivación aplican la vestimenta inmediatamente. No hay timers, observers ni listeners adicionales. Las pruebas de skins forman parte de `npm run check:spider`; la revisión artística corresponde al propietario.
