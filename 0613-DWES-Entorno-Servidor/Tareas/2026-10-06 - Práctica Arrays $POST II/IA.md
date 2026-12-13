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

## Comparativa

| | IA 1 · Claude | IA 2 · Copilot / Gemini |
|---|---|---|
| **Prompt** | Los tres de arriba | Los tres de arriba |
| **Propuesta** | Un array `$alumnos` (multidimensional): cada posición es un array asociativo con un alumno. Dos alumnos de ejemplo escritos en el código y el tercero se añade con `array_push($alumnos, $alumno)`. Se recorre con `foreach` para pintar la tabla. | _Pega aquí lo que te responda la segunda IA._ |
| **Ventajas** | Usa solo lo visto en clase. Es fácil de leer: `$alumnos[0]["nombre"]`. Permite usar `count`, `array_sum`, `array_unique` directamente. | _…_ |
| **Inconvenientes** | Los datos no se conservan: al recargar la página se pierden (solo viven mientras se ejecuta el script). Los dos primeros alumnos están «a mano». | _…_ |
| **Valoración crítica** | Al primer prompt propuso también `$_SESSION` y un fichero JSON: funcionan, pero todavía no los hemos visto, así que hubo que pedirle (prompt 2) que se limitara a arrays. | _…_ |

## Mi conclusión

La mejor forma, con lo que hemos visto hasta ahora, es el **array multidimensional**: un array de
alumnos donde cada alumno es un array asociativo. Es la estructura que ya usamos para `$_POST`, se
recorre con `foreach` y las funciones predefinidas (`count`, `in_array`, `array_search`, `array_sum`,
`array_unique`, `sort`, `implode`) funcionan sobre ella sin trucos.

Su límite es que **no persiste**: para guardar los alumnos de verdad entre visitas habría que usar
sesiones, ficheros o una base de datos, que llegan en temas posteriores. Por eso las propuestas de la IA
que usaban `$_SESSION`, `json_encode` o clases las descarté: el enunciado no admite estructuras que aún
no hemos visto.

> Nota: la columna de la segunda IA hay que rellenarla lanzando los mismos prompts en Copilot o Gemini.
