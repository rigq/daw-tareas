<?php
/*
 * Práctica Gestión de pedidos con Arrays
 * Tienda online: cada pedido es un array asociativo y todos los pedidos
 * se guardan en un array multidimensional ($pedidos).
 */

/* ---------- DATOS INICIALES ---------- */
$pedidos = array(
    array(
        "numero"    => 1001,
        "cliente"   => "Ana López",
        "productos" => array("Teclado" => 35, "Ratón" => 18),
        "estado"    => "pendiente"
    ),
    array(
        "numero"    => 1002,
        "cliente"   => "Carlos Ruiz",
        "productos" => array("Monitor" => 180, "Cable HDMI" => 12),
        "estado"    => "enviado"
    ),
    array(
        "numero"    => 1003,
        "cliente"   => "Laura García",
        "productos" => array("Webcam" => 45, "Micrófono" => 60, "Auriculares" => 35),
        "estado"    => "pendiente"
    ),
    array(
        "numero"    => 1004,
        "cliente"   => "Pedro Martín",
        "productos" => array("SSD" => 75, "Memoria RAM" => 48),
        "estado"    => "entregado"
    )
);

/* ---------- FUNCIONES PROPIAS ---------- */

/* Muestra un pedido con el formato que pide el enunciado */
function mostrarPedido($pedido)
{
    echo("=================================<br>");
    echo("PEDIDO " . $pedido["numero"] . "<br>");
    echo("=================================<br>");
    echo("Cliente: " . $pedido["cliente"] . "<br>");
    echo("Estado: " . $pedido["estado"] . "<br><br>");
    echo("Productos:<br>");
    foreach ($pedido["productos"] as $producto => $precio) {
        echo("- " . $producto . ": " . $precio . " €<br>");
    }
    echo("<b>Total del pedido: " . totalPedido($pedido) . " €</b><br><br>");
}

/* Muestra todos los pedidos recorriendo el array con foreach */
function mostrarTodos($pedidos)
{
    foreach ($pedidos as $pedido) {
        mostrarPedido($pedido);
    }
}

/* array_sum() suma los precios (los valores) del array de productos */
function totalPedido($pedido)
{
    return array_sum($pedido["productos"]);
}

/* Devuelve un array solo con los números de pedido */
function listaNumeros($pedidos)
{
    $numeros = array();
    foreach ($pedidos as $pedido) {
        array_push($numeros, $pedido["numero"]);
    }
    return $numeros;
}

/* Busca un pedido por su número: array_search() devuelve la posición o false */
function buscarPedido($pedidos, $numero)
{
    $posicion = array_search($numero, listaNumeros($pedidos));
    if ($posicion === false) {
        echo("El pedido " . $numero . " no existe.<br>");
    } else {
        echo("El pedido " . $numero . " está en la posición " . $posicion . " del array:<br>");
        mostrarPedido($pedidos[$posicion]);
    }
}

/* Comprueba si hay algún pedido en un estado con in_array() */
function comprobarEstado($pedidos, $estado)
{
    $estados = array();
    foreach ($pedidos as $pedido) {
        array_push($estados, $pedido["estado"]);
    }
    if (in_array($estado, $estados)) {
        echo("Sí hay pedidos en estado <b>" . $estado . "</b>: ");
        $lista = array();
        foreach ($pedidos as $pedido) {
            if ($pedido["estado"] == $estado) {
                array_push($lista, $pedido["numero"]);
            }
        }
        /* implode() une el array en un texto separado por comas */
        echo(implode(", ", $lista) . "<br>");
    } else {
        echo("No hay pedidos en estado <b>" . $estado . "</b>.<br>");
    }
}

/* Busca qué pedidos contienen un producto (in_array sobre las claves) */
function buscarProducto($pedidos, $producto)
{
    $encontrado = false;
    foreach ($pedidos as $pedido) {
        if (in_array($producto, array_keys($pedido["productos"]))) {
            echo("El producto <b>" . $producto . "</b> está en el pedido " . $pedido["numero"]
                . " (" . $pedido["cliente"] . ")<br>");
            $encontrado = true;
        }
    }
    if (!$encontrado) {
        echo("Ningún pedido contiene <b>" . $producto . "</b>.<br>");
    }
}

/* Crea un pedido a partir de un texto "Producto:precio,Producto:precio" con explode() */
function crearPedido($numero, $cliente, $textoProductos, $estado)
{
    $productos = array();
    $partes = explode(",", $textoProductos);
    foreach ($partes as $parte) {
        $datos = explode(":", $parte);
        $productos[trim($datos[0])] = (int)$datos[1];
    }
    return array(
        "numero"    => $numero,
        "cliente"   => $cliente,
        "productos" => $productos,
        "estado"    => $estado
    );
}
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Gestión de pedidos</title>
    <style>
        body { font-family: Consolas, monospace; margin: 30px; }
        h2 { font-family: Arial, sans-serif; background: #333; color: #fff; padding: 6px 10px; }
        .explica { font-family: Arial, sans-serif; background: #eef; padding: 8px; border-left: 4px solid #36c; }
    </style>
</head>
<body>
<h1>Gestión de pedidos de la tienda online</h1>

<h2>Listado de todos los pedidos</h2>
<?php mostrarTodos($pedidos); ?>

<h2>1. Total de todos los pedidos y contar pedidos</h2>
<p class="explica">Uso <b>count()</b> para saber cuántos pedidos hay (cuenta las posiciones del array)
y <b>array_sum()</b> dentro de un <b>foreach</b> para sumar el importe de cada pedido.</p>
<?php
$totalTienda = 0;
foreach ($pedidos as $pedido) {
    $totalTienda = $totalTienda + totalPedido($pedido);
}
echo("Número de pedidos: " . count($pedidos) . "<br>");
echo("Importe total de todos los pedidos: " . $totalTienda . " €<br>");
?>

<h2>2. Buscar un pedido</h2>
<p class="explica">Saco los números de pedido a un array y uso <b>array_search()</b>, porque además de
decir si existe me devuelve su <b>posición</b>, y con ella accedo al pedido completo.</p>
<?php
buscarPedido($pedidos, 1003);
buscarPedido($pedidos, 1010);
?>

<h2>3. Comprobar estados</h2>
<p class="explica">Uso <b>in_array()</b> porque solo necesito saber si un valor existe
(devuelve true/false). Después muestro los pedidos con <b>implode()</b>.</p>
<?php
comprobarEstado($pedidos, "pendiente");
comprobarEstado($pedidos, "enviado");
comprobarEstado($pedidos, "cancelado");
?>

<h2>4. Añadir un nuevo pedido</h2>
<p class="explica">Uso <b>array_push()</b>, que añade el elemento <b>al final</b> del array.
Los productos llegan como texto y los separo con <b>explode()</b>.</p>
<?php
$nuevo = crearPedido(1005, "Sofía Navarro", "Portátil:650,Funda:25", "pendiente");
array_push($pedidos, $nuevo);
echo("Pedido 1005 añadido. Ahora hay " . count($pedidos) . " pedidos.<br><br>");
mostrarPedido($nuevo);
?>

<h2>5. Añadir un pedido prioritario</h2>
<p class="explica">Uso <b>array_unshift()</b>, que inserta <b>al principio</b> del array:
el pedido prioritario será el primero en atenderse.</p>
<?php
$urgente = crearPedido(1006, "Hospital Central", "Impresora:210,Tóner:60", "pendiente");
array_unshift($pedidos, $urgente);
echo("Pedido prioritario 1006 añadido al principio.<br>");
echo("Orden actual: " . implode(" - ", listaNumeros($pedidos)) . "<br>");
?>

<h2>6. Eliminar el último pedido</h2>
<p class="explica">Uso <b>array_pop()</b>, que quita y devuelve el <b>último</b> elemento.
(Si quisiera atender el primero de la cola usaría <b>array_shift()</b>, que quita el primero.)</p>
<?php
$eliminado = array_pop($pedidos);
echo("Se ha eliminado el pedido " . $eliminado["numero"] . " de " . $eliminado["cliente"] . ".<br>");
echo("Orden actual: " . implode(" - ", listaNumeros($pedidos)) . "<br><br>");

$atendido = array_shift($pedidos);
echo("Con array_shift() se atiende el primero de la cola: pedido " . $atendido["numero"] . ".<br>");
echo("Orden actual: " . implode(" - ", listaNumeros($pedidos)) . "<br>");
?>

<h2>7. Buscar productos</h2>
<p class="explica">Recorro los pedidos con <b>foreach</b> y en cada uno compruebo con <b>in_array()</b>
si el producto está entre las claves del array de productos.</p>
<?php
buscarProducto($pedidos, "Monitor");
buscarProducto($pedidos, "Auriculares");
buscarProducto($pedidos, "Tablet");
?>

<h2>8. Ordenar pedidos</h2>
<p class="explica"><b>sort()</b> ordena un array simple de menor a mayor (y reinicia los índices);
<b>rsort()</b> de mayor a menor. Saco los totales a un array y los ordeno.
Para ordenar los productos de un pedido por precio uso <b>asort()</b>, que mantiene la clave (el nombre).</p>
<?php
$numeros = listaNumeros($pedidos);
sort($numeros);
echo("Números de pedido ordenados: " . implode(", ", $numeros) . "<br>");

$totales = array();
foreach ($pedidos as $pedido) {
    array_push($totales, totalPedido($pedido));
}
rsort($totales);
echo("Importes de mayor a menor: " . implode(" €, ", $totales) . " €<br>");

$clientes = array();
foreach ($pedidos as $pedido) {
    array_push($clientes, $pedido["cliente"]);
}
sort($clientes);
echo("Clientes por orden alfabético: " . implode(", ", $clientes) . "<br>");

$productosPedido = $pedidos[2]["productos"];
asort($productosPedido);
echo("Productos del pedido " . $pedidos[2]["numero"] . " del más barato al más caro: ");
$texto = array();
foreach ($productosPedido as $producto => $precio) {
    array_push($texto, $producto . " (" . $precio . " €)");
}
echo(implode(", ", $texto) . "<br>");
?>

</body>
</html>
