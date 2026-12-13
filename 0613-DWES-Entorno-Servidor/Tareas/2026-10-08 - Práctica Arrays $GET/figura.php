<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Figura elegida</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 30px; text-align: center; }
        nav a { margin: 0 10px; }
        .url { color: #666; font-family: Consolas, monospace; }
    </style>
</head>
<body>
<?php
/* Leemos los parámetros que llegan por la URL en el array $_GET.
   Si no llegan o no son válidos, usamos valores por defecto. */
$figura = isset($_GET['figura']) ? (int)$_GET['figura'] : 0;
$tamano = isset($_GET['tamano']) ? (int)$_GET['tamano'] : 250;

/* solo aceptamos las figuras que existen (1 a 5) y los tamaños previstos */
if ($figura < 1 || $figura > 5) {
    echo("<h1>La figura solicitada no existe</h1>");
    echo("<p><a href='index.php'>Volver a la galería</a></p>");
} else {
    if (!in_array($tamano, array(150, 250, 400))) {
        $tamano = 250;
    }
    echo("<h1>Has elegido la figura " . $figura . "</h1>");
    echo("<img src='figura" . $figura . ".jpg' width='" . $tamano . "' height='" . $tamano . "' alt='Figura " . $figura . "'>");
    echo("<p class='url'>\$_GET['figura'] = " . $figura . " · \$_GET['tamano'] = " . $tamano . "</p>");

    /* navegación anterior / siguiente pasando de nuevo los datos por la URL */
    $anterior = $figura - 1;
    $siguiente = $figura + 1;
    if ($anterior < 1) {
        $anterior = 5;
    }
    if ($siguiente > 5) {
        $siguiente = 1;
    }
    echo("<nav>");
    echo("<a href='figura.php?figura=" . $anterior . "&tamano=" . $tamano . "'>&laquo; Anterior</a>");
    echo("<a href='index.php'>Galería</a>");
    echo("<a href='figura.php?figura=" . $siguiente . "&tamano=" . $tamano . "'>Siguiente &raquo;</a>");
    echo("</nav>");
}
?>
</body>
</html>
