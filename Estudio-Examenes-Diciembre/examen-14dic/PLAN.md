# Plan exprés: examen de JavaScript (DWEC) y PHP (DWES), lunes 14/12

## ⏰ Horario de mañana (PDF de Tutoría, actualizado en el campus)

| Lunes 14 | Examen | Formato |
|---|---|---|
| **09:00-10:00** | **DWES · PHP** | **3 cuestionarios del campus**: *Examen 1º Ev … RA1*, *RA 2* y *RA 3* (≈20 min cada uno) |
| **11:30-13:30** | **DWEC · JavaScript** | Ejercicios de programación y de depuración **en papel**, por RA1-RA4 |

Se aprueba **por RA**: hay que aprobar cada RA **por separado**. Por eso el plan va **a lo ancho**: un poco de cada RA antes que mucho de uno solo.

> Fuentes: lo descargado del campus en el repo (apuntes, tareas, exámenes 1B y 1C, la *Actividad autónoma BOM + Storage* del 10/12, los cuestionarios de DWES, el PDF de distribución de exámenes), la guía [1-DWEC-JavaScript.md](../1-DWEC-JavaScript.md), el [RESUMEN de DWES](../../0613-DWES-Entorno-Servidor/Apuntes/RESUMEN.md) y las fotos de los ejercicios en papel.
> El contenido de cada RA sale del currículo oficial de DAW (RD 686/2010). En DWES el campus confirma **RA1, RA2 y RA3** (formularios, sesiones y BD serían RA4 en adelante, así que pasan a segundo plano mañana).

## Archivos de esta carpeta

| Archivo | Qué es |
|---|---|
| `PLAN.md` | Este plan: horario, qué entra en cada RA, chuletas y fallos típicos |
| [test-php.md](test-php.md) | **Banco de preguntas tipo test de PHP** por RA1, RA2 y RA3 (66 preguntas, código comprobado con XAMPP) |
| [soluciones-papelitos.js](soluciones-papelitos.js) | Ejercicios 3, 7, 9, 10, 11 y 12 de las fotos, resueltos y probados (`node soluciones-papelitos.js`) |
| [ejercicios-parecidos.js](ejercicios-parecidos.js) | **9 ejercicios A-I parecidos**, sacados de las tareas del campus: BOM, localStorage + JSON, RegExp, arrays, nóminas, Set, Map, clase + Map + Set, módulos y `console.count/trace` |
| [php-ejercicios.php](php-ejercicios.php) | 8 ejercicios de PHP para escribir a mano (P1-P3 son RA2-RA3) |

---

## El horario de estudio

Bloques de **45 minutos** con 10 de descanso. Móvil fuera. **JS siempre a bolígrafo**: escribes el ejercicio en un folio y después lo compruebas.

### Esta noche (unas 3 horas)

| # | Asignatura | RA | Qué hacer |
|---|---|---|---|
| 1 | PHP | RA1 | Apartado UD1 del [RESUMEN de DWES](../../0613-DWES-Entorno-Servidor/Apuntes/RESUMEN.md) y después el **test RA1** de `test-php.md` |
| 2 | PHP | RA2-RA3 | **Tests RA2 y RA3** de `test-php.md`: lo que falles, vuelve a la chuleta PHP de abajo |
| 3 | JS | RA4 | **Ejercicios 3 y 10** de las fotos a mano. Corrige con `soluciones-papelitos.js` |
| 4 | JS | RA2-RA3 | **Ejercicios 12 y 11** de las fotos + tabla de truthy/falsy de abajo |
| 5 | JS | RA1-RA3 | **Ejercicios A, B y C** de `ejercicios-parecidos.js` (BOM, Storage, RegExp): es lo último que dio en clase (10/12) y no estaba en las fotos |

**A dormir.** Lo que repasas antes de dormir se fija mejor que lo que estudias a las 3 de la mañana.

### Mañana

| Cuándo | Qué hacer |
|---|---|
| **Antes de las 9:00** (30-40 min) | PHP: repasa **solo las preguntas que fallaste** en `test-php.md`, la tabla "Para no confundir" y la lista de fallos de PHP. Lleva claro: `==`/`===`, comillas simples/dobles, `include`/`require`, `while`/`do...while`, `switch` sin `break` |
| **10:00-11:30** (el hueco entre exámenes) | JS: rehaz de memoria el **Ej. 7** (clase con `#pin`, getter y setter) y el **Ej. 9** (`extends Error` + `instanceof` + `finally`). Después los **ejercicios D, G y H** de `ejercicios-parecidos.js` y la **lista de fallos de JS**. Para en los últimos 15 minutos: agua y a despejarte |

**Si vas muy justo de tiempo**, haz solo: tests de PHP (bloques 1-2) → Ej. 3 y 10 → ejercicio C (RegExp) → las listas de fallos típicos.

---

## JavaScript (DWEC) por RA

| RA | Qué evalúa | Lo que te pueden pedir | Practica con |
|---|---|---|---|
| **RA1** | Arquitecturas y lenguajes del cliente | Qué se ejecuta en el navegador y qué en el servidor; motor JS; `<script>` con `defer`, `async` o `type="module"`; módulos `import`/`export`; objetos del navegador (BOM): `navigator`, `location`, `screen` | Tabla de RA1 de abajo; **ejercicios A e I** |
| **RA2** | Sentencias simples y sintaxis | `let`/`const`/`var`, tipos, `typeof`, coerción (`==` frente a `===`), truthy/falsy, ternario, `if`/`switch`, bucles (`for`, `while`, `do...while`, `for...of`, `for...in`) | **Ej. 12**, test de la guía 1-DWEC (apartados 1-5) |
| **RA3** | Objetos predefinidos | `String` (`slice`, `includes`, `split`), `Number.isInteger`, `Math.random`, `Array` (`forEach`, `map`, `filter`, `push`…), `Set`, `Map`, `console.*`, `Error`/`TypeError`, `Date`, `JSON`, `RegExp`, `localStorage`/`sessionStorage` | **Ej. 11**, **Ej. 3** (`console.assert`), **ejercicios B, C, D, F, G** |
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

### Chuleta de BOM, Storage y RegExp (actividad del 10/12)

```js
navigator.userAgent; navigator.language; window.location.href; window.screen.width;   // BOM
localStorage.setItem("clave", "valor");          // SOLO strings; persiste al cerrar el navegador
const n = Number(localStorage.getItem("visitas") ?? 0) + 1;   // getItem da null si no existe
localStorage.setItem("cfg", JSON.stringify(obj)); const obj2 = JSON.parse(localStorage.getItem("cfg"));
sessionStorage.setItem("sesion", "ok");          // se borra al cerrar la pestaña
new Date().toISOString();                        // "2026-12-14T10:30:00.000Z"
Math.floor(Math.random() * 9000) + 1000;         // entero de 1000 a 9999
/^[A-Z]{3}-\d{4}-[A-Z]{2}$/.test("DAW-2026-JS"); // true · \d dígito · {4} exactamente 4 · ^ $ inicio y fin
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
15. **Fallos reales del starter del campus (10/12)**, que el profesor puede volver a poner:
    - RegExp `/^[A-Z]{3}-[0000][A-Z]{2}$/`: `[0000]` es **un solo carácter** "0" y falta el segundo guion. Correcto: `/^[A-Z]{3}-\d{4}-[A-Z]{2}$/`.
    - `<link href="./styles.css">` cuando el archivo se llama `style.css` → la página sale sin estilos y no hay error en la consola (míralo en F12 → Network: 404).
    - Un `throw` en la primera línea del `try` hace que **no se ejecute** el resto del `try`: salta directo al `catch` (y después al `finally`).
16. `localStorage.getItem` devuelve **texto**: `"3" + 1` = `"31"`. Hay que convertir con `Number(...)`. Guardar un objeto sin `JSON.stringify` guarda `"[object Object]"`.
17. `type="module"` abierto con doble clic (`file://`) → error de CORS: los módulos necesitan servidor (Live Server).

---

## PHP (DWES) por RA

| RA | Qué evalúa | Lo que te pueden pedir | Practica con |
|---|---|---|---|
| **RA1** | Arquitecturas del servidor | Cliente/servidor, estático frente a dinámico, fases de un servidor web, Apache/IIS/NGINX, tipos de servidores, HTTPS, SaaS/PaaS/IaaS | [RESUMEN DWES](../../0613-DWES-Entorno-Servidor/Apuntes/RESUMEN.md), apartado UD1 |
| **RA2** | Sentencias en el servidor dentro del HTML | `<?php ?>` mezclado con HTML, variables `$`, tipos, `define`, `echo`, concatenar con `.`, `include`/`require` | **P1** |
| **RA3** | Estructuras de programación | `if`/`switch`, `for`/`while`/`do...while`/`foreach`, arrays numéricos, asociativos y multidimensionales, funciones de arrays, funciones propias | **P1, P2, P3** |
| **RA4** (sin cuestionario mañana) | Aplicaciones con formularios y estado | `$_GET`, `$_POST`, checkbox `name="x[]"`, validación, `$_FILES` + `enctype`, `$_COOKIE`/`setcookie`, `$_SESSION`/`session_start`, login, redirección con `header` | **P4, P5, P6** |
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
