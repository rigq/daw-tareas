# Práctica $POST con IA · Memoria

## 1. Prompt inicial

> Actúa como desarrollador PHP senior. Partiendo de una aplicación de inscripción de alumnos que utiliza
> formularios POST y arrays asociativos, propón cinco mejoras realistas para una academia. Genera el
> código necesario para implementar una de ellas.

Mejoras que propuso la IA (Claude):

1. Validación con mensajes junto a cada campo y conservar lo escrito al volver al formulario.
2. Fecha y hora de inscripción en cada alumno.
3. Estadísticas por curso: alumnos, porcentaje, edad media y curso más demandado.
4. Exportar los inscritos a un fichero CSV.
5. Buscador de alumnos por nombre o curso.

El código que generó implementaba la 4 (CSV con `fopen`/`fputcsv`), que aún no habíamos visto en clase.

## 2. Mejora elegida: **Calcular estadísticas de cursos**

La elegí porque se resuelve solo con arrays y funciones de arrays, que es lo que estamos trabajando, y es
útil para la academia (saber qué cursos llenan y qué perfil de edad tienen). De paso añadí la **fecha de
inscripción** con `date()`, que es una línea.

Archivos: `formulario.html` (el de la práctica anterior), `inscripcion.php` (recibe, valida, añade el
alumno al array de inscritos y calcula las estadísticas) y `estilos.css`.

Qué calcula `inscripcion.php`:

- alumnos por curso y porcentaje sobre el total (`contarPorCampo`, `count`);
- edad media, mínima y máxima de cada curso (`array_sum`, `count`, `min`, `max`);
- curso más demandado, contemplando empates (`max`, `array_keys`);
- alumnos por modalidad;
- conocimientos previos más frecuentes (`array_count_values`, `arsort`).

## 3. Prompts sobre la mejora y análisis crítico

| # | Prompt | Respuesta de la IA | Análisis crítico |
|---|---|---|---|
| 1 | «Con un array `$alumnos` donde cada alumno es un array asociativo con `curso` y `edad`, calcula cuántos alumnos hay por curso y la edad media de cada curso. Solo arrays y foreach.» | Recorrió el array con `foreach` y fue sumando en un array contador `$contador[$curso]++`. | Correcto, pero usaba `$contador[$curso]++` sin comprobar si la clave existía: en PHP 8 da un *warning* la primera vez. Lo cambié por un `isset()`. |
| 2 | «¿Cómo saco el curso más demandado? ¿Y si hay empate?» | Primero propuso `arsort()` y coger la primera clave; al preguntar por el empate, `max()` + `array_keys($array, $max)`. | La primera versión fallaba con empates (solo mostraba uno). La segunda es la buena y es la que usé. |
| 3 | «Cuenta qué conocimientos previos son los más frecuentes entre todos los alumnos.» | Juntó todos los conocimientos en un array y usó `array_count_values()` + `arsort()`. | Solución corta y correcta. Tuve que comprobar en la documentación de PHP qué hace `array_count_values` porque no la habíamos usado. |

**Contraste con otra IA:** los mismos tres prompts se lanzan en Copilot o Gemini y se anota aquí qué
cambia (por ejemplo, si usa `array_column`, clases o `$_SESSION`, que no hemos visto).

| | Claude | Copilot / Gemini |
|---|---|---|
| Estructura propuesta | Array multidimensional + funciones propias | _rellenar_ |
| ¿Usa cosas no vistas en clase? | En el primer prompt sí (CSV); en los siguientes no | _rellenar_ |
| Errores detectados | `$contador[$curso]++` sin `isset`; empate en el curso más demandado | _rellenar_ |

## 4. Preguntas

**¿Qué partes del código fueron generadas por la IA?**
La idea de las funciones de conteo (`contarPorCampo`, `contarConocimientos`) y el uso de
`array_count_values` y de `max` + `array_keys` para los empates.

**¿Qué modificaciones fue necesario realizar?**
Añadir `isset()` al contador, adaptar los nombres de campos a mi array (`curso`, `modalidad`, `edad`),
integrar las estadísticas con la validación de la práctica anterior, quitar la exportación a CSV y
escapar con `htmlspecialchars` lo que escribe el usuario.

**¿Qué errores cometió la IA o puede cometer?**
Usar funciones o estructuras que aún no conocemos (ficheros, clases), olvidar casos límite (empates,
división entre cero si un curso no tiene alumnos, claves que no existen) y dar por hecho que los datos
del formulario son correctos sin validarlos.

**¿Cómo verificaste que el resultado era correcto?**
Calculé a mano las estadísticas de los cinco alumnos de partida (PHP: 2 alumnos de 27 y 45 años, media
36) y las comparé con la tabla. Después inscribí alumnos nuevos con datos válidos e inválidos (edad 12,
sin horarios, un solo conocimiento) y comprobé que los errores salían y que los totales cambiaban.

**¿Qué has aprendido sobre el uso responsable de la IA para programar?**
Que la IA acelera, pero el código hay que leerlo entero y entenderlo antes de usarlo: hay que pedirle que
se ajuste a lo que sabemos, probar los casos raros y contrastar con otra herramienta o con la
documentación. Si no sabría explicar una línea, no debería entregarla.
