# Punto 10 · Almacenar tres registros con ayuda de la IA

## Qué se pedía

Guardar tres alumnos inscritos usando solo lo visto en clase (arrays, `$_POST`, funciones de arrays),
contrastando la propuesta de dos herramientas de IA.

## Prompts utilizados (los mismos en las dos IA)

1. «Tengo un formulario de inscripción en PHP que llega por `$_POST` y lo guardo en un array asociativo
   `$alumno` (nombre, apellidos, edad, email, curso, modalidad, conocimientos y horarios). ¿Cómo guardo
   tres alumnos usando solo arrays, sin base de datos ni ficheros?»
2. «Hazlo sin clases ni sesiones, solo con arrays multidimensionales, `array_push` y `foreach`, y muestra
   los tres registros en una tabla HTML.»
3. «Calcula la edad media de los tres alumnos con `array_sum` y saca los cursos distintos con `array_unique`.»

## Respuestas de Gemini, prompt a prompt

1. **Primer prompt.** Propone un array multidimensional `$alumnos` en el que cada posición es el array
   `$alumno`, pero guardado en **`$_SESSION`**. Explica bien el motivo: las variables de PHP desaparecen al
   terminar de cargarse la página, así que sin sesión el segundo y el tercer alumno no se acumulan.
   Limita a 3 con `count($_SESSION['alumnos']) < 3` y añade con `$_SESSION['alumnos'][] = $alumno`.
2. **Segundo prompt (sin sesiones).** Avisa de que sin sesiones HTTP no guarda estado y ofrece dos
   opciones: **A)** partir de un array con 2 alumnos de ejemplo y añadir el tercero que llega por
   `$_POST` con `array_push($alumnos, $alumno)`, o **B)** enviar los 3 alumnos a la vez desde un solo
   formulario con `name="nombre[]"`. Desarrolla la A y pinta la tabla con `foreach`, usando `is_array()`
   para que `conocimientos` no dé el error *Array to string conversion*.
3. **Tercer prompt.** Saca las edades y los cursos con **`array_column()`** y, como alternativa,
   con un `foreach`. Calcula la media con `array_sum() / count()` comprobando antes que no se divide
   entre cero, convierte la edad con `(int)` porque lo que llega de `$_POST` es texto, redondea con
   `number_format()` y quita los cursos repetidos con `array_unique()`.

## Comparativa

| | IA 1 · Claude | IA 2 · Gemini |
|---|---|---|
| **Prompt** | Los tres de arriba | Los tres de arriba |
| **Propuesta** | Un array `$alumnos` (multidimensional): cada posición es un array asociativo con un alumno. Dos alumnos de ejemplo escritos en el código y el tercero se añade con `array_push($alumnos, $alumno)`. Se recorre con `foreach` para pintar la tabla. | Primero, array multidimensional guardado en `$_SESSION`. Cuando se le prohíben las sesiones: 2 alumnos de ejemplo + `array_push` del tercero (la misma idea que Claude), o enviar los 3 a la vez con `name="nombre[]"`. Estadísticas con `array_column`, `array_sum` y `array_unique`. |
| **Ventajas** | Usa solo lo visto en clase. Es fácil de leer: `$alumnos[0]["nombre"]`. Permite usar `count`, `array_sum`, `array_unique` directamente. | Explica muy bien por qué los datos se pierden al recargar. Detalles útiles: `is_array()` antes de `implode`, `(int)` en la edad, evitar la división entre cero y redondear la media. Ofrece una alternativa con `foreach` a `array_column`. |
| **Inconvenientes** | Los datos no se conservan: al recargar la página se pierden (solo viven mientras se ejecuta el script). Los dos primeros alumnos están «a mano». | Mete cosas que no hemos visto en clase: `$_SESSION`, el operador `??`, `$_SERVER['REQUEST_METHOD']`, `array_column`, `number_format`, la sintaxis `<?= ?>` y `foreach ... : endforeach`. No valida ningún dato (edad, email, conocimientos…). La opción B obliga a rellenar los 3 alumnos en el mismo formulario. |
| **Valoración crítica** | Al primer prompt propuso también `$_SESSION` y un fichero JSON: funcionan, pero todavía no los hemos visto, así que hubo que pedirle (prompt 2) que se limitara a arrays. | La respuesta más completa técnicamente, pero hay que «traducirla» a lo visto en clase: cambiar `??` por `isset()`, `array_column` por su versión con `foreach` y la sintaxis alternativa por `echo`. Con el prompt 2 llega a la misma solución que Claude, lo que confirma que es la correcta para este ejercicio. |

## Mi conclusión

La mejor forma, con lo que hemos visto hasta ahora, es el **array multidimensional**: un array de
alumnos donde cada alumno es un array asociativo. Es la estructura que ya usamos para `$_POST`, se
recorre con `foreach` y las funciones predefinidas (`count`, `in_array`, `array_search`, `array_sum`,
`array_unique`, `sort`, `implode`) funcionan sobre ella sin trucos.

Su límite es que **no persiste**: para guardar los alumnos de verdad entre visitas habría que usar
sesiones, ficheros o una base de datos, que llegan en temas posteriores. Por eso las propuestas de la IA
que usaban `$_SESSION`, `json_encode` o clases las descarté: el enunciado no admite estructuras que aún
no hemos visto.

Las dos IA coinciden en lo importante: Gemini, al quitarle las sesiones, propone exactamente lo mismo que
Claude (dos alumnos de partida + `array_push` del tercero). De Gemini me quedo con dos ideas que sí
aplico en mi código porque solo usan cosas vistas: convertir la edad con `(int)` y recorrer con
`foreach` para sacar edades y cursos en lugar de `array_column`.
