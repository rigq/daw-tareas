<?php
/*
 * 2. validar.php · Comprueba las credenciales y gestiona la redirección
 * - Si son correctas: crea la sesión, gestiona la cookie "Recordar mi nombre"
 *   y redirige a bienvenida.php.
 * - Si no: vuelve a login.php con un código de error en la URL ($_GET).
 */
require("usuarios.php");
session_start();

if (!$_POST) {
    header("Location: login.php");
    exit;
}

$usuario  = strtolower(trim($_POST['usuario']));
$password = $_POST['password'];

if ($usuario == "" || $password == "") {
    header("Location: login.php?error=vacio");
    exit;
}

if (isset($usuarios[$usuario]) && $usuarios[$usuario]["password"] == $password) {

    /* Cookie "Recordar mi nombre": se crea aquí, en validar.php, durante 7 días.
       Si no se marca la casilla, la borramos (caducidad en el pasado). */
    if (isset($_POST['recordar'])) {
        setcookie("recordarNombre", $usuario, time() + SIETE_DIAS);
    } else {
        setcookie("recordarNombre", "", time() - 3600);
    }

    /* Sesión: guardamos los datos del usuario en el servidor */
    session_regenerate_id(true);
    $_SESSION['usuario']   = $usuario;
    $_SESSION['nombre']    = $usuarios[$usuario]["nombre"];
    $_SESSION['apellidos'] = $usuarios[$usuario]["apellidos"];
    $_SESSION['curso']     = $usuarios[$usuario]["curso"];
    $_SESSION['inicio']    = date("d/m/Y H:i");

    header("Location: bienvenida.php");
    exit;
}

header("Location: login.php?error=datos");
exit;
?>
