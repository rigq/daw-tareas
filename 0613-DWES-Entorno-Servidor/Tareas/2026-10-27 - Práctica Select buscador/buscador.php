<?php
/*
 * Práctica Buscador php
 * Formulario para buscar profesores. Al pulsar Buscar aparece una tabla con los
 * registros que cumplen la condición (búsqueda parcial con LIKE).
 */
require("conexion.php");

/* campos por los que se puede buscar: lista cerrada para no meter cualquier cosa en la SQL */
$campos = array(
    "nombre"      => "Nombre",
    "apellidos"   => "Apellidos",
    "dni"         => "DNI",
    "telefono"    => "Teléfono",
    "codprofesor" => "Código"
);

$campo = "nombre";
$texto = "";
if ($_POST) {
    $texto = trim($_POST['texto']);
    if (isset($campos[$_POST['campo']])) {
        $campo = $_POST['campo'];
    }
}
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Buscador de profesores</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div class="caja">
    <h1>Buscador de profesores</h1>
    <form method="post" action="buscador.php">
        Buscar por
        <select name="campo">
            <?php
            foreach ($campos as $valor => $etiqueta) {
                $sel = ($valor == $campo) ? "selected" : "";
                echo("<option value='" . $valor . "' " . $sel . ">" . $etiqueta . "</option>");
            }
            ?>
        </select>
        <input type="text" name="texto" value="<?php echo(htmlspecialchars($texto)); ?>" placeholder="Escribe parte del texto (vacío = todos)">
        <input type="submit" value="Buscar">
    </form>

<?php
if ($_POST) {
    /* %texto% busca el texto en cualquier parte del campo */
    $t = mysqli_real_escape_string($conexion, $texto);
    $consulta = "SELECT codprofesor, nombre, apellidos, dni, telefono FROM profesores
                 WHERE $campo LIKE '%$t%' ORDER BY apellidos, nombre";
    $resultado = mysqli_query($conexion, $consulta);

    if (!$resultado) {
        echo("<p class='error'>La consulta ha fallado: " . mysqli_error($conexion) . "</p>");
    } elseif (mysqli_num_rows($resultado) == 0) {
        echo("<p class='error'>No hay profesores que cumplan esa condición.</p>");
    } else {
        echo("<p>" . mysqli_num_rows($resultado) . " registro(s) encontrado(s).</p>");
        echo("<table><tr><th>Código</th><th>Nombre</th><th>Apellidos</th><th>DNI</th><th>Teléfono</th></tr>");
        while ($fila = mysqli_fetch_row($resultado)) {
            echo("<tr>");
            foreach ($fila as $dato) {
                echo("<td>" . htmlspecialchars($dato) . "</td>");
            }
            echo("</tr>");
        }
        echo("</table>");
    }
}
mysqli_close($conexion);
?>
</div>
</body>
</html>
