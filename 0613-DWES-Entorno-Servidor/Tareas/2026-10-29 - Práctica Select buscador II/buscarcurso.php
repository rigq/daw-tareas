<?php
/*
 * Práctica Buscador Select II · buscarcurso.php
 * Búsqueda con dos campos (curso y profesor) y tres opciones de búsqueda.
 * El resultado aparece en la parte inferior a modo de tabla.
 *   - Todos los cursos                      -> SELECT sobre curso
 *   - Todos los cursos y sus profesores     -> INNER JOIN curso + profesores
 *   - Buscar un curso y mostrar su profesor -> JOIN + WHERE con los dos campos
 */
require("conexion.php");

$curso = "";
$profesor = "";
$opcion = "buscar";

if ($_POST) {
    $curso    = trim($_POST['curso']);
    $profesor = trim($_POST['profesor']);
    if (isset($_POST['opcion'])) {
        $opcion = $_POST['opcion'];
    }
}

/* pinta el resultado de una consulta en una tabla con las cabeceras indicadas */
function pintarTabla($resultado, $cabeceras)
{
    if (mysqli_num_rows($resultado) == 0) {
        echo("<p class='aviso'>No se ha encontrado ningún curso con esos datos.</p>");
        return;
    }
    echo("<table><tr>");
    foreach ($cabeceras as $c) {
        echo("<th>" . $c . "</th>");
    }
    echo("</tr>");
    while ($fila = mysqli_fetch_row($resultado)) {
        echo("<tr>");
        foreach ($fila as $dato) {
            echo("<td>" . htmlspecialchars($dato) . "</td>");
        }
        echo("</tr>");
    }
    echo("</table>");
    echo("<p class='total'>" . mysqli_num_rows($resultado) . " resultado(s)</p>");
}
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Búsqueda de cursos</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div class="panel">
    <div class="titulo">Búsqueda de cursos</div>
    <form method="post" action="buscarcurso.php">
        <label for="curso">Curso:</label>
        <div class="campo">
            <input type="text" id="curso" name="curso" value="<?php echo(htmlspecialchars($curso)); ?>">
            <button type="submit" class="lupa" title="Buscar">&#128269;</button>
        </div>

        <label for="profesor">Profesor:</label>
        <div class="campo">
            <input type="text" id="profesor" name="profesor" value="<?php echo(htmlspecialchars($profesor)); ?>">
            <button type="submit" class="lupa" title="Buscar">&#128269;</button>
        </div>

        <p class="etiqueta">Opciones de búsqueda:</p>
        <label class="radio"><input type="radio" name="opcion" value="todos" <?php if ($opcion == "todos") { echo("checked"); } ?>> Todos los cursos</label>
        <label class="radio"><input type="radio" name="opcion" value="todosprof" <?php if ($opcion == "todosprof") { echo("checked"); } ?>> Todos los cursos y sus profesores</label>
        <label class="radio"><input type="radio" name="opcion" value="buscar" <?php if ($opcion == "buscar") { echo("checked"); } ?>> Buscar un curso y mostrar su profesor</label>

        <div class="botones">
            <input type="submit" class="principal" value="Buscar">
            <a class="secundario" href="buscarcurso.php">Limpiar</a>
        </div>
    </form>
</div>

<?php
if ($_POST) {
    echo("<div class='panel resultado'>");

    if ($opcion == "todos") {
        echo("<h2>Todos los cursos</h2>");
        $consulta = "SELECT codigocurso, nombre, horas, codigoprofesor FROM curso ORDER BY codigocurso";
        $resultado = mysqli_query($conexion, $consulta);
        pintarTabla($resultado, array("Código", "Curso", "Horas", "Cód. profesor"));

    } elseif ($opcion == "todosprof") {
        echo("<h2>Todos los cursos y sus profesores</h2>");
        $consulta = "SELECT c.codigocurso, c.nombre, c.horas, CONCAT(p.nombre, ' ', p.apellidos), p.telefono
                     FROM curso c INNER JOIN profesores p ON c.codigoprofesor = p.codprofesor
                     ORDER BY c.codigocurso";
        $resultado = mysqli_query($conexion, $consulta);
        pintarTabla($resultado, array("Código", "Curso", "Horas", "Profesor", "Teléfono"));

    } else {
        echo("<h2>Buscar un curso y mostrar su profesor</h2>");
        if ($curso == "" && $profesor == "") {
            echo("<p class='aviso'>Escribe el curso, el profesor o los dos.</p>");
        } else {
            /* búsqueda con los dos campos: si uno está vacío, LIKE '%%' lo deja pasar todo */
            $c = mysqli_real_escape_string($conexion, $curso);
            $p = mysqli_real_escape_string($conexion, $profesor);
            $consulta = "SELECT c.codigocurso, c.nombre, c.horas, CONCAT(p.nombre, ' ', p.apellidos), p.dni, p.telefono
                         FROM curso c INNER JOIN profesores p ON c.codigoprofesor = p.codprofesor
                         WHERE c.nombre LIKE '%$c%'
                           AND CONCAT(p.nombre, ' ', p.apellidos) LIKE '%$p%'
                         ORDER BY c.nombre";
            $resultado = mysqli_query($conexion, $consulta);
            pintarTabla($resultado, array("Código", "Curso", "Horas", "Profesor", "DNI", "Teléfono"));
        }
    }
    echo("</div>");
}
mysqli_close($conexion);
?>
</body>
</html>
