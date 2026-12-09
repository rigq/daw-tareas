# Ejercicios de Import y Export 04/12/2026

- **Módulo:** 0612. Desarrollo web en entorno cliente
- **Sección:** 1ª Evaluación
- **Apertura:** 04/12/2026 00:00
- **Cierre:** 11/12/2026 00:00
- **Estado de la entrega:** Todavía no se han realizado envíos
- **Calificación:** Sin calificar
- **En el campus:** https://campus.digitechfp.com/mod/assign/view.php?id=71588

## Enunciado

Ejercicio 1: Conversor y utilidades con .mjs, console.count() y console.trace()

Objetivo: Practicar exportaciones nombradas y por defecto en .mjs, combinando cálculos nuevos con console.count(), console.countReset() y console.trace().

Enunciado para el estudiante:

-
Crea temperature.mjs con:

-
Una exportación nombrada celsiusToFahrenheit(c) ((c * 9) / 5 + 32).

-
Una exportación nombrada KELVIN_OFFSET = 273.15.

-
Una exportación por defecto celsiusToKelvin(c) (c + KELVIN_OFFSET).

-
Crea nuevoEj1.mjs que importe todo desde ./temperature.mjs.

-
Llama varias veces a celsiusToFahrenheit() usando console.count("conversion-f"), reinicia el contador con console.countReset("conversion-f"), haz una conversión más y crea una función auxiliar validarRango() que llame a console.trace("Rastro de conversión").

Ejercicio 2: Clase Rectangle en .cjs con console.group() y console.time()

Objetivo: Crear y requerir una clase en .cjs, aplicando console.group() / console.groupEnd() y midiendo bloques con console.time().

Enunciado para el estudiante:

-
Crea rectangle.cjs exportando la clase Rectangle con width y height, y los métodos area() (width * height) y perimeter() (2 * (width + height)).

-
Crea nuevoEj2.cjs e importa Rectangle mediante require("./rectangle.cjs").

-
Mide con console.time("medicion-rectangulos") la creación de dos rectángulos (8x4 y 12x5) y muestra los datos de cada uno dentro de su propio console.group().

Ejercicio 3: Inspección de CPU y memoria con os en .cjs + console.table() y console.error()

Objetivo: Utilizar más propiedades de os (os.cpus(), os.uptime(), os.freemem(), os.totalmem()) en un módulo .cjs y practicar salidas de error/advertencia en consola.

Enunciado para el estudiante:

-
Crea hardwareCheck.cjs que exporte una función getHardwareStatus() devolviendo:

-
cores: número de núcleos (os.cpus().length)

-
cpuModel: modelo del primer núcleo (os.cpus()[0]?.model ?? "Desconocido")

-
uptimeMinutes: tiempo activo en minutos (Number((os.uptime() / 60).toFixed(1)))

-
freeMemGB: memoria libre en GB (Number((os.freemem() / 1024 / 1024 / 1024).toFixed(2)))

-
Crea nuevoEj3.cjs que importe getHardwareStatus con require("./hardwareCheck.cjs"), imprima el resultado con console.table(), y lance un console.error() si cores < 2 o un console.warn() si freeMemGB < 1.

## Mi solución

_Guarda tu código y notas en la carpeta `2026-12-11 - Ejercicios de Import y Export 04122026/`, junto a los adjuntos._
