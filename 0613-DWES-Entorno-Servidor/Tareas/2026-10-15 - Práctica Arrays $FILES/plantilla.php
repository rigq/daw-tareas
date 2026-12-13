<?php
/* Recogemos las referencias que llegan por la URL ($_GET) */
$foto = isset($_GET['foto']) ? basename($_GET['foto']) : "";   /* basename evita rutas tipo ../../ */
$botones = array(
    isset($_GET['b1']) ? $_GET['b1'] : "",
    isset($_GET['b2']) ? $_GET['b2'] : "",
    isset($_GET['b3']) ? $_GET['b3'] : "",
    isset($_GET['b4']) ? $_GET['b4'] : ""
);
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Plantilla</title>
    <style>
        body { margin: 0; background: #fff; font-family: Calibri, Arial, sans-serif; }
        #contenedor { width: 760px; margin: 20px auto; background: #999; padding: 18px; }
        #cabecera { background: #ccc; height: 160px; padding: 10px 20px; }
        #cabecera img { height: 150px; }
        #menu { background: #ccc; margin: 12px 0; padding: 4px; display: flex; gap: 8px; }
        #menu a { flex: 1; background: #999; color: #222; text-align: center; padding: 3px; text-decoration: none; font-size: 13px; }
        #menu a:hover { background: #777; color: #fff; }
        #cuerpo { background: #ddd; padding: 10px 16px; font-size: 18px; min-height: 160px; }
    </style>
</head>
<body>
<div id="contenedor">
    <div id="cabecera">
        <?php
        if ($foto != "" && file_exists("uploads/" . $foto)) {
            echo("<img src='uploads/" . htmlspecialchars($foto) . "' alt='Imagen de cabecera'>");
        } else {
            echo("<p>No se ha recibido ninguna imagen. <a href='index.php'>Volver al formulario</a></p>");
        }
        ?>
    </div>

    <div id="menu">
        <?php
        foreach ($botones as $texto) {
            echo("<a href='#'>" . htmlspecialchars($texto) . "</a>");
        }
        ?>
    </div>

    <div id="cuerpo">
        <?php
        /* el texto Lorem está en un archivo externo .txt que incrustamos con include */
        include("lorem.txt");
        ?>
    </div>
</div>
</body>
</html>
