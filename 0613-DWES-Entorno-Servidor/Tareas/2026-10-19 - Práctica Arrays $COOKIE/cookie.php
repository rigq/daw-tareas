<?php
/*
 * Práctica $_COOKIE
 * Al pulsar el botón se crea la cookie "email" con el valor escrito.
 * Al recargar la página, se lee $_COOKIE['email'] y aparece directamente en la caja.
 *
 * setcookie() envía una cabecera HTTP, así que debe ir ANTES de cualquier HTML.
 * La cookie no está disponible en $_COOKIE hasta la siguiente petición: por eso,
 * tras crearla, redirigimos a la misma página con header("Location: ...").
 */

if ($_POST) {
    if (isset($_POST['borrar'])) {
        /* borrar: misma cookie con fecha de caducidad en el pasado */
        setcookie("email", "", time() - 3600);
        header("Location: cookie.php?msg=borrada");
        exit;
    }

    $email = trim($_POST['email']);
    if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
        /* nombre, valor, caducidad (ahora + 7 días en segundos) */
        setcookie("email", $email, time() + 7 * 24 * 60 * 60);
        header("Location: cookie.php?msg=creada");
        exit;
    } else {
        $error = "El email no tiene un formato válido.";
    }
}

/* leemos la cookie: si existe, su valor se pone en la caja */
$emailGuardado = isset($_COOKIE['email']) ? $_COOKIE['email'] : "";
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Práctica $_COOKIE</title>
    <style>
        body { font-family: Arial, sans-serif; background: #f2f4f7; }
        .caja { width: 360px; margin: 60px auto; background: #fff; padding: 24px; border-radius: 8px; box-shadow: 0 2px 8px #0002; }
        input[type=email], input[type=text] { width: 100%; padding: 8px; margin: 8px 0 14px; box-sizing: border-box; }
        .ok { color: green; } .error { color: #b00; } .info { color: #555; font-size: 14px; }
    </style>
</head>
<body>
<div class="caja">
    <h2>Acceso</h2>
    <?php
    if (isset($_GET['msg']) && $_GET['msg'] == "creada") {
        echo("<p class='ok'>Cookie creada. Recarga la página y verás tu email en la caja.</p>");
    } elseif (isset($_GET['msg']) && $_GET['msg'] == "borrada") {
        echo("<p class='ok'>Cookie eliminada.</p>");
    }
    if (isset($error)) {
        echo("<p class='error'>" . $error . "</p>");
    }
    ?>
    <form method="post" action="cookie.php">
        <label>Email</label>
        <input type="text" name="email" value="<?php echo(htmlspecialchars($emailGuardado)); ?>" placeholder="tu@correo.com">
        <input type="submit" value="Guardar email">
        <input type="submit" name="borrar" value="Borrar cookie">
    </form>
    <p class="info">
        <?php
        if ($emailGuardado != "") {
            echo("Valor leído de la cookie: <b>" . htmlspecialchars($emailGuardado) . "</b>");
        } else {
            echo("Todavía no existe la cookie <b>email</b>.");
        }
        ?>
    </p>
</div>
</body>
</html>
