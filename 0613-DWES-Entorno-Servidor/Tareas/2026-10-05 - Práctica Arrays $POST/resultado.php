<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Resultado</title>
    <style>
        body { font-family: "Times New Roman", serif; font-size: 18px; margin: 30px; }
        .ok { color: green; font-weight: bold; }
        .no { color: red; font-weight: bold; }
    </style>
</head>
<body>
<?php
if ($_POST) {
    /* recogemos los datos del array $_POST (cada celda es el name del control) */
    $nombre    = htmlspecialchars($_POST['nombre']);
    $apellidos = htmlspecialchars($_POST['apellidos']);
    $edad      = htmlspecialchars($_POST['edad']);
    $domicilio = htmlspecialchars($_POST['domicilio']);
    $salario   = $_POST['salario'];

    /* si no se marca ningún radio button, la celda no existe */
    if (isset($_POST['desempeno'])) {
        $desempeno = $_POST['desempeno'];
    } else {
        $desempeno = "";
    }

    /* textos para mostrar */
    $textoSalario = array(
        "muybajo"   => "menos de $500",
        "menos1000" => "menos de $1000",
        "mas1000"   => "entre $1000 y $3000",
        "extremo"   => "más de $3000"
    );

    /* reglas:
       - menos de 1000 + regular   -> seleccionado
       - más de 1000   + excelente -> seleccionado
       - sueldo muy bajo, extremo, desempeño pésimo o cualquier otra combinación -> no seleccionado */
    if ($salario == "menos1000" && $desempeno == "regular") {
        $resultado = "<span class='ok'>ERES EL CANDIDATO ELEGIDO.</span>";
    } elseif ($salario == "mas1000" && $desempeno == "excelente") {
        $resultado = "<span class='ok'>ERES EL CANDIDATO ELEGIDO.</span>";
    } else {
        $resultado = "<span class='no'>NO HAS SIDO SELECCIONADO.</span>";
        if ($salario == "muybajo") {
            $resultado = $resultado . " No aceptamos curriculums con un sueldo muy bajo.";
        } elseif ($salario == "extremo") {
            $resultado = $resultado . " No aceptamos curriculums con un sueldo extremo.";
        } elseif ($desempeno == "pesimo") {
            $resultado = $resultado . " No aceptamos candidatos que se consideran pésimos.";
        } elseif ($desempeno == "") {
            $resultado = $resultado . " No has indicado tu desempeño.";
        }
    }

    echo("<p>Sr(a) <b>" . $nombre . " " . $apellidos . "</b> en base a su edad (<b>" . $edad . "</b>) y sus aspiraciones<br>");
    echo("económicas (<b>" . $textoSalario[$salario] . "</b>) y su auto estimación (<b>" . $desempeno . "</b>) hemos determinado que:</p>");
    echo("<p>" . $resultado . "</p>");
    echo("<p>Domicilio de contacto: " . nl2br($domicilio) . "</p>");
} else {
    echo("<p>No se han recibido datos. Rellena primero el <a href='formulario.htm'>formulario</a>.</p>");
}
?>
<p><a href="formulario.htm">Volver al formulario</a></p>
</body>
</html>
