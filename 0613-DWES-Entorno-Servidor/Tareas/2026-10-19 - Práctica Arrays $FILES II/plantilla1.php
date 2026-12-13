<?php
/* Plantilla 1: cabecera, menú horizontal y cuerpo (como la de la práctica anterior).
   En móvil (pantallas de menos de 700px) los bloques se apilan uno debajo de otro. */
$foto = isset($_GET['foto']) ? basename($_GET['foto']) : "";
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Plantilla 1</title>
    <style>
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Calibri, Arial, sans-serif; }
        .contenedor { max-width: 800px; margin: 20px auto; background: #999; padding: 16px; }
        header { background: #ccc; padding: 10px 20px; display: flex; align-items: center; gap: 20px; }
        header img { width: 150px; height: 150px; object-fit: cover; }
        .titulo h1 { margin: 0; }
        .menu { background: #ccc; margin: 12px 0; padding: 4px; display: flex; gap: 8px; }
        .menu a { flex: 1; background: #999; color: #222; text-align: center; padding: 4px; text-decoration: none; }
        main { background: #ddd; padding: 10px 16px; font-size: 18px; }

        /* versión móvil */
        @media (max-width: 700px) {
            .contenedor { margin: 0; background: #ddd; }
            header { flex-direction: column; text-align: center; }
            .menu { flex-direction: column; background: none; }
            .menu a { padding: 10px; }
        }
    </style>
</head>
<body>
<div class="contenedor">
    <header>
        <?php
        if ($foto != "") {
            echo("<img src='/img/" . htmlspecialchars($foto) . "' alt='Imagen de cabecera'>");
        }
        include("cabecera.html");
        ?>
    </header>
    <?php include("menu.html"); ?>
    <main>
        <?php include("cuerpo.html"); ?>
    </main>
</div>
</body>
</html>
