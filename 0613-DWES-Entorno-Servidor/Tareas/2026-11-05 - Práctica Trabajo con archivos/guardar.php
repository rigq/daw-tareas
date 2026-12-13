<?php
/*
 * guardar.php
 * Escribe en el archivo elegido (usuario, fecha y texto) y después lo lee
 * línea a línea para mostrar su contenido ya modificado.
 */
require("config.php");

if (!$_POST) {
    header("Location: formulario.php");
    exit;
}

$archivo = $_POST['archivo'];
$usuario = trim($_POST['usuario']);
$texto   = trim($_POST['texto']);
$modo    = ($_POST['modo'] == "w") ? "w" : "a";   /* a = añadir, w = sobrescribir */

/* solo dejamos escribir en los tres archivos de la lista (nada de rutas inventadas) */
if (!in_array($archivo, $archivos)) {
    die("Archivo no válido. <a href='formulario.php'>Volver</a>");
}
if ($usuario == "" || $texto == "") {
    die("El usuario y el texto son obligatorios. <a href='formulario.php'>Volver</a>");
}

$ruta = CARPETA . $archivo;

/* 1. Abrimos y escribimos */
$f = fopen($ruta, $modo);
if ($modo == "w") {
    fwrite($f, "BALANCE DE " . strtoupper(pathinfo($archivo, PATHINFO_FILENAME)) . PHP_EOL);
    fwrite($f, "=============================" . PHP_EOL);
}
fwrite($f, PHP_EOL . "[" . date("d/m/Y H:i") . "] Modificado por: " . $usuario . PHP_EOL);
fwrite($f, $texto . PHP_EOL);
fclose($f);

/* 2. Volvemos a abrir en modo lectura y recorremos el archivo con fgets */
$lineas = array();
$f = fopen($ruta, "r");
while (($linea = fgets($f)) !== false) {
    array_push($lineas, rtrim($linea, "\r\n"));
}
fclose($f);
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title><?php echo($archivo); ?></title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div class="caja">
    <h1><?php echo($archivo); ?></h1>
    <p class="ok">Archivo modificado por <b><?php echo(htmlspecialchars($usuario)); ?></b>
        (<?php echo($modo == "a" ? "texto añadido al final" : "archivo sobrescrito"); ?>).</p>
    <p class="info">Ruta: <?php echo($ruta); ?> · <?php echo(count($lineas)); ?> líneas · <?php echo(filesize($ruta)); ?> bytes</p>
    <pre><?php
    foreach ($lineas as $l) {
        echo(htmlspecialchars($l) . "\n");
    }
    ?></pre>
    <p><a href="formulario.php">Volver al formulario</a></p>
</div>
</body>
</html>
