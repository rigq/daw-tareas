<?php
/*
 * config.php · Datos comunes (se carga con require)
 * Carpeta C:\balance con los tres archivos del enunciado.
 * Si la carpeta o los archivos no existen, los creamos aquí.
 */
define("CARPETA", "C:/balance/");

$archivos = array("septiembre.txt", "octubre.txt", "noviembre.txt");

if (!is_dir(CARPETA)) {
    mkdir(CARPETA);
}
foreach ($archivos as $a) {
    if (!file_exists(CARPETA . $a)) {
        /* fopen con "w" crea el archivo vacío */
        $f = fopen(CARPETA . $a, "w");
        fwrite($f, "BALANCE DE " . strtoupper(pathinfo($a, PATHINFO_FILENAME)) . PHP_EOL);
        fwrite($f, "=============================" . PHP_EOL);
        fclose($f);
    }
}
?>
