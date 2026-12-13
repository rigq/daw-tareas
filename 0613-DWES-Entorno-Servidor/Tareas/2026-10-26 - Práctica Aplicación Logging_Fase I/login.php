<?php
/*
 * 1. login.php · Formulario de acceso
 * Si existe la cookie "recordarNombre", el usuario aparece ya escrito en la caja.
 */
$recordado = isset($_COOKIE['recordarNombre']) ? $_COOKIE['recordarNombre'] : "";

$mensajes = array(
    "datos"  => "Usuario o contraseña incorrectos.",
    "vacio"  => "Escribe el usuario y la contraseña.",
    "sesion" => "Tienes que iniciar sesión para entrar.",
    "salir"  => "Has cerrado la sesión."
);
$error = "";
if (isset($_GET['error']) && isset($mensajes[$_GET['error']])) {
    $error = $mensajes[$_GET['error']];
}
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Acceso al sistema</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body class="centrado">
<form class="tarjeta" method="post" action="validar.php">
    <h1>Acceso al sistema</h1>
    <p class="sub">Introduce tus credenciales para continuar</p>

    <?php
    if ($error != "") {
        echo("<p class='aviso'>" . $error . "</p>");
    }
    if ($recordado != "") {
        echo("<p class='ok'>¡Hola de nuevo, " . htmlspecialchars(ucfirst($recordado)) . "!</p>");
    }
    ?>

    <input type="text" name="usuario" placeholder="Usuario" value="<?php echo(htmlspecialchars($recordado)); ?>">
    <input type="password" name="password" placeholder="Contraseña">
    <label class="check">
        <input type="checkbox" name="recordar" value="si" <?php if ($recordado != "") { echo("checked"); } ?>>
        Recordar mi nombre durante 7 días
    </label>
    <input class="boton" type="submit" value="Iniciar sesión">
</form>
</body>
</html>
