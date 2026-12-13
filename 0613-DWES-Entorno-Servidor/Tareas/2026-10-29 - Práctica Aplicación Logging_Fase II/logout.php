<?php
/* logout.php · Cierra la sesión (la cookie de "recordar nombre" se mantiene) */
session_start();
$_SESSION = array();
session_destroy();
header("Location: login.php?error=salir");
exit;
?>
