<?php
/* Plantilla 2: diseño diferente, con la imagen grande arriba, menú lateral a la
   izquierda y el cuerpo a la derecha. En móvil el menú pasa a ir debajo de la imagen. */
$foto = isset($_GET['foto']) ? basename($_GET['foto']) : "";
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Plantilla 2</title>
    <style>
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Georgia, serif; background: #1d1d1f; color: #eee; }
        header { position: relative; height: 260px; overflow: hidden; background: #333; }
        header img { width: 100%; height: 100%; object-fit: cover; opacity: .55; }
        header .titulo { position: absolute; left: 30px; bottom: 20px; }
        header h1 { margin: 0; font-size: 40px; }
        .zona { display: grid; grid-template-columns: 200px 1fr; max-width: 1000px; margin: auto; }
        .menu { display: flex; flex-direction: column; padding: 20px 0; }
        .menu a { color: #f5c04a; text-decoration: none; padding: 10px 20px; border-left: 3px solid transparent; }
        .menu a:hover { border-left-color: #f5c04a; background: #2a2a2d; }
        main { padding: 20px 30px; line-height: 1.6; }

        /* versión móvil */
        @media (max-width: 700px) {
            header { height: 180px; }
            header h1 { font-size: 26px; }
            .zona { grid-template-columns: 1fr; }
            .menu { flex-direction: row; flex-wrap: wrap; padding: 0; background: #2a2a2d; }
            .menu a { flex: 1 1 50%; text-align: center; border-left: none; }
        }
    </style>
</head>
<body>
<header>
    <?php
    if ($foto != "") {
        echo("<img src='/img/" . htmlspecialchars($foto) . "' alt='Imagen de cabecera'>");
    }
    require("cabecera.html");
    ?>
</header>
<div class="zona">
    <?php require("menu.html"); ?>
    <main>
        <?php require("cuerpo.html"); ?>
    </main>
</div>
</body>
</html>
