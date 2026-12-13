<?php
// Ejercicios tipo examen de PHP (DWES) con solución. Escríbelos A MANO primero.
// Para probarlos: C:\xampp\php\php.exe php-ejercicios.php   (o en el navegador desde htdocs)

// ───────── P1 (RA2-RA3) · Variables, arrays asociativos y tabla HTML ─────────
// Dado un array de alumnos con su nota, pinta una tabla con nombre, nota y
// "Aprobado"/"Suspenso", y debajo la media con 2 decimales.
$alumnos = ["Ana" => 7.5, "Luis" => 4, "Marta" => 9, "Diego" => 5];

echo "<table border='1'><tr><th>Nombre</th><th>Nota</th><th>Resultado</th></tr>";
foreach ($alumnos as $nombre => $nota) {
    $resultado = ($nota >= 5) ? "Aprobado" : "Suspenso";
    echo "<tr><td>$nombre</td><td>$nota</td><td>$resultado</td></tr>";
}
echo "</table>";
$media = array_sum($alumnos) / count($alumnos);
echo "<p>Media: " . number_format($media, 2) . "</p>\n";

// ───────── P2 (RA3) · Bucles: tabla de multiplicar con for, y do...while ─────────
$n = 7;
echo "<ul>";
for ($i = 1; $i <= 10; $i++) {
    echo "<li>$n x $i = " . ($n * $i) . "</li>";
}
echo "</ul>\n";

$contador = 10;
do {                         // se ejecuta al menos UNA vez aunque la condición sea falsa
    echo "Vuelta con contador = $contador<br>\n";
    $contador++;
} while ($contador < 5);

// ───────── P3 (RA3) · Funciones y arrays ─────────
function mayorDelArray(array $numeros): int {
    $mayor = $numeros[0];
    foreach ($numeros as $num) {
        if ($num > $mayor) {
            $mayor = $num;
        }
    }
    return $mayor;
}
$datos = [3, 45, 23, 8];
echo "Mayor: " . mayorDelArray($datos) . "<br>\n";
echo "¿Está el 23? " . (in_array(23, $datos) ? "sí" : "no") . "<br>\n";
echo "Posición del 45: " . array_search(45, $datos) . "<br>\n";
sort($datos);
echo "Ordenado: " . implode(", ", $datos) . "<br>\n";
$frutas = explode(",", "pera,manzana,kiwi");
echo "Hay " . count($frutas) . " frutas<br>\n";

// ───────── P4 (RA4) · Formulario POST con validación ─────────
// formulario.html:
//   <form method="post" action="procesar.php">
//     <input type="text" name="nombre">
//     <input type="number" name="edad">
//     <input type="checkbox" name="lenguajes[]" value="PHP"> PHP
//     <input type="checkbox" name="lenguajes[]" value="JS"> JS
//     <input type="submit" value="Enviar">
//   </form>
// procesar.php:
function procesarFormulario(array $post): string {
    $nombre = trim($post['nombre'] ?? '');
    $edad = $post['edad'] ?? '';
    $lenguajes = $post['lenguajes'] ?? [];      // checkbox con name="lenguajes[]" llega como array

    if ($nombre === '' || !is_numeric($edad)) {
        return "Faltan datos o la edad no es un número";
    }
    $nombre = htmlspecialchars($nombre);         // evita que te inyecten HTML/JS
    $texto = "Hola $nombre, tienes $edad años";
    if (count($lenguajes) > 0) {
        $texto .= " y sabes " . implode(" y ", $lenguajes);
    }
    return $texto;
}
// En la página real sería: if ($_SERVER['REQUEST_METHOD'] === 'POST') echo procesarFormulario($_POST);
echo procesarFormulario(["nombre" => "Ana", "edad" => "20", "lenguajes" => ["PHP", "JS"]]) . "<br>\n";
echo procesarFormulario(["nombre" => "", "edad" => "x"]) . "<br>\n";

// ───────── P5 (RA4) · Login con sesión y cookie "recordarme" ─────────
// login.php (cabecera de la página, ANTES de cualquier echo o HTML):
//   session_start();
//   if ($_SERVER['REQUEST_METHOD'] === 'POST') {
//       if ($_POST['usuario'] === 'admin' && $_POST['clave'] === '1234') {
//           $_SESSION['usuario'] = $_POST['usuario'];
//           if (isset($_POST['recordar'])) {
//               setcookie('usuario', $_POST['usuario'], time() + 7 * 24 * 3600);
//           }
//           header('Location: bienvenida.php');
//           exit;
//       }
//       $error = "Usuario o contraseña incorrectos";
//   }
//   $recordado = $_COOKIE['usuario'] ?? '';     // para rellenar el input del formulario con value
//   (Curiosidad: escribir la etiqueta de cierre de PHP dentro de un comentario con // cierra PHP de verdad.)
//
// bienvenida.php:
//   session_start();
//   if (!isset($_SESSION['usuario'])) { header('Location: login.php'); exit; }   // página protegida
//   $_SESSION['visitas'] = ($_SESSION['visitas'] ?? 0) + 1;
//   echo "Bienvenido " . $_SESSION['usuario'] . ", visita nº " . $_SESSION['visitas'];
//
// logout.php:
//   session_start(); session_destroy(); header('Location: login.php'); exit;

// ───────── P6 (RA4) · Subida de archivo con $_FILES ─────────
// <form method="post" action="subir.php" enctype="multipart/form-data">   ← sin enctype NO llega el archivo
//   <input type="file" name="archivo"> <input type="submit">
// </form>
function validarSubida(array $archivo): string {
    if ($archivo['error'] !== 0) {
        return "Error al subir";
    }
    $ext = strtolower(pathinfo($archivo['name'], PATHINFO_EXTENSION));
    if (!in_array($ext, ['jpg', 'png', 'pdf'])) {
        return "Extensión no permitida";
    }
    if ($archivo['size'] > 2 * 1024 * 1024) {
        return "Archivo demasiado grande";
    }
    // En real: move_uploaded_file($archivo['tmp_name'], 'uploads/' . $archivo['name']);
    return "Subido: " . $archivo['name'];
}
echo validarSubida(['name' => 'foto.PNG', 'size' => 1000, 'error' => 0, 'tmp_name' => '/tmp/x']) . "<br>\n";
echo validarSubida(['name' => 'virus.exe', 'size' => 1000, 'error' => 0, 'tmp_name' => '/tmp/y']) . "<br>\n";

// ───────── P7 (mysqli) · Listado de una tabla ─────────
//   require 'conexion.php';   // $conexion = mysqli_connect("localhost", "root", "", "lunes26");
//   if (!$conexion) die("Error: " . mysqli_connect_error());
//   $resultado = mysqli_query($conexion, "SELECT id, nombre, apellidos FROM alumnos");
//   echo "<table border='1'>";
//   while ($fila = mysqli_fetch_assoc($resultado)) {
//       echo "<tr><td>{$fila['id']}</td><td>{$fila['nombre']}</td><td>{$fila['apellidos']}</td></tr>";
//   }
//   echo "</table>";
//   mysqli_close($conexion);
// INSERT INTO alumnos (nombre, apellidos) VALUES ('Luis', 'Gómez')
// UPDATE alumnos SET nombre = 'Luis Miguel' WHERE id = 10      ← sin WHERE cambia TODAS las filas
// DELETE FROM alumnos WHERE id = 10                            ← sin WHERE borra TODO

// ───────── P8 · Depuración: encuentra los 6 errores ─────────
// <?php
// $nombre = $_post['nombre'];               // 1. $_POST en mayúsculas
// echo "Hola" + $nombre;                    // 2. en PHP se concatena con . no con +
// for ($i = 0; $i <= count($lista); $i++)   // 3. <= se sale del array: es <
//     echo $lista[i];                       // 4. falta $: $lista[$i]
// required("conexion.php");                 // 5. es require
// setcookie("u", "Ana");                    // 6. setcookie/header después de un echo → "headers already sent"
