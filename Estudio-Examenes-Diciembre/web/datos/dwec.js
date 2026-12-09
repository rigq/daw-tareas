// DWEC · JavaScript: test, tarjetas y laboratorio. Las respuestas del test están comprobadas en Node.
(window.MATERIAS ??= {}).dwec = (() => {
  const C = (c, ok, no, e) => ({ q: '¿Qué muestra la consola?', c, ok, no, e });
  const test = [
    C('console.log(typeof null, typeof [], typeof NaN)', 'object object number', ['null array NaN', 'null object number', 'object array undefined'], '`typeof null` da "object" por un fallo histórico; los arrays son objetos; NaN es de tipo number.'),
    C('console.log("3" + 4 + 5, 3 + 4 + "5")', '345 75', ['12 12', '345 345', '39 75'], 'Se lee de izquierda a derecha: con un string delante todo se concatena; `3 + 4` suma antes de llegar al "5".'),
    C('console.log("10" / "2", "5" * "2", true + 1)', '5 10 2', ['NaN NaN NaN', '5 52 true1', '5 10 NaN'], '`/` y `*` convierten a número; `true` vale 1.'),
    C('console.log(0 || "" || "hola" || "x")', 'hola', ['0', 'x', 'true'], '`||` devuelve el primer valor truthy.'),
    C('console.log(1 && 0 && "x")', '0', ['x', '1', 'false'], '`&&` devuelve el primer valor falsy.'),
    C('let a = 5;\nconsole.log(a++ + a)', '11', ['10', '12', '6'], '`a++` vale 5 y deja `a` en 6: 5 + 6.'),
    C('console.log(null == undefined, null === undefined, NaN === NaN)', 'true false false', ['true false true', 'false false false', 'true true false'], 'NaN no es igual ni a sí mismo.'),
    C('console.log(Number("12px"), parseInt("12px"))', 'NaN 12', ['12 12', 'NaN NaN', '12 NaN'], '`Number` necesita que todo sea número; `parseInt` lee hasta donde puede.'),
    C('console.log(10 % 3, 2 ** 3, 7 / 2)', '1 8 3.5', ['3 6 3', '1 6 3.5', '3.33 8 3'], '`%` es el resto; `**` la potencia.'),
    C('console.log(Boolean("0"), Boolean([]), Boolean(""), Boolean(0))', 'true true false false', ['false false false false', 'false true false false', 'true false false false'], '"0" y [] son truthy; "" y 0 son falsy.'),
    C('console.log("Desarrollo".slice(2, 5), "Desarrollo".slice(-4))', 'sar ollo', ['sarr ollo', 'esa rrol', 'sa llo'], 'Posiciones 2, 3 y 4 (el 5 no se incluye); los 4 últimos.'),
    C('console.log("banana".indexOf("na"), "banana".lastIndexOf("na"))', '2 4', ['2 5', '3 5', '1 4'], 'b0 a1 **n2** a3 **n4** a5.'),
    C('console.log(" Hola ".length)', '6', ['4', '5', '8'], 'Los espacios cuentan.'),
    C('console.log("Hola Mundo".toUpperCase().includes("mundo"))', 'false', ['true', 'MUNDO', 'undefined'], 'Tras `toUpperCase` el texto es "HOLA MUNDO": no contiene "mundo" en minúsculas.'),
    C('console.log("b" > "a", "10" < "9", 10 < 9)', 'true true false', ['true false false', 'false true false', 'NaN false false'], 'Entre strings compara carácter a carácter: "1" va antes que "9".'),
    C('let x = 1, r = "";\nswitch (x) {\n  case 1: r += "A";\n  case 2: r += "B"; break;\n  case 3: r += "C";\n}\nconsole.log(r);', 'AB', ['A', 'ABC', 'B'], 'El case 1 no tiene break: cae en el case 2 (fall-through).'),
    C('let edad = 18;\nconsole.log(edad >= 18 ? "adulto" : "menor")', 'adulto', ['menor', 'true', 'undefined'], '18 >= 18 es true.'),
    C('console.log((25.456).toFixed(1), typeof (25.456).toFixed(1))', '25.5 string', ['25.5 number', '25.4 string', '26 number'], '`toFixed` redondea y devuelve un string.'),
    C('let c = 3; c += 2; c *= 2; c--;\nconsole.log(c)', '9', ['10', '8', '11'], '3 → 5 → 10 → 9.'),
    C('let stock = 0;\nconsole.log(stock ? "Hay" : "Agotado")', 'Agotado', ['Hay', '0', 'undefined'], '0 es falsy.'),
    C('for (let i = 0; i < 5; i++) {\n  if (i === 1) continue;\n  if (i === 3) break;\n  console.log(i);\n}', '0 y 2', ['0, 1 y 2', '0, 2 y 4', '2'], 'El 1 se salta con continue y en el 3 se sale con break.'),
    C('let t = "";\nfor (const l of "sol") t = l + t;\nconsole.log(t)', 'los', ['sol', 's o l', 'lso'], 'Cada letra se pone delante: invierte el texto.'),
    C('const o = { a: 1, b: 2 };\nlet ks = "";\nfor (const k in o) ks += k;\nconsole.log(ks)', 'ab', ['12', 'a1b2', 'undefined'], '`for...in` recorre las claves.'),
    C('let n = 0;\ndo { n++ } while (n < 0);\nconsole.log(n)', '1', ['0', 'Bucle infinito', '-1'], 'El `do` se ejecuta una vez aunque la condición sea falsa.'),
    C('let s = 0;\nfor (let i = 1; i <= 4; i++) s += i;\nconsole.log(s)', '10', ['4', '6', '15'], '1 + 2 + 3 + 4.'),
    C('let arr = [1, 2, 3];\narr.push(4); arr.shift();\nconsole.log(arr, arr.length)', '[2, 3, 4] 3', ['[1, 2, 3] 3', '[1, 2, 3, 4] 4', '[2, 3] 2'], '`push` añade el 4 al final y `shift` quita el 1 del principio.'),
    C('let arr = [10, 20, 30, 40, 50];\nconsole.log(arr.slice(1, 3));\narr.splice(1, 2, "x");\nconsole.log(arr);', '[20, 30] y [10, "x", 40, 50]', ['[20, 30, 40] y [10, "x", 50]', '[20, 30] y [10, 20, 30, 40, 50]', '[10, 20] y [10, "x", 30, 40, 50]'], '`slice` copia sin tocar; `splice` borra 2 desde la posición 1 y mete "x".'),
    C('const a = [3, 7, 2];\nconsole.log(a.indexOf(7), a.includes(5), a.join("-"), a.length)', '1 false 3-7-2 3', ['2 false 3-7-2 3', '1 true 3,7,2 3', '1 false 372 3'], ''),
    C('const v = [1, 2, 3];\nv[5] = 6;\nconsole.log(v.length)', '6', ['4', '3', 'Error'], 'La longitud es la última posición + 1 (quedan huecos vacíos).'),
    C('console.log([..."hola"].reverse().join(""))', 'aloh', ['hola', 'a,l,o,h', 'h,o,l,a'], 'Separa en letras, las invierte y las une.'),
    C('console.log(new Set([1, 1, 2, "2"]).size)', '3', ['4', '2', '1'], '1, 2 y "2": el número y el texto son distintos.'),
    C('const m = new Map([["a", 1]]);\nm.set("a", 5); m.set("b", 2);\nconsole.log(m.get("a"), m.size, m.get("z"))', '5 2 undefined', ['1 2 undefined', '5 3 null', '1 3 undefined'], '`set` sobre una clave que ya existe la actualiza.'),
    C('function f(a, b = 2) { return a * b }\nconsole.log(f(3), f(3, undefined), f(3, null))', '6 6 0', ['6 6 6', '6 NaN 0', '6 undefined null'], 'El valor por defecto se usa con undefined, no con null: 3 * null = 0.'),
    C('function g() { }\nconsole.log(g())', 'undefined', ['null', '""', 'Error'], 'Sin `return` devuelve undefined.'),
    C('console.log([1, 2, 3, 4].filter(n => n % 2 === 0), [1, 2, 3].map(n => n * n))', '[2, 4] [1, 4, 9]', ['[1, 3] [1, 4, 9]', '[2, 4] [2, 4, 6]', '[true, false] [1, 4, 9]'], '`filter` se queda con los que cumplen; `map` transforma cada uno.'),
    C('const p = { nombre: "Ana" };\nconst q = { nombre: "Ana" };\nconsole.log(p == q, p.nombre === q.nombre)', 'false true', ['true true', 'false false', 'true false'], 'Dos objetos distintos nunca son iguales, aunque se parezcan.'),
    C('const persona = {\n  nombre: "Leo",\n  saludar() { return "Hola, soy " + this.nombre }\n};\nconsole.log(persona.saludar());\ndelete persona.nombre;\nconsole.log(persona.nombre);', '"Hola, soy Leo" y undefined', ['"Hola, soy Leo" y "Leo"', '"Hola, soy undefined" y undefined', '"Hola, soy Leo" y un error'], '`delete` borra la propiedad.'),
    C('class Animal {\n  constructor(n) { this.nombre = n }\n  sonido() { return "sonido genérico" }\n}\nclass Perro extends Animal { sonido() { return "guau" } }\nclass Pez extends Animal {\n  constructor(n, t) { super(n); this.tam = t }\n}\nconsole.log(new Perro("Toby").sonido(), new Pez("Nemo", "pequeño").sonido());', 'guau sonido genérico', ['guau guau', 'sonido genérico sonido genérico', 'guau y un error'], 'Perro sobrescribe el método; Pez lo hereda de Animal.'),
    C('class C {\n  #s = 0;\n  get saldo() { return this.#s }\n  ingresar(x) {\n    if (x <= 0) throw new Error("Cantidad no válida");\n    this.#s += x;\n  }\n}\nconst c = new C(); c.ingresar(50);\ntry { c.ingresar(-5) } catch (e) { console.log(e.message) }\nconsole.log(c.saldo);', '"Cantidad no válida" y 50', ['"Cantidad no válida" y 45', '50 y "Cantidad no válida"', 'Un error sin capturar'], 'El `throw` corta antes de sumar y salta al catch.'),
    { q: 'En un `<input type="number" id="edad">` el usuario escribe 20. ¿Qué dan `typeof campo.value` y `campo.value + 1`?', ok: 'string y "201"', no: ['number y 21', 'string y 21', 'number y "201"'], e: '`.value` siempre es texto: conviértelo con `Number()`.' },
    C('let nombre-Dia = "lunes";', 'Error de sintaxis', ['lunes', 'undefined', 'NaN'], 'Los nombres de variable no pueden llevar guion.'),
    { q: '¿Qué método comprueba que un token empieza por "Bearer "?', ok: '`token.startsWith("Bearer ")`', no: ['`token.includes("Bearer ")`', '`token.endsWith("Bearer ")`', '`token.indexOf("Bearer ") === -1`'], e: '`includes` también lo encontraría en medio.' },
    C('let c = 5;\nconsole.log(c++ + ++c, c)', '12 7', ['11 6', '12 6', '10 7'], '`c++` vale 5 (c pasa a 6) y `++c` vale 7.'),
    C('console.log(!true || 3 > 3 && 3 <= 5)', 'false', ['true', 'undefined', '3'], '`&&` va antes: `3 > 3 && …` es false; `false || false`.'),
    C('console.log([] == false, [] === false, "" == 0)', 'true false true', ['false false false', 'true true true', 'false false true'], 'Con `==` hay coerción: [] → "" → 0.'),
  ];

  const T = (t, a, b) => ({ t, a, b });
  const tarjetas = [
    T('Tipos', '¿Qué devuelve `typeof null`?', '`"object"`: un fallo histórico del lenguaje. Cae en examen.'),
    T('Tipos', '¿Cuáles son los 6 valores falsy?', '`false`, `0`, `""`, `null`, `undefined` y `NaN`. Todo lo demás es truthy, incluidos `"0"`, `[]` y `{}`.'),
    T('Tipos', 'Diferencia entre `let`, `const` y `var`', '`let` se puede reasignar; `const` no; ambos tienen alcance de bloque. `var` es el antiguo (alcance de función): evítalo.'),
    T('Tipos', '¿Qué vale una variable declarada sin valor (`let x;`)?', '`undefined`'),
    T('Operadores', '`"5" + 2` y `"5" - 2`', '`"52"` (el + con un string concatena) y `3` (el - convierte a número).'),
    T('Operadores', 'Diferencia entre `==` y `===`', '`==` compara solo el valor y convierte tipos. `===` compara valor y tipo. Usa siempre `===`.'),
    T('Operadores', 'Diferencia entre `x++` y `++x`', '`x++` usa el valor viejo y luego suma. `++x` suma primero y luego usa el valor.'),
    T('Operadores', '¿Qué devuelve `a || b`?', 'El primer valor truthy (o el último si no hay ninguno). Sirve para valores por defecto: `null || "Invitado"`.'),
    T('Operadores', '¿Qué devuelve `a && b`?', 'El primer valor falsy (o el último si todos son truthy).'),
    T('Operadores', '¿Qué va antes, `&&` o `||`?', '`&&`, igual que la multiplicación va antes que la suma.'),
    T('Strings', '¿Qué hace `s.slice(1, 4)`?', 'Devuelve los caracteres de las posiciones 1, 2 y 3 (el final no se incluye). No modifica `s`.'),
    T('Strings', '¿Qué devuelve `indexOf` si no encuentra el texto?', '`-1`'),
    T('Strings', 'Último carácter de un string `s`', '`s[s.length - 1]`'),
    T('Strings', 'Métodos para comprobar el principio, el final o si contiene un texto', '`startsWith`, `endsWith` e `includes`. Devuelven true o false.'),
    T('Strings', '¿Qué hace `trim()`?', 'Quita los espacios de los extremos. Devuelve un string nuevo.'),
    T('Strings', '¿Qué devuelve `(3.456).toFixed(1)`?', 'El string `"3.5"`: redondea y devuelve texto.'),
    T('Condicionales', '¿Qué pasa si un `case` no tiene `break`?', 'Fall-through: la ejecución sigue por los `case` siguientes hasta el próximo `break`.'),
    T('Condicionales', '¿Cómo compara `switch`?', 'Con `===` (valor y tipo): `switch("2")` no entra en `case 2`.'),
    T('Condicionales', 'Sintaxis del ternario', '`condición ? valorSiSí : valorSiNo`'),
    T('Bucles', 'Diferencia entre `for...of` y `for...in`', '`for...of` recorre los valores (array, string, Set, Map). `for...in` recorre las claves de un objeto.'),
    T('Bucles', '¿Qué bucle se ejecuta al menos una vez?', '`do { … } while (cond)`: comprueba la condición después.'),
    T('Bucles', 'Diferencia entre `break` y `continue`', '`break` sale del bucle. `continue` salta al siguiente giro.'),
    T('Arrays', '`push`, `pop`, `unshift`, `shift`', '`push` añade al final · `pop` quita el último · `unshift` añade al principio · `shift` quita el primero.'),
    T('Arrays', 'Diferencia entre `slice` y `splice`', '`slice(a, b)` devuelve una copia y no modifica. `splice(inicio, cuántos, ...nuevos)` borra o sustituye y sí modifica.'),
    T('Arrays', 'Quitar los duplicados de un array', '`[...new Set(array)]` o `Array.from(new Set(array))`'),
    T('Arrays', '¿Qué hacen `filter`, `map` y `reduce`?', '`filter` se queda con los que cumplen · `map` transforma cada elemento · `reduce` los junta en un valor.'),
    T('Set y Map', 'Métodos de un Set', '`add`, `has`, `delete` y la propiedad `size` (no `length`).'),
    T('Set y Map', 'Métodos de un Map', '`set`, `get`, `has`, `delete`, `clear`, `keys`, `values` y la propiedad `size`.'),
    T('Set y Map', 'Recorrer un Map con `for...of`', '`for (const [clave, valor] of mapa) { … }`'),
    T('Funciones', '¿Qué devuelve una función sin `return`?', '`undefined`'),
    T('Funciones', '¿Cuándo se usa un parámetro por defecto?', 'Cuando el argumento no llega o llega como `undefined`. Con `null` no se usa.'),
    T('Funciones', 'Tres formas de escribir una función', 'Declaración: `function suma(a, b) { … }`\nAnónima: `const resta = function (a, b) { … };`\nFlecha: `const doble = n => n * 2;`'),
    T('Funciones', '¿Qué es una función de orden superior?', 'La que recibe otra función como parámetro, como `forEach`, `filter` o `map`.'),
    T('Objetos', 'Dos formas de leer una propiedad', 'Notación punto `persona.nombre` y corchetes `persona["nombre"]`.'),
    T('Objetos', '¿Cómo se borra una propiedad?', '`delete objeto.propiedad`. Después vale `undefined`.'),
    T('Objetos', '¿`{ a: 1 } === { a: 1 }`?', '`false`: son dos objetos distintos aunque tengan el mismo contenido.'),
    T('Clases', '¿Para qué sirve el `constructor`?', 'Se ejecuta al hacer `new` y da valor inicial a las propiedades con `this`.'),
    T('Clases', '¿Cómo se hace una propiedad privada?', 'Con `#` delante: `#saldo`. No se puede leer desde fuera; se expone con un `get`.'),
    T('Clases', '¿Qué hacen `extends` y `super()`?', '`extends` hereda de otra clase. `super(…)` llama al constructor de la madre y es obligatorio antes de usar `this`.'),
    T('Excepciones y DOM', '¿Qué pasa al ejecutar `throw new Error("x")` dentro de un `try`?', 'Se salta directamente al `catch (e)`. El texto está en `e.message`.'),
    T('Excepciones y DOM', 'Leer lo escrito en un input', '`document.getElementById("id").value`. Siempre es un string: usa `Number()`.'),
    T('Excepciones y DOM', 'Escribir dentro de un elemento', '`elemento.innerHTML = "…"` (o `textContent`).'),
    T('Excepciones y DOM', 'Ejecutar código al pulsar un botón', '`boton.addEventListener("click", () => { … })` o `onclick="funcion()"` en el HTML.'),
  ];

  const EJEMPLOS = {
    'Coerción': 'console.log("5" + 2, "5" - 2);\nconsole.log(typeof null, [] == false);\nlet c = 5;\nconsole.log(c++ + ++c, c);',
    'switch y fall-through': 'let x = 2, r = "";\nswitch (x) {\n  case 1: r += "A";\n  case 2: r += "B";\n  case 3: r += "C"; break;\n  default: r += "D";\n}\nconsole.log(r);',
    'Arrays': 'let cola = ["Ana", "Carlos", "Bea", "David"];\ncola.unshift("Zoe", "Leo");\ncola.push("Mateo");\ncola.pop();\nconsole.log("Atendido:", cola.shift());\nconsole.log(cola, cola.slice(1, 4));',
    'Set y Map': 'const ips = new Set(["10.0.0.1", "10.0.0.2", "10.0.0.1"]);\nconsole.log(ips.size, [...ips]);\nconst srv = new Map([["host", "server01"], ["puerto", 80]]);\nfor (const [k, v] of srv) console.log(k, "→", v);',
    'Clase con excepciones': 'class Cuenta {\n  #saldo = 0;\n  get saldo() { return this.#saldo; }\n  retirar(x) {\n    if (x > this.#saldo) throw new Error("Saldo insuficiente");\n    this.#saldo -= x;\n  }\n}\nconst c = new Cuenta();\ntry { c.retirar(10); } catch (e) { console.log(e.message); }\nconsole.log(c.saldo);',
  };

  function lab(el, E) {
    el.innerHTML = `<section class="hoja lab"><h2>Consola de JavaScript</h2>
      <p>Pasa aquí el código que has escrito en papel y comprueba qué muestra. Solo se ve lo que imprimas con <code>console.log</code>.</p>
      <div class="barra"><label for="ejemplo">Ejemplo</label><select id="ejemplo"><option value="">Elige uno…</option>${Object.keys(EJEMPLOS).map(k => `<option>${E.esc(k)}</option>`).join('')}</select><span class="crece"></span><button class="prim" id="ejecutar">Ejecutar (Ctrl + Intro)</button><button id="limpiar">Borrar</button></div>
      <div class="dos"><div><label for="codigo">Código</label><textarea id="codigo" style="min-height:300px" spellcheck="false">${E.esc(EJEMPLOS['Coerción'])}</textarea></div>
      <div><label>Consola</label><div class="salida" id="consola" aria-live="polite"></div></div></div></section>
      <section class="hoja lab"><h2>Adivina antes de ejecutar</h2><p>El examen es "¿qué muestra la consola?". Antes de pulsar Ejecutar, escribe en papel lo que crees que saldrá. Si fallas, busca la explicación en la pestaña Aprende y anótalo.</p></section>`;
    const cod = el.querySelector('#codigo'), out = el.querySelector('#consola');
    const fmt = v => {
      if (typeof v === 'string') return v;
      if (v instanceof Map) return `Map(${v.size}) {${[...v].map(([k, x]) => `${fmt2(k)} => ${fmt2(x)}`).join(', ')}}`;
      if (v instanceof Set) return `Set(${v.size}) {${[...v].map(fmt2).join(', ')}}`;
      return fmt2(v);
    };
    const fmt2 = v => {
      if (typeof v === 'string') return JSON.stringify(v);
      if (typeof v === 'function') return '[Function]';
      if (Array.isArray(v)) return `[${v.map(fmt2).join(', ')}]`;
      if (v instanceof Map || v instanceof Set) return fmt(v);
      if (v && typeof v === 'object') { try { return `{ ${Object.entries(v).map(([k, x]) => `${k}: ${fmt2(x)}`).join(', ')} }`; } catch { return String(v); } }
      return String(v);
    };
    const ejecutar = () => {
      const lineas = [];
      const consola = { log: (...a) => lineas.push(E.esc(a.map(fmt).join(' '))), error: (...a) => lineas.push(`<span class="err">${E.esc(a.map(fmt).join(' '))}</span>`) };
      consola.info = consola.warn = consola.log;
      try {
        new Function('console', cod.value)(consola);
      } catch (err) {
        if (err instanceof EvalError || /unsafe-eval|Content Security/i.test(err.message)) lineas.push('<span class="err">Esta vista no deja ejecutar código. Abre el archivo web/dwec.html desde tu ordenador o usa la consola del navegador (F12).</span>');
        else lineas.push(`<span class="err">${E.esc(err.name)}: ${E.esc(err.message)}</span>`);
      }
      out.innerHTML = lineas.join('\n') || '<span class="nota">(no se ha mostrado nada)</span>';
    };
    el.querySelector('#ejecutar').addEventListener('click', ejecutar);
    el.querySelector('#limpiar').addEventListener('click', () => { cod.value = ''; out.innerHTML = ''; cod.focus(); });
    el.querySelector('#ejemplo').addEventListener('change', e => { if (EJEMPLOS[e.target.value]) { cod.value = EJEMPLOS[e.target.value]; out.innerHTML = ''; } });
    cod.addEventListener('keydown', e => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ejecutar(); }
      if (e.key === 'Tab') { e.preventDefault(); const s = cod.selectionStart; cod.setRangeText('  ', s, cod.selectionEnd, 'end'); }
    });
  }

  return { nombre: 'JavaScript', test, tarjetas, lab };
})();
