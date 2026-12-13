# Práctica $FILES, include y require · Memoria

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.php` | Formulario: imagen de cabecera + texto de los 4 botones. Al pulsar **Enviar** sube la imagen; después se activa **Ver plantilla**. |
| `validar.php` | Función `validarImagen()` con todas las comprobaciones de `$_FILES`. Se carga con `require`. |
| `plantilla.php` | Maquetación final. Recibe la imagen y los textos por `$_GET` e incrusta `lorem.txt` con `include`. |
| `lorem.txt` | Texto del cuerpo, en un archivo externo. |
| `uploads/` | Carpeta donde se guardan las imágenes. |

Para probarlo: copiar la carpeta en `C:\xampp\htdocs\`, arrancar Apache y abrir `http://localhost/<carpeta>/index.php`.

## 3. Prompts utilizados

1. «En PHP, con el array `$_FILES['foto']`, ¿cómo compruebo que se ha seleccionado un archivo, que no hubo
   error en la subida, que la extensión es jpg, jpeg, png o gif, que no pasa de 2 MB y que existe la carpeta
   uploads antes de guardarla? Explícalo paso a paso y sin clases.»
2. «¿Por qué hay que comprobar `$_FILES['foto']['error']` si ya compruebo el nombre? ¿Qué significa cada código?»
3. «¿Es seguro fiarse solo de la extensión del archivo? ¿Cómo lo mejorarías sin complicarlo?»

Elegí estos prompts porque el primero sigue el orden exacto del enunciado (así la respuesta se puede
comparar punto por punto) y los otros dos preguntan por los puntos que más fallan en la práctica.

## Tabla comparativa

| Criterio | IA 1 · Claude | IA 2 · Copilot / Gemini |
|---|---|---|
| Archivo seleccionado | `$_FILES['foto']['error'] == UPLOAD_ERR_NO_FILE` (código 4) | _rellenar_ |
| Error en la subida | `error != UPLOAD_ERR_OK` (0 = sin error); explica los códigos 1 y 2 (tamaño) | _rellenar_ |
| Extensión | `strtolower(pathinfo(..., PATHINFO_EXTENSION))` + `in_array` | _rellenar_ |
| Tamaño | `$_FILES['foto']['size'] > 2 * 1024 * 1024` | _rellenar_ |
| Carpeta uploads | `is_dir()` y, si no existe, `mkdir()` | _rellenar_ |
| Guardar | `move_uploaded_file()` (en vez de `copy`) | _rellenar_ |
| Seguridad extra | `getimagesize()` para comprobar que es una imagen real; limpiar el nombre | _rellenar_ |
| ¿Usa cosas no vistas? | `pathinfo`, `define` (fáciles de entender) | _rellenar_ |

> La segunda columna se rellena lanzando los mismos tres prompts en Copilot o Gemini.

## 4. Procedimiento del punto 2 y juicio crítico

El procedimiento es una cadena de comprobaciones; en cuanto una falla, se para y se muestra el motivo:

1. **¿Hay archivo?** Si no se elige ninguno, `$_FILES['foto']['error']` vale 4 (`UPLOAD_ERR_NO_FILE`).
2. **¿Ha habido error?** Cualquier valor distinto de 0 (`UPLOAD_ERR_OK`) indica un problema: archivo
   demasiado grande para el servidor, subida a medias, etc.
3. **¿Extensión válida?** Saco la extensión del nombre, la paso a minúsculas (para aceptar `.JPG`) y la
   busco con `in_array` en `jpg, jpeg, png, gif`.
4. **¿Pesa 2 MB o menos?** `size` viene en bytes: 2 MB = 2 × 1024 × 1024.
5. **¿Existe uploads?** `is_dir()`; si no existe la creo con `mkdir()`.
6. **Guardar** con `move_uploaded_file()` desde el archivo temporal (`tmp_name`) a `uploads/`.

**Juicio crítico.** La idea más sencilla e interesante es la de **una función que devuelve un array
`ok` + `mensaje`**: el formulario queda limpio (solo llama a `validarImagen()`), cada comprobación es un
`if` fácil de leer y se puede reutilizar en otras prácticas con un `require`. Frente al `copy()` visto en
clase, `move_uploaded_file()` es mejor porque solo mueve archivos que han llegado de verdad por un
formulario. Lo único que añadí a la propuesta de la IA fue `getimagesize()`: la extensión la elige el
usuario al poner el nombre, así que un `virus.exe` renombrado a `foto.jpg` pasaría el filtro; con
`getimagesize()` se comprueba que el contenido es realmente una imagen.

## include y require en esta práctica

- `require("validar.php")` en `index.php`: sin validación no se debe subir nada, así que si falta el
  archivo es mejor que el programa se pare.
- `include("lorem.txt")` en `plantilla.php`: si faltara el texto, la plantilla se seguiría mostrando.
