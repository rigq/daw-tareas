<?php
/*
 * validar.php
 * Se carga con require en index.php: si falta este archivo el programa no puede
 * seguir (sin validación no se debe subir nada), por eso require y no include.
 *
 * validarImagen($archivo) recibe la celda de $_FILES y devuelve un array:
 *   - "ok"      => true / false
 *   - "mensaje" => texto con el resultado
 *   - "nombre"  => nombre con el que se ha guardado la imagen
 */

define("CARPETA_SUBIDAS", __DIR__ . "/uploads/");
define("TAMANO_MAXIMO", 2 * 1024 * 1024);   /* 2 MB en bytes */

function validarImagen($archivo)
{
    $extensiones = array("jpg", "jpeg", "png", "gif");

    /* 1. Que se ha seleccionado un archivo (error 4 = no se subió ningún archivo) */
    if (!isset($archivo) || $archivo["error"] == UPLOAD_ERR_NO_FILE || $archivo["name"] == "") {
        return array("ok" => false, "mensaje" => "No has seleccionado ningún archivo.");
    }

    /* 2. Que no ha ocurrido ningún error durante la subida (0 = UPLOAD_ERR_OK) */
    if ($archivo["error"] != UPLOAD_ERR_OK) {
        return array("ok" => false, "mensaje" => "Error durante la subida (código " . $archivo["error"] . ").");
    }

    /* 3. Que la extensión es jpg, jpeg, png o gif (en minúsculas para aceptar .JPG) */
    $extension = strtolower(pathinfo($archivo["name"], PATHINFO_EXTENSION));
    if (!in_array($extension, $extensiones)) {
        return array("ok" => false, "mensaje" => "Extensión no permitida (." . htmlspecialchars($extension)
            . "). Solo jpg, jpeg, png o gif.");
    }
    /* además comprobamos que de verdad es una imagen y no un archivo renombrado */
    if (@getimagesize($archivo["tmp_name"]) === false) {
        return array("ok" => false, "mensaje" => "El archivo no es una imagen válida.");
    }

    /* 4. Que el tamaño no supera los 2 MB */
    if ($archivo["size"] > TAMANO_MAXIMO) {
        return array("ok" => false, "mensaje" => "La imagen supera los 2 MB.");
    }

    /* 5. Que la carpeta uploads existe (si no, la creamos) */
    if (!is_dir(CARPETA_SUBIDAS)) {
        if (!mkdir(CARPETA_SUBIDAS)) {
            return array("ok" => false, "mensaje" => "No existe la carpeta uploads y no se ha podido crear.");
        }
    }

    /* 6. Guardar la imagen en uploads.
       Limpiamos el nombre (solo letras, números, guion y guion bajo) para evitar rutas raras. */
    $base = pathinfo($archivo["name"], PATHINFO_FILENAME);
    $base = preg_replace("/[^a-zA-Z0-9_-]/", "_", $base);
    /* Añadimos la fecha y la hora (año, mes, día, hora, minuto, segundo) para que dos
       imágenes con el mismo nombre no se sobrescriban: foto_20261214103015.jpg
       Si en el mismo segundo ya existe, añadimos un contador: foto_20261214103015_2.jpg */
    $nombreFinal = $base . "_" . date("YmdHis") . "." . $extension;
    $contador = 2;
    while (file_exists(CARPETA_SUBIDAS . $nombreFinal)) {
        $nombreFinal = $base . "_" . date("YmdHis") . "_" . $contador . "." . $extension;
        $contador = $contador + 1;
    }

    if (move_uploaded_file($archivo["tmp_name"], CARPETA_SUBIDAS . $nombreFinal)) {
        return array("ok" => true, "mensaje" => "La imagen se ha subido con éxito.", "nombre" => $nombreFinal);
    }
    return array("ok" => false, "mensaje" => "No se ha podido guardar la imagen en uploads.");
}
?>
