<?php
/*
 * Práctica II $FILES, include y require
 * Subimos una imagen y hacemos una COPIA en la carpeta img de la raíz del servidor
 * (en XAMPP: C:\xampp\htdocs\img). Después elegimos la plantilla 1 o la 2 y le
 * pasamos el nombre de la imagen por la URL ($_GET).
 */
error_reporting(E_ALL & ~E_NOTICE);

$carpetaImg = $_SERVER['DOCUMENT_ROOT'] . "/img/";
$mensaje = "";
$imagen = "";

/* el botón tiene name="enviar": así sabemos que se ha pulsado aunque solo se envíe un archivo */
if (isset($_POST['enviar'])) {
    $extensiones = array("jpg", "jpeg", "png", "gif");
    if (isset($_FILES['foto'])) {
        $archivo = $_FILES['foto'];
    } else {
        $archivo = array("name" => "", "error" => UPLOAD_ERR_NO_FILE);
    }
    $extension = strtolower(pathinfo($archivo['name'], PATHINFO_EXTENSION));

    if ($archivo['error'] == UPLOAD_ERR_NO_FILE) {
        $mensaje = "No has seleccionado ninguna imagen.";
    } elseif ($archivo['error'] != UPLOAD_ERR_OK) {
        $mensaje = "Error al subir el archivo (código " . $archivo['error'] . ").";
    } elseif (!in_array($extension, $extensiones) || @getimagesize($archivo['tmp_name']) === false) {
        $mensaje = "El archivo debe ser una imagen jpg, jpeg, png o gif.";
    } elseif ($archivo['size'] > 2 * 1024 * 1024) {
        $mensaje = "La imagen no puede superar los 2 MB.";
    } else {
        /* si la carpeta img no existe en la raíz, la creamos */
        if (!is_dir($carpetaImg)) {
            mkdir($carpetaImg);
        }
        $nombre = preg_replace("/[^a-zA-Z0-9_-]/", "_", pathinfo($archivo['name'], PATHINFO_FILENAME)) . "." . $extension;

        /* copy() hace una copia del archivo temporal en img */
        if (copy($archivo['tmp_name'], $carpetaImg . $nombre)) {
            $imagen = $nombre;
            $mensaje = "Copia creada en " . $carpetaImg . $nombre;
        } else {
            $mensaje = "No se ha podido copiar la imagen en " . $carpetaImg;
        }
    }
}
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Seleccione fichero para la plantilla</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 30px; }
        .ok { color: green; } .error { color: #b00; }
        .botones a { margin-right: 8px; }
    </style>
</head>
<body>
<h1>Seleccione fichero para la plantilla</h1>
<form method="post" action="index.php" enctype="multipart/form-data">
    Imagen para la cabecera: <input type="file" name="foto" accept=".jpg,.jpeg,.png,.gif">
    <input type="submit" name="enviar" value="Enviar">
</form>

<?php
if ($mensaje != "") {
    $clase = ($imagen != "") ? "ok" : "error";
    echo("<p class='" . $clase . "'>" . htmlspecialchars($mensaje) . "</p>");
}
if ($imagen != "") {
    $ref = urlencode($imagen);
    echo("<p class='botones'>");
    echo("<a href='plantilla1.php?foto=" . $ref . "'><input type='button' value='Ver plantilla 1'></a>");
    echo("<a href='plantilla2.php?foto=" . $ref . "'><input type='button' value='Ver plantilla 2'></a>");
    echo("</p>");
}
?>
</body>
</html>
