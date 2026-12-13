<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Galería de figuras con $_GET</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 30px; text-align: center; }
        .galeria a { display: inline-block; margin: 8px; border: 2px solid #ccc; padding: 4px; }
        .galeria a:hover { border-color: #36c; }
        .galeria img { width: 120px; height: 120px; display: block; }
        form { margin-top: 30px; }
    </style>
</head>
<body>
<h1>Elige una figura</h1>

<!-- Forma 1: enlaces <a> que pasan el parámetro por la URL -->
<div class="galeria">
<?php
for ($i = 1; $i <= 5; $i++) {
    echo("<a href='figura.php?figura=" . $i . "'><img src='figura" . $i . ".jpg' alt='Figura " . $i . "'>Figura " . $i . "</a>");
}
?>
</div>

<!-- Forma 2: formulario con method="get" (los datos también viajan en la URL) -->
<form method="get" action="figura.php">
    Figura:
    <select name="figura">
        <?php
        for ($i = 1; $i <= 5; $i++) {
            echo("<option value='" . $i . "'>Figura " . $i . "</option>");
        }
        ?>
    </select>
    Tamaño:
    <select name="tamano">
        <option value="150">Pequeño</option>
        <option value="250" selected>Mediano</option>
        <option value="400">Grande</option>
    </select>
    <input type="submit" value="Ver figura">
</form>
</body>
</html>
