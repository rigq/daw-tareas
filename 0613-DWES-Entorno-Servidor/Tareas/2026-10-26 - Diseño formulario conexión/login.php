<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Conexión a MySQL</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
<form class="tarjeta" method="post" action="conectar.php">
    <h1>Conexión a la base de datos</h1>
    <label>Servidor <input type="text" name="servidor" value="localhost"></label>
    <label>Usuario <input type="text" name="usuario" value="root"></label>
    <label>Contraseña <input type="password" name="password" placeholder="(vacía en XAMPP)"></label>
    <label>Base de datos <input type="text" name="bd" value="lunes26"></label>
    <input type="submit" value="Logear">
</form>
</body>
</html>
