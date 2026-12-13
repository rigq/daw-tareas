<?php
/* perfil.php · Muestra los datos guardados en $_SESSION */
require("seguridad.php");
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mi perfil</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<?php include("cabecera.php"); ?>
<main class="pagina">
    <h1>Mi perfil</h1>
    <table class="tabla">
        <tr><th>Usuario</th><td><?php echo(htmlspecialchars($_SESSION['usuario'])); ?></td></tr>
        <tr><th>Nombre</th><td><?php echo(htmlspecialchars($_SESSION['nombre'] . " " . $_SESSION['apellidos'])); ?></td></tr>
        <tr><th>Curso</th><td><?php echo(htmlspecialchars($_SESSION['curso'])); ?></td></tr>
        <tr><th>Sesión iniciada</th><td><?php echo($_SESSION['inicio']); ?></td></tr>
        <tr><th>Id de sesión</th><td><code><?php echo(session_id()); ?></code></td></tr>
    </table>
    <p><a href="bienvenida.php">&laquo; Volver al menú</a></p>
</main>
</body>
</html>
