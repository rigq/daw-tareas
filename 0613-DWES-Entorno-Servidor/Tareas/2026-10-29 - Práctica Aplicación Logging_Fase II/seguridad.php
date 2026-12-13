<?php
/*
 * seguridad.php
 * Se incluye al principio de las páginas privadas. Si no hay sesión iniciada,
 * redirige al login. Así nadie puede entrar escribiendo la URL directamente.
 */
session_start();
if (!isset($_SESSION['usuario'])) {
    header("Location: login.php?error=sesion");
    exit;
}
$usuario = $_SESSION['usuario'];
$nombre  = $_SESSION['nombre'];
?>
