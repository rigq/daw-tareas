<?php
/*
 * 4. subirPractica.php · Formulario para introducir los datos y elegir el archivo
 * Muestra el último archivo entregado, leído de la cookie "ultimaPractica_usuario".
 */
require("seguridad.php");

$nombreCookie = "ultimaPractica_" . $usuario;
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Subir práctica</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<?php include("cabecera.php"); ?>
<main class="pagina">
    <h1>Subir práctica</h1>

    <p class="ultima">
        <?php
        if (isset($_COOKIE[$nombreCookie])) {
            echo("Último archivo entregado: <b>" . htmlspecialchars($_COOKIE[$nombreCookie]) . "</b>");
        } else {
            echo("No has realizado entregas todavía.");
        }
        ?>
    </p>

    <form class="formulario" method="post" action="guardarPractica.php" enctype="multipart/form-data">
        <label>Título de la práctica
            <input type="text" name="titulo" required maxlength="60" placeholder="Proyecto Web">
        </label>
        <label>Módulo
            <select name="modulo">
                <option>Desarrollo web en entorno servidor</option>
                <option>Desarrollo web en entorno cliente</option>
                <option>Diseño de interfaces web</option>
                <option>Despliegue de aplicaciones web</option>
            </select>
        </label>
        <label>Comentario
            <textarea name="comentario" rows="3"></textarea>
        </label>
        <label>Archivo (pdf, zip, rar, txt, docx u odt · máx. 5 MB)
            <input type="file" name="archivo" required>
        </label>
        <input class="boton" type="submit" value="Entregar">
    </form>
</main>
</body>
</html>
