<?php
/*
 * perfil.php · Muestra los datos del usuario guardados en la sesión
 * Hay que llamar a session_start() también aquí para recuperar $_SESSION.
 */
session_start();

/* si no hay sesión, no se puede ver el perfil */
if (!isset($_SESSION['nombre'])) {
    header("Location: sesion.php");
    exit;
}

/* contador de visitas al perfil guardado en la propia sesión */
$_SESSION['visitasPerfil'] = $_SESSION['visitasPerfil'] + 1;
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Perfil de usuario</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<div class="tarjeta">
    <h1>Perfil de <?php echo(htmlspecialchars($_SESSION['nombre'])); ?></h1>
    <table>
        <tr><th>Nombre</th><td><?php echo(htmlspecialchars($_SESSION['nombre'])); ?></td></tr>
        <tr><th>Email</th><td><?php echo(htmlspecialchars($_SESSION['email'])); ?></td></tr>
        <tr><th>Ciudad</th><td><?php echo(htmlspecialchars($_SESSION['ciudad'])); ?></td></tr>
        <tr><th>Rol</th><td><?php echo(htmlspecialchars($_SESSION['rol'])); ?></td></tr>
        <tr><th>Sesión iniciada</th><td><?php echo($_SESSION['inicio']); ?></td></tr>
        <tr><th>Visitas al perfil</th><td><?php echo($_SESSION['visitasPerfil']); ?></td></tr>
        <tr><th>Id de sesión</th><td><code><?php echo(session_id()); ?></code></td></tr>
    </table>

    <h3>Contenido completo de $_SESSION</h3>
    <ul>
    <?php
    foreach ($_SESSION as $clave => $valor) {
        echo("<li><b>" . $clave . "</b>: " . htmlspecialchars($valor) . "</li>");
    }
    ?>
    </ul>
    <p><a href="perfil.php">Recargar</a> · <a href="cerrar.php">Cerrar sesión</a></p>
</div>
</body>
</html>
