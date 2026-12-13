<?php
/*
 * 3. bienvenida.php · Menú principal de la aplicación
 * Incluye un contador de visitas guardado en una cookie (una por usuario).
 */
require("seguridad.php");
require("usuarios.php");

/* Contador de visitas: leemos la cookie, sumamos 1 y la volvemos a guardar */
$nombreCookie = "visitas_" . $usuario;
$visitas = isset($_COOKIE[$nombreCookie]) ? (int)$_COOKIE[$nombreCookie] : 0;
$visitas = $visitas + 1;
setcookie($nombreCookie, $visitas, time() + 365 * 24 * 60 * 60);
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bienvenida</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<?php include("cabecera.php"); ?>
<main class="pagina">
    <h1>Bienvenido/a, <?php echo(htmlspecialchars($nombre)); ?></h1>
    <p class="contador">
        <?php
        if ($visitas == 1) {
            echo("Es tu <b>primera visita</b>.");
        } else {
            echo("Has visitado esta página <b>" . $visitas . "</b> veces.");
        }
        ?>
    </p>

    <nav class="menu-principal">
        <a href="subirPractica.php"><b>Subir práctica</b><span>Entrega un archivo nuevo</span></a>
        <a href="consultar.php"><b>Mis prácticas</b><span>Consulta lo que has entregado</span></a>
        <a href="perfil.php"><b>Mi perfil</b><span>Datos de tu sesión</span></a>
        <a href="logout.php"><b>Cerrar sesión</b><span>Salir de la aplicación</span></a>
    </nav>
</main>
</body>
</html>
