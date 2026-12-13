<?php
require("validar.php");

$mensaje = "";
$enlace = "";

/* Al pulsar "Enviar" subimos la imagen y guardamos los textos de los botones */
if ($_POST) {
    $boton1 = trim($_POST['boton1']);
    $boton2 = trim($_POST['boton2']);
    $boton3 = trim($_POST['boton3']);
    $boton4 = trim($_POST['boton4']);

    $resultado = validarImagen(isset($_FILES['foto']) ? $_FILES['foto'] : null);
    $mensaje = $resultado["mensaje"];

    if ($resultado["ok"]) {
        /* Montamos la URL para la plantilla: los datos viajan por $_GET.
           urlencode() codifica espacios y tildes para que la URL sea válida. */
        $enlace = "plantilla.php?foto=" . urlencode($resultado["nombre"])
            . "&b1=" . urlencode($boton1) . "&b2=" . urlencode($boton2)
            . "&b3=" . urlencode($boton3) . "&b4=" . urlencode($boton4);
    }
}
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Seleccione fichero para la plantilla</title>
    <style>
        body { font-family: "Times New Roman", serif; margin: 30px; }
        .ok { color: green; } .error { color: #b00; }
        label { display: inline-block; width: 200px; }
    </style>
</head>
<body>
<h1>Seleccione fichero para la plantilla</h1>

<!-- enctype="multipart/form-data" es obligatorio para que llegue $_FILES -->
<form method="post" action="index.php" enctype="multipart/form-data">
    <label>Seleccione fichero para la cabecera</label><input type="file" name="foto" accept=".jpg,.jpeg,.png,.gif"><br>
    <label>Introduce texto para boton1</label><input type="text" name="boton1" value="Inicio"><br>
    <label>Introduce texto para boton2</label><input type="text" name="boton2" value="Discos"><br>
    <label>Introduce texto para boton3</label><input type="text" name="boton3" value="Conciertos"><br>
    <label>Introduce texto para boton4</label><input type="text" name="boton4" value="Contacto"><br>
    <input type="submit" value="Enviar">

    <?php
    if ($enlace != "") {
        /* el botón "Ver plantilla" solo funciona después de enviar correctamente */
        echo("<a href='" . htmlspecialchars($enlace) . "'><input type='button' value='Ver plantilla'></a>");
    } else {
        echo("<input type='button' value='Ver plantilla' disabled title='Primero pulsa Enviar'>");
    }
    ?>
</form>

<?php
if ($mensaje != "") {
    $clase = ($enlace != "") ? "ok" : "error";
    echo("<p class='" . $clase . "'>" . $mensaje . "</p>");
}
?>
</body>
</html>
