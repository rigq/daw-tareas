# Banco de preguntas tipo test · DWES (PHP) · RA1, RA2 y RA3

En el campus hay tres **cuestionarios** (Moodle): *Examen 1º Ev … RA1*, *RA 2* y *RA 3*. El examen es el **lunes 14 de 9:00 a 10:00**: una hora para los tres, unos 20 minutos por RA. Serán preguntas cortas, probablemente de opción múltiple y de "¿qué muestra este código?".

Cómo usarlo: tapa las respuestas (están al final de cada bloque), contesta en un papel y corrige. Las de código están **comprobadas con el PHP de XAMPP**.

---

## RA1 · Arquitecturas y servidores (teoría)

1. ¿Dónde se ejecuta PHP y qué recibe el navegador?
2. Diferencia entre una página **estática** y una **dinámica**.
3. Ordena las fases internas de un servidor web: generación de respuesta, módulo de red, procesamiento, resolución de direcciones.
4. ¿Qué tres cosas se resuelven en la fase de resolución de direcciones?
5. Nombra tres servidores web y una característica de cada uno.
6. ¿Qué es un **host virtual**? Una ventaja y un inconveniente.
7. ¿Qué hace un servidor **proxy**?
8. ¿Qué hacen **DNS** y **DHCP**?
9. SMTP, POP3 e IMAP: ¿para qué sirve cada uno?
10. ¿Cómo funciona HTTPS? ¿Por qué se pasa de cifrado asimétrico a simétrico?
11. SaaS, PaaS e IaaS: quién gestiona qué. Pon un ejemplo de SaaS.
12. Dos ventajas y dos inconvenientes de la nube.
13. ¿Qué es un **servidor de aplicaciones**? Nombra dos.
14. ¿Qué es la **federación** de bases de datos? ¿Y un servidor de reserva de solo lectura?
15. ¿Qué hace un **firewall**?
16. Cita cuatro criterios para elegir un servidor web.
17. ¿Qué es XAMPP? ¿Qué significa cada letra?
18. Puertos: HTTP, HTTPS, MySQL, FTP, SSH.
19. ¿Por qué hay que validar los datos en el servidor aunque ya se validen con JavaScript?
20. Cita tres lenguajes de servidor.

<details><summary><b>Respuestas RA1</b></summary>

1. En el **servidor** (Apache detecta `.php` y se lo pasa al intérprete). El navegador recibe **solo HTML** (más CSS/JS): nunca ve el código PHP.
2. Estática: el HTML se envía tal cual está en el disco. Dinámica: se **genera** en cada petición ejecutando código (PHP) y a menudo consultando una base de datos.
3. Módulo de red → resolución de direcciones → procesamiento de la respuesta (estático/dinámico) → generación de la respuesta (vuelve al módulo de red).
4. **Hosting virtual** (a qué dominio va), **direccionamiento** (¿contenido estático o dinámico?) y **autenticación** (¿tiene permiso?).
5. **Apache**: libre, modular, multiplataforma. **IIS**: de Microsoft, ASP.NET, solo Windows. **NGINX**: libre, alto rendimiento, también proxy inverso.
6. Varios dominios en una misma máquina. Ventaja: barato. Inconveniente: comparten recursos y seguridad.
7. Intermediario entre la red interna e Internet: cachea, filtra y oculta los equipos (hace de cliente y de servidor).
8. DNS traduce nombres de dominio a IP. DHCP asigna IP automáticamente a los equipos.
9. SMTP **envía**; POP3 **descarga** los correos al equipo; IMAP los **gestiona en el servidor** sin descargarlos.
10. HTTP sobre SSL/TLS. Primero, intercambio **asimétrico**: el navegador cifra una preclave con la clave **pública** del servidor, que la descifra con su **privada**. Después, cifrado **simétrico** con esa clave porque es mucho **más rápido**.
11. SaaS: el proveedor lo gestiona todo, tú solo usas la aplicación (Gmail). PaaS: tú haces la aplicación sobre su plataforma. IaaS: tú gestionas la máquina virtual.
12. Ventajas: pago por uso, sin inversión inicial, acceso desde cualquier sitio. Inconvenientes: privacidad, dependencia de Internet, problemas legales y de propiedad de los datos.
13. Ejecuta la **lógica de negocio** de las aplicaciones. Tomcat/JBoss, GlassFish, WebLogic, WebSphere.
14. Federación: varios servidores con una parte de la tabla cada uno, vistos como una sola tabla. Reserva: copia del de producción, para informes y por si cae el principal.
15. Aísla la red y solo abre los puertos necesarios.
16. Sistemas operativos, lenguajes soportados, logs, hosts virtuales, rendimiento, escalabilidad, autenticación, balanceo de carga, libre o propietario.
17. Paquete para tener un servidor local: **X** multiplataforma, **A**pache, **M**ySQL/MariaDB, **P**HP, **P**erl.
18. 80, 443, 3306, 21, 22.
19. Porque el usuario puede **desactivar o saltarse** el JavaScript (F12, peticiones a mano). En el cliente se valida por comodidad; en el servidor, por seguridad.
20. PHP, Java (JSP), Python, Node.js, ASP.NET, Ruby.
</details>

---

## RA2 · Sintaxis PHP dentro del HTML

¿Qué muestra cada fragmento?

```php
// 1
$a = "5"; $b = 3; echo $a + $b;
// 2
echo $a . $b;
// 3
$n = "Ana"; echo 'Hola $n'; echo " | "; echo "Hola $n";
// 4  (true/false)
var_dump(5 == "5"); var_dump(5 === "5");
// 5
$x = 10; $x += 5; $x .= "!"; echo $x;
// 6
$i = 5; echo $i++ + ++$i;
// 7
echo 7 % 3, " ", 7 / 2, " ", intdiv(7, 2);
// 8
define("IVA", 0.21); echo 100 * IVA;
// 9
echo gettype(3.5), " ", gettype("3"), " ", gettype(true);
// 10
$u = null; echo $u ?? "invitado";
// 11
$e = 17; echo ($e >= 18) ? "mayor" : "menor";
// 12
echo strlen("Hola"), strtoupper("php"), str_replace("a", "o", "casa");
// 13
echo substr("Desarrollo", 0, 3), " ", ucfirst("hola"), " ", trim("  x  ") . "|";
// 14
echo round(3.456, 2), " ", max(3, 9, 2), " ", abs(-4);
```

Preguntas cortas:

15. ¿Cómo empieza y termina un bloque PHP? ¿Se puede mezclar con HTML en el mismo archivo?
16. ¿Cómo se declara una constante? ¿Lleva `$`?
17. Diferencia entre comillas simples y dobles.
18. Diferencia entre `include` y `require`. ¿Y `require_once`?
19. Diferencia entre `==` y `===`.
20. ¿Con qué se concatena en PHP?
21. ¿Cómo se escribe un comentario de una línea y uno de varias?
22. ¿Qué devuelve `isset($noexiste)`? ¿Y `empty("0")`?

<details><summary><b>Respuestas RA2</b></summary>

1. `8` (convierte "5" a número)
2. `53` (concatena)
3. `Hola $n | Hola Ana` (las simples no sustituyen variables)
4. `bool(true)` y `bool(false)`
5. `15!`
6. `12` (5, y después `$i` pasa a 6; `++$i` lo deja en 7: 5 + 7)
7. `1 3.5 3`
8. `21`
9. `double string boolean` (los decimales son `double`)
10. `invitado`
11. `menor`
12. `4PHPcoso`
13. `Des Hola x|`
14. `3.46 9 4`
15. `<?php` … `?>`. Sí: el archivo `.php` puede tener HTML, y PHP solo ejecuta lo de dentro de las etiquetas. `<?= $x ?>` es atajo de `echo`.
16. `define("NOMBRE", valor);` (o `const NOMBRE = valor;`). **Sin `$`**.
17. Las dobles sustituyen variables y `\n`; las simples lo muestran todo literal.
18. `include`: si falta el archivo, aviso y **sigue**. `require`: error fatal y **se para**. `_once`: lo incluye solo una vez aunque lo llames varias.
19. `==` compara el valor convirtiendo tipos; `===` compara valor **y** tipo.
20. Con el punto `.` (y `.=` para añadir).
21. `//` o `#` para una línea; `/* ... */` para varias.
22. `false`. `true` (`"0"`, `0`, `""`, `null` y `[]` son "vacíos").
</details>

---

## RA3 · Estructuras de programación y arrays

¿Qué muestra cada fragmento?

```php
// 1
$t = [3, 45, 23]; echo count($t), " ", $t[1];
// 2
$p = ["nombre" => "Ana", "edad" => 20];
foreach ($p as $k => $v) echo "$k=$v;";
// 3
$c = 0; do { $c++; } while ($c < 0); echo $c;
// 4
$c = 0; while ($c < 0) { $c++; } echo $c;
// 5
for ($i = 0; $i < 10; $i++) { if ($i == 3) continue; if ($i == 6) break; echo $i; }
// 6  (¡ojo, faltan breaks!)
$d = 2;
switch ($d) { case 1: echo "uno"; case 2: echo "dos"; case 3: echo "tres"; break; default: echo "otro"; }
// 7
$a = [5, 1, 4]; sort($a); echo implode("-", $a);
// 8
$s = explode(",", "a,b,c"); echo count($s), $s[2];
// 9
var_dump(in_array("4", [1, 4, 9])); var_dump(array_search(9, [1, 4, 9]));
// 10
$m = [["Ana", 7], ["Luis", 4]]; echo $m[1][0], $m[0][1];
// 11
function doble($n = 2) { return $n * 2; } echo doble(), doble(5);
// 12
$arr = [1, 2, 3]; array_push($arr, 4); array_shift($arr); echo implode(",", $arr);
// 13
$z = 10; function f() { global $z; return $z; } echo f();
// 14
$a = ["b" => 2, "a" => 1]; ksort($a); echo implode(",", array_keys($a));
```

Preguntas cortas:

15. Diferencia entre `while` y `do...while`.
16. ¿Para qué sirven `break` y `continue`?
17. ¿Cómo se recorre un array asociativo? ¿Y uno numérico con `for`?
18. ¿Qué hacen `array_push`, `array_pop`, `array_unshift` y `array_shift`?
19. `sort`, `rsort`, `asort` y `ksort`: ¿qué diferencia hay?
20. ¿Qué pasa en un `switch` si olvidas el `break`?
21. ¿Qué es un array multidimensional? Escribe cómo accederías al segundo dato de la tercera fila.
22. ¿Puede una función usar una variable de fuera? ¿Cómo?
23. ¿Cómo recibes en PHP varios checkbox con el mismo nombre?
24. Escribe un bucle que pinte una tabla HTML de 3 filas y 2 columnas.

<details><summary><b>Respuestas RA3</b></summary>

1. `3 45`
2. `nombre=Ana;edad=20;`
3. `1` (do...while entra al menos una vez)
4. `0` (while comprueba antes)
5. `01245` (salta el 3 y para en el 6)
6. `dostres` (sin `break` "se cuela" al siguiente `case` hasta encontrar un `break`)
7. `1-4-5`
8. `3c`
9. `bool(true)` (compara sin tipo) e `int(2)` (devuelve la **clave**)
10. `Luis7`
11. `410` (4 y 10 pegados)
12. `2,3,4`
13. `10` (sin `global` daría aviso de variable no definida: las funciones no ven las variables de fuera)
14. `a,b`
15. `while` comprueba antes (puede no ejecutarse nunca); `do...while` comprueba después (se ejecuta al menos una vez).
16. `break` sale del bucle (o del `switch`); `continue` salta a la siguiente vuelta.
17. `foreach ($a as $clave => $valor)`. Numérico: `for ($i = 0; $i < count($a); $i++) echo $a[$i];`
18. Añade al final / quita el último / añade al principio / quita el primero.
19. `sort` ordena valores y **renumera**; `rsort` igual pero al revés; `asort` ordena por valor **manteniendo las claves**; `ksort` ordena **por clave**.
20. Sigue ejecutando los `case` siguientes hasta un `break` o el final.
21. Un array de arrays (tabla). `$datos[2][1]` (se empieza a contar en 0).
22. Por defecto no. Pasándola como **parámetro** (lo recomendable) o con `global $variable;`.
23. `name="lenguajes[]"` en el HTML; en PHP `$_POST['lenguajes']` es un array.
24. `echo "<table border='1'>"; for ($f = 1; $f <= 3; $f++) { echo "<tr>"; for ($c = 1; $c <= 2; $c++) echo "<td>$f-$c</td>"; echo "</tr>"; } echo "</table>";`
</details>
