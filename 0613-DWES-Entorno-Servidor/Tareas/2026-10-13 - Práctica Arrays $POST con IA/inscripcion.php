<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Inscripción y estadísticas</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div class="ficha">
<?php
/*
 * MEJORA ELEGIDA: Calcular estadísticas de cursos.
 * Partimos de la aplicación de la práctica $POST II y, con el alumno nuevo
 * más los alumnos ya inscritos, calculamos:
 *   - alumnos por curso (y porcentaje)
 *   - alumnos por modalidad
 *   - edad media, mínima y máxima por curso
 *   - el curso más demandado
 *   - el conocimiento previo más frecuente
 */

/* ---------- Funciones propias de estadísticas ---------- */

/* Cuenta cuántos alumnos hay de cada valor de un campo (curso, modalidad...) */
function contarPorCampo($alumnos, $campo)
{
    $contador = array();
    foreach ($alumnos as $a) {
        $valor = $a[$campo];
        if (isset($contador[$valor])) {
            $contador[$valor] = $contador[$valor] + 1;
        } else {
            $contador[$valor] = 1;
        }
    }
    arsort($contador);   /* de más a menos alumnos, manteniendo la clave */
    return $contador;
}

/* Devuelve las edades de los alumnos de un curso */
function edadesDelCurso($alumnos, $curso)
{
    $edades = array();
    foreach ($alumnos as $a) {
        if ($a["curso"] == $curso) {
            array_push($edades, $a["edad"]);
        }
    }
    return $edades;
}

/* Cuenta los conocimientos previos de todos los alumnos */
function contarConocimientos($alumnos)
{
    $todos = array();
    foreach ($alumnos as $a) {
        foreach ($a["conocimientos"] as $c) {
            array_push($todos, $c);
        }
    }
    $contador = array_count_values($todos);
    arsort($contador);
    return $contador;
}

/* ---------- Alumnos ya inscritos (datos de partida) ---------- */
$alumnos = array(
    array("nombre" => "Sara", "apellidos" => "Ruiz", "edad" => 19, "curso" => "Python", "modalidad" => "Online",
          "conocimientos" => array("Programación", "Git"), "fecha" => "01/10/2026 09:12"),
    array("nombre" => "Marcos", "apellidos" => "Pérez", "edad" => 34, "curso" => "Java", "modalidad" => "Presencial",
          "conocimientos" => array("HTML/CSS", "Linux"), "fecha" => "02/10/2026 17:40"),
    array("nombre" => "Elena", "apellidos" => "Soto", "edad" => 27, "curso" => "PHP", "modalidad" => "Online",
          "conocimientos" => array("HTML/CSS", "Bases de datos", "Git"), "fecha" => "03/10/2026 11:05"),
    array("nombre" => "Iván", "apellidos" => "Mora", "edad" => 45, "curso" => "PHP", "modalidad" => "Presencial",
          "conocimientos" => array("Programación", "Bases de datos"), "fecha" => "05/10/2026 19:30"),
    array("nombre" => "Nuria", "apellidos" => "Gil", "edad" => 22, "curso" => "JavaScript", "modalidad" => "Online",
          "conocimientos" => array("HTML/CSS", "Git"), "fecha" => "06/10/2026 10:00")
);

if ($_POST) {
    /* ---------- Recogida y validación (igual que en $POST II) ---------- */
    $alumno = array(
        "nombre"        => trim($_POST['nombre']),
        "apellidos"     => trim($_POST['apellidos']),
        "edad"          => (int)$_POST['edad'],
        "email"         => trim($_POST['email']),
        "curso"         => isset($_POST['curso']) ? $_POST['curso'] : "",
        "modalidad"     => isset($_POST['modalidad']) ? $_POST['modalidad'] : "",
        "conocimientos" => isset($_POST['conocimientos']) ? array_unique($_POST['conocimientos']) : array(),
        "horarios"      => isset($_POST['horarios']) ? array_unique($_POST['horarios']) : array(),
        "fecha"         => date("d/m/Y H:i")
    );

    $errores = array();
    if ($alumno["nombre"] == "" || $alumno["apellidos"] == "") {
        array_push($errores, "El nombre y los apellidos no pueden estar vacíos.");
    }
    if ($alumno["edad"] < 16 || $alumno["edad"] > 65) {
        array_push($errores, "La edad debe estar entre 16 y 65 años.");
    }
    if (!filter_var($alumno["email"], FILTER_VALIDATE_EMAIL)) {
        array_push($errores, "El email no tiene un formato válido.");
    }
    if (!in_array($alumno["curso"], array("PHP", "Java", "Python", "JavaScript"))) {
        array_push($errores, "Curso no válido.");
    }
    if (!in_array($alumno["modalidad"], array("Presencial", "Online"))) {
        array_push($errores, "Modalidad no válida.");
    }
    if (count($alumno["conocimientos"]) < 2) {
        array_push($errores, "Debes seleccionar al menos dos conocimientos.");
    }
    if (count($alumno["horarios"]) < 1) {
        array_push($errores, "Debes seleccionar al menos un horario.");
    }

    if (count($errores) > 0) {
        echo("<h2 class='error'>No se ha podido inscribir</h2><ul>");
        foreach ($errores as $e) {
            echo("<li class='error'>" . $e . "</li>");
        }
        echo("</ul>");
    } else {
        array_push($alumnos, $alumno);
        echo("<h2 class='ok'>Inscripción correcta</h2>");
        echo("<p>" . htmlspecialchars($alumno["nombre"] . " " . $alumno["apellidos"]) . " se ha inscrito en <b>"
            . $alumno["curso"] . "</b> (" . $alumno["modalidad"] . ") el " . $alumno["fecha"] . ".</p>");
    }
}

/* ---------- ESTADÍSTICAS ---------- */
$total = count($alumnos);
$porCurso = contarPorCampo($alumnos, "curso");
$porModalidad = contarPorCampo($alumnos, "modalidad");

echo("<h2>Estadísticas de cursos</h2>");
echo("<p>Total de alumnos inscritos: <b>" . $total . "</b></p>");

echo("<table><tr><th>Curso</th><th>Alumnos</th><th>%</th><th>Edad media</th><th>Mín.</th><th>Máx.</th></tr>");
foreach ($porCurso as $curso => $num) {
    $edades = edadesDelCurso($alumnos, $curso);
    $media = array_sum($edades) / count($edades);
    echo("<tr><td>" . $curso . "</td><td>" . $num . "</td><td>" . round($num * 100 / $total, 1) . " %</td><td>"
        . round($media, 1) . "</td><td>" . min($edades) . "</td><td>" . max($edades) . "</td></tr>");
}
echo("</table>");

/* el primer elemento tras arsort() es el más demandado (puede haber empate) */
$maximo = max($porCurso);
$masDemandados = array_keys($porCurso, $maximo);
echo("<p>Curso más demandado: <b>" . implode(" y ", $masDemandados) . "</b> (" . $maximo . " alumnos)</p>");

echo("<h3>Por modalidad</h3><ul>");
foreach ($porModalidad as $modalidad => $num) {
    echo("<li>" . $modalidad . ": " . $num . " alumno(s)</li>");
}
echo("</ul>");

echo("<h3>Conocimientos previos más frecuentes</h3><ul>");
foreach (contarConocimientos($alumnos) as $conocimiento => $num) {
    echo("<li>" . htmlspecialchars($conocimiento) . ": " . $num . "</li>");
}
echo("</ul>");

echo("<h3>Listado</h3><table><tr><th>Alumno</th><th>Edad</th><th>Curso</th><th>Fecha de inscripción</th></tr>");
foreach ($alumnos as $a) {
    echo("<tr><td>" . htmlspecialchars($a["nombre"] . " " . $a["apellidos"]) . "</td><td>" . $a["edad"]
        . "</td><td>" . $a["curso"] . "</td><td>" . $a["fecha"] . "</td></tr>");
}
echo("</table>");
?>
<p><a href="formulario.html">Nueva inscripción</a></p>
</div>
</body>
</html>
