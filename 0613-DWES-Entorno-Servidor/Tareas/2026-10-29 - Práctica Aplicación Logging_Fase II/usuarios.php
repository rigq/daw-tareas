<?php
/*
 * usuarios.php
 * Usuarios de la aplicación en un array asociativo: usuario => datos.
 * (En una aplicación real estarían en una base de datos y con la contraseña cifrada.)
 * Se carga con require: sin usuarios no se puede validar a nadie.
 */
$usuarios = array(
    "ana"  => array("password" => "1234", "nombre" => "Ana",  "apellidos" => "García López", "curso" => "2º DAW"),
    "luis" => array("password" => "abcd", "nombre" => "Luis", "apellidos" => "Martín Ruiz",  "curso" => "2º DAW"),
    "sara" => array("password" => "sara", "nombre" => "Sara", "apellidos" => "Gómez Díaz",   "curso" => "1º DAW")
);

/* Carpeta donde se guardan las prácticas (una subcarpeta por usuario) */
define("CARPETA_PRACTICAS", __DIR__ . "/practicas/");

/* Duración de las cookies: 7 días en segundos */
define("SIETE_DIAS", 7 * 24 * 60 * 60);
?>
