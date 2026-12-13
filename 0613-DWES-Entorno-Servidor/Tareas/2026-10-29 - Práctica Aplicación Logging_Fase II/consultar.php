<?php
/*
 * 6. consultar.php · Listado de prácticas del usuario
 * Lee los archivos de la carpeta practicas/<usuario>/ y los muestra en una tabla.
 * El buscador por título usa el array del sistema $_GET (el texto viaja en la URL).
 */
require("seguridad.php");
require("usuarios.php");

$buscar = isset($_GET['buscar']) ? trim($_GET['buscar']) : "";
$carpeta = CARPETA_PRACTICAS . $usuario . "/";

$practicas = array();
if (is_dir($carpeta)) {
    $archivos = scandir($carpeta);
    foreach ($archivos as $archivo) {
        if ($archivo == "." || $archivo == "..") {
            continue;
        }
        /* el título es el nombre del archivo sin extensión y con espacios */
        $titulo = str_replace("_", " ", pathinfo($archivo, PATHINFO_FILENAME));

        /* si hay búsqueda, solo los títulos que contienen el texto (sin distinguir mayúsculas) */
        if ($buscar != "" && stripos($titulo, $buscar) === false) {
            continue;
        }
        array_push($practicas, array(
            "titulo"  => $titulo,
            "fecha"   => date("d/m/Y", filemtime($carpeta . $archivo)),
            "archivo" => $archivo
        ));
    }
}
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mis prácticas</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<?php include("cabecera.php"); ?>
<main class="pagina">
    <h1>Mis prácticas</h1>

    <form class="buscador" method="get" action="consultar.php">
        <input type="text" name="buscar" placeholder="Buscar por título..." value="<?php echo(htmlspecialchars($buscar)); ?>">
        <input class="boton" type="submit" value="Buscar">
    </form>

    <?php
    if (count($practicas) == 0) {
        if ($buscar != "") {
            echo("<p>No hay prácticas que contengan «" . htmlspecialchars($buscar) . "».</p>");
        } else {
            echo("<p>No has realizado entregas todavía.</p>");
        }
    } else {
        echo("<table class='tabla'><tr><th>Título</th><th>Fecha subida</th><th>Archivo</th><th>Acciones</th></tr>");
        foreach ($practicas as $p) {
            $ruta = "practicas/" . rawurlencode($usuario) . "/" . rawurlencode($p["archivo"]);
            echo("<tr><td>" . htmlspecialchars($p["titulo"]) . "</td><td>" . $p["fecha"] . "</td><td>"
                . htmlspecialchars($p["archivo"]) . "</td><td><a class='boton peq' href='" . $ruta . "' target='_blank'>Ver</a></td></tr>");
        }
        echo("</table>");
        echo("<p>" . count($practicas) . " práctica(s).</p>");
    }
    ?>
    <p><a href="bienvenida.php">&laquo; Volver al menú</a></p>
</main>
</body>
</html>
