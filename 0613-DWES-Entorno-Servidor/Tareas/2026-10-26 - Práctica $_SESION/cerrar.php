<?php
/* cerrar.php · Elimina los datos y destruye la sesión */
session_start();
$_SESSION = array();     /* vaciamos el array */
session_destroy();       /* borramos la sesión del servidor */
?>
<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><title>Sesión cerrada</title><link rel="stylesheet" href="estilos.css"></head>
<body>
<div class="tarjeta">
    <h1>Se ha eliminado la sesión</h1>
    <p><a href="sesion.php">Crear una nueva sesión</a></p>
</div>
</body>
</html>
