<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Ficha del alumno</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div class="ficha">
<?php
if (!$_POST) {
    echo("<p>No se han recibido datos. <a href='formulario.html'>Ir al formulario</a></p>");
} else {

    /* ---------- 2. Recibimos los datos de $_POST ---------- */
    $nombre    = trim($_POST['nombre']);
    $apellidos = trim($_POST['apellidos']);
    $edad      = (int)$_POST['edad'];
    $email     = trim($_POST['email']);
    $curso     = isset($_POST['curso']) ? $_POST['curso'] : "";
    $modalidad = isset($_POST['modalidad']) ? $_POST['modalidad'] : "";
    /* si no se marca ningún checkbox, la celda no existe: usamos un array vacío */
    $conocimientos = isset($_POST['conocimientos']) ? $_POST['conocimientos'] : array();
    $horarios      = isset($_POST['horarios']) ? $_POST['horarios'] : array();

    /* ---------- 3. Array asociativo del alumno ---------- */
    $alumno = array(
        "nombre"        => $nombre,
        "apellidos"     => $apellidos,
        "edad"          => $edad,
        "email"         => $email,
        "curso"         => $curso,
        "modalidad"     => $modalidad,
        "conocimientos" => $conocimientos,
        "horarios"      => $horarios
    );

    /* ---------- 4. Validaciones ---------- */
    $cursosValidos      = array("PHP", "Java", "Python", "JavaScript");
    $modalidadesValidas = array("Presencial", "Online");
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
    if (!in_array($alumno["curso"], $cursosValidos)) {
        array_push($errores, "El curso debe ser PHP, Java, Python o JavaScript.");
    }
    if (!in_array($alumno["modalidad"], $modalidadesValidas)) {
        array_push($errores, "La modalidad debe ser Presencial u Online.");
    }
    if (count($alumno["conocimientos"]) < 2) {
        array_push($errores, "Debes seleccionar al menos dos conocimientos.");
    }
    if (count($alumno["horarios"]) < 1) {
        array_push($errores, "Debes seleccionar al menos un horario.");
    }

    if (count($errores) > 0) {
        echo("<h2 class='error'>Hay " . count($errores) . " error(es) en el formulario</h2><ul>");
        foreach ($errores as $error) {
            echo("<li class='error'>" . $error . "</li>");
        }
        echo("</ul><p><a href='javascript:history.back()'>Volver y corregir</a></p>");
    } else {

        /* ---------- 7. Detectar información repetida ----------
           array_unique() quita los valores repetidos. Si el array cambia de tamaño
           es que había datos repetidos (por ejemplo, si alguien manipula el formulario
           y envía dos veces "Git"). */
        $sinRepetir = array_unique($alumno["conocimientos"]);
        if (count($sinRepetir) < count($alumno["conocimientos"])) {
            echo("<p class='error'>Se han detectado conocimientos repetidos y se han eliminado.</p>");
            $alumno["conocimientos"] = $sinRepetir;
        }
        $alumno["horarios"] = array_unique($alumno["horarios"]);

        /* ---------- 9. Ordenar los datos ----------
           sort() ordena alfabéticamente y reinicia los índices */
        sort($alumno["conocimientos"]);

        /* ---------- 6. Ficha del alumno ---------- */
        echo("<pre>");
        echo("================================\n");
        echo("       DATOS DEL ALUMNO\n");
        echo("================================\n\n");
        echo("Nombre: " . htmlspecialchars($alumno["nombre"] . " " . $alumno["apellidos"]) . "\n");
        echo("Edad: " . $alumno["edad"] . "\n");
        echo("Email: " . htmlspecialchars($alumno["email"]) . "\n\n");
        echo("Curso: " . $alumno["curso"] . "\n");
        echo("Modalidad: " . $alumno["modalidad"] . "\n\n");
        echo("Conocimientos:\n");
        foreach ($alumno["conocimientos"] as $c) {
            echo("- " . htmlspecialchars($c) . "\n");
        }
        echo("Horarios:\n");
        foreach ($alumno["horarios"] as $h) {
            echo("- " . htmlspecialchars($h) . "\n");
        }
        echo("</pre>");

        echo("<p>Resumen en una línea con implode(): <b>"
            . htmlspecialchars(implode(", ", $alumno["conocimientos"])) . "</b> | horarios: <b>"
            . htmlspecialchars(implode(" / ", $alumno["horarios"])) . "</b></p>");
        echo("<p>Número de conocimientos (count): <b>" . count($alumno["conocimientos"]) . "</b></p>");

        /* ---------- 8. Buscar conocimientos con array_search() ----------
           devuelve la posición del valor o false si no está (comparamos con === ) */
        echo("<h3>Búsqueda de conocimientos</h3><ul>");
        $buscados = array("Programación", "Bases de datos", "Git", "Linux");
        foreach ($buscados as $buscado) {
            $pos = array_search($buscado, $alumno["conocimientos"]);
            if ($pos === false) {
                echo("<li>" . $buscado . ": <span class='error'>no lo tiene</span></li>");
            } else {
                echo("<li>" . $buscado . ": <span class='ok'>sí (posición " . $pos . ")</span></li>");
            }
        }
        echo("</ul>");

        /* ---------- 10. Almacenar tres registros ----------
           Array multidimensional: cada posición es un alumno (array asociativo).
           Dos registros de ejemplo + el alumno que acaba de inscribirse. */
        $alumnos = array(
            array("nombre" => "Sara", "apellidos" => "Ruiz", "edad" => 19, "email" => "sara@email.com",
                  "curso" => "Python", "modalidad" => "Online",
                  "conocimientos" => array("Programación", "Bases de datos", "Git"), "horarios" => array("Tarde", "Noche")),
            array("nombre" => "Marcos", "apellidos" => "Pérez", "edad" => 34, "email" => "marcos@email.com",
                  "curso" => "Java", "modalidad" => "Presencial",
                  "conocimientos" => array("HTML/CSS", "Linux"), "horarios" => array("Mañana"))
        );
        array_push($alumnos, $alumno);

        echo("<h3>Registros almacenados (" . count($alumnos) . ")</h3>");
        echo("<table><tr><th>#</th><th>Alumno</th><th>Edad</th><th>Curso</th><th>Modalidad</th><th>Conocimientos</th></tr>");
        $edades = array();
        $cursos = array();
        foreach ($alumnos as $i => $a) {
            array_push($edades, $a["edad"]);
            array_push($cursos, $a["curso"]);
            echo("<tr><td>" . ($i + 1) . "</td><td>" . htmlspecialchars($a["nombre"] . " " . $a["apellidos"]) . "</td><td>"
                . $a["edad"] . "</td><td>" . $a["curso"] . "</td><td>" . $a["modalidad"] . "</td><td>"
                . htmlspecialchars(implode(", ", $a["conocimientos"])) . "</td></tr>");
        }
        echo("</table>");

        /* array_sum() para la media de edad; array_unique() para los cursos distintos */
        $media = array_sum($edades) / count($edades);
        echo("<p>Edad media de los inscritos (array_sum / count): <b>" . round($media, 1) . "</b> años</p>");
        $cursosDistintos = array_unique($cursos);
        sort($cursosDistintos);
        echo("<p>Cursos con alumnos (array_unique + sort): <b>" . implode(", ", $cursosDistintos) . "</b></p>");
    }
}
?>
<p><a href="formulario.html">Nueva inscripción</a></p>
</div>
</body>
</html>
