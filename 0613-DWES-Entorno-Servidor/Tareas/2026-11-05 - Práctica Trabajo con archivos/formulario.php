<?php require("config.php"); ?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Gestión de archivos</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<form class="caja" method="post" action="guardar.php">
    <h1>Balance mensual</h1>

    <label>Archivo
        <select name="archivo">
            <?php
            foreach ($archivos as $a) {
                echo("<option value='" . $a . "'>" . $a . "</option>");
            }
            ?>
        </select>
    </label>

    <label>Usuario que modifica el archivo
        <input type="text" name="usuario" required>
    </label>

    <label>Texto que se escribirá en el archivo
        <textarea name="texto" rows="6" required></textarea>
    </label>

    <label class="radio"><input type="radio" name="modo" value="a" checked> Añadir al final del archivo</label>
    <label class="radio"><input type="radio" name="modo" value="w"> Sobrescribir el archivo</label>

    <input type="submit" value="Guardar">
</form>
</body>
</html>
