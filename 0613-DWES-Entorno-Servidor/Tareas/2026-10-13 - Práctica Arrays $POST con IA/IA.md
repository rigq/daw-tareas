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

### Contraste con Gemini

Lancé en Gemini el prompt inicial y los tres prompts de la mejora. A Gemini le pasé cada prompt junto con
lo que había respondido Claude y mi análisis, para que lo confirmara o lo corrigiera.

**Prompt inicial.** Gemini propuso cinco mejoras más «de producción» que las de Claude:

1. Validación estricta, limpieza de datos y protección CSRF (un token en la sesión contra envíos falsos).
2. Guardar los datos de forma permanente (base de datos con PDO o ficheros JSON).
3. Aforo máximo por curso con lista de espera automática.
4. Cálculo de tarifas y descuentos (pronto pago, menores de 18, varios módulos).
5. Evitar duplicados por DNI o email (y el patrón Post/Redirect/Get).

Implementó la 1 junto con las estadísticas por curso. Usa `declare(strict_types=1)`, `session_start`,
`random_bytes`, `hash_equals`, `filter_input`, `mb_strlen` y `in_array(..., true)`: casi todo, cosas que
no hemos visto en clase.

| # | Respuesta de Gemini | Análisis crítico |
|---|---|---|
| 1 | Conteo por curso con `foreach`, pero inicializando antes cada curso con `if (!isset($estadisticasCursos[$curso]))` y guardando total, suma de edades y media en un array por curso. La media se calcula en un segundo `foreach`. | Confirma el fallo de `$contador[$curso]++` sin `isset()` en PHP 8. Su estructura (un array con total, suma y media por curso) es más ordenada que la mía, pero viene dentro de un código con CSRF y `strict_types` que tendría que quitar para entregarlo. |
| 2 | `max()` + `array_keys($conteo, $max, true)` y explica por qué es mejor que `arsort()`: no cambia el orden del array y devuelve todos los empatados. Avisa de que `max()` da error fatal en PHP 8 si el array está vacío, y lo protege con `if (!empty(...))`. | Coincide con la solución que usé. El aviso de `max()` con el array vacío es un caso límite que Claude no mencionó (en mi programa no se da, porque siempre hay alumnos de partida). **Error de Gemini:** primero escribe una línea con `array_column(..., null)` que no hace lo que dice, y justo después la sustituye por un `foreach`. Esa línea sobra y confunde. |
| 3 | Junta los conocimientos con `array_merge(...array_column(...))` (o con un doble `foreach` comentado) y usa `array_count_values()` + `arsort()`. Avisa de que `array_count_values` solo cuenta textos y números, y de que distingue mayúsculas y espacios (`'SQL'` ≠ `'sql '`). | Misma solución que Claude. La versión con `...` y `array_column` no la hemos visto; la del doble `foreach` sí, y es la que corresponde a mi código. El aviso de normalizar mayúsculas y espacios es bueno, aunque en mi caso los valores vienen de checkboxes fijos y siempre llegan iguales. |

| | Claude | Gemini |
|---|---|---|
| Estructura propuesta | Array multidimensional + funciones propias (`contarPorCampo`, `contarConocimientos`) | Array de estadísticas por curso (total, suma de edades y media), sin funciones propias |
| ¿Usa cosas no vistas en clase? | En el primer prompt sí (CSV); en los siguientes no | Sí, en casi todas las respuestas: CSRF, `strict_types`, `filter_input`, `??`, `array_column` y el operador `...` |
| Errores detectados | `$contador[$curso]++` sin `isset`; no contemplaba el empate en el curso más demandado | Línea de `array_column` que no funciona y que después reemplaza; las mejoras que propone son demasiado avanzadas para el nivel del curso |
| Aportaciones útiles | Soluciones cortas, con lo visto en clase | `max()` con el array vacío, `in_array` estricto, normalizar los textos antes de contarlos |

**Conclusión del contraste.** Las dos IA llegan al mismo algoritmo en los tres puntos (`isset` antes de
contar, `max` + `array_keys` para los empates, `array_count_values` para el ranking), y eso me da confianza
en que es correcto. Gemini explica más los casos límite, pero escribe código «de producción» que no se
puede entregar tal cual en este curso. Claude se ajusta mejor a lo visto en clase. Me quedé con el código
basado en Claude y con los avisos de Gemini como comprobaciones.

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
Por último, contrasté las tres soluciones con Gemini: llegó al mismo algoritmo en las tres.

**¿Qué has aprendido sobre el uso responsable de la IA para programar?**
Que la IA acelera, pero el código hay que leerlo entero y entenderlo antes de usarlo: hay que pedirle que
se ajuste a lo que sabemos, probar los casos raros y contrastar con otra herramienta o con la
documentación. Si no sabría explicar una línea, no debería entregarla.
