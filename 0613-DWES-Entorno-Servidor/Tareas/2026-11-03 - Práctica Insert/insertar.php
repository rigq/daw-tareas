<?php
/*
 * Práctica Insert
 * Formulario "Nuevo contacto". Al pulsar Insertar se guarda el registro en la
 * tabla contactos de lunes26 y se muestra una tabla con todos los registros.
 */
require("conexion.php");

$mensaje = "";
$error = "";
$nombre = "";
$email = "";
$telefono = "";

if ($_POST) {
    $nombre   = trim($_POST['nombre']);
    $email    = trim($_POST['email']);
    $telefono = trim($_POST['telefono']);

    if ($nombre == "" || $email == "" || $telefono == "") {
        $error = "Rellena todos los campos.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = "El email no tiene un formato válido.";
    } else {
        /* mysqli_real_escape_string escapa las comillas para que no rompan la consulta
           (y evita inyección SQL) */
        $n = mysqli_real_escape_string($conexion, $nombre);
        $e = mysqli_real_escape_string($conexion, $email);
        $t = mysqli_real_escape_string($conexion, $telefono);

        $consulta = "INSERT INTO contactos (nombre, email, telefono) VALUES ('$n', '$e', '$t')";
        $resultado = mysqli_query($conexion, $consulta);

        if ($resultado) {
            $mensaje = "Registro insertado correctamente.";
            $nombre = $email = $telefono = "";   /* vaciamos el formulario */
        } else {
            $error = "No se ha podido insertar: " . mysqli_error($conexion);
        }
    }
}
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Nuevo contacto</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<form class="tarjeta" method="post" action="insertar.php">
    <h1>Nuevo contacto</h1>
    <?php
    if ($mensaje != "") {
        echo("<p class='mensaje'>" . $mensaje . "</p>");
    }
    if ($error != "") {
        echo("<p class='mensaje error'>" . htmlspecialchars($error) . "</p>");
    }
    ?>
    <label>Nombre</label>
    <input type="text" name="nombre" placeholder="Ana García" value="<?php echo(htmlspecialchars($nombre)); ?>">
    <label>Email</label>
    <input type="text" name="email" placeholder="ana@correo.com" value="<?php echo(htmlspecialchars($email)); ?>">
    <label>Teléfono</label>
    <input type="text" name="telefono" placeholder="600 123 456" value="<?php echo(htmlspecialchars($telefono)); ?>">
    <input type="submit" value="Insertar">
</form>

<?php
/* Después de insertar, mostramos todos los registros de la tabla */
if ($_POST) {
    $consulta2 = "SELECT id, nombre, email, telefono FROM contactos ORDER BY id";
    $resultado2 = mysqli_query($conexion, $consulta2);

    echo("<div class='tarjeta ancha'><h2>Contactos (" . mysqli_num_rows($resultado2) . ")</h2>");
    echo("<table><tr><th>Id</th><th>Nombre</th><th>Email</th><th>Teléfono</th></tr>");
    while ($fila = mysqli_fetch_row($resultado2)) {
        echo("<tr><td>" . $fila[0] . "</td><td>" . htmlspecialchars($fila[1]) . "</td><td>"
            . htmlspecialchars($fila[2]) . "</td><td>" . htmlspecialchars($fila[3]) . "</td></tr>");
    }
    echo("</table></div>");
}
mysqli_close($conexion);
?>
</body>
</html>
