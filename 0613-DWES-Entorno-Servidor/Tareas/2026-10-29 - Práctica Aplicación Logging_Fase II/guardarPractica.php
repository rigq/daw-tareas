<?php
/*
 * 5. guardarPractica.php · Procesa la subida y muestra el resultado
 * Si todo va bien, guarda el archivo en practicas/<usuario>/ y crea la cookie
 * "ultimaPractica_<usuario>" con el nombre del archivo durante 7 días.
 */
require("seguridad.php");
require("usuarios.php");

$extensiones = array("pdf", "zip", "rar", "txt", "docx", "odt");
$errores = array();

if (!$_POST) {
    header("Location: subirPractica.php");
    exit;
}

$titulo     = trim($_POST['titulo']);
$modulo     = $_POST['modulo'];
$comentario = trim($_POST['comentario']);
$archivo    = $_FILES['archivo'];

if ($titulo == "") {
    array_push($errores, "El título es obligatorio.");
}
if ($archivo['error'] == UPLOAD_ERR_NO_FILE) {
    array_push($errores, "No has seleccionado ningún archivo.");
} elseif ($archivo['error'] != UPLOAD_ERR_OK) {
    array_push($errores, "Error durante la subida (código " . $archivo['error'] . ").");
} else {
    $extension = strtolower(pathinfo($archivo['name'], PATHINFO_EXTENSION));
    if (!in_array($extension, $extensiones)) {
        array_push($errores, "Tipo de archivo no permitido (." . htmlspecialchars($extension) . ").");
    }
    if ($archivo['size'] > 5 * 1024 * 1024) {
        array_push($errores, "El archivo supera los 5 MB.");
    }
}

$guardado = false;
if (count($errores) == 0) {
    /* carpeta del usuario: si no existe, se crea */
    $carpeta = CARPETA_PRACTICAS . $usuario . "/";
    if (!is_dir($carpeta)) {
        mkdir($carpeta, 0777, true);
    }

    /* nombre del archivo: título limpio + extensión (sin espacios ni caracteres raros) */
    $nombreArchivo = preg_replace("/[^a-zA-Z0-9_-]/", "_", $titulo) . "." . $extension;

    if (move_uploaded_file($archivo['tmp_name'], $carpeta . $nombreArchivo)) {
        $guardado = true;
        setcookie("ultimaPractica_" . $usuario, $nombreArchivo, time() + SIETE_DIAS);
    } else {
        array_push($errores, "No se ha podido guardar el archivo en el servidor.");
    }
}
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Resultado de la entrega</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<?php include("cabecera.php"); ?>
<main class="pagina">
    <?php
    if ($guardado) {
        echo("<h1 class='ok'>Práctica entregada correctamente</h1>");
        echo("<table class='tabla'>");
        echo("<tr><th>Título</th><td>" . htmlspecialchars($titulo) . "</td></tr>");
        echo("<tr><th>Módulo</th><td>" . htmlspecialchars($modulo) . "</td></tr>");
        echo("<tr><th>Archivo guardado</th><td>" . htmlspecialchars($nombreArchivo) . "</td></tr>");
        echo("<tr><th>Tamaño</th><td>" . round($archivo['size'] / 1024, 1) . " KB</td></tr>");
        echo("<tr><th>Comentario</th><td>" . nl2br(htmlspecialchars($comentario)) . "</td></tr>");
        echo("<tr><th>Fecha</th><td>" . date("d/m/Y H:i") . "</td></tr>");
        echo("</table>");
    } else {
        echo("<h1 class='aviso'>No se ha podido entregar la práctica</h1><ul>");
        foreach ($errores as $e) {
            echo("<li>" . $e . "</li>");
        }
        echo("</ul>");
    }
    ?>
    <p><a href="subirPractica.php">Subir otra práctica</a> · <a href="consultar.php">Ver mis prácticas</a> · <a href="bienvenida.php">Menú</a></p>
</main>
</body>
</html>
