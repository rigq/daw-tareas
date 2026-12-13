<?php
/*
 * sesion.php · Crea la sesión
 * session_start() crea la sesión (o recupera la que ya existe). Los datos que
 * guardamos en $_SESSION se almacenan en el SERVIDOR; en el navegador solo queda
 * una cookie (PHPSESSID) con el identificador de la sesión.
 */
session_start();

$error = "";
if ($_POST) {
    $nombre = trim($_POST['nombre']);
    $email  = trim($_POST['email']);
    $ciudad = trim($_POST['ciudad']);
    $rol    = $_POST['rol'];

    if ($nombre == "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = "Escribe tu nombre y un email válido.";
    } else {
        /* guardamos los datos del usuario en el array $_SESSION */
        $_SESSION['nombre'] = $nombre;
        $_SESSION['email']  = $email;
        $_SESSION['ciudad'] = $ciudad;
        $_SESSION['rol']    = $rol;
        $_SESSION['inicio'] = date("d/m/Y H:i:s");
        $_SESSION['visitasPerfil'] = 0;

        header("Location: perfil.php");
        exit;
    }
}
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Iniciar sesión</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<form class="tarjeta" method="post" action="sesion.php">
    <h1>Crear sesión</h1>
    <?php
    if ($error != "") {
        echo("<p class='error'>" . $error . "</p>");
    }
    if (isset($_SESSION['nombre'])) {
        echo("<p class='info'>Ya hay una sesión abierta para <b>" . htmlspecialchars($_SESSION['nombre'])
            . "</b>. <a href='perfil.php'>Ir al perfil</a></p>");
    }
    ?>
    <label>Nombre <input type="text" name="nombre"></label>
    <label>Email <input type="text" name="email"></label>
    <label>Ciudad <input type="text" name="ciudad"></label>
    <label>Rol
        <select name="rol">
            <option value="Alumno">Alumno</option>
            <option value="Profesor">Profesor</option>
        </select>
    </label>
    <input type="submit" value="Crear sesión">
    <p class="info">session_name(): <b><?php echo(session_name()); ?></b><br>
       session_id(): <b><?php echo(session_id()); ?></b></p>
</form>
</body>
</html>
