# DWEC · JavaScript desde cero

[← Volver al plan](README.md)

## Qué entra y cómo es el examen

Lo dado en clase (archivos `00-Inicio.js` a `16-objects.js`, `clases.js` y el proyecto de la Expedición Científica):

1. Variables y tipos · 2. Operadores · 3. Strings · 4. Condicionales · 5. Bucles · 6. Arrays · 7. Set y Map · 8. Funciones · 9. Objetos · 10. Clases · 11. Excepciones y DOM

> **Este examen: depuración de código + ejercicios en papel.** Te darán código con errores para encontrarlos, explicarlos y corregirlos, y ejercicios para escribir a bolígrafo. Practica con los ejercicios **G a L (depuración)** y **A a F (escribir código)**, y repasa el bloque "Depurar" de la chuleta.

Los exámenes 1B y 1C fueron así, y el profesor ya pedía los ejercicios **en papel y a bolígrafo**:

- **20 preguntas tipo test** de "¿qué muestra la consola?".
- **2 ejercicios prácticos** escritos a mano (validar con `typeof`, `switch`, `if / else if`, ternario).

Lo nuevo desde entonces (objetos, clases, `try/catch` y DOM) seguramente entre ahora.
  
---

## Explicado desde cero

### 1. Variables y tipos

Una **variable** es una caja con nombre donde guardas un valor.

```js
let edad = 20;        // let: la caja se puede volver a llenar
const PI = 3.14;      // const: no se puede reasignar
var viejo = 1;        // var: forma antigua, no la uses
let x;                // sin valor: x vale undefined
```

- `let` y `const` solo existen dentro de las llaves `{ }` donde se crean (**alcance de bloque**).
- Los nombres pueden llevar letras, números, `_` y `$`, pero **no pueden empezar por número ni llevar guion**: `let nombre-Dia` es un error de sintaxis.

**Tipos de datos** (lo que hay dentro de la caja):

| Tipo | Ejemplo | `typeof` devuelve |
|---|---|---|
| number | `5`, `3.14`, `NaN` | `"number"` |
| string | `"hola"`, `'hola'`, `` `hola` `` | `"string"` |
| boolean | `true`, `false` | `"boolean"` |
| undefined | `let x;` | `"undefined"` |
| null | `let x = null;` (vacío a propósito) | **`"object"`** ← fallo histórico, cae en examen |
| bigint | `123n` | `"bigint"` |
| symbol | `Symbol("id")` | `"symbol"` |
| objeto, array, Map, Set | `{}`, `[]` | `"object"` |

- `NaN` significa "no es un número", pero su tipo es `number`. Aparece cuando una conversión falla: `Number("hola")`.
- **Convertir**: `Number("45")` → `45` · `Number("12px")` → `NaN` · `parseInt("12px")` → `12` (lee números hasta que encuentra algo raro) · `String(5)` → `"5"`.

### 2. Operadores

**Aritméticos**: `+ - * / % **`. El `%` es el **resto** de la división (`10 % 3` → `1`) y `**` es la potencia (`2 ** 3` → `8`).

**La trampa del `+` (coerción)**:
- Si en un `+` hay un string, **todo se pega como texto**: `"5" + 2` → `"52"`.
- `-`, `*` y `/` siempre **convierten a número**: `"5" - 2` → `3`, `"10" / "2"` → `5`.
- Se lee de izquierda a derecha: `3 + 4 + "5"` → primero `7`, luego `"75"`. En cambio `"3" + 4 + 5` → `"345"`.

**Incremento**:
- `x++` (postincremento): **usa el valor viejo** y luego suma 1.
- `++x` (preincremento): **suma primero** y luego usa el valor.
- Ejemplo: `let c = 5; c++ + ++c` → `5 + 7` = `12`, y `c` acaba valiendo 7.

**Asignación compuesta**: `x += 2` es `x = x + 2`. Igual con `-=`, `*=`, `/=`.

**Comparación**:
- `==` compara **solo el valor** y convierte tipos: `"5" == 5` → `true`.
- `===` compara **valor y tipo**: `"5" === 5` → `false`. **Usa siempre `===`.**
- Casos de examen: `0 == false` → true · `null == undefined` → true · `null === undefined` → false · `[] == false` → true · `"" == 0` → true · `NaN === NaN` → **false** (NaN no es igual ni a sí mismo).

**Lógicos**: `&&` (y), `||` (o), `!` (no). **`&&` se evalúa antes que `||`**, igual que la multiplicación va antes que la suma.

**Falsy y truthy**: en un `if`, estos 6 valores cuentan como `false`:
`false`, `0`, `""` (texto vacío), `null`, `undefined`, `NaN`.
**Todo lo demás es truthy**, incluidos `"0"`, `" "`, `[]` y `{}`.

**Cortocircuito** (devuelven un **valor**, no solo true/false):
- `a || b` → el **primer valor truthy**; si no hay ninguno, el último. `null || "Invitado"` → `"Invitado"` (sirve para valores por defecto).
- `a && b` → el **primer valor falsy**; si no hay ninguno, el último. `"Hola" && "X"` → `"X"`.

**Ternario**: `condición ? valorSiSí : valorSiNo`.

### 3. Strings (textos)

Un string es una fila de caracteres numerados **desde 0**.

```
 J  a  v  a  S  c  r  i  p  t
 0  1  2  3  4  5  6  7  8  9      length = 10
```

```js
let s = "JavaScript";
s.length            // 10
s[0]                // "J"      primer carácter
s[s.length - 1]     // "t"      último carácter
s.indexOf("a")      // 1        primera vez que aparece (-1 si no está)
s.indexOf("a", 2)   // 3        busca a partir de la posición 2
s.lastIndexOf("a")  // 3        última vez que aparece
s.slice(0, 4)       // "Java"   del 0 al 3: el final NO se incluye
s.slice(-6)         // "Script" los 6 últimos
s.substring(4, 10)  // "Script" como slice pero sin negativos
s.includes("Script")      // true
s.startsWith("Java")      // true
s.endsWith(".js")         // false
s.toUpperCase()           // "JAVASCRIPT"
"  hola  ".trim()         // "hola" quita espacios de los extremos
"a-b-c".split("-")        // ["a", "b", "c"]
"a b".replaceAll(" ", "_")// "a_b"
`Hola ${nombre}`          // template literal: mete variables dentro del texto
```

- Los métodos se pueden encadenar y se leen de izquierda a derecha: `" JS-2026 ".trim().toLowerCase().length` → `7`.
- **Los métodos no cambian el string original**: devuelven uno nuevo. Si quieres guardarlo: `s = s.trim();`.
- `toFixed(1)` redondea un número a 1 decimal **y lo devuelve como string**: `(25.456).toFixed(1)` → `"25.5"`.

### 4. Condicionales

```js
if (nota >= 9) {
  console.log("Sobresaliente");
} else if (nota >= 5) {      // solo se mira si la anterior fue falsa
  console.log("Aprobado");
} else {
  console.log("Suspenso");
}
```

**El orden importa**: en cuanto una condición se cumple, se ejecuta su bloque y se salta el resto.

```js
let estado = stock > 0 ? "Disponible" : "Agotado";        // ternario
let nivel = p >= 90 ? "Alto" : p >= 50 ? "Medio" : "Bajo"; // ternario en cascada
```

```js
switch (dia) {
  case "sábado":
  case "domingo":              // dos casos que hacen lo mismo
    console.log("Finde");
    break;                     // ¡sin break sigue al siguiente case!
  case "lunes":
    console.log("A clase");
    break;
  default:                     // si no coincide ningún case
    console.log("Entre semana");
}
```

- `switch` compara con `===` (valor y tipo): `switch("2")` no entra en `case 2`.
- **Fall-through**: si un `case` no tiene `break`, la ejecución **sigue por los siguientes** hasta encontrar un `break`.

### 5. Bucles

Un bucle repite un bloque de código.

```js
for (let i = 1; i <= 5; i++) { … }   // inicio; condición; paso. Cuando sabes cuántas vueltas
while (intentos < 3) { … }           // mientras se cumpla. Comprueba ANTES de entrar
do { … } while (n < 0);              // se ejecuta AL MENOS UNA VEZ y comprueba después
for (const valor of array) { … }     // recorre los VALORES (array, string, Set, Map)
for (const clave in objeto) { … }    // recorre las CLAVES de un objeto
array.forEach((valor, indice) => { … });  // recorre un array con una función
```

- `break` sale del bucle del todo. `continue` se salta el resto de esta vuelta y pasa a la siguiente.
- Patrón **acumulador**: `let suma = 0; for (…) suma += x;`
- Patrón **contador**: `let cont = 0; for (…) if (cond) cont++;`
- Patrón **invertir texto**: `let r = ""; for (const letra of texto) r = letra + r;`

### 6. Arrays (listas)

```js
let cola = ["Ana", "Carlos", "Bea"];   // posiciones 0, 1, 2
cola[0]              // "Ana"
cola.length          // 3
cola.push("Leo")     // añade al FINAL
cola.pop()           // quita el ÚLTIMO (y lo devuelve)
cola.unshift("Zoe")  // añade al PRINCIPIO
cola.shift()         // quita el PRIMERO (y lo devuelve)
cola.includes("Bea") // true
cola.indexOf("Bea")  // 2 (o -1 si no está)
cola.join(", ")      // "Ana, Carlos, Bea"
```

**`slice` frente a `splice`** (la pregunta favorita):

| | `slice(inicio, fin)` | `splice(inicio, cuántos, ...nuevos)` |
|---|---|---|
| ¿Modifica el array? | **No**, devuelve una copia | **Sí** |
| Para qué | Sacar un trozo | Borrar, sustituir o insertar |
| Ejemplo con `[10,20,30,40,50]` | `slice(1,3)` → `[20,30]` | `splice(1,2,"x")` → el array queda `[10,"x",40,50]` |

Métodos con función (los usaste en los ejercicios):

```js
[1,2,3,4].filter(n => n % 2 === 0)     // [2, 4]  se queda con los que cumplen
[1,2,3].map(n => n * n)                // [1, 4, 9] transforma cada uno
[4,5].reduce((suma, n) => suma + n, 0) // 9  junta todos en un valor
```

### 7. Set y Map

**Set** = una lista **sin repetidos**.

```js
const ips = new Set(["10.0.0.1", "10.0.0.2", "10.0.0.1"]); // el repetido se descarta
ips.add("10.0.0.3");
ips.has("10.0.0.1");   // true
ips.delete("10.0.0.2");
ips.size;              // ¡size, no length!
const lista = [...ips];        // de Set a array
const lista2 = Array.from(ips); // igual
```

Truco típico: quitar duplicados de un array → `const unicos = [...new Set(array)];`

**Map** = pares **clave → valor** (como un diccionario).

```js
const servidor = new Map([["host", "server01"], ["puerto", 80]]);
servidor.set("ip", "192.168.1.10");   // añade (o actualiza si ya existe)
servidor.get("host");                 // "server01"
servidor.get("nada");                 // undefined
servidor.has("puerto");               // true
servidor.delete("puerto");
servidor.size;                        // 2
for (const [clave, valor] of servidor) console.log(clave, valor);
servidor.forEach((valor, clave) => console.log(clave, valor)); // ojo: primero el valor
servidor.clear();                     // lo vacía
```

### 8. Funciones

Una función es un trozo de código con nombre que puedes reutilizar. Recibe **parámetros** y puede **devolver** un valor con `return`.

```js
function suma(a, b) { return a + b; }            // declaración
const resta = function (a, b) { return a - b; }; // anónima guardada en una constante
const doble = n => n * 2;                        // flecha (1 parámetro y return implícito)
const saludo = (nombre) => { console.log(`Hola, ${nombre}`); }; // flecha con llaves
function nomina(horas = 40, tarifa = 15) { … }   // parámetros por defecto
```

- **Sin `return`, la función devuelve `undefined`.**
- El valor por defecto se usa si el parámetro **no llega o llega como `undefined`**; con `null` no se usa: `f(3, null)` pasa `null` (y `3 * null` → `0`).
- `return` termina la función en ese momento.
- **Función de orden superior**: la que recibe otra función como parámetro (como `forEach`, `filter`, `map`).

### 9. Objetos

Un objeto agrupa datos con nombre (**propiedades**) y acciones (**métodos**).

```js
let persona = {
  nombre: "Jorge",
  edad: 47,
  trabajo: { puesto: "Programar", exp: 23 },   // objeto dentro de objeto
  saludar() { return "Hola, soy " + this.nombre; }  // método; this = este objeto
};
persona.nombre            // "Jorge" (notación punto)
persona["edad"]           // 47 (notación corchetes)
persona.trabajo.puesto    // "Programar"
persona.email = "j@x.com" // añade una propiedad nueva
persona.edad = 48         // la modifica
delete persona.edad       // la borra → ahora persona.edad es undefined
persona.saludar()         // "Hola, soy Jorge"
```

- **Dos objetos con el mismo contenido NO son iguales** (`==` y `===` dan `false`), porque se compara si son **el mismo objeto**, no si se parecen.

### 10. Clases

Una **clase** es un **molde** para crear muchos objetos con la misma forma. Cada objeto creado con `new` es una **instancia**.

```js
class Persona {
  constructor(nombre, edad = 18) {  // se ejecuta al hacer new
    this.nombre = nombre;
    this.edad = edad;
  }
  caminar() {                       // método
    console.log(`${this.nombre} está caminando`);
  }
}
const p = new Persona("Ana", 22);
p.caminar();                        // Ana está caminando
```

**Propiedades privadas, getters y setters**:

```js
class Cuenta {
  #saldo = 0;                       // # = privada: no se puede leer desde fuera
  get saldo() { return this.#saldo; }          // se lee como propiedad: c.saldo
  set saldo(nuevo) { this.#saldo = nuevo; }    // se escribe: c.saldo = 100
}
```

**Herencia** (`extends`): una clase hija recibe todo lo de la madre y puede añadir o cambiar cosas.

```js
class Animal {
  constructor(nombre) { this.nombre = nombre; }
  sonido() { return "sonido genérico"; }
}
class Perro extends Animal {
  sonido() { return "guau"; }        // sobrescribe el método de la madre
}
class Pez extends Animal {
  constructor(nombre, tamano) {
    super(nombre);                   // llama al constructor de Animal (OBLIGATORIO antes de usar this)
    this.tamano = tamano;
  }
}
new Perro("Toby").sonido();          // "guau"
new Pez("Nemo", "pequeño").sonido(); // "sonido genérico" (lo hereda)
```

### 11. Excepciones y DOM

**Excepciones**: sirven para avisar de un error y tratarlo sin que el programa se rompa.

```js
try {
  if (peso <= 0) throw new Error("El peso debe ser mayor que 0"); // lanza el error
  console.log("Esto no se ejecuta si hubo throw");
} catch (error) {
  console.log(error.message);   // "El peso debe ser mayor que 0"
}
```

En cuanto se hace `throw`, se salta **directamente** al `catch`.

**DOM**: es la página HTML vista desde JavaScript. Lo básico que usasteis en el proyecto:

```html
<input type="number" id="peso">
<button id="btn">Guardar</button>
<p id="resultado"></p>
<script src="main.js"></script>   <!-- al final del body -->
```

```js
const boton = document.getElementById("btn");
boton.addEventListener("click", () => {
  const peso = Number(document.getElementById("peso").value); // .value SIEMPRE es string
  document.getElementById("resultado").innerHTML = `Peso: ${peso} g`;
});
// también vale en el HTML: <button onclick="guardar()">
```

- `.value` lee lo escrito en un input (**como texto**: conviértelo con `Number()`).
- `.innerHTML` (o `.textContent`) escribe dentro de un elemento.
- `.value = ""` vacía un campo.

---

## Chuleta (repaso del último día)

- `typeof null` → `"object"` · `typeof []` → `"object"` · `typeof NaN` → `"number"`
- `"5" + 2` → `"52"` · `"5" - 2` → `3` · `3 + 4 + "5"` → `"75"`
- Falsy: `false 0 "" null undefined NaN`. Truthy: todo lo demás (`"0"`, `[]`, `{}`)
- `||` → primer truthy · `&&` → primer falsy · `&&` antes que `||`
- `x++` usa y suma · `++x` suma y usa
- `===` valor y tipo · `null == undefined` true · `NaN === NaN` false · `{} === {}` false
- Strings desde 0; `slice(a, b)` no incluye `b`; `indexOf` → `-1` si no está; `length` cuenta espacios
- `switch` sin `break` → sigue por los siguientes `case`
- `for...of` valores · `for...in` claves · `do...while` al menos una vez · `break` sale · `continue` salta vuelta
- `push/pop` final · `unshift/shift` principio · `slice` copia · `splice` modifica
- Set: `add has delete size` · Map: `set get has delete size clear keys values`
- Sin `return` → `undefined` · por defecto solo con `undefined`
- Clase: `constructor`, `this`, `new`, `#privado`, `get/set`, `extends`, `super()` antes de `this`
- `throw new Error("…")` → salta al `catch (e)` → `e.message`
- DOM: `getElementById`, `.value` (string), `.innerHTML`, `addEventListener("click", …)`
- Módulos ES (`.mjs`): `export const X` / `export function f` (nombradas, se importan **con llaves y el mismo nombre**: `import { f, X } from "./m.mjs"`) · `export default g` (una por archivo, se importa **sin llaves** y con el nombre que quieras: `import g from "./m.mjs"`) · todo junto: `import g, { f } from …` · `import * as m from …`
- CommonJS (`.cjs`): `module.exports = Clase` → `const Clase = require("./x.cjs")` · varias: `module.exports = { a, b }` → `const { a } = require(…)`
- `console.count("k")` → `k: 1`, `k: 2`… · `countReset("k")` vuelve a 0 · `console.trace()` muestra la pila de llamadas · `console.group()` / `groupEnd()` sangra · `console.time("t")` / `timeEnd("t")` → `t: 0.12ms` · `console.table(obj)` · `console.error` / `console.warn`
- `a ?? b` → `b` solo si `a` es `null`/`undefined` (`0 ?? 5` → `0`, pero `0 || 5` → `5`) · `obj?.prop` → `undefined` en vez de error
- En el práctico: **valida tipos con `typeof` primero**, respeta el orden de `if / else if`, y **copia los mensajes exactamente** como en el enunciado

**Lo que más se repite en las hojas del profe**

- Spread: `{ ...a, ...b }` (lo de la derecha gana) · objetos anidados: mezcla aparte `opciones: { ...a.opciones, ...b.opciones }` · copia **superficial**: lo anidado se comparte (`structuredClone` copia todo) · `[...set]` → array
- Desestructurar con alias y anidado: `const { servidor, opciones: { tiempoEspera: limiteTiempo } } = obj`
- Flecha que devuelve objeto: `() => ({ … })` · parámetro por defecto `(x = {})`
- PROHIBIDO `if`: `cond && accion()` o `cond ? a : b`
- Clases: `#privado`, `get x()` / `set x(v)` (se usan sin paréntesis: `obj.x = 5`) · `class MiError extends Error { constructor(m, c) { super(m); this.campo = c; } }`
- `throw new TypeError(…)` · `catch (err)` + `err instanceof Tipo` · `finally` se ejecuta siempre · `Number.isInteger(x)`
- `console.assert(cond, msg)` escribe solo si `cond` es false · `warn`, `table`, `group/groupEnd`, `time/timeEnd` (misma etiqueta), `count/countReset`
- Arrays: `shift` (quita 1º), `push` (añade al final), `slice(0, 4)` (copia 0-3) · `for` clásico con `continue` / `break`
- `===` entre objetos compara referencia: dos objetos distintos → `false`
- ES Modules: `"type": "module"` en `package.json` · `import def, { a as b } from "./x.js"`

**Depurar: qué error da y por qué**

- `ReferenceError: x is not defined` → variable sin declarar, mal escrita (`tipo` ≠ `TIPO`) o usada **fuera de su bloque** (`let` dentro del `for`)
- `ReferenceError: … before initialization` / `Must call super…` → usar `let`/`const` antes de declararla · `this` antes de `super()`
- `TypeError: x is not a function` → método que no existe (`map.add`, `set.push`, `arr.size()`) o llamar a una clase sin `new`
- `TypeError: Cannot read properties of null` → `getElementById` no encontró nada (`"#id"` con almohadilla, id mal escrito o script antes del HTML)
- `TypeError: … which has only a getter` → asignar a una propiedad que solo tiene `get`
- `SyntaxError` → llaves/paréntesis sin cerrar, `import { x }` de un `export default`, `const` sin valor

**Errores que NO avisan (los más preguntados)**

- `=` en un `if` (asigna, no compara) → usa `===`
- `<=` con `length` en un `for` → lee una posición de más (`undefined` → `NaN`)
- Acumulador declarado **dentro** del bucle → se reinicia en cada vuelta
- Función sin `return` → devuelve `undefined`
- `switch` sin `break` → se ejecutan los `case` siguientes · `switch` compara con `===` (`"3"` no entra en `case 3`)
- `.value` + número → concatena (`"10" + 5` → `"105"`): usa `Number(...)`
- `addEventListener("click", f())` → ejecuta `f` ya y pasa `undefined`: va **sin paréntesis**
- `for...in` sobre un Map/Set → no recorre nada: usa `for...of`
- `set.length` / `map["clave"]` → `undefined`: usa `size` y `get`
- `throw "texto"` → `e.message` es `undefined`: usa `throw new Error("texto")`
- `nombre = nombre` en el constructor → falta `this.`

**Cómo contestar en papel**: numera cada error y escribe **línea · qué pasa · por qué · corrección**. Luego reescribe el código bien y di qué muestra la consola.

---

## Ejercicios en papel

### Test: ¿qué muestra la consola? (40 preguntas)

Escribe la respuesta exacta. Si hay varios `console.log`, escribe cada salida.

**Tipos y operadores**

1. `console.log(typeof null, typeof [], typeof NaN)`
2. `console.log("3" + 4 + 5, 3 + 4 + "5")`
3. `console.log("10" / "2", "5" * "2", true + 1)`
4. `console.log(0 || "" || "hola" || "x")`
5. `console.log(1 && 0 && "x")`
6. `let a = 5; console.log(a++ + a)`
7. `console.log(null == undefined, null === undefined, NaN === NaN)`
8. `console.log(Number("12px"), parseInt("12px"))`
9. `console.log(10 % 3, 2 ** 3, 7 / 2)`
10. `console.log(Boolean("0"), Boolean([]), Boolean(""), Boolean(0))`

**Strings y condicionales**

11. `console.log("Desarrollo".slice(2, 5), "Desarrollo".slice(-4))`
12. `console.log("banana".indexOf("na"), "banana".lastIndexOf("na"))`
13. `console.log(" Hola ".length)`
14. `console.log("Hola Mundo".toUpperCase().includes("mundo"))`
15. `console.log("b" > "a", "10" < "9", 10 < 9)`
16. ```js
    let x = 1, r = "";
    switch (x) { case 1: r += "A"; case 2: r += "B"; break; case 3: r += "C"; }
    console.log(r);
    ```
17. `let edad = 18; console.log(edad >= 18 ? "adulto" : "menor")`
18. `console.log((25.456).toFixed(1), typeof (25.456).toFixed(1))`
19. `let c = 3; c += 2; c *= 2; c--; console.log(c)`
20. `let stock = 0; console.log(stock ? "Hay" : "Agotado")`

**Bucles y arrays**

21. `for (let i = 0; i < 5; i++) { if (i === 1) continue; if (i === 3) break; console.log(i); }`
22. `let t = ""; for (const l of "sol") t = l + t; console.log(t)`
23. `const o = {a: 1, b: 2}; let ks = ""; for (const k in o) ks += k; console.log(ks)`
24. `let n = 0; do { n++ } while (n < 0); console.log(n)`
25. `let s = 0; for (let i = 1; i <= 4; i++) s += i; console.log(s)`
26. `let arr = [1, 2, 3]; arr.push(4); arr.shift(); console.log(arr, arr.length)`
27. ```js
    let arr = [10, 20, 30, 40, 50];
    console.log(arr.slice(1, 3));
    arr.splice(1, 2, "x");
    console.log(arr);
    ```
28. `const a = [3, 7, 2]; console.log(a.indexOf(7), a.includes(5), a.join("-"), a.length)`
29. `const v = [1, 2, 3]; v[5] = 6; console.log(v.length)`
30. `console.log([..."hola"].reverse().join(""))`

**Set, Map, funciones, objetos, clases, excepciones**

31. `console.log(new Set([1, 1, 2, "2"]).size)`
32. `const m = new Map([["a", 1]]); m.set("a", 5); m.set("b", 2); console.log(m.get("a"), m.size, m.get("z"))`
33. `function f(a, b = 2) { return a * b } console.log(f(3), f(3, undefined), f(3, null))`
34. `function g() { } console.log(g())`
35. `console.log([1,2,3,4].filter(n => n % 2 === 0), [1,2,3].map(n => n * n))`
36. `const p = {nombre: "Ana"}; const q = {nombre: "Ana"}; console.log(p == q, p.nombre === q.nombre)`
37. ```js
    const persona = { nombre: "Leo", saludar() { return "Hola, soy " + this.nombre } };
    console.log(persona.saludar());
    delete persona.nombre;
    console.log(persona.nombre);
    ```
38. ```js
    class Animal { constructor(n) { this.nombre = n } sonido() { return "sonido genérico" } }
    class Perro extends Animal { sonido() { return "guau" } }
    class Pez extends Animal { constructor(n, t) { super(n); this.tam = t } }
    console.log(new Perro("Toby").sonido(), new Pez("Nemo", "pequeño").sonido());
    ```
39. ```js
    class C {
      #s = 0;
      get saldo() { return this.#s }
      ingresar(x) { if (x <= 0) throw new Error("Cantidad no válida"); this.#s += x }
    }
    const c = new C(); c.ingresar(50);
    try { c.ingresar(-5) } catch (e) { console.log(e.message) }
    console.log(c.saldo);
    ```
40. Un `<input type="number" id="edad">` donde el usuario escribe `20`. ¿Qué muestra `console.log(typeof document.getElementById("edad").value)`? ¿Y `document.getElementById("edad").value + 1`?

### Prácticos (a bolígrafo, sin mirar)

**A · Tarifa de parking** (como el ejercicio del examen)
Tienes `horas`, `tipoVehiculo` y `esResidente`.
1. Si `horas` no es un número, muestra `"Error: las horas deben ser un número"` y no hagas nada más.
2. Con un `switch` sobre `tipoVehiculo`: `"coche"` → 2 € por hora; `"moto"` → 1 € por hora; cualquier otro → tarifa fija de 20 € y muestra `"Vehículo no reconocido"`.
3. Si `esResidente` es `true`, resta 3 € con `-=`.
4. Si `horas` es mayor que 8, aplica un 20 % de descuento con `*=`.
5. Con un ternario, guarda en `tipoEstancia` `"Larga estancia"` si `horas > 8` o `"Estancia corta"` si no.
6. Muestra: `"Estancia corta | Total: 10€"` (con los valores que toquen).

**B · Cola de una atracción**
1. Crea `cola` con `"Ana"`, `"Carlos"`, `"Bea"`, `"David"`.
2. Añade `"Zoe"` y `"Leo"` al principio y `"Mateo"` al final.
3. Quita a `"Mateo"` (el último) y atiende al primero mostrando `"Atendido: X"`.
4. Recorre la cola con un `for` clásico: si el índice es par muestra `"Preferente: nombre"`; si es impar, `"Estándar: nombre"`.
5. Saca con `slice` (sin modificar la cola) los elementos de las posiciones 1 a 3 incluidas.
6. Escribe cómo queda `cola` al final.

**C · Correos y notas**
1. Tienes `const correos = ["ana@daw.com", "luis@daw.com", "ana@daw.com", "sin-arroba.com"];`. Crea un Set con los correos **válidos** (los que incluyen `"@"`) recorriendo el array con `for...of`. Muestra cuántos hay.
2. Crea un Map `notas` con `"Ana" → [7, 8, 9]` y `"Luis" → [4, 5, 3]`.
3. Escribe una **función flecha** `media(lista)` que devuelva la media con un bucle y un acumulador.
4. Recorre el Map con `for...of` y muestra `"Ana: 8 (Aprobado)"` o `"Luis: 4 (Suspenso)"` usando un ternario.

**D · Clase con excepciones**
1. Escribe la clase `CuentaBancaria` con `titular` público y `#saldo` privado que empieza en 0.
2. Un `get saldo()` que lo devuelva.
3. `ingresar(cantidad)`: si no es un número o es ≤ 0, `throw new Error("Cantidad no válida")`; si no, suma.
4. `retirar(cantidad)`: si es mayor que el saldo, `throw new Error("Saldo insuficiente")`; si no, resta.
5. Crea una cuenta, ingresa 100 y retira 150 dentro de un `try/catch` que muestre el mensaje del error. Muestra después el saldo.
6. Escribe `CuentaAhorro extends CuentaBancaria` con una propiedad `interes` que recibe por constructor.

**E · DOM sencillo**
Tienes este HTML:
```html
<input type="text" id="nombre">
<input type="number" id="edad">
<button id="enviar">Enviar</button>
<p id="mensaje"></p>
```
Escribe el JavaScript para que, al pulsar el botón:
1. Lea el nombre (sin espacios en los extremos) y la edad (como número).
2. Si el nombre está vacío, escriba en `#mensaje` `"Falta el nombre"`.
3. Si no, escriba `"Hola, Ana. Eres mayor de edad"` o `"... menor de edad"` (con un ternario).
4. Vacíe los dos campos.

**F · Mini aplicación (simulacro del jueves, 50 minutos)**
Inspirado en la Expedición Científica: una tienda registra productos.
1. Clase `Producto` con `codigo` (en mayúsculas), `precio` y `unidades`, y un método `total()` que devuelve `precio * unidades`.
2. Un `Map` `iva` con `"general" → 0.21` y `"reducido" → 0.10`.
3. Un array `inventario` y un Set `codigos`.
4. Función `registrar(codigo, precio, unidades)` que, con `try/catch`:
   - lance un error si el código está vacío, si ya está en `codigos` o si `precio` no es un número positivo;
   - si todo va bien, cree el producto, lo meta en `inventario`, añada el código al Set y muestre `"Registrado X. Total: Y €"`;
   - si hay error, muestre `"Error: " + mensaje`.
5. Función `informe()` que recorra el inventario con `forEach` y muestre la suma de todos los totales.

### Depuración (encuentra, explica y corrige)

En cada uno: numera los errores (línea, qué pasa y por qué), reescribe el código corregido y di qué muestra la consola.

**G · Media de notas** (4 errores)

```js
function media(notas) {
  for (let i = 0; i <= notas.length; i++) {
    let suma = 0;
    suma += notas[i];
  }
  suma / notas.length;
}
const m = media([6, 8, 10]);
if (m = 8) console.log("Notable");
```

**H · Día de la semana** (3 errores; `entrada` viene de un `<input>`)

```js
let entrada = "3";
switch (entrada) {
  case 1: console.log("Lunes");
  case 2: console.log("Martes");
  case 3: console.log("Miércoles");
  default: console.log("Día no válido");
}
const total = entrada + 2;
console.log("Dentro de dos días: " + total);
```

**I · Clase con herencia** (6 errores; tiene que mostrar `Teclado: 40`)

```js
class Producto {
  #precio;
  constructor(nombre, precio) {
    nombre = nombre;
    this.precio = precio;
  }
  get precio() { return this.#precio; }
  aplicarDescuento(pct) {
    if (pct < 0 || pct > 100) throw "Descuento no válido";
    this.#precio = this.#precio * pct / 100;
  }
}
class Oferta extends Producto {
  constructor(nombre, precio, fin) {
    this.fin = fin;
    super(nombre, precio);
  }
}
const o = Oferta("Teclado", 50, "31/12");
try {
  o.aplicarDescuento(20);
  console.log(o.nombre + ": " + o.precio);
} catch (e) {
  console.log(e.message);
}
```

**J · Botón que suma** (3 errores; cada clic suma lo escrito al total)

```html
<input id="cantidad" type="number">
<button id="btn">Sumar</button>
<p id="resultado"></p>
<script>
  let total = 0;
  const btn = document.getElementById("#btn");
  btn.addEventListener("click", sumar());
  function sumar() {
    const cantidad = document.getElementById("cantidad").value;
    total = total + cantidad;
    document.getElementById("resultado").innerHTML = "Total: " + total;
  }
</script>
```

**K · Stock con Map y Set** (5 errores)

```js
const stock = new Map();
stock.set("manzana", 5);
stock.set("pera", 0);
stock.add("kiwi", 3);
const agotados = new Set();
for (const [fruta, unidades] in stock) {
  if (unidades = 0) agotados.add(fruta);
}
console.log("Agotados: " + agotados.length);
console.log(stock["manzana"]);
```

**L · Módulos** (4 errores; `util.mjs` está bien)

```js
// util.mjs
export default function iva(p) { return p * 1.21; }
export const TIPO = 21;

// main.mjs
import { iva, TIPO } from "./util";
const Rectangle = require("./rectangle.cjs");
console.log(iva(100), tipo);
```

### Ejercicios del profe (pueden caer iguales)

Hojas que repartió el profesor antes del examen. Hazlos **a bolígrafo** y respeta lo **PROHIBIDO**.

**M · Mezcla de configuración con objetos anidados** (Ej. 3, 2 puntos)
`configBase = { servidor: "127.0.0.1", puerto: 3000, ssl: false, opciones: { tiempoEspera: 5000, reintentos: 2 } }`. Función flecha `combinarConfig = (configExtra = {}) => …` que mezcle con `...` **sin perder `reintentos: 2`** cuando solo se pase `{ opciones: { tiempoEspera: 0 } }`. Guarda `combinarConfig({ puerto: 8443, ssl: true, opciones: { tiempoEspera: 0 } })` en `configFinal`, desestructura `servidor`, `ssl` y `tiempoEspera` renombrada a `limiteTiempo`, y haz `console.assert(limiteTiempo > 0, "El tiempo límite debe ser mayor que 0")`.

**N · Cola de tareas** (Ej. 4, 2 puntos)
`let colaTareas = ["INICIO", "LIMPIEZA", "SINCRONIZAR", "PARADA_CRITICA", "INFORME", "VERIFICAR"]` y `let tareasEjecutadas = 0`. Quita el primero con `shift()`, añade `"ARCHIVAR"` con `push()` y guarda los 4 primeros en `loteActual` con `slice(0, 4)`. Recórrelo con un `for` clásico: `"LIMPIEZA"` → `continue`; `"PARADA_CRITICA"` → `console.warn("Proceso detenido por PARADA_CRITICA")` y `break`; cualquier otra → suma 1. Muestra `tareasEjecutadas`.

**O · Clonación de ficha y fuga por referencia** (Ej. 5)
`fichaOriginal = { nombre: "Lucía", curso: 1, direccion: { ciudad: "Madrid", cp: 28001 } }`. Clónala con `{ ...fichaOriginal }`, cambia en el clon `curso = 2` y `direccion.ciudad = "Sevilla"`. Imprime `fichaOriginal === clonDeFicha`, los dos `curso` y las dos `ciudad`, y explica en un comentario por qué la ciudad cambia en ambos.

**P · Cuenta bancaria con PIN privado** (Ej. 7)
Clase `CuentaBancaria` con `titular` público y `#pin` privado. `get pin()` devuelve `"**" + this.#pin.slice(-2)`. `set pin(nuevoPin)` solo cambia si es un string de exactamente 4 caracteres sin espacios; si no, `console.warn("PIN no válido")`. Crea `new CuentaBancaria("Alberto", "4829")`, prueba `"12 4"`, `"99"` y `"7351"` e imprime `miCuenta.pin` tras cada cambio.

**Q · Errores personalizados al validar edad** (Ej. 9)
Clase `EdadFueraDeRangoError` que herede de `Error`, con `constructor(mensaje, campo)` que llame a `super(mensaje)` y guarde `this.campo`. `validarEdad(edad)` lanza `TypeError("La edad debe ser un número entero")` si `!Number.isInteger(edad)` y `EdadFueraDeRangoError("La edad debe ser mayor que 0", "edad")` si `edad <= 0`. Prueba `-5`, `"veinte"` y `25` con `try / catch / finally`, distingue con `instanceof` (muestra `err.campo`) y que `finally` imprima siempre `"Comprobación terminada"`.

**R · Tiempos y contadores en consola** (Ej. 11)
`buscarEnArray(lista, elemento)` con un bucle `for` y `buscarEnSet(conjunto, elemento)` que devuelva `conjunto.has(elemento)`. `listaNombres = ["Ana", "Luis", "Marta", "Diego"]` y `conjuntoNombres = new Set(listaNombres)`. Agrupa con `console.group("ComparativaBusqueda")` / `groupEnd()`, mide cada función con `console.time` / `timeEnd`, cuenta con `console.count("busquedas")` y reinicia al final con `countReset`.

**S · Tabla truthy / falsy** (Ej. 12, PROHIBIDO `if` y `switch`)
`valoresPrueba = [0, "0", "", " ", null, undefined, false, [], {}]` y `tablaResultados = []`. Con `forEach`, añade por cada valor `{ texto: String(valor), tipo: typeof valor, evaluacion: valor ? "truthy" : "falsy", igualDebilFalse: valor == false, igualEstrictoFalse: valor === false }` y muestra `console.table(tablaResultados)`. Rellena la tabla a mano.

**T · Organización con ES Modules** (Ej. 14)
Indica la línea de `package.json` que permite `import`/`export`. `utilidadesRed.js` exporta nombrada `MAX_CONEXIONES = 10` y la clase `Servidor` (`constructor(ip)`), y por defecto `comprobarIp(ip)` que devuelve `` `Comprobando ${ip}` ``. `principal.js` importa `comprobarIp`, `MAX_CONEXIONES` renombrada como `LIMITE_CONEXIONES` y `Servidor`, crea un servidor y muestra el resultado.

**U · Permisos pendientes sin `if`** (Ej. 15, PROHIBIDO `if`)
`permisosActuales = new Set(["leer", "listar"])`, `permisosNecesarios = new Set(["leer", "escribir", "borrar", "listar"])` y `permisosFaltantes = new Set()`. Recorre los necesarios con `forEach` y añade los que falten **sin `if`** (pista: `!permisosActuales.has(permiso) && permisosFaltantes.add(permiso)`). Conviértelo en array con `[...permisosFaltantes]` e imprímelo.

---

## Soluciones

> Hazlo todo antes de mirar. Todas las respuestas del test están comprobadas ejecutándolas en Node.

### Test

| # | Respuesta | Por qué |
|---|---|---|
| 1 | `object object number` | fallo histórico de `null`; los arrays son objetos; NaN es de tipo number |
| 2 | `345 75` | con un string delante todo se concatena; `3+4` suma primero |
| 3 | `5 10 2` | `/` y `*` convierten a número; `true` vale 1 |
| 4 | `hola` | primer valor truthy |
| 5 | `0` | primer valor falsy |
| 6 | `11` | `a++` vale 5 y deja `a` en 6 → `5 + 6` |
| 7 | `true false false` | |
| 8 | `NaN 12` | `Number` necesita que todo sea número; `parseInt` lee hasta donde puede |
| 9 | `1 8 3.5` | |
| 10 | `true true false false` | `"0"` y `[]` son truthy |
| 11 | `sar ollo` | posiciones 2, 3 y 4; los 4 últimos |
| 12 | `2 4` | b0 a1 **n2** a3 **n4** a5 |
| 13 | `6` | los espacios cuentan |
| 14 | `false` | tras `toUpperCase` el texto es `"HOLA MUNDO"` y no contiene `"mundo"` en minúsculas |
| 15 | `true true false` | entre strings compara carácter a carácter: `"1"` < `"9"` |
| 16 | `AB` | case 1 sin `break` cae en el case 2 |
| 17 | `adulto` | `18 >= 18` |
| 18 | `25.5 string` | `toFixed` devuelve texto |
| 19 | `9` | 3 → 5 → 10 → 9 |
| 20 | `Agotado` | `0` es falsy |
| 21 | `0` y `2` | el 1 se salta y en el 3 se sale |
| 22 | `los` | cada letra se pone delante |
| 23 | `ab` | `for...in` recorre las claves |
| 24 | `1` | el `do` se ejecuta una vez aunque la condición sea falsa |
| 25 | `10` | 1+2+3+4 |
| 26 | `[2, 3, 4] 3` | push añade el 4, shift quita el 1 |
| 27 | `[20, 30]` y `[10, "x", 40, 50]` | slice copia; splice borra 2 desde la posición 1 y mete "x" |
| 28 | `1 false 3-7-2 3` | |
| 29 | `6` | la longitud es la última posición + 1 (quedan huecos vacíos) |
| 30 | `aloh` | |
| 31 | `3` | `1`, `2` y `"2"` (el número y el texto son distintos) |
| 32 | `5 2 undefined` | `set` sobre una clave existente la actualiza |
| 33 | `6 6 0` | con `null` no se usa el valor por defecto: `3 * null` = 0 |
| 34 | `undefined` | no hay `return` |
| 35 | `[2, 4] [1, 4, 9]` | |
| 36 | `false true` | dos objetos distintos nunca son iguales |
| 37 | `Hola, soy Leo` y `undefined` | |
| 38 | `guau sonido genérico` | Perro sobrescribe; Pez hereda |
| 39 | `Cantidad no válida` y `50` | el `throw` corta antes de sumar |
| 40 | `string` y `"201"` | `.value` siempre es texto: hay que usar `Number()` |

### A · Tarifa de parking

```js
let horas = 10, tipoVehiculo = "coche", esResidente = true;

if (typeof horas !== "number") {
  console.log("Error: las horas deben ser un número");
} else {
  let total;
  switch (tipoVehiculo) {
    case "coche":
      total = horas * 2;
      break;
    case "moto":
      total = horas * 1;
      break;
    default:
      total = 20;
      console.log("Vehículo no reconocido");
  }
  if (esResidente) total -= 3;
  if (horas > 8) total *= 0.8;
  const tipoEstancia = horas > 8 ? "Larga estancia" : "Estancia corta";
  console.log(tipoEstancia + " | Total: " + total + "€");
}
// Con 10 h, coche y residente: 20 - 3 = 17 → 17 * 0.8 = 13.6
// En la consola sale "Larga estancia | Total: 13.600000000000001€": JavaScript no guarda
// los decimales de forma exacta. Si quieres 13.6, usa total.toFixed(2) al mostrarlo.
```

### B · Cola de una atracción

```js
let cola = ["Ana", "Carlos", "Bea", "David"];
cola.unshift("Zoe", "Leo");          // ["Zoe","Leo","Ana","Carlos","Bea","David"]
cola.push("Mateo");
cola.pop();                          // quita a Mateo
const atendido = cola.shift();       // quita a Zoe
console.log("Atendido: " + atendido);

for (let i = 0; i < cola.length; i++) {
  if (i % 2 === 0) console.log("Preferente: " + cola[i]);
  else console.log("Estándar: " + cola[i]);
}

const trozo = cola.slice(1, 4);      // posiciones 1, 2 y 3 (el 4 no se incluye)
console.log(trozo);                  // ["Ana", "Carlos", "Bea"]
// cola final: ["Leo", "Ana", "Carlos", "Bea", "David"]
```

### C · Correos y notas

```js
const correos = ["ana@daw.com", "luis@daw.com", "ana@daw.com", "sin-arroba.com"];
const validos = new Set();
for (const correo of correos) {
  if (correo.includes("@")) validos.add(correo);
}
console.log("Correos válidos: " + validos.size);   // 2

const notas = new Map([["Ana", [7, 8, 9]], ["Luis", [4, 5, 3]]]);

const media = (lista) => {
  let suma = 0;
  for (const n of lista) suma += n;
  return suma / lista.length;
};

for (const [alumno, lista] of notas) {
  const m = media(lista);
  console.log(`${alumno}: ${m} (${m >= 5 ? "Aprobado" : "Suspenso"})`);
}
// Ana: 8 (Aprobado) · Luis: 4 (Suspenso)
```

### D · Clase con excepciones

```js
class CuentaBancaria {
  #saldo = 0;
  constructor(titular) {
    this.titular = titular;
  }
  get saldo() {
    return this.#saldo;
  }
  ingresar(cantidad) {
    if (typeof cantidad !== "number" || cantidad <= 0) {
      throw new Error("Cantidad no válida");
    }
    this.#saldo += cantidad;
  }
  retirar(cantidad) {
    if (cantidad > this.#saldo) {
      throw new Error("Saldo insuficiente");
    }
    this.#saldo -= cantidad;
  }
}

class CuentaAhorro extends CuentaBancaria {
  constructor(titular, interes) {
    super(titular);
    this.interes = interes;
  }
}

const cuenta = new CuentaBancaria("Riga");
try {
  cuenta.ingresar(100);
  cuenta.retirar(150);
} catch (error) {
  console.log(error.message);        // Saldo insuficiente
}
console.log(cuenta.saldo);           // 100
```

### E · DOM sencillo

```js
document.getElementById("enviar").addEventListener("click", () => {
  const nombre = document.getElementById("nombre").value.trim();
  const edad = Number(document.getElementById("edad").value);
  const mensaje = document.getElementById("mensaje");

  if (nombre === "") {
    mensaje.innerHTML = "Falta el nombre";
  } else {
    const tipo = edad >= 18 ? "mayor de edad" : "menor de edad";
    mensaje.innerHTML = `Hola, ${nombre}. Eres ${tipo}`;
  }
  document.getElementById("nombre").value = "";
  document.getElementById("edad").value = "";
});
```

### F · Mini aplicación

```js
class Producto {
  constructor(codigo, precio, unidades) {
    this.codigo = codigo.toUpperCase();
    this.precio = precio;
    this.unidades = unidades;
  }
  total() {
    return this.precio * this.unidades;
  }
}

const iva = new Map([["general", 0.21], ["reducido", 0.10]]);
const inventario = [];
const codigos = new Set();

function registrar(codigo, precio, unidades) {
  try {
    if (codigo.trim() === "") throw new Error("El código no puede estar vacío");
    if (codigos.has(codigo.toUpperCase())) throw new Error("El código ya existe");
    if (typeof precio !== "number" || precio <= 0) throw new Error("Precio no válido");

    const p = new Producto(codigo, precio, unidades);
    inventario.push(p);
    codigos.add(p.codigo);
    console.log(`Registrado ${p.codigo}. Total: ${p.total()} €`);
  } catch (error) {
    console.log("Error: " + error.message);
  }
}

function informe() {
  let suma = 0;
  inventario.forEach(p => { suma += p.total(); });
  console.log("Valor total del inventario: " + suma + " €");
}

registrar("ab1", 10, 3);   // Registrado AB1. Total: 30 €
registrar("AB1", 5, 1);    // Error: El código ya existe
registrar("cd2", -4, 1);   // Error: Precio no válido
informe();                 // Valor total del inventario: 30 €
```

### G · Media de notas

1. `i <= notas.length` lee `notas[3]`, que es `undefined` → `NaN`. Va `i < notas.length`.
2. `let suma = 0` dentro del `for`: se reinicia en cada vuelta y **no existe fuera del bloque** → `ReferenceError: suma is not defined` (es lo primero que salta). Se declara antes del bucle.
3. Falta `return`: la función devolvería `undefined`.
4. `if (m = 8)` asigna 8 (truthy) y siempre entra. Va `===`.

```js
function media(notas) {
  let suma = 0;
  for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
  }
  return suma / notas.length;
}
const m = media([6, 8, 10]);
if (m === 8) console.log("Notable");   // Notable
```

### H · Día de la semana

1. `switch` compara con `===`: `"3"` (string) no es igual a `3` → solo sale `Día no válido`. Convierte: `switch (Number(entrada))`.
2. Faltan los `break`: una vez dentro de `case 3` también ejecutaría el `default`.
3. `entrada + 2` concatena → `"32"`. Va `Number(entrada) + 2`.

```js
let entrada = "3";
const dia = Number(entrada);
switch (dia) {
  case 1: console.log("Lunes"); break;
  case 2: console.log("Martes"); break;
  case 3: console.log("Miércoles"); break;
  default: console.log("Día no válido");
}
console.log("Dentro de dos días: " + (dia + 2));
// Miércoles
// Dentro de dos días: 5
```

### I · Clase con herencia

1. `nombre = nombre` no guarda nada en el objeto → `this.nombre = nombre`.
2. `this.precio = precio`: `precio` solo tiene `get` → `TypeError: Cannot set property precio … which has only a getter`. Va `this.#precio = precio`.
3. `this.fin` antes de `super()` → `ReferenceError`. `super(...)` va primero.
4. `Oferta(...)` sin `new` → `TypeError: Class constructor Oferta cannot be invoked without 'new'`.
5. `throw "texto"` → `e.message` sería `undefined`. Va `throw new Error("Descuento no válido")`.
6. `precio * pct / 100` deja el 20 % del precio (10). Un descuento del 20 % es `precio * (100 - pct) / 100`.

```js
class Producto {
  #precio;
  constructor(nombre, precio) {
    this.nombre = nombre;
    this.#precio = precio;
  }
  get precio() { return this.#precio; }
  aplicarDescuento(pct) {
    if (pct < 0 || pct > 100) throw new Error("Descuento no válido");
    this.#precio = this.#precio * (100 - pct) / 100;
  }
}
class Oferta extends Producto {
  constructor(nombre, precio, fin) {
    super(nombre, precio);
    this.fin = fin;
  }
}
const o = new Oferta("Teclado", 50, "31/12");
try {
  o.aplicarDescuento(20);
  console.log(o.nombre + ": " + o.precio);   // Teclado: 40
} catch (e) {
  console.log(e.message);
}
```

### J · Botón que suma

1. `getElementById("#btn")` busca un id que se llama `#btn` → `null` → `TypeError: Cannot read properties of null (reading 'addEventListener')`. Va sin `#`.
2. `sumar()` con paréntesis ejecuta la función al cargar y pasa `undefined` al evento. Va `sumar` sin paréntesis.
3. `.value` es string: `0 + "10"` → `"010"`. Va `Number(...)`.

```js
let total = 0;
const btn = document.getElementById("btn");
btn.addEventListener("click", sumar);
function sumar() {
  const cantidad = Number(document.getElementById("cantidad").value);
  total = total + cantidad;
  document.getElementById("resultado").innerHTML = "Total: " + total;
}
// Escribes 10 y clic → Total: 10; otro clic → Total: 20
```

### K · Stock con Map y Set

1. `stock.add` no existe en un Map → `TypeError: stock.add is not a function` (lo primero que salta). Va `stock.set`.
2. `for...in` sobre un Map no recorre nada. Va `for...of`.
3. `unidades = 0` asigna (falsy) y nunca entra. Va `===`.
4. `agotados.length` es `undefined`. Va `agotados.size`.
5. `stock["manzana"]` es `undefined`. Va `stock.get("manzana")`.

```js
const stock = new Map();
stock.set("manzana", 5);
stock.set("pera", 0);
stock.set("kiwi", 3);
const agotados = new Set();
for (const [fruta, unidades] of stock) {
  if (unidades === 0) agotados.add(fruta);
}
console.log("Agotados: " + agotados.size);   // Agotados: 1
console.log(stock.get("manzana"));            // 5
```

### L · Módulos

1. `iva` es `export default`: no va entre llaves → `SyntaxError: … does not provide an export named 'iva'`.
2. En `.mjs` la ruta lleva la extensión: `"./util.mjs"` (sin ella, `Cannot find module`).
3. `require` no existe en un `.mjs` → `ReferenceError: require is not defined in ES module scope`. O se usa `import`, o el archivo pasa a `.cjs`.
4. `tipo` no existe (es `TIPO`) → `ReferenceError`.

```js
// main.mjs
import iva, { TIPO } from "./util.mjs";
import Rectangle from "./rectangle.cjs";   // un .mjs puede importar un .cjs (module.exports = default)
console.log(iva(100), TIPO);               // 121 21
```

### M · Mezcla de configuración con objetos anidados

```js
const configBase = { servidor: "127.0.0.1", puerto: 3000, ssl: false, opciones: { tiempoEspera: 5000, reintentos: 2 } };

const combinarConfig = (configExtra = {}) => ({
  ...configBase,
  ...configExtra,
  // si no mezclas opciones aparte, configExtra.opciones machaca el objeto entero y se pierde reintentos
  opciones: { ...configBase.opciones, ...configExtra.opciones },
});

const configFinal = combinarConfig({ puerto: 8443, ssl: true, opciones: { tiempoEspera: 0 } });
const { servidor, ssl, opciones: { tiempoEspera: limiteTiempo } } = configFinal;
console.log(servidor, ssl, limiteTiempo);   // 127.0.0.1 true 0
console.assert(limiteTiempo > 0, "El tiempo límite debe ser mayor que 0");
// Assertion failed: El tiempo límite debe ser mayor que 0   (assert solo escribe si la condición es false)
```

Claves: `({ … })` con paréntesis para devolver un objeto desde una flecha; lo que va **después** en el spread gana; `...undefined` no da error.

### N · Cola de tareas

```js
let colaTareas = ["INICIO", "LIMPIEZA", "SINCRONIZAR", "PARADA_CRITICA", "INFORME", "VERIFICAR"];
let tareasEjecutadas = 0;

colaTareas.shift();                       // quita "INICIO"
colaTareas.push("ARCHIVAR");
const loteActual = colaTareas.slice(0, 4); // ["LIMPIEZA","SINCRONIZAR","PARADA_CRITICA","INFORME"]

for (let i = 0; i < loteActual.length; i++) {
  if (loteActual[i] === "LIMPIEZA") continue;
  if (loteActual[i] === "PARADA_CRITICA") {
    console.warn("Proceso detenido por PARADA_CRITICA");
    break;
  }
  tareasEjecutadas++;
}
console.log("Tareas ejecutadas: " + tareasEjecutadas);   // 1 (solo SINCRONIZAR)
```

### O · Clonación de ficha y fuga por referencia

```js
const fichaOriginal = { nombre: "Lucía", curso: 1, direccion: { ciudad: "Madrid", cp: 28001 } };
const clonDeFicha = { ...fichaOriginal };
clonDeFicha.curso = 2;
clonDeFicha.direccion.ciudad = "Sevilla";

console.log(fichaOriginal === clonDeFicha);                                  // false
console.log(fichaOriginal.curso, clonDeFicha.curso);                          // 1 2
console.log(fichaOriginal.direccion.ciudad, clonDeFicha.direccion.ciudad);    // Sevilla Sevilla
// === da false porque son dos objetos distintos en memoria (compara referencias, no contenido).
// El spread hace una copia SUPERFICIAL: copia curso (primitivo) pero de direccion copia
// la referencia, así que los dos apuntan al mismo objeto direccion.
// Para copiarlo todo: structuredClone(fichaOriginal).
```

### P · Cuenta bancaria con PIN privado

```js
class CuentaBancaria {
  #pin;
  constructor(titular, pin) {
    this.titular = titular;
    this.#pin = pin;
  }
  get pin() {
    return "**" + this.#pin.slice(-2);
  }
  set pin(nuevoPin) {
    if (typeof nuevoPin === "string" && nuevoPin.length === 4 && !nuevoPin.includes(" ")) {
      this.#pin = nuevoPin;
    } else {
      console.warn("PIN no válido");
    }
  }
}
const miCuenta = new CuentaBancaria("Alberto", "4829");
miCuenta.pin = "12 4"; console.log(miCuenta.pin);   // PIN no válido · **29
miCuenta.pin = "99";   console.log(miCuenta.pin);   // PIN no válido · **29
miCuenta.pin = "7351"; console.log(miCuenta.pin);   // **51
```

`miCuenta.pin = …` llama al **set**; `miCuenta.pin` llama al **get** (sin paréntesis).

### Q · Errores personalizados al validar edad

```js
class EdadFueraDeRangoError extends Error {
  constructor(mensaje, campo) {
    super(mensaje);                       // primero super, luego this
    this.name = "EdadFueraDeRangoError";
    this.campo = campo;
  }
}

function validarEdad(edad) {
  if (!Number.isInteger(edad)) throw new TypeError("La edad debe ser un número entero");
  if (edad <= 0) throw new EdadFueraDeRangoError("La edad debe ser mayor que 0", "edad");
  return edad;
}

for (const edad of [-5, "veinte", 25]) {
  try {
    console.log("Edad válida: " + validarEdad(edad));
  } catch (err) {
    if (err instanceof TypeError) {
      console.log("TypeError: " + err.message);
    } else if (err instanceof EdadFueraDeRangoError) {
      console.log(err.message + " (campo: " + err.campo + ")");
    }
  } finally {
    console.log("Comprobación terminada");
  }
}
// La edad debe ser mayor que 0 (campo: edad) · Comprobación terminada
// TypeError: La edad debe ser un número entero · Comprobación terminada
// Edad válida: 25 · Comprobación terminada
```

### R · Tiempos y contadores en consola

```js
function buscarEnArray(lista, elemento) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === elemento) return true;
  }
  return false;
}
function buscarEnSet(conjunto, elemento) {
  return conjunto.has(elemento);
}

const listaNombres = ["Ana", "Luis", "Marta", "Diego"];
const conjuntoNombres = new Set(listaNombres);

console.group("ComparativaBusqueda");
console.time("array");
console.log(buscarEnArray(listaNombres, "Diego"));   // true
console.timeEnd("array");                            // array: 0.5ms (varía)
console.count("busquedas");                          // busquedas: 1
console.time("set");
console.log(buscarEnSet(conjuntoNombres, "Diego"));  // true
console.timeEnd("set");                              // set: 0.06ms (varía)
console.count("busquedas");                          // busquedas: 2
console.groupEnd();
console.countReset("busquedas");
```

`time` y `timeEnd` llevan **la misma etiqueta**. El Set busca directo (`has`); el array recorre uno a uno.

### S · Tabla truthy / falsy

```js
const valoresPrueba = [0, "0", "", " ", null, undefined, false, [], {}];
const tablaResultados = [];
valoresPrueba.forEach(valor => {
  tablaResultados.push({
    texto: String(valor),
    tipo: typeof valor,
    evaluacion: valor ? "truthy" : "falsy",
    igualDebilFalse: valor == false,
    igualEstrictoFalse: valor === false,
  });
});
console.table(tablaResultados);
```

| valor | texto | tipo | evaluacion | `== false` | `=== false` |
|---|---|---|---|---|---|
| `0` | `"0"` | number | falsy | true | false |
| `"0"` | `"0"` | string | **truthy** | **true** | false |
| `""` | `""` | string | falsy | true | false |
| `" "` | `" "` | string | **truthy** | **true** | false |
| `null` | `"null"` | **object** | falsy | **false** | false |
| `undefined` | `"undefined"` | undefined | falsy | **false** | false |
| `false` | `"false"` | boolean | falsy | true | **true** |
| `[]` | `""` | object | **truthy** | **true** | false |
| `{}` | `"[object Object]"` | object | truthy | false | false |

Trampas: `null` y `undefined` son falsy pero **no** son `== false`; `"0"`, `" "` y `[]` son truthy pero **sí** son `== false` (se convierten a 0).

### T · Organización con ES Modules

```js
// package.json → la línea es:   "type": "module",

// utilidadesRed.js
export const MAX_CONEXIONES = 10;
export class Servidor {
  constructor(ip) {
    this.ip = ip;
  }
}
export default function comprobarIp(ip) {
  return `Comprobando ${ip}`;
}

// principal.js
import comprobarIp, { MAX_CONEXIONES as LIMITE_CONEXIONES, Servidor } from "./utilidadesRed.js";
const servidor = new Servidor("192.168.1.10");
console.log(comprobarIp(servidor.ip));          // Comprobando 192.168.1.10
console.log("Límite: " + LIMITE_CONEXIONES);    // Límite: 10
```

El `default` va **primero y sin llaves**; las nombradas entre llaves; `as` renombra; la ruta lleva `./` y `.js`.

### U · Permisos pendientes sin if

```js
const permisosActuales = new Set(["leer", "listar"]);
const permisosNecesarios = new Set(["leer", "escribir", "borrar", "listar"]);
const permisosFaltantes = new Set();

permisosNecesarios.forEach(permiso => {
  !permisosActuales.has(permiso) && permisosFaltantes.add(permiso);
});
console.log([...permisosFaltantes]);   // [ 'escribir', 'borrar' ]
```

`a && b` solo ejecuta `b` si `a` es truthy: es un `if` sin `if`. Alternativa: el ternario.

---

**Más práctica**: el simulador del profesor (https://sites.google.com/view/simulador-programacion-web/p%C3%A1gina-principal), los exámenes 1B y 1C en `0612-DWEC-Entorno-Cliente/Examenes/` y el apartado 10 de [`Apuntes/RESUMEN.md`](../0612-DWEC-Entorno-Cliente/Apuntes/RESUMEN.md), con las preguntas reales resueltas.
