<?php
/* Barra superior común a las páginas privadas (se incluye con include) */
?>
<header class="barra">
    <a class="marca" href="bienvenida.php">Mi Proyecto</a>
    <span>Hola, <?php echo(htmlspecialchars($nombre)); ?> · <a href="logout.php">Cerrar sesión</a></span>
</header>
