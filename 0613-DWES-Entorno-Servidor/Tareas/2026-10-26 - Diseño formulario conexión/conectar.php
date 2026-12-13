<?php
/*
 * conectar.php
 * Recibe los datos del formulario por $_POST e intenta conectar con MySQL.
 * Muestra "Bienvenido <usuario>" y si la conexión se ha establecido o no.
 */

/* Desde PHP 8.1, si mysqli falla lanza un error fatal. Con esta línea volvemos al
   comportamiento clásico: mysqli_connect devuelve false y podemos usar un if. */
mysqli_report(MYSQLI_REPORT_OFF);

if (!$_POST) {
    header("Location: login.php");
    exit;
}

$servidor = trim($_POST['servidor']);
$usuario  = trim($_POST['usuario']);
$password = $_POST['password'];
$bd       = trim($_POST['bd']);

/* lanzamos la conexión */
/* la @ oculta el aviso de PHP: el error lo mostramos nosotros con mysqli_connect_error() */
$conexion = @mysqli_connect($servidor, $usuario, $password, $bd);
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Resultado de la conexión</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div class="tarjeta">
    <h1>Bienvenido <?php echo(htmlspecialchars($usuario)); ?></h1>
    <?php
    if ($conexion) {
        echo("<p class='ok'>La conexión se ha establecido correctamente.</p>");
        echo("<ul>");
        echo("<li>Servidor: " . htmlspecialchars($servidor) . "</li>");
        echo("<li>Base de datos: " . htmlspecialchars($bd) . "</li>");
        echo("<li>Versión de MySQL/MariaDB: " . mysqli_get_server_info($conexion) . "</li>");
        echo("</ul>");
        mysqli_close($conexion);
    } else {
        echo("<p class='error'>La conexión NO se ha podido establecer.</p>");
        echo("<p>Motivo: " . htmlspecialchars(mysqli_connect_error()) . "</p>");
    }
    ?>
    <p><a href="login.php">Volver</a></p>
</div>
</body>
</html>
