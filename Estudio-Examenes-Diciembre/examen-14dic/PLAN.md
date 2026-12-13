# Plan exprés: examen de JavaScript (DWEC) y PHP (DWES), lunes 14/12

Se aprueba **por RA**: hay que aprobar RA1, RA2, RA3 y RA4 **por separado**. No sirve sacar un 10 en uno y un 2 en otro. Por eso el plan va **a lo ancho**: un poco de cada RA antes que mucho de uno solo.

> El campus pide iniciar sesión, así que el plan sale de lo que ya está descargado en el repo (sincronizado el 01/12): apuntes, tareas, exámenes 1B y 1C, la guía [1-DWEC-JavaScript.md](../1-DWEC-JavaScript.md), el [RESUMEN de DWES](../../0613-DWES-Entorno-Servidor/Apuntes/RESUMEN.md) y las fotos de los ejercicios en papel.
> Los RA salen del currículo oficial de DAW (RD 686/2010). Si el profesor los repartió de otra forma, manda lo suyo.

## Archivos de esta carpeta

| Archivo | Qué es |
|---|---|
| `PLAN.md` | Este plan: horario, qué entra en cada RA, chuletas y fallos típicos |
| [soluciones-papelitos.js](soluciones-papelitos.js) | Ejercicios 3, 7, 9, 10, 11 y 12 de las fotos, resueltos y probados (`node soluciones-papelitos.js`) |
| [php-ejercicios.php](php-ejercicios.php) | 8 ejercicios de PHP tipo examen, resueltos y probados (incluye uno de depuración) |

---

## El horario (esta noche + mañana)

Bloques de **45 minutos** con 10 de descanso. Móvil fuera. **Todo a bolígrafo**: escribes el ejercicio en un folio, después lo compruebas.

### Esta noche (unas 3 horas)

| # | Asignatura | RA | Qué hacer |
|---|---|---|---|
| 1 | JS | RA4 | **Ejercicio 3** (propagación + desestructuración con alias) y **Ejercicio 10** (reintentos con `while` + `try/catch`) a mano. Corrige con `soluciones-papelitos.js` |
| 2 | JS | RA2-RA3 | **Ejercicio 12** (truthy/falsy sin `if`) y **Ejercicio 11** (`console.time/count/group`). Aprende la tabla de truthy/falsy de abajo |
| 3 | PHP | RA2-RA3 | Chuleta PHP de abajo + **P1, P2, P3** de `php-ejercicios.php` a mano (arrays, `foreach`, bucles, funciones) |
| 4 | PHP | RA4 | **P4, P5, P6**: formulario POST, login con sesión + cookie, subida con `$_FILES`. Repasa `GET` frente a `POST` y cookie frente a sesión |
| 5 (20 min) | Las dos | RA1 | Teoría: cliente frente a servidor (tabla de RA1 de abajo). Léela, tápala y dila en voz alta |

**A dormir.** Lo que repasas antes de dormir se fija mejor que lo que estudias a las 3 de la mañana.

### Mañana antes del examen (45-60 minutos)

1. Las **dos listas de fallos típicos** de abajo (son el examen de depuración).
2. Rehaz de memoria **una clase con `#privado`, getter y setter** (Ejercicio 7) y **un error personalizado con `extends Error`** (Ejercicio 9). Si te salen sin mirar, RA4 de JS está cubierto.
3. Rehaz de memoria el **`while ($fila = mysqli_fetch_assoc(...))`** que pinta una tabla y el **`session_start()` + `$_SESSION`** del login.

**Si vas muy justo de tiempo**, haz solo: bloque 1 → bloque 4 → las listas de fallos típicos. Son lo que más puntos da y lo que más se repite.

---

## JavaScript (DWEC) por RA

| RA | Qué evalúa | Lo que te pueden pedir | Practica con |
|---|---|---|---|
| **RA1** | Arquitecturas y lenguajes del cliente | Qué se ejecuta en el navegador y qué en el servidor; motor JS; `<script>` en el HTML (`defer`, `type="module"`); módulos `import`/`export` | Tabla de RA1 de abajo; tu tarea de *Import y Export* |
| **RA2** | Sentencias simples y sintaxis | `let`/`const`/`var`, tipos, `typeof`, coerción (`==` frente a `===`), truthy/falsy, ternario, `if`/`switch`, bucles (`for`, `while`, `do...while`, `for...of`, `for...in`) | **Ej. 12**, test de la guía 1-DWEC (apartados 1-5) |
| **RA3** | Objetos predefinidos | `String` (`slice`, `includes`, `split`), `Number.isInteger`, `Math.random`, `Array` (`forEach`, `map`, `filter`, `push`…), `Set`, `Map`, `console.*`, `Error`/`TypeError` | **Ej. 11**, **Ej. 3** (`console.assert`) |
| **RA4** | Estructuras definidas por el usuario | Funciones (flecha, parámetros por defecto, funciones como parámetro), objetos anidados, propagación `...`, desestructuración con alias, **clases** (`#privado`, `get`/`set`, `extends`, `super`), **excepciones** (`throw`, `try/catch/finally`, errores propios, `instanceof`) | **Ej. 3, 7, 9, 10** |

### Chuleta de lo que sale en las fotos

```js
// Propagación: copia SUPERFICIAL. Lo de la derecha gana.
const c = { ...base, ...extra, opciones: { ...base.opciones, ...extra.opciones } };
// Flecha que devuelve un objeto: paréntesis
const f = (x = {}) => ({ ...x });
// Desestructuración anidada con alias (original: nuevo)
const { servidor, opciones: { tiempoEspera: limiteTiempo } } = config;

// Clase con privado, getter y setter
class C { #pin; constructor(p) { this.#pin = p; }
  get pin() { return "**" + this.#pin.slice(-2); }
  set pin(v) { if (typeof v === "string" && v.length === 4 && !v.includes(" ")) this.#pin = v; else console.warn("PIN no válido"); } }

// Error propio
class MiError extends Error { constructor(msg, campo) { super(msg); this.campo = campo; } }
try { throw new MiError("x", "edad"); } catch (e) { if (e instanceof MiError) console.log(e.campo); } finally { console.log("siempre"); }

// Consola
console.group("G"); console.time("t"); console.count("n"); console.timeEnd("t"); console.countReset("n"); console.groupEnd();
console.assert(cond, "msg");  // solo muestra "Assertion failed: msg" si cond es FALSE; no para el programa
console.table(arrayDeObjetos); console.warn("aviso"); console.error("error");
```

### Truthy / falsy (Ej. 12): apréndete esto

Los **únicos falsy**: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Todo lo demás es truthy, **también `"0"`, `" "`, `[]` y `{}`**.

| Valor | typeof | ¿truthy? | `== false` | `=== false` |
|---|---|---|---|---|
| `0` | number | falsy | true | false |
| `"0"` | string | **truthy** | **true** | false |
| `""` | string | falsy | true | false |
| `" "` | string | **truthy** | **true** | false |
| `null` | **object** | falsy | **false** | false |
| `undefined` | undefined | falsy | **false** | false |
| `false` | boolean | falsy | true | **true** |
| `[]` | object | **truthy** | **true** | false |
| `{}` | object | truthy | false | false |

Regla de `==`: convierte los dos lados a número (`false`→0, `"0"`→0, `" "`→0, `[]`→`""`→0). `null` y `undefined` solo son `==` entre ellos.

### JS: fallos típicos para el examen de depuración

1. `=` (asigna) en vez de `===` (compara) dentro de un `if`.
2. Flecha con llaves **sin `return`** → devuelve `undefined`. Flecha que devuelve objeto sin paréntesis.
3. Setter que hace `this.pin = v` en vez de `this.#pin = v` → **bucle infinito** (RangeError).
4. Usar `#pin` **fuera** de la clase (`miCuenta.#pin`) → SyntaxError. Olvidar declarar `#pin;` arriba.
5. En una clase hija, usar `this` antes de `super()` → ReferenceError.
6. Reasignar una `const` → TypeError (pero sí puedes cambiar el **contenido** de un objeto o array `const`).
7. Bucle con `i <= lista.length` → la última vuelta lee `undefined`.
8. `console.time("a")` y `console.timeEnd("b")`: las etiquetas no coinciden → aviso, no mide.
9. Propagación superficial: `{...base, ...extra}` **pierde** las propiedades anidadas de `base.opciones`.
10. Pasar la función **con paréntesis**: `ejecutar(conectar(), 5)` la ejecuta ya; es `ejecutar(conectar, 5)`.
11. `catch` que no relanza: si pide "lanzar el último error", hace falta `throw ultimoError` **fuera** del `while`.
12. `Set` usa `.has()`, `.add()`, `.size`; el array usa `.includes()`, `.push()`, `.length`. Mezclarlos da TypeError o `undefined`.
13. `typeof null` es `"object"`, `typeof []` es `"object"` (para arrays: `Array.isArray`). `NaN === NaN` es `false`.
14. `"5" + 2` = `"52"`, `"5" - 2` = `3`.

---

## PHP (DWES) por RA

| RA | Qué evalúa | Lo que te pueden pedir | Practica con |
|---|---|---|---|
| **RA1** | Arquitecturas del servidor | Cliente/servidor, estático frente a dinámico, fases de un servidor web, Apache/IIS/NGINX, tipos de servidores, HTTPS, SaaS/PaaS/IaaS | [RESUMEN DWES](../../0613-DWES-Entorno-Servidor/Apuntes/RESUMEN.md), apartado UD1 |
| **RA2** | Sentencias en el servidor dentro del HTML | `<?php ?>` mezclado con HTML, variables `$`, tipos, `define`, `echo`, concatenar con `.`, `include`/`require` | **P1** |
| **RA3** | Estructuras de programación | `if`/`switch`, `for`/`while`/`do...while`/`foreach`, arrays numéricos, asociativos y multidimensionales, funciones de arrays, funciones propias | **P1, P2, P3** |
| **RA4** | Aplicaciones con formularios y estado | `$_GET`, `$_POST`, checkbox `name="x[]"`, validación, `$_FILES` + `enctype`, `$_COOKIE`/`setcookie`, `$_SESSION`/`session_start`, login, redirección con `header` | **P4, P5, P6** |
| (extra) | Bases de datos | `mysqli_connect`, `mysqli_query`, `mysqli_fetch_row`/`_assoc`, CRUD | **P7**. Lo habéis practicado mucho (Select, Insert, Update, Foro): puede caer dentro de RA4 |

### Chuleta PHP

```php
<?php
$nombre = "Ana"; define("IVA", 0.21);           // variable con $, constante sin $
echo "Hola " . $nombre . "<br>";               // concatenar con PUNTO
echo "Hola $nombre";                           // las comillas DOBLES sustituyen variables; las simples no

$a = [3, 45, 23];                 for ($i = 0; $i < count($a); $i++) echo $a[$i];
$p = ["nombre" => "Ana", "edad" => 20];  foreach ($p as $clave => $valor) echo "$clave: $valor";
$m = [["Ana", 7], ["Luis", 4]];   echo $m[1][0];   // Luis

function sumar(int $x, int $y = 0): int { return $x + $y; }

$n = $_POST['nombre'] ?? '';      // ?? evita el aviso si no existe
if (isset($_GET['id'])) { ... }   // GET: en la URL. POST: en el cuerpo
session_start();                  // primera línea, antes de cualquier HTML
$_SESSION['usuario'] = $n;        // en el SERVIDOR
setcookie("u", $n, time() + 3600);// en el NAVEGADOR; también antes de cualquier echo
header("Location: otra.php"); exit;
```

| Para no confundir | |
|---|---|
| `include` / `require` | `include` avisa y sigue; `require` para con error fatal |
| `GET` / `POST` | GET en la URL (visible, enlaces, buscadores); POST en el cuerpo (contraseñas, formularios) |
| Cookie / sesión | Cookie en el navegador, caduca cuando le dices; sesión en el servidor, hasta cerrar el navegador o `session_destroy()` |
| `while` / `do...while` | `do...while` se ejecuta **al menos una vez** |
| `fetch_row` / `fetch_assoc` | `$fila[0]` / `$fila['nombre']` |

### PHP: fallos típicos para el examen de depuración

1. `$_post`, `$POST`, `$FILES` → son **`$_POST`, `$_FILES`** (mayúsculas y guion bajo).
2. Concatenar con `+` en vez de `.`.
3. Falta el `$`: `$lista[i]`, `if (!login)`.
4. Falta el `;` al final de la línea.
5. `required(...)` no existe: es `require`.
6. `setcookie()`, `header()` o `session_start()` **después** de un `echo` o de HTML → "headers already sent".
7. Formulario de subida sin `enctype="multipart/form-data"` o con `method="get"` → `$_FILES` vacío.
8. Checkbox múltiple sin `[]` en el `name` → solo llega el último valor.
9. `UPDATE` o `DELETE` **sin `WHERE`** → afecta a toda la tabla.
10. `while ($linea = fgets($f) !== false)` → faltan paréntesis: `while (($linea = fgets($f)) !== false)`.
11. Variables entre comillas **simples**: `'Hola $nombre'` imprime `$nombre` literal.
12. `for ($i = 0; $i <= count($a); $i++)` → se sale del array (aviso "Undefined array key").

---

## RA1 de las dos asignaturas: la teoría en una tabla

| | Cliente (JavaScript) | Servidor (PHP) |
|---|---|---|
| Dónde se ejecuta | En el **navegador** (motor V8, SpiderMonkey…) | En el **servidor** (Apache + intérprete PHP) |
| Quién ve el código | El usuario (F12) | Nadie: el navegador recibe solo el **HTML resultante** |
| Para qué | Interactividad, validar antes de enviar, DOM, eventos | Acceso a la base de datos, sesiones, lógica y seguridad |
| Se puede fiar | No: el usuario puede saltarse la validación | Sí: **valida siempre también en el servidor** |
| Cómo se incluye | `<script src="app.js" defer>` o `type="module"` | Archivo `.php` con `<?php ... ?>` |
| Ejemplos | JavaScript, TypeScript | PHP, Java (JSP), Python, Node.js, ASP.NET |

Flujo de una petición: el navegador pide `index.php` → Apache ve la extensión `.php` → se la pasa al intérprete PHP → PHP ejecuta (y consulta MySQL si hace falta) → devuelve HTML → el navegador lo pinta y ejecuta su JavaScript.
