<?php
/* Cadena de conexión: se carga con require en los demás archivos */
mysqli_report(MYSQLI_REPORT_OFF);
$conexion = mysqli_connect("localhost", "root", "", "lunes26");
if (!$conexion) {
    die("Error de conexión: " . mysqli_connect_error());
}
mysqli_set_charset($conexion, "utf8mb4");
?>
