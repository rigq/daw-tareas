// Generado por construir.mjs a partir de las guías en Markdown. No lo edites a mano.
window.GUIAS = {
 "dwec": {
  "intro": "<p>Lo dado en clase (archivos <code>00-Inicio.js</code> a <code>16-objects.js</code>, <code>clases.js</code> y el proyecto de la Expedición Científica):</p>\n<ol><li>Variables y tipos · 2. Operadores · 3. Strings · 4. Condicionales · 5. Bucles · 6. Arrays · 7. Set y Map · 8. Funciones · 9. Objetos · 10. Clases · 11. Excepciones y DOM</li></ol>\n<blockquote><p><strong>Este examen: depuración de código + ejercicios en papel.</strong> Te darán código con errores para encontrarlos, explicarlos y corregirlos, y ejercicios para escribir a bolígrafo. Practica con los ejercicios <strong>G a L (depuración)</strong> y <strong>A a F (escribir código)</strong>, y repasa el bloque &quot;Depurar&quot; de la chuleta.</p></blockquote>\n<p>Los exámenes 1B y 1C fueron así, y el profesor ya pedía los ejercicios <strong>en papel y a bolígrafo</strong>:</p>\n<ul><li><strong>20 preguntas tipo test</strong> de &quot;¿qué muestra la consola?&quot;.</li><li><strong>2 ejercicios prácticos</strong> escritos a mano (validar con <code>typeof</code>, <code>switch</code>, <code>if / else if</code>, ternario).</li></ul>\n<p>Lo nuevo desde entonces (objetos, clases, <code>try/catch</code> y DOM) seguramente entre ahora.</p>",
  "temas": [
   {
    "id": "t1",
    "titulo": "Variables y tipos",
    "html": "<p>Una <strong>variable</strong> es una caja con nombre donde guardas un valor.</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>let edad = 20;        // let: la caja se puede volver a llenar\nconst PI = 3.14;      // const: no se puede reasignar\nvar viejo = 1;        // var: forma antigua, no la uses\nlet x;                // sin valor: x vale undefined</code></pre>\n<ul><li><code>let</code> y <code>const</code> solo existen dentro de las llaves <code>{ }</code> donde se crean (<strong>alcance de bloque</strong>).</li><li>Los nombres pueden llevar letras, números, <code>_</code> y <code>$</code>, pero <strong>no pueden empezar por número ni llevar guion</strong>: <code>let nombre-Dia</code> es un error de sintaxis.</li></ul>\n<p><strong>Tipos de datos</strong> (lo que hay dentro de la caja):</p>\n<div class=\"tabla\"><table><thead><tr><th>Tipo</th><th>Ejemplo</th><th><code>typeof</code> devuelve</th></tr></thead><tbody><tr><td data-l=\"Tipo\">number</td><td data-l=\"Ejemplo\"><code>5</code>, <code>3.14</code>, <code>NaN</code></td><td data-l=\"typeof devuelve\"><code>&quot;number&quot;</code></td></tr><tr><td data-l=\"Tipo\">string</td><td data-l=\"Ejemplo\"><code>&quot;hola&quot;</code>, <code>'hola'</code>, `<code> </code>hola<code> </code>`</td><td data-l=\"typeof devuelve\"><code>&quot;string&quot;</code></td></tr><tr><td data-l=\"Tipo\">boolean</td><td data-l=\"Ejemplo\"><code>true</code>, <code>false</code></td><td data-l=\"typeof devuelve\"><code>&quot;boolean&quot;</code></td></tr><tr><td data-l=\"Tipo\">undefined</td><td data-l=\"Ejemplo\"><code>let x;</code></td><td data-l=\"typeof devuelve\"><code>&quot;undefined&quot;</code></td></tr><tr><td data-l=\"Tipo\">null</td><td data-l=\"Ejemplo\"><code>let x = null;</code> (vacío a propósito)</td><td data-l=\"typeof devuelve\"><strong><code>&quot;object&quot;</code></strong> ← fallo histórico, cae en examen</td></tr><tr><td data-l=\"Tipo\">bigint</td><td data-l=\"Ejemplo\"><code>123n</code></td><td data-l=\"typeof devuelve\"><code>&quot;bigint&quot;</code></td></tr><tr><td data-l=\"Tipo\">symbol</td><td data-l=\"Ejemplo\"><code>Symbol(&quot;id&quot;)</code></td><td data-l=\"typeof devuelve\"><code>&quot;symbol&quot;</code></td></tr><tr><td data-l=\"Tipo\">objeto, array, Map, Set</td><td data-l=\"Ejemplo\"><code>{}</code>, <code>[]</code></td><td data-l=\"typeof devuelve\"><code>&quot;object&quot;</code></td></tr></tbody></table></div>\n<ul><li><code>NaN</code> significa &quot;no es un número&quot;, pero su tipo es <code>number</code>. Aparece cuando una conversión falla: <code>Number(&quot;hola&quot;)</code>.</li><li><strong>Convertir</strong>: <code>Number(&quot;45&quot;)</code> → <code>45</code> · <code>Number(&quot;12px&quot;)</code> → <code>NaN</code> · <code>parseInt(&quot;12px&quot;)</code> → <code>12</code> (lee números hasta que encuentra algo raro) · <code>String(5)</code> → <code>&quot;5&quot;</code>.</li></ul>"
   },
   {
    "id": "t2",
    "titulo": "Operadores",
    "html": "<p><strong>Aritméticos</strong>: <code>+ - * / % **</code>. El <code>%</code> es el <strong>resto</strong> de la división (<code>10 % 3</code> → <code>1</code>) y <code>**</code> es la potencia (<code>2 ** 3</code> → <code>8</code>).</p>\n<p><strong>La trampa del <code>+</code> (coerción)</strong>:</p>\n<ul><li>Si en un <code>+</code> hay un string, <strong>todo se pega como texto</strong>: <code>&quot;5&quot; + 2</code> → <code>&quot;52&quot;</code>.</li><li><code>-</code>, <code>*</code> y <code>/</code> siempre <strong>convierten a número</strong>: <code>&quot;5&quot; - 2</code> → <code>3</code>, <code>&quot;10&quot; / &quot;2&quot;</code> → <code>5</code>.</li><li>Se lee de izquierda a derecha: <code>3 + 4 + &quot;5&quot;</code> → primero <code>7</code>, luego <code>&quot;75&quot;</code>. En cambio <code>&quot;3&quot; + 4 + 5</code> → <code>&quot;345&quot;</code>.</li></ul>\n<p><strong>Incremento</strong>:</p>\n<ul><li><code>x++</code> (postincremento): <strong>usa el valor viejo</strong> y luego suma 1.</li><li><code>++x</code> (preincremento): <strong>suma primero</strong> y luego usa el valor.</li><li>Ejemplo: <code>let c = 5; c++ + ++c</code> → <code>5 + 7</code> = <code>12</code>, y <code>c</code> acaba valiendo 7.</li></ul>\n<p><strong>Asignación compuesta</strong>: <code>x += 2</code> es <code>x = x + 2</code>. Igual con <code>-=</code>, <code>*=</code>, <code>/=</code>.</p>\n<p><strong>Comparación</strong>:</p>\n<ul><li><code>==</code> compara <strong>solo el valor</strong> y convierte tipos: <code>&quot;5&quot; == 5</code> → <code>true</code>.</li><li><code>===</code> compara <strong>valor y tipo</strong>: <code>&quot;5&quot; === 5</code> → <code>false</code>. <strong>Usa siempre <code>===</code>.</strong></li><li>Casos de examen: <code>0 == false</code> → true · <code>null == undefined</code> → true · <code>null === undefined</code> → false · <code>[] == false</code> → true · <code>&quot;&quot; == 0</code> → true · <code>NaN === NaN</code> → <strong>false</strong> (NaN no es igual ni a sí mismo).</li></ul>\n<p><strong>Lógicos</strong>: <code>&amp;&amp;</code> (y), <code>||</code> (o), <code>!</code> (no). <strong><code>&amp;&amp;</code> se evalúa antes que <code>||</code></strong>, igual que la multiplicación va antes que la suma.</p>\n<p><strong>Falsy y truthy</strong>: en un <code>if</code>, estos 6 valores cuentan como <code>false</code>: <code>false</code>, <code>0</code>, <code>&quot;&quot;</code> (texto vacío), <code>null</code>, <code>undefined</code>, <code>NaN</code>. <strong>Todo lo demás es truthy</strong>, incluidos <code>&quot;0&quot;</code>, <code>&quot; &quot;</code>, <code>[]</code> y <code>{}</code>.</p>\n<p><strong>Cortocircuito</strong> (devuelven un <strong>valor</strong>, no solo true/false):</p>\n<ul><li><code>a || b</code> → el <strong>primer valor truthy</strong>; si no hay ninguno, el último. <code>null || &quot;Invitado&quot;</code> → <code>&quot;Invitado&quot;</code> (sirve para valores por defecto).</li><li><code>a &amp;&amp; b</code> → el <strong>primer valor falsy</strong>; si no hay ninguno, el último. <code>&quot;Hola&quot; &amp;&amp; &quot;X&quot;</code> → <code>&quot;X&quot;</code>.</li></ul>\n<p><strong>Ternario</strong>: <code>condición ? valorSiSí : valorSiNo</code>.</p>"
   },
   {
    "id": "t3",
    "titulo": "Strings (textos)",
    "html": "<p>Un string es una fila de caracteres numerados <strong>desde 0</strong>.</p>\n<pre class=\"codigo\"><code> J  a  v  a  S  c  r  i  p  t\n 0  1  2  3  4  5  6  7  8  9      length = 10</code></pre>\n<pre class=\"codigo\" data-lang=\"js\"><code>let s = &quot;JavaScript&quot;;\ns.length            // 10\ns[0]                // &quot;J&quot;      primer carácter\ns[s.length - 1]     // &quot;t&quot;      último carácter\ns.indexOf(&quot;a&quot;)      // 1        primera vez que aparece (-1 si no está)\ns.indexOf(&quot;a&quot;, 2)   // 3        busca a partir de la posición 2\ns.lastIndexOf(&quot;a&quot;)  // 3        última vez que aparece\ns.slice(0, 4)       // &quot;Java&quot;   del 0 al 3: el final NO se incluye\ns.slice(-6)         // &quot;Script&quot; los 6 últimos\ns.substring(4, 10)  // &quot;Script&quot; como slice pero sin negativos\ns.includes(&quot;Script&quot;)      // true\ns.startsWith(&quot;Java&quot;)      // true\ns.endsWith(&quot;.js&quot;)         // false\ns.toUpperCase()           // &quot;JAVASCRIPT&quot;\n&quot;  hola  &quot;.trim()         // &quot;hola&quot; quita espacios de los extremos\n&quot;a-b-c&quot;.split(&quot;-&quot;)        // [&quot;a&quot;, &quot;b&quot;, &quot;c&quot;]\n&quot;a b&quot;.replaceAll(&quot; &quot;, &quot;_&quot;)// &quot;a_b&quot;\n`Hola ${nombre}`          // template literal: mete variables dentro del texto</code></pre>\n<ul><li>Los métodos se pueden encadenar y se leen de izquierda a derecha: <code>&quot; JS-2026 &quot;.trim().toLowerCase().length</code> → <code>7</code>.</li><li><strong>Los métodos no cambian el string original</strong>: devuelven uno nuevo. Si quieres guardarlo: <code>s = s.trim();</code>.</li><li><code>toFixed(1)</code> redondea un número a 1 decimal <strong>y lo devuelve como string</strong>: <code>(25.456).toFixed(1)</code> → <code>&quot;25.5&quot;</code>.</li></ul>"
   },
   {
    "id": "t4",
    "titulo": "Condicionales",
    "html": "<pre class=\"codigo\" data-lang=\"js\"><code>if (nota &gt;= 9) {\n  console.log(&quot;Sobresaliente&quot;);\n} else if (nota &gt;= 5) {      // solo se mira si la anterior fue falsa\n  console.log(&quot;Aprobado&quot;);\n} else {\n  console.log(&quot;Suspenso&quot;);\n}</code></pre>\n<p><strong>El orden importa</strong>: en cuanto una condición se cumple, se ejecuta su bloque y se salta el resto.</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>let estado = stock &gt; 0 ? &quot;Disponible&quot; : &quot;Agotado&quot;;        // ternario\nlet nivel = p &gt;= 90 ? &quot;Alto&quot; : p &gt;= 50 ? &quot;Medio&quot; : &quot;Bajo&quot;; // ternario en cascada</code></pre>\n<pre class=\"codigo\" data-lang=\"js\"><code>switch (dia) {\n  case &quot;sábado&quot;:\n  case &quot;domingo&quot;:              // dos casos que hacen lo mismo\n    console.log(&quot;Finde&quot;);\n    break;                     // ¡sin break sigue al siguiente case!\n  case &quot;lunes&quot;:\n    console.log(&quot;A clase&quot;);\n    break;\n  default:                     // si no coincide ningún case\n    console.log(&quot;Entre semana&quot;);\n}</code></pre>\n<ul><li><code>switch</code> compara con <code>===</code> (valor y tipo): <code>switch(&quot;2&quot;)</code> no entra en <code>case 2</code>.</li><li><strong>Fall-through</strong>: si un <code>case</code> no tiene <code>break</code>, la ejecución <strong>sigue por los siguientes</strong> hasta encontrar un <code>break</code>.</li></ul>"
   },
   {
    "id": "t5",
    "titulo": "Bucles",
    "html": "<p>Un bucle repite un bloque de código.</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>for (let i = 1; i &lt;= 5; i++) { … }   // inicio; condición; paso. Cuando sabes cuántas vueltas\nwhile (intentos &lt; 3) { … }           // mientras se cumpla. Comprueba ANTES de entrar\ndo { … } while (n &lt; 0);              // se ejecuta AL MENOS UNA VEZ y comprueba después\nfor (const valor of array) { … }     // recorre los VALORES (array, string, Set, Map)\nfor (const clave in objeto) { … }    // recorre las CLAVES de un objeto\narray.forEach((valor, indice) =&gt; { … });  // recorre un array con una función</code></pre>\n<ul><li><code>break</code> sale del bucle del todo. <code>continue</code> se salta el resto de esta vuelta y pasa a la siguiente.</li><li>Patrón <strong>acumulador</strong>: <code>let suma = 0; for (…) suma += x;</code></li><li>Patrón <strong>contador</strong>: <code>let cont = 0; for (…) if (cond) cont++;</code></li><li>Patrón <strong>invertir texto</strong>: <code>let r = &quot;&quot;; for (const letra of texto) r = letra + r;</code></li></ul>"
   },
   {
    "id": "t6",
    "titulo": "Arrays (listas)",
    "html": "<pre class=\"codigo\" data-lang=\"js\"><code>let cola = [&quot;Ana&quot;, &quot;Carlos&quot;, &quot;Bea&quot;];   // posiciones 0, 1, 2\ncola[0]              // &quot;Ana&quot;\ncola.length          // 3\ncola.push(&quot;Leo&quot;)     // añade al FINAL\ncola.pop()           // quita el ÚLTIMO (y lo devuelve)\ncola.unshift(&quot;Zoe&quot;)  // añade al PRINCIPIO\ncola.shift()         // quita el PRIMERO (y lo devuelve)\ncola.includes(&quot;Bea&quot;) // true\ncola.indexOf(&quot;Bea&quot;)  // 2 (o -1 si no está)\ncola.join(&quot;, &quot;)      // &quot;Ana, Carlos, Bea&quot;</code></pre>\n<p><strong><code>slice</code> frente a <code>splice</code></strong> (la pregunta favorita):</p>\n<div class=\"tabla\"><table><thead><tr><th></th><th><code>slice(inicio, fin)</code></th><th><code>splice(inicio, cuántos, ...nuevos)</code></th></tr></thead><tbody><tr><td data-l=\"\">¿Modifica el array?</td><td data-l=\"slice(inicio, fin)\"><strong>No</strong>, devuelve una copia</td><td data-l=\"splice(inicio, cuántos, ...nuevos)\"><strong>Sí</strong></td></tr><tr><td data-l=\"\">Para qué</td><td data-l=\"slice(inicio, fin)\">Sacar un trozo</td><td data-l=\"splice(inicio, cuántos, ...nuevos)\">Borrar, sustituir o insertar</td></tr><tr><td data-l=\"\">Ejemplo con <code>[10,20,30,40,50]</code></td><td data-l=\"slice(inicio, fin)\"><code>slice(1,3)</code> → <code>[20,30]</code></td><td data-l=\"splice(inicio, cuántos, ...nuevos)\"><code>splice(1,2,&quot;x&quot;)</code> → el array queda <code>[10,&quot;x&quot;,40,50]</code></td></tr></tbody></table></div>\n<p>Métodos con función (los usaste en los ejercicios):</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>[1,2,3,4].filter(n =&gt; n % 2 === 0)     // [2, 4]  se queda con los que cumplen\n[1,2,3].map(n =&gt; n * n)                // [1, 4, 9] transforma cada uno\n[4,5].reduce((suma, n) =&gt; suma + n, 0) // 9  junta todos en un valor</code></pre>"
   },
   {
    "id": "t7",
    "titulo": "Set y Map",
    "html": "<p><strong>Set</strong> = una lista <strong>sin repetidos</strong>.</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>const ips = new Set([&quot;10.0.0.1&quot;, &quot;10.0.0.2&quot;, &quot;10.0.0.1&quot;]); // el repetido se descarta\nips.add(&quot;10.0.0.3&quot;);\nips.has(&quot;10.0.0.1&quot;);   // true\nips.delete(&quot;10.0.0.2&quot;);\nips.size;              // ¡size, no length!\nconst lista = [...ips];        // de Set a array\nconst lista2 = Array.from(ips); // igual</code></pre>\n<p>Truco típico: quitar duplicados de un array → <code>const unicos = [...new Set(array)];</code></p>\n<p><strong>Map</strong> = pares <strong>clave → valor</strong> (como un diccionario).</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>const servidor = new Map([[&quot;host&quot;, &quot;server01&quot;], [&quot;puerto&quot;, 80]]);\nservidor.set(&quot;ip&quot;, &quot;192.168.1.10&quot;);   // añade (o actualiza si ya existe)\nservidor.get(&quot;host&quot;);                 // &quot;server01&quot;\nservidor.get(&quot;nada&quot;);                 // undefined\nservidor.has(&quot;puerto&quot;);               // true\nservidor.delete(&quot;puerto&quot;);\nservidor.size;                        // 2\nfor (const [clave, valor] of servidor) console.log(clave, valor);\nservidor.forEach((valor, clave) =&gt; console.log(clave, valor)); // ojo: primero el valor\nservidor.clear();                     // lo vacía</code></pre>"
   },
   {
    "id": "t8",
    "titulo": "Funciones",
    "html": "<p>Una función es un trozo de código con nombre que puedes reutilizar. Recibe <strong>parámetros</strong> y puede <strong>devolver</strong> un valor con <code>return</code>.</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>function suma(a, b) { return a + b; }            // declaración\nconst resta = function (a, b) { return a - b; }; // anónima guardada en una constante\nconst doble = n =&gt; n * 2;                        // flecha (1 parámetro y return implícito)\nconst saludo = (nombre) =&gt; { console.log(`Hola, ${nombre}`); }; // flecha con llaves\nfunction nomina(horas = 40, tarifa = 15) { … }   // parámetros por defecto</code></pre>\n<ul><li><strong>Sin <code>return</code>, la función devuelve <code>undefined</code>.</strong></li><li>El valor por defecto se usa si el parámetro <strong>no llega o llega como <code>undefined</code></strong>; con <code>null</code> no se usa: <code>f(3, null)</code> pasa <code>null</code> (y <code>3 * null</code> → <code>0</code>).</li><li><code>return</code> termina la función en ese momento.</li><li><strong>Función de orden superior</strong>: la que recibe otra función como parámetro (como <code>forEach</code>, <code>filter</code>, <code>map</code>).</li></ul>"
   },
   {
    "id": "t9",
    "titulo": "Objetos",
    "html": "<p>Un objeto agrupa datos con nombre (<strong>propiedades</strong>) y acciones (<strong>métodos</strong>).</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>let persona = {\n  nombre: &quot;Jorge&quot;,\n  edad: 47,\n  trabajo: { puesto: &quot;Programar&quot;, exp: 23 },   // objeto dentro de objeto\n  saludar() { return &quot;Hola, soy &quot; + this.nombre; }  // método; this = este objeto\n};\npersona.nombre            // &quot;Jorge&quot; (notación punto)\npersona[&quot;edad&quot;]           // 47 (notación corchetes)\npersona.trabajo.puesto    // &quot;Programar&quot;\npersona.email = &quot;j@x.com&quot; // añade una propiedad nueva\npersona.edad = 48         // la modifica\ndelete persona.edad       // la borra → ahora persona.edad es undefined\npersona.saludar()         // &quot;Hola, soy Jorge&quot;</code></pre>\n<ul><li><strong>Dos objetos con el mismo contenido NO son iguales</strong> (<code>==</code> y <code>===</code> dan <code>false</code>), porque se compara si son <strong>el mismo objeto</strong>, no si se parecen.</li></ul>"
   },
   {
    "id": "t10",
    "titulo": "Clases",
    "html": "<p>Una <strong>clase</strong> es un <strong>molde</strong> para crear muchos objetos con la misma forma. Cada objeto creado con <code>new</code> es una <strong>instancia</strong>.</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>class Persona {\n  constructor(nombre, edad = 18) {  // se ejecuta al hacer new\n    this.nombre = nombre;\n    this.edad = edad;\n  }\n  caminar() {                       // método\n    console.log(`${this.nombre} está caminando`);\n  }\n}\nconst p = new Persona(&quot;Ana&quot;, 22);\np.caminar();                        // Ana está caminando</code></pre>\n<p><strong>Propiedades privadas, getters y setters</strong>:</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>class Cuenta {\n  #saldo = 0;                       // # = privada: no se puede leer desde fuera\n  get saldo() { return this.#saldo; }          // se lee como propiedad: c.saldo\n  set saldo(nuevo) { this.#saldo = nuevo; }    // se escribe: c.saldo = 100\n}</code></pre>\n<p><strong>Herencia</strong> (<code>extends</code>): una clase hija recibe todo lo de la madre y puede añadir o cambiar cosas.</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>class Animal {\n  constructor(nombre) { this.nombre = nombre; }\n  sonido() { return &quot;sonido genérico&quot;; }\n}\nclass Perro extends Animal {\n  sonido() { return &quot;guau&quot;; }        // sobrescribe el método de la madre\n}\nclass Pez extends Animal {\n  constructor(nombre, tamano) {\n    super(nombre);                   // llama al constructor de Animal (OBLIGATORIO antes de usar this)\n    this.tamano = tamano;\n  }\n}\nnew Perro(&quot;Toby&quot;).sonido();          // &quot;guau&quot;\nnew Pez(&quot;Nemo&quot;, &quot;pequeño&quot;).sonido(); // &quot;sonido genérico&quot; (lo hereda)</code></pre>"
   },
   {
    "id": "t11",
    "titulo": "Excepciones y DOM",
    "html": "<p><strong>Excepciones</strong>: sirven para avisar de un error y tratarlo sin que el programa se rompa.</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>try {\n  if (peso &lt;= 0) throw new Error(&quot;El peso debe ser mayor que 0&quot;); // lanza el error\n  console.log(&quot;Esto no se ejecuta si hubo throw&quot;);\n} catch (error) {\n  console.log(error.message);   // &quot;El peso debe ser mayor que 0&quot;\n}</code></pre>\n<p>En cuanto se hace <code>throw</code>, se salta <strong>directamente</strong> al <code>catch</code>.</p>\n<p><strong>DOM</strong>: es la página HTML vista desde JavaScript. Lo básico que usasteis en el proyecto:</p>\n<pre class=\"codigo\" data-lang=\"html\"><code>&lt;input type=&quot;number&quot; id=&quot;peso&quot;&gt;\n&lt;button id=&quot;btn&quot;&gt;Guardar&lt;/button&gt;\n&lt;p id=&quot;resultado&quot;&gt;&lt;/p&gt;\n&lt;script src=&quot;main.js&quot;&gt;&lt;/script&gt;   &lt;!-- al final del body --&gt;</code></pre>\n<pre class=\"codigo\" data-lang=\"js\"><code>const boton = document.getElementById(&quot;btn&quot;);\nboton.addEventListener(&quot;click&quot;, () =&gt; {\n  const peso = Number(document.getElementById(&quot;peso&quot;).value); // .value SIEMPRE es string\n  document.getElementById(&quot;resultado&quot;).innerHTML = `Peso: ${peso} g`;\n});\n// también vale en el HTML: &lt;button onclick=&quot;guardar()&quot;&gt;</code></pre>\n<ul><li><code>.value</code> lee lo escrito en un input (<strong>como texto</strong>: conviértelo con <code>Number()</code>).</li><li><code>.innerHTML</code> (o <code>.textContent</code>) escribe dentro de un elemento.</li><li><code>.value = &quot;&quot;</code> vacía un campo.</li></ul>"
   }
  ],
  "chuleta": "<ul><li><code>typeof null</code> → <code>&quot;object&quot;</code> · <code>typeof []</code> → <code>&quot;object&quot;</code> · <code>typeof NaN</code> → <code>&quot;number&quot;</code></li><li><code>&quot;5&quot; + 2</code> → <code>&quot;52&quot;</code> · <code>&quot;5&quot; - 2</code> → <code>3</code> · <code>3 + 4 + &quot;5&quot;</code> → <code>&quot;75&quot;</code></li><li>Falsy: <code>false 0 &quot;&quot; null undefined NaN</code>. Truthy: todo lo demás (<code>&quot;0&quot;</code>, <code>[]</code>, <code>{}</code>)</li><li><code>||</code> → primer truthy · <code>&amp;&amp;</code> → primer falsy · <code>&amp;&amp;</code> antes que <code>||</code></li><li><code>x++</code> usa y suma · <code>++x</code> suma y usa</li><li><code>===</code> valor y tipo · <code>null == undefined</code> true · <code>NaN === NaN</code> false · <code>{} === {}</code> false</li><li>Strings desde 0; <code>slice(a, b)</code> no incluye <code>b</code>; <code>indexOf</code> → <code>-1</code> si no está; <code>length</code> cuenta espacios</li><li><code>switch</code> sin <code>break</code> → sigue por los siguientes <code>case</code></li><li><code>for...of</code> valores · <code>for...in</code> claves · <code>do...while</code> al menos una vez · <code>break</code> sale · <code>continue</code> salta vuelta</li><li><code>push/pop</code> final · <code>unshift/shift</code> principio · <code>slice</code> copia · <code>splice</code> modifica</li><li>Set: <code>add has delete size</code> · Map: <code>set get has delete size clear keys values</code></li><li>Sin <code>return</code> → <code>undefined</code> · por defecto solo con <code>undefined</code></li><li>Clase: <code>constructor</code>, <code>this</code>, <code>new</code>, <code>#privado</code>, <code>get/set</code>, <code>extends</code>, <code>super()</code> antes de <code>this</code></li><li><code>throw new Error(&quot;…&quot;)</code> → salta al <code>catch (e)</code> → <code>e.message</code></li><li>DOM: <code>getElementById</code>, <code>.value</code> (string), <code>.innerHTML</code>, <code>addEventListener(&quot;click&quot;, …)</code></li><li>Módulos ES (<code>.mjs</code>): <code>export const X</code> / <code>export function f</code> (nombradas, se importan <strong>con llaves y el mismo nombre</strong>: <code>import { f, X } from &quot;./m.mjs&quot;</code>) · <code>export default g</code> (una por archivo, se importa <strong>sin llaves</strong> y con el nombre que quieras: <code>import g from &quot;./m.mjs&quot;</code>) · todo junto: <code>import g, { f } from …</code> · <code>import * as m from …</code></li><li>CommonJS (<code>.cjs</code>): <code>module.exports = Clase</code> → <code>const Clase = require(&quot;./x.cjs&quot;)</code> · varias: <code>module.exports = { a, b }</code> → <code>const { a } = require(…)</code></li><li><code>console.count(&quot;k&quot;)</code> → <code>k: 1</code>, <code>k: 2</code>… · <code>countReset(&quot;k&quot;)</code> vuelve a 0 · <code>console.trace()</code> muestra la pila de llamadas · <code>console.group()</code> / <code>groupEnd()</code> sangra · <code>console.time(&quot;t&quot;)</code> / <code>timeEnd(&quot;t&quot;)</code> → <code>t: 0.12ms</code> · <code>console.table(obj)</code> · <code>console.error</code> / <code>console.warn</code></li><li><code>a ?? b</code> → <code>b</code> solo si <code>a</code> es <code>null</code>/<code>undefined</code> (<code>0 ?? 5</code> → <code>0</code>, pero <code>0 || 5</code> → <code>5</code>) · <code>obj?.prop</code> → <code>undefined</code> en vez de error</li><li>En el práctico: <strong>valida tipos con <code>typeof</code> primero</strong>, respeta el orden de <code>if / else if</code>, y <strong>copia los mensajes exactamente</strong> como en el enunciado</li></ul>\n<p><strong>Depurar: qué error da y por qué</strong></p>\n<ul><li><code>ReferenceError: x is not defined</code> → variable sin declarar, mal escrita (<code>tipo</code> ≠ <code>TIPO</code>) o usada <strong>fuera de su bloque</strong> (<code>let</code> dentro del <code>for</code>)</li><li><code>ReferenceError: … before initialization</code> / <code>Must call super…</code> → usar <code>let</code>/<code>const</code> antes de declararla · <code>this</code> antes de <code>super()</code></li><li><code>TypeError: x is not a function</code> → método que no existe (<code>map.add</code>, <code>set.push</code>, <code>arr.size()</code>) o llamar a una clase sin <code>new</code></li><li><code>TypeError: Cannot read properties of null</code> → <code>getElementById</code> no encontró nada (<code>&quot;#id&quot;</code> con almohadilla, id mal escrito o script antes del HTML)</li><li><code>TypeError: … which has only a getter</code> → asignar a una propiedad que solo tiene <code>get</code></li><li><code>SyntaxError</code> → llaves/paréntesis sin cerrar, <code>import { x }</code> de un <code>export default</code>, <code>const</code> sin valor</li></ul>\n<p><strong>Errores que NO avisan (los más preguntados)</strong></p>\n<ul><li><code>=</code> en un <code>if</code> (asigna, no compara) → usa <code>===</code></li><li><code>&lt;=</code> con <code>length</code> en un <code>for</code> → lee una posición de más (<code>undefined</code> → <code>NaN</code>)</li><li>Acumulador declarado <strong>dentro</strong> del bucle → se reinicia en cada vuelta</li><li>Función sin <code>return</code> → devuelve <code>undefined</code></li><li><code>switch</code> sin <code>break</code> → se ejecutan los <code>case</code> siguientes · <code>switch</code> compara con <code>===</code> (<code>&quot;3&quot;</code> no entra en <code>case 3</code>)</li><li><code>.value</code> + número → concatena (<code>&quot;10&quot; + 5</code> → <code>&quot;105&quot;</code>): usa <code>Number(...)</code></li><li><code>addEventListener(&quot;click&quot;, f())</code> → ejecuta <code>f</code> ya y pasa <code>undefined</code>: va <strong>sin paréntesis</strong></li><li><code>for...in</code> sobre un Map/Set → no recorre nada: usa <code>for...of</code></li><li><code>set.length</code> / <code>map[&quot;clave&quot;]</code> → <code>undefined</code>: usa <code>size</code> y <code>get</code></li><li><code>throw &quot;texto&quot;</code> → <code>e.message</code> es <code>undefined</code>: usa <code>throw new Error(&quot;texto&quot;)</code></li><li><code>nombre = nombre</code> en el constructor → falta <code>this.</code></li></ul>\n<p><strong>Cómo contestar en papel</strong>: numera cada error y escribe <strong>línea · qué pasa · por qué · corrección</strong>. Luego reescribe el código bien y di qué muestra la consola.</p>",
  "ejercicios": [
   {
    "tipo": "ejercicio",
    "id": "A",
    "grupo": "Prácticos (a bolígrafo, sin mirar)",
    "titulo": "Tarifa de parking",
    "html": "<p>(como el ejercicio del examen) Tienes <code>horas</code>, <code>tipoVehiculo</code> y <code>esResidente</code>.</p>\n<ol><li>Si <code>horas</code> no es un número, muestra <code>&quot;Error: las horas deben ser un número&quot;</code> y no hagas nada más.</li><li>Con un <code>switch</code> sobre <code>tipoVehiculo</code>: <code>&quot;coche&quot;</code> → 2 € por hora; <code>&quot;moto&quot;</code> → 1 € por hora; cualquier otro → tarifa fija de 20 € y muestra <code>&quot;Vehículo no reconocido&quot;</code>.</li><li>Si <code>esResidente</code> es <code>true</code>, resta 3 € con <code>-=</code>.</li><li>Si <code>horas</code> es mayor que 8, aplica un 20 % de descuento con <code>*=</code>.</li><li>Con un ternario, guarda en <code>tipoEstancia</code> <code>&quot;Larga estancia&quot;</code> si <code>horas &gt; 8</code> o <code>&quot;Estancia corta&quot;</code> si no.</li><li>Muestra: <code>&quot;Estancia corta | Total: 10€&quot;</code> (con los valores que toquen).</li></ol>",
    "solucion": "<h4>Tarifa de parking</h4><pre class=\"codigo\" data-lang=\"js\"><code>let horas = 10, tipoVehiculo = &quot;coche&quot;, esResidente = true;\n\nif (typeof horas !== &quot;number&quot;) {\n  console.log(&quot;Error: las horas deben ser un número&quot;);\n} else {\n  let total;\n  switch (tipoVehiculo) {\n    case &quot;coche&quot;:\n      total = horas * 2;\n      break;\n    case &quot;moto&quot;:\n      total = horas * 1;\n      break;\n    default:\n      total = 20;\n      console.log(&quot;Vehículo no reconocido&quot;);\n  }\n  if (esResidente) total -= 3;\n  if (horas &gt; 8) total *= 0.8;\n  const tipoEstancia = horas &gt; 8 ? &quot;Larga estancia&quot; : &quot;Estancia corta&quot;;\n  console.log(tipoEstancia + &quot; | Total: &quot; + total + &quot;€&quot;);\n}\n// Con 10 h, coche y residente: 20 - 3 = 17 → 17 * 0.8 = 13.6\n// En la consola sale &quot;Larga estancia | Total: 13.600000000000001€&quot;: JavaScript no guarda\n// los decimales de forma exacta. Si quieres 13.6, usa total.toFixed(2) al mostrarlo.</code></pre>"
   },
   {
    "tipo": "ejercicio",
    "id": "B",
    "grupo": "Prácticos (a bolígrafo, sin mirar)",
    "titulo": "Cola de una atracción",
    "html": "<ol><li>Crea <code>cola</code> con <code>&quot;Ana&quot;</code>, <code>&quot;Carlos&quot;</code>, <code>&quot;Bea&quot;</code>, <code>&quot;David&quot;</code>.</li><li>Añade <code>&quot;Zoe&quot;</code> y <code>&quot;Leo&quot;</code> al principio y <code>&quot;Mateo&quot;</code> al final.</li><li>Quita a <code>&quot;Mateo&quot;</code> (el último) y atiende al primero mostrando <code>&quot;Atendido: X&quot;</code>.</li><li>Recorre la cola con un <code>for</code> clásico: si el índice es par muestra <code>&quot;Preferente: nombre&quot;</code>; si es impar, <code>&quot;Estándar: nombre&quot;</code>.</li><li>Saca con <code>slice</code> (sin modificar la cola) los elementos de las posiciones 1 a 3 incluidas.</li><li>Escribe cómo queda <code>cola</code> al final.</li></ol>",
    "solucion": "<h4>Cola de una atracción</h4><pre class=\"codigo\" data-lang=\"js\"><code>let cola = [&quot;Ana&quot;, &quot;Carlos&quot;, &quot;Bea&quot;, &quot;David&quot;];\ncola.unshift(&quot;Zoe&quot;, &quot;Leo&quot;);          // [&quot;Zoe&quot;,&quot;Leo&quot;,&quot;Ana&quot;,&quot;Carlos&quot;,&quot;Bea&quot;,&quot;David&quot;]\ncola.push(&quot;Mateo&quot;);\ncola.pop();                          // quita a Mateo\nconst atendido = cola.shift();       // quita a Zoe\nconsole.log(&quot;Atendido: &quot; + atendido);\n\nfor (let i = 0; i &lt; cola.length; i++) {\n  if (i % 2 === 0) console.log(&quot;Preferente: &quot; + cola[i]);\n  else console.log(&quot;Estándar: &quot; + cola[i]);\n}\n\nconst trozo = cola.slice(1, 4);      // posiciones 1, 2 y 3 (el 4 no se incluye)\nconsole.log(trozo);                  // [&quot;Ana&quot;, &quot;Carlos&quot;, &quot;Bea&quot;]\n// cola final: [&quot;Leo&quot;, &quot;Ana&quot;, &quot;Carlos&quot;, &quot;Bea&quot;, &quot;David&quot;]</code></pre>"
   },
   {
    "tipo": "ejercicio",
    "id": "C",
    "grupo": "Prácticos (a bolígrafo, sin mirar)",
    "titulo": "Correos y notas",
    "html": "<ol><li>Tienes <code>const correos = [&quot;ana@daw.com&quot;, &quot;luis@daw.com&quot;, &quot;ana@daw.com&quot;, &quot;sin-arroba.com&quot;];</code>. Crea un Set con los correos <strong>válidos</strong> (los que incluyen <code>&quot;@&quot;</code>) recorriendo el array con <code>for...of</code>. Muestra cuántos hay.</li><li>Crea un Map <code>notas</code> con <code>&quot;Ana&quot; → [7, 8, 9]</code> y <code>&quot;Luis&quot; → [4, 5, 3]</code>.</li><li>Escribe una <strong>función flecha</strong> <code>media(lista)</code> que devuelva la media con un bucle y un acumulador.</li><li>Recorre el Map con <code>for...of</code> y muestra <code>&quot;Ana: 8 (Aprobado)&quot;</code> o <code>&quot;Luis: 4 (Suspenso)&quot;</code> usando un ternario.</li></ol>",
    "solucion": "<h4>Correos y notas</h4><pre class=\"codigo\" data-lang=\"js\"><code>const correos = [&quot;ana@daw.com&quot;, &quot;luis@daw.com&quot;, &quot;ana@daw.com&quot;, &quot;sin-arroba.com&quot;];\nconst validos = new Set();\nfor (const correo of correos) {\n  if (correo.includes(&quot;@&quot;)) validos.add(correo);\n}\nconsole.log(&quot;Correos válidos: &quot; + validos.size);   // 2\n\nconst notas = new Map([[&quot;Ana&quot;, [7, 8, 9]], [&quot;Luis&quot;, [4, 5, 3]]]);\n\nconst media = (lista) =&gt; {\n  let suma = 0;\n  for (const n of lista) suma += n;\n  return suma / lista.length;\n};\n\nfor (const [alumno, lista] of notas) {\n  const m = media(lista);\n  console.log(`${alumno}: ${m} (${m &gt;= 5 ? &quot;Aprobado&quot; : &quot;Suspenso&quot;})`);\n}\n// Ana: 8 (Aprobado) · Luis: 4 (Suspenso)</code></pre>"
   },
   {
    "tipo": "ejercicio",
    "id": "D",
    "grupo": "Prácticos (a bolígrafo, sin mirar)",
    "titulo": "Clase con excepciones",
    "html": "<ol><li>Escribe la clase <code>CuentaBancaria</code> con <code>titular</code> público y <code>#saldo</code> privado que empieza en 0.</li><li>Un <code>get saldo()</code> que lo devuelva.</li><li><code>ingresar(cantidad)</code>: si no es un número o es ≤ 0, <code>throw new Error(&quot;Cantidad no válida&quot;)</code>; si no, suma.</li><li><code>retirar(cantidad)</code>: si es mayor que el saldo, <code>throw new Error(&quot;Saldo insuficiente&quot;)</code>; si no, resta.</li><li>Crea una cuenta, ingresa 100 y retira 150 dentro de un <code>try/catch</code> que muestre el mensaje del error. Muestra después el saldo.</li><li>Escribe <code>CuentaAhorro extends CuentaBancaria</code> con una propiedad <code>interes</code> que recibe por constructor.</li></ol>",
    "solucion": "<h4>Clase con excepciones</h4><pre class=\"codigo\" data-lang=\"js\"><code>class CuentaBancaria {\n  #saldo = 0;\n  constructor(titular) {\n    this.titular = titular;\n  }\n  get saldo() {\n    return this.#saldo;\n  }\n  ingresar(cantidad) {\n    if (typeof cantidad !== &quot;number&quot; || cantidad &lt;= 0) {\n      throw new Error(&quot;Cantidad no válida&quot;);\n    }\n    this.#saldo += cantidad;\n  }\n  retirar(cantidad) {\n    if (cantidad &gt; this.#saldo) {\n      throw new Error(&quot;Saldo insuficiente&quot;);\n    }\n    this.#saldo -= cantidad;\n  }\n}\n\nclass CuentaAhorro extends CuentaBancaria {\n  constructor(titular, interes) {\n    super(titular);\n    this.interes = interes;\n  }\n}\n\nconst cuenta = new CuentaBancaria(&quot;Riga&quot;);\ntry {\n  cuenta.ingresar(100);\n  cuenta.retirar(150);\n} catch (error) {\n  console.log(error.message);        // Saldo insuficiente\n}\nconsole.log(cuenta.saldo);           // 100</code></pre>"
   },
   {
    "tipo": "ejercicio",
    "id": "E",
    "grupo": "Prácticos (a bolígrafo, sin mirar)",
    "titulo": "DOM sencillo",
    "html": "<p>Tienes este HTML:</p>\n<pre class=\"codigo\" data-lang=\"html\"><code>&lt;input type=&quot;text&quot; id=&quot;nombre&quot;&gt;\n&lt;input type=&quot;number&quot; id=&quot;edad&quot;&gt;\n&lt;button id=&quot;enviar&quot;&gt;Enviar&lt;/button&gt;\n&lt;p id=&quot;mensaje&quot;&gt;&lt;/p&gt;</code></pre>\n<p>Escribe el JavaScript para que, al pulsar el botón:</p>\n<ol><li>Lea el nombre (sin espacios en los extremos) y la edad (como número).</li><li>Si el nombre está vacío, escriba en <code>#mensaje</code> <code>&quot;Falta el nombre&quot;</code>.</li><li>Si no, escriba <code>&quot;Hola, Ana. Eres mayor de edad&quot;</code> o <code>&quot;... menor de edad&quot;</code> (con un ternario).</li><li>Vacíe los dos campos.</li></ol>",
    "solucion": "<h4>DOM sencillo</h4><pre class=\"codigo\" data-lang=\"js\"><code>document.getElementById(&quot;enviar&quot;).addEventListener(&quot;click&quot;, () =&gt; {\n  const nombre = document.getElementById(&quot;nombre&quot;).value.trim();\n  const edad = Number(document.getElementById(&quot;edad&quot;).value);\n  const mensaje = document.getElementById(&quot;mensaje&quot;);\n\n  if (nombre === &quot;&quot;) {\n    mensaje.innerHTML = &quot;Falta el nombre&quot;;\n  } else {\n    const tipo = edad &gt;= 18 ? &quot;mayor de edad&quot; : &quot;menor de edad&quot;;\n    mensaje.innerHTML = `Hola, ${nombre}. Eres ${tipo}`;\n  }\n  document.getElementById(&quot;nombre&quot;).value = &quot;&quot;;\n  document.getElementById(&quot;edad&quot;).value = &quot;&quot;;\n});</code></pre>"
   },
   {
    "tipo": "ejercicio",
    "id": "F",
    "grupo": "Prácticos (a bolígrafo, sin mirar)",
    "titulo": "Mini aplicación (simulacro del jueves, 50 minutos)",
    "html": "<p>Inspirado en la Expedición Científica: una tienda registra productos.</p>\n<ol><li>Clase <code>Producto</code> con <code>codigo</code> (en mayúsculas), <code>precio</code> y <code>unidades</code>, y un método <code>total()</code> que devuelve <code>precio * unidades</code>.</li><li>Un <code>Map</code> <code>iva</code> con <code>&quot;general&quot; → 0.21</code> y <code>&quot;reducido&quot; → 0.10</code>.</li><li>Un array <code>inventario</code> y un Set <code>codigos</code>.</li><li>Función <code>registrar(codigo, precio, unidades)</code> que, con <code>try/catch</code>:</p>\n<ul><li>lance un error si el código está vacío, si ya está en <code>codigos</code> o si <code>precio</code> no es un número positivo;</li><li>si todo va bien, cree el producto, lo meta en <code>inventario</code>, añada el código al Set y muestre <code>&quot;Registrado X. Total: Y €&quot;</code>;</li><li>si hay error, muestre <code>&quot;Error: &quot; + mensaje</code>.</li><</li><li>Función <code>informe()</code> que recorra el inventario con <code>forEach</code> y muestre la suma de todos los totales.</li></ol>",
    "solucion": "<h4>Mini aplicación</h4><pre class=\"codigo\" data-lang=\"js\"><code>class Producto {\n  constructor(codigo, precio, unidades) {\n    this.codigo = codigo.toUpperCase();\n    this.precio = precio;\n    this.unidades = unidades;\n  }\n  total() {\n    return this.precio * this.unidades;\n  }\n}\n\nconst iva = new Map([[&quot;general&quot;, 0.21], [&quot;reducido&quot;, 0.10]]);\nconst inventario = [];\nconst codigos = new Set();\n\nfunction registrar(codigo, precio, unidades) {\n  try {\n    if (codigo.trim() === &quot;&quot;) throw new Error(&quot;El código no puede estar vacío&quot;);\n    if (codigos.has(codigo.toUpperCase())) throw new Error(&quot;El código ya existe&quot;);\n    if (typeof precio !== &quot;number&quot; || precio &lt;= 0) throw new Error(&quot;Precio no válido&quot;);\n\n    const p = new Producto(codigo, precio, unidades);\n    inventario.push(p);\n    codigos.add(p.codigo);\n    console.log(`Registrado ${p.codigo}. Total: ${p.total()} €`);\n  } catch (error) {\n    console.log(&quot;Error: &quot; + error.message);\n  }\n}\n\nfunction informe() {\n  let suma = 0;\n  inventario.forEach(p =&gt; { suma += p.total(); });\n  console.log(&quot;Valor total del inventario: &quot; + suma + &quot; €&quot;);\n}\n\nregistrar(&quot;ab1&quot;, 10, 3);   // Registrado AB1. Total: 30 €\nregistrar(&quot;AB1&quot;, 5, 1);    // Error: El código ya existe\nregistrar(&quot;cd2&quot;, -4, 1);   // Error: Precio no válido\ninforme();                 // Valor total del inventario: 30 €</code></pre>"
   },
   {
    "tipo": "nota",
    "grupo": "Depuración (encuentra, explica y corrige)",
    "html": "<p>En cada uno: numera los errores (línea, qué pasa y por qué), reescribe el código corregido y di qué muestra la consola.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "G",
    "grupo": "Depuración (encuentra, explica y corrige)",
    "titulo": "Media de notas",
    "html": "<p>(4 errores)</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>function media(notas) {\n  for (let i = 0; i &lt;= notas.length; i++) {\n    let suma = 0;\n    suma += notas[i];\n  }\n  suma / notas.length;\n}\nconst m = media([6, 8, 10]);\nif (m = 8) console.log(&quot;Notable&quot;);</code></pre>",
    "solucion": "<h4>Media de notas</h4><ol><li><code>i &lt;= notas.length</code> lee <code>notas[3]</code>, que es <code>undefined</code> → <code>NaN</code>. Va <code>i &lt; notas.length</code>.</li><li><code>let suma = 0</code> dentro del <code>for</code>: se reinicia en cada vuelta y <strong>no existe fuera del bloque</strong> → <code>ReferenceError: suma is not defined</code> (es lo primero que salta). Se declara antes del bucle.</li><li>Falta <code>return</code>: la función devolvería <code>undefined</code>.</li><li><code>if (m = 8)</code> asigna 8 (truthy) y siempre entra. Va <code>===</code>.</li></ol>\n<pre class=\"codigo\" data-lang=\"js\"><code>function media(notas) {\n  let suma = 0;\n  for (let i = 0; i &lt; notas.length; i++) {\n    suma += notas[i];\n  }\n  return suma / notas.length;\n}\nconst m = media([6, 8, 10]);\nif (m === 8) console.log(&quot;Notable&quot;);   // Notable</code></pre>"
   },
   {
    "tipo": "ejercicio",
    "id": "H",
    "grupo": "Depuración (encuentra, explica y corrige)",
    "titulo": "Día de la semana",
    "html": "<p>(3 errores; <code>entrada</code> viene de un <code>&lt;input&gt;</code>)</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>let entrada = &quot;3&quot;;\nswitch (entrada) {\n  case 1: console.log(&quot;Lunes&quot;);\n  case 2: console.log(&quot;Martes&quot;);\n  case 3: console.log(&quot;Miércoles&quot;);\n  default: console.log(&quot;Día no válido&quot;);\n}\nconst total = entrada + 2;\nconsole.log(&quot;Dentro de dos días: &quot; + total);</code></pre>",
    "solucion": "<h4>Día de la semana</h4><ol><li><code>switch</code> compara con <code>===</code>: <code>&quot;3&quot;</code> (string) no es igual a <code>3</code> → solo sale <code>Día no válido</code>. Convierte: <code>switch (Number(entrada))</code>.</li><li>Faltan los <code>break</code>: una vez dentro de <code>case 3</code> también ejecutaría el <code>default</code>.</li><li><code>entrada + 2</code> concatena → <code>&quot;32&quot;</code>. Va <code>Number(entrada) + 2</code>.</li></ol>\n<pre class=\"codigo\" data-lang=\"js\"><code>let entrada = &quot;3&quot;;\nconst dia = Number(entrada);\nswitch (dia) {\n  case 1: console.log(&quot;Lunes&quot;); break;\n  case 2: console.log(&quot;Martes&quot;); break;\n  case 3: console.log(&quot;Miércoles&quot;); break;\n  default: console.log(&quot;Día no válido&quot;);\n}\nconsole.log(&quot;Dentro de dos días: &quot; + (dia + 2));\n// Miércoles\n// Dentro de dos días: 5</code></pre>"
   },
   {
    "tipo": "ejercicio",
    "id": "I",
    "grupo": "Depuración (encuentra, explica y corrige)",
    "titulo": "Clase con herencia",
    "html": "<p>(6 errores; tiene que mostrar <code>Teclado: 40</code>)</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>class Producto {\n  #precio;\n  constructor(nombre, precio) {\n    nombre = nombre;\n    this.precio = precio;\n  }\n  get precio() { return this.#precio; }\n  aplicarDescuento(pct) {\n    if (pct &lt; 0 || pct &gt; 100) throw &quot;Descuento no válido&quot;;\n    this.#precio = this.#precio * pct / 100;\n  }\n}\nclass Oferta extends Producto {\n  constructor(nombre, precio, fin) {\n    this.fin = fin;\n    super(nombre, precio);\n  }\n}\nconst o = Oferta(&quot;Teclado&quot;, 50, &quot;31/12&quot;);\ntry {\n  o.aplicarDescuento(20);\n  console.log(o.nombre + &quot;: &quot; + o.precio);\n} catch (e) {\n  console.log(e.message);\n}</code></pre>",
    "solucion": "<h4>Clase con herencia</h4><ol><li><code>nombre = nombre</code> no guarda nada en el objeto → <code>this.nombre = nombre</code>.</li><li><code>this.precio = precio</code>: <code>precio</code> solo tiene <code>get</code> → <code>TypeError: Cannot set property precio … which has only a getter</code>. Va <code>this.#precio = precio</code>.</li><li><code>this.fin</code> antes de <code>super()</code> → <code>ReferenceError</code>. <code>super(...)</code> va primero.</li><li><code>Oferta(...)</code> sin <code>new</code> → <code>TypeError: Class constructor Oferta cannot be invoked without 'new'</code>.</li><li><code>throw &quot;texto&quot;</code> → <code>e.message</code> sería <code>undefined</code>. Va <code>throw new Error(&quot;Descuento no válido&quot;)</code>.</li><li><code>precio * pct / 100</code> deja el 20 % del precio (10). Un descuento del 20 % es <code>precio * (100 - pct) / 100</code>.</li></ol>\n<pre class=\"codigo\" data-lang=\"js\"><code>class Producto {\n  #precio;\n  constructor(nombre, precio) {\n    this.nombre = nombre;\n    this.#precio = precio;\n  }\n  get precio() { return this.#precio; }\n  aplicarDescuento(pct) {\n    if (pct &lt; 0 || pct &gt; 100) throw new Error(&quot;Descuento no válido&quot;);\n    this.#precio = this.#precio * (100 - pct) / 100;\n  }\n}\nclass Oferta extends Producto {\n  constructor(nombre, precio, fin) {\n    super(nombre, precio);\n    this.fin = fin;\n  }\n}\nconst o = new Oferta(&quot;Teclado&quot;, 50, &quot;31/12&quot;);\ntry {\n  o.aplicarDescuento(20);\n  console.log(o.nombre + &quot;: &quot; + o.precio);   // Teclado: 40\n} catch (e) {\n  console.log(e.message);\n}</code></pre>"
   },
   {
    "tipo": "ejercicio",
    "id": "J",
    "grupo": "Depuración (encuentra, explica y corrige)",
    "titulo": "Botón que suma",
    "html": "<p>(3 errores; cada clic suma lo escrito al total)</p>\n<pre class=\"codigo\" data-lang=\"html\"><code>&lt;input id=&quot;cantidad&quot; type=&quot;number&quot;&gt;\n&lt;button id=&quot;btn&quot;&gt;Sumar&lt;/button&gt;\n&lt;p id=&quot;resultado&quot;&gt;&lt;/p&gt;\n&lt;script&gt;\n  let total = 0;\n  const btn = document.getElementById(&quot;#btn&quot;);\n  btn.addEventListener(&quot;click&quot;, sumar());\n  function sumar() {\n    const cantidad = document.getElementById(&quot;cantidad&quot;).value;\n    total = total + cantidad;\n    document.getElementById(&quot;resultado&quot;).innerHTML = &quot;Total: &quot; + total;\n  }\n&lt;/script&gt;</code></pre>",
    "solucion": "<h4>Botón que suma</h4><ol><li><code>getElementById(&quot;#btn&quot;)</code> busca un id que se llama <code>#btn</code> → <code>null</code> → <code>TypeError: Cannot read properties of null (reading 'addEventListener')</code>. Va sin <code>#</code>.</li><li><code>sumar()</code> con paréntesis ejecuta la función al cargar y pasa <code>undefined</code> al evento. Va <code>sumar</code> sin paréntesis.</li><li><code>.value</code> es string: <code>0 + &quot;10&quot;</code> → <code>&quot;010&quot;</code>. Va <code>Number(...)</code>.</li></ol>\n<pre class=\"codigo\" data-lang=\"js\"><code>let total = 0;\nconst btn = document.getElementById(&quot;btn&quot;);\nbtn.addEventListener(&quot;click&quot;, sumar);\nfunction sumar() {\n  const cantidad = Number(document.getElementById(&quot;cantidad&quot;).value);\n  total = total + cantidad;\n  document.getElementById(&quot;resultado&quot;).innerHTML = &quot;Total: &quot; + total;\n}\n// Escribes 10 y clic → Total: 10; otro clic → Total: 20</code></pre>"
   },
   {
    "tipo": "ejercicio",
    "id": "K",
    "grupo": "Depuración (encuentra, explica y corrige)",
    "titulo": "Stock con Map y Set",
    "html": "<p>(5 errores)</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>const stock = new Map();\nstock.set(&quot;manzana&quot;, 5);\nstock.set(&quot;pera&quot;, 0);\nstock.add(&quot;kiwi&quot;, 3);\nconst agotados = new Set();\nfor (const [fruta, unidades] in stock) {\n  if (unidades = 0) agotados.add(fruta);\n}\nconsole.log(&quot;Agotados: &quot; + agotados.length);\nconsole.log(stock[&quot;manzana&quot;]);</code></pre>",
    "solucion": "<h4>Stock con Map y Set</h4><ol><li><code>stock.add</code> no existe en un Map → <code>TypeError: stock.add is not a function</code> (lo primero que salta). Va <code>stock.set</code>.</li><li><code>for...in</code> sobre un Map no recorre nada. Va <code>for...of</code>.</li><li><code>unidades = 0</code> asigna (falsy) y nunca entra. Va <code>===</code>.</li><li><code>agotados.length</code> es <code>undefined</code>. Va <code>agotados.size</code>.</li><li><code>stock[&quot;manzana&quot;]</code> es <code>undefined</code>. Va <code>stock.get(&quot;manzana&quot;)</code>.</li></ol>\n<pre class=\"codigo\" data-lang=\"js\"><code>const stock = new Map();\nstock.set(&quot;manzana&quot;, 5);\nstock.set(&quot;pera&quot;, 0);\nstock.set(&quot;kiwi&quot;, 3);\nconst agotados = new Set();\nfor (const [fruta, unidades] of stock) {\n  if (unidades === 0) agotados.add(fruta);\n}\nconsole.log(&quot;Agotados: &quot; + agotados.size);   // Agotados: 1\nconsole.log(stock.get(&quot;manzana&quot;));            // 5</code></pre>"
   },
   {
    "tipo": "ejercicio",
    "id": "L",
    "grupo": "Depuración (encuentra, explica y corrige)",
    "titulo": "Módulos",
    "html": "<p>(4 errores; <code>util.mjs</code> está bien)</p>\n<pre class=\"codigo\" data-lang=\"js\"><code>// util.mjs\nexport default function iva(p) { return p * 1.21; }\nexport const TIPO = 21;\n\n// main.mjs\nimport { iva, TIPO } from &quot;./util&quot;;\nconst Rectangle = require(&quot;./rectangle.cjs&quot;);\nconsole.log(iva(100), tipo);</code></pre>",
    "solucion": "<h4>Módulos</h4><ol><li><code>iva</code> es <code>export default</code>: no va entre llaves → <code>SyntaxError: … does not provide an export named 'iva'</code>.</li><li>En <code>.mjs</code> la ruta lleva la extensión: <code>&quot;./util.mjs&quot;</code> (sin ella, <code>Cannot find module</code>).</li><li><code>require</code> no existe en un <code>.mjs</code> → <code>ReferenceError: require is not defined in ES module scope</code>. O se usa <code>import</code>, o el archivo pasa a <code>.cjs</code>.</li><li><code>tipo</code> no existe (es <code>TIPO</code>) → <code>ReferenceError</code>.</li></ol>\n<pre class=\"codigo\" data-lang=\"js\"><code>// main.mjs\nimport iva, { TIPO } from &quot;./util.mjs&quot;;\nimport Rectangle from &quot;./rectangle.cjs&quot;;   // un .mjs puede importar un .cjs (module.exports = default)\nconsole.log(iva(100), TIPO);               // 121 21</code></pre>"
   }
  ]
 },
 "diw": {
  "intro": "<p>Lo dado en clase y en el campus:</p>\n<ul><li><strong>Teoría 001 · Introducción al diseño</strong>: qué es diseño e interfaz, las 5 claves del buen diseño, los 3 tipos de valor y el color.</li><li><strong>Tipografía fluida y tokens</strong> (<code>clamp()</code>, <code>rem</code>, <code>vw</code>, variables CSS).</li><li><strong>Flexbox</strong> (presentación de Borja Alcaraz) y <strong>Grid Layout</strong>.</li><li>Prácticas: 01 (analizar una app), 02 (tienda de abrigos con Flexbox), 03 (web de café solo con Grid), 04 (un boceto maquetado con Flexbox y con Grid, con medidas relativas).</li></ul>\n<p>El examen vale el <strong>60 %</strong> del trimestre. Lo más probable en papel:</p>\n<ul><li>Preguntas de <strong>teoría</strong> (definir, enumerar, poner ejemplos).</li><li><strong>Te dan un boceto y escribes el HTML y el CSS</strong> que lo reproduce, con Flexbox o con Grid y medidas relativas (como en la Práctica 04).</li></ul>",
  "temas": [
   {
    "id": "t1",
    "titulo": "Qué es diseño y qué es una interfaz",
    "html": "<ul><li><strong>Diseño</strong> viene del italiano <em>disegno</em> (designio): <strong>prever la solución a un problema</strong> antes de construirla. No es solo que sea bonito: en una app interna de un banco o de la Administración lo primero es que <strong>funcione</strong>.</li><li><strong>Interfaz</strong>: la vía por la que <strong>se comunican dos sistemas</strong>.</p>\n<ul><li><strong>Interfaz de usuario</strong>: comunica a una <strong>persona</strong> con un sistema (botones, menús, pantallas).</li><li><strong>Interfaz web</strong>: una interfaz de usuario que funciona sobre <strong>sistemas distribuidos</strong> (en la web, cliente y servidor).</li><</li></ul>"
   },
   {
    "id": "t2",
    "titulo": "Las 5 claves del buen diseño",
    "html": "<p>Apréndelas en orden y con un ejemplo cada una (truco: <strong>&quot;U-E-R-D-A&quot;</strong>: <strong>U</strong>tilidad, <strong>E</strong>xperiencia, <strong>R</strong>esolución, <strong>D</strong>urabilidad, <strong>A</strong>nticipación).</p>\n<ol><li><strong>Utilidad y valor</strong>: sirve para algo y aporta valor. Hay <strong>tres tipos de valor</strong>:</p>\n<ul><li><strong>Funcional</strong>: resuelve una necesidad. <em>X sirve para opinar; Instagram, para mostrar lo que te gusta.</em></li><li><strong>Social</strong>: la imagen que das al usarlo. <em>Usar X transmite compromiso; usar Instagram, estar a la moda.</em></li><li><strong>Emocional</strong>: el vínculo con momentos de tu vida; explica que sigas usándolo. <em>Las fotos de un viaje en Instagram.</em></li><</li><li><strong>Experiencia de uso</strong>: la <strong>satisfacción</strong> al usarlo. Debe parecer robusto, eficiente y potente, y a la vez sencillo, bonito y equilibrado.</li><li><strong>Resolución de problemas</strong>: resuelve <strong>mejor</strong> un problema que ya existía o resuelve uno <strong>nuevo</strong>. <em>Ejemplo: el diseño adaptativo, que recoloca el contenido según el tamaño de pantalla.</em></li><li><strong>Durabilidad</strong>: <strong>física</strong> (la estructura aguanta) y <strong>cronológica</strong> (no se queda anticuado).</li><li><strong>Anticipación de interacciones</strong>: prever cómo lo va a usar la gente para <strong>evitar usos incorrectos</strong>. <em>Ejemplo: desactivar el botón &quot;Pagar&quot; hasta que el formulario esté completo.</em></li></ol>"
   },
   {
    "id": "t3",
    "titulo": "Color y tipografía",
    "html": "<p><strong>Regla 60-30-10</strong> (reparto de colores en una pantalla):</p>\n<ul><li><strong>60 %</strong> color <strong>base</strong> o dominante: da equilibrio (normalmente el fondo).</li><li><strong>30 %</strong> color <strong>secundario</strong>: equilibra con el base (cabecera, tarjetas).</li><li><strong>10 %</strong> color de <strong>acento</strong>: llama la atención (botones de acción, enlaces).</li></ul>\n<p><strong>Combinaciones en el círculo cromático</strong>:</p>\n<div class=\"tabla\"><table><thead><tr><th>Combinación</th><th>Cómo se eligen</th><th>Resultado</th></tr></thead><tbody><tr><td data-l=\"Combinación\"><strong>Análoga</strong></td><td data-l=\"Cómo se eligen\">3 colores <strong>contiguos</strong> (amarillo, naranja, rojo)</td><td data-l=\"Resultado\">Armoniosa, tranquila</td></tr><tr><td data-l=\"Combinación\"><strong>Complementaria</strong></td><td data-l=\"Cómo se eligen\">2 colores <strong>opuestos</strong> (azul y naranja)</td><td data-l=\"Resultado\">Máximo contraste: uno principal y otro para detalles</td></tr><tr><td data-l=\"Combinación\"><strong>Monocromática</strong></td><td data-l=\"Cómo se eligen\"><strong>1 color en 3 tonos</strong> (azul claro, medio, oscuro)</td><td data-l=\"Resultado\">Sobria, elegante</td></tr><tr><td data-l=\"Combinación\"><strong>Triádica</strong></td><td data-l=\"Cómo se eligen\">3 colores en <strong>triángulo</strong> (rojo, amarillo, azul)</td><td data-l=\"Resultado\">Muy colorida, viva</td></tr></tbody></table></div>\n<p><strong>Tipografía fluida con tokens</strong>:</p>\n<ul><li>Un <strong>token de diseño</strong> es un valor guardado una vez y reutilizado en toda la web. En CSS son <strong>variables</strong> dentro de <code>:root</code>: <code>--s</code>, <code>--m</code>, <code>--xl</code>… Si cambias el token, cambia en todas partes.</li><li><strong>Tipografía fluida</strong>: el tamaño del texto crece <strong>poco a poco</strong> con el ancho de la pantalla, sin saltos. Se hace con <strong><code>clamp(mínimo, preferido, máximo)</code></strong>:</p>\n<ul><li>nunca baja del <strong>mínimo</strong> ni pasa del <strong>máximo</strong>;</li><li>el <strong>preferido</strong> mezcla <code>rem</code> (tamaño fijo de base) y <code>vw</code> (porcentaje del ancho de la ventana), y por eso crece con la pantalla.</li><</li><li><strong>Escala modular</strong>: cada tamaño es el anterior multiplicado por un <strong>ratio</strong>. En móvil se usa un ratio pequeño (<strong>1.125-1.2</strong>) y en escritorio la <strong>escala áurea (1.618)</strong>; en móvil 1.618 haría los <code>h1</code> enormes y desbordarían.</li><li><code>1rem</code> = tamaño de letra de la raíz (<strong>16 px</strong> por defecto). El <code>line-height</code> se pone <strong>sin unidad</strong> (1.5).</li></ul>\n<pre class=\"codigo\" data-lang=\"css\"><code>:root {\n  --s:   clamp(1rem, 0.95rem + 0.25vw, 1.125rem);  /* párrafo */\n  --xl:  clamp(1.6rem, 1.2rem + 2vw, 2.5rem);      /* h2 */\n  --xxl: clamp(2rem, 1.4rem + 3vw, 3.25rem);       /* h1 */\n}\nh1 { font-size: var(--xxl); line-height: 1.15; }\np  { font-size: var(--s);   line-height: 1.5; }</code></pre>"
   },
   {
    "id": "t4",
    "titulo": "Antes de maquetar: HTML semántico y modelo de caja",
    "html": "<p><strong>HTML semántico</strong>: usa etiquetas que dicen <strong>qué es</strong> cada parte. En un boceto, cada caja grande suele ser una de estas:</p>\n<pre class=\"codigo\" data-lang=\"html\"><code>&lt;header&gt;  cabecera (logo, título)\n&lt;nav&gt;     menú de navegación\n&lt;main&gt;    contenido principal (solo uno por página)\n&lt;section&gt; sección temática\n&lt;article&gt; contenido independiente (una tarjeta, una noticia)\n&lt;aside&gt;   contenido lateral\n&lt;footer&gt;  pie de página</code></pre>\n<p><strong>Modelo de caja</strong>: todo elemento es una caja con capas, de dentro afuera: <strong>contenido → <code>padding</code> (relleno) → <code>border</code> (borde) → <code>margin</code> (margen exterior)</strong>.</p>\n<pre class=\"codigo\" data-lang=\"css\"><code>* { box-sizing: border-box; margin: 0; padding: 0; }</code></pre>\n<p>Con <code>box-sizing: border-box</code>, el <code>width</code> <strong>incluye</strong> el padding y el borde, así que un <code>width: 50%</code> ocupa de verdad la mitad. Ponlo siempre al principio.</p>"
   },
   {
    "id": "t5",
    "titulo": "Flexbox (una dimensión)",
    "html": "<p>Flexbox coloca elementos <strong>en una fila o en una columna</strong>. Siempre hay un <strong>contenedor</strong> (al que le pones <code>display: flex</code>) y sus <strong>hijos directos</strong> (los <em>flex items</em>).</p>\n<pre class=\"codigo\" data-lang=\"html\"><code>&lt;div class=&quot;contenedor&quot;&gt;\n  &lt;div class=&quot;caja&quot;&gt;1&lt;/div&gt;\n  &lt;div class=&quot;caja&quot;&gt;2&lt;/div&gt;\n  &lt;div class=&quot;caja&quot;&gt;3&lt;/div&gt;\n&lt;/div&gt;</code></pre>\n<p><strong>Los dos ejes</strong>: el <strong>principal</strong> va en la dirección de <code>flex-direction</code> (con <code>row</code>, horizontal) y el <strong>secundario</strong> es el perpendicular.</p>\n<ul><li><code>justify-content</code> reparte en el eje <strong>principal</strong> (con <code>row</code>: izquierda-derecha).</li><li><code>align-items</code> alinea en el eje <strong>secundario</strong> (con <code>row</code>: arriba-abajo). Para verlo, el contenedor necesita altura (<code>height: 25vh</code>).</li><li>Si cambias a <code>flex-direction: column</code>, <strong>se intercambian</strong>.</li></ul>\n<p><strong>Propiedades del contenedor</strong>:</p>\n<div class=\"tabla\"><table><thead><tr><th>Propiedad</th><th>Valores</th><th>Qué hace</th></tr></thead><tbody><tr><td data-l=\"Propiedad\"><code>display</code></td><td data-l=\"Valores\"><code>flex</code></td><td data-l=\"Qué hace\">Activa Flexbox</td></tr><tr><td data-l=\"Propiedad\"><code>flex-direction</code></td><td data-l=\"Valores\"><strong><code>row</code></strong> · <code>column</code> · <code>row-reverse</code> · <code>column-reverse</code></td><td data-l=\"Qué hace\">Dirección: fila (por defecto), columna o al revés</td></tr><tr><td data-l=\"Propiedad\"><code>flex-wrap</code></td><td data-l=\"Valores\"><strong><code>nowrap</code></strong> · <code>wrap</code> · <code>wrap-reverse</code></td><td data-l=\"Qué hace\">Si no caben: se aprietan en una línea (por defecto) o <strong>saltan a la siguiente</strong></td></tr><tr><td data-l=\"Propiedad\"><code>flex-flow</code></td><td data-l=\"Valores\"><code>row wrap</code>, <code>column nowrap</code>…</td><td data-l=\"Qué hace\">Atajo de <code>flex-direction</code> + <code>flex-wrap</code></td></tr><tr><td data-l=\"Propiedad\"><code>justify-content</code></td><td data-l=\"Valores\"><strong><code>flex-start</code></strong> · <code>flex-end</code> · <code>center</code> · <code>space-between</code> · <code>space-around</code> · <code>space-evenly</code></td><td data-l=\"Qué hace\">Reparto en el eje principal</td></tr><tr><td data-l=\"Propiedad\"><code>align-items</code></td><td data-l=\"Valores\"><strong><code>stretch</code></strong> · <code>flex-start</code> · <code>flex-end</code> · <code>center</code> · <code>baseline</code></td><td data-l=\"Qué hace\">Alineación en el eje secundario</td></tr><tr><td data-l=\"Propiedad\"><code>align-content</code></td><td data-l=\"Valores\">igual que <code>justify-content</code> + <code>stretch</code></td><td data-l=\"Qué hace\">Reparte <strong>las líneas</strong> cuando hay <code>wrap</code> y varias filas</td></tr><tr><td data-l=\"Propiedad\"><code>gap</code></td><td data-l=\"Valores\"><code>1rem</code>, <code>2%</code></td><td data-l=\"Qué hace\">Espacio entre los hijos</td></tr></tbody></table></div>\n<ul><li><code>space-between</code>: el primero pegado al inicio, el último al final, el resto repartido.</li><li><code>space-around</code>: cada elemento con el mismo espacio a cada lado (en los extremos queda la mitad).</li><li><code>space-evenly</code>: todos los huecos iguales, también los de los extremos.</li></ul>\n<p><strong>Propiedades de los hijos</strong>:</p>\n<div class=\"tabla\"><table><thead><tr><th>Propiedad</th><th>Por defecto</th><th>Qué hace</th></tr></thead><tbody><tr><td data-l=\"Propiedad\"><code>order</code></td><td data-l=\"Por defecto\"><code>0</code></td><td data-l=\"Qué hace\">Cambia el orden visual (menor número, antes)</td></tr><tr><td data-l=\"Propiedad\"><code>flex-grow</code></td><td data-l=\"Por defecto\"><code>0</code></td><td data-l=\"Qué hace\">Cuánto <strong>crece</strong> para ocupar el espacio libre. Con <code>1</code> en todos, se reparten igual; uno con <code>2</code> coge el doble de espacio libre</td></tr><tr><td data-l=\"Propiedad\"><code>flex-shrink</code></td><td data-l=\"Por defecto\"><code>1</code></td><td data-l=\"Qué hace\">Cuánto <strong>encoge</strong> si no cabe. Con <code>0</code> <strong>no encoge</strong></td></tr><tr><td data-l=\"Propiedad\"><code>flex-basis</code></td><td data-l=\"Por defecto\"><code>auto</code></td><td data-l=\"Qué hace\">Tamaño inicial antes de crecer o encoger (<code>20%</code>, <code>200px</code>)</td></tr><tr><td data-l=\"Propiedad\"><code>flex</code></td><td data-l=\"Por defecto\"><code>0 1 auto</code></td><td data-l=\"Qué hace\">Atajo de grow, shrink y basis: <code>flex: 1</code> = todos iguales</td></tr><tr><td data-l=\"Propiedad\"><code>align-self</code></td><td data-l=\"Por defecto\">—</td><td data-l=\"Qué hace\">Como <code>align-items</code>, pero solo para ese hijo</td></tr></tbody></table></div>\n<p><strong>Recetas</strong>:</p>\n<pre class=\"codigo\" data-lang=\"css\"><code>/* Centrar algo en horizontal y vertical */\n.centrar { display: flex; justify-content: center; align-items: center; height: 100vh; }\n\n/* Menú: logo a la izquierda, enlaces a la derecha */\nheader { display: flex; justify-content: space-between; align-items: center; }\n\n/* Tarjetas que bajan de línea cuando no caben */\n.tarjetas { display: flex; flex-wrap: wrap; gap: 2%; }\n.tarjeta  { flex: 1 1 30%; }   /* 3 por fila; si no caben, bajan */</code></pre>"
   },
   {
    "id": "t6",
    "titulo": "Grid Layout (dos dimensiones)",
    "html": "<p>Grid divide el contenedor en <strong>filas y columnas a la vez</strong>, como una tabla, y colocas los hijos en sus celdas.</p>\n<pre class=\"codigo\" data-lang=\"css\"><code>.contenedor {\n  display: grid;\n  grid-template-columns: 1fr 2fr 1fr;   /* 3 columnas; la del medio el doble */\n  grid-template-rows: auto 1fr auto;    /* 3 filas */\n  gap: 1rem;                            /* hueco entre celdas */\n}</code></pre>\n<ul><li><strong><code>fr</code></strong> = una <strong>fracción del espacio libre</strong>. <code>1fr 1fr 1fr</code> son 3 columnas iguales; <code>1fr 2fr</code> reparte en 3 partes y da 2 a la segunda.</li><li><strong><code>repeat(3, 1fr)</code></strong> = <code>1fr 1fr 1fr</code>.</li><li><strong><code>repeat(auto-fit, minmax(15rem, 1fr))</code></strong>: crea <strong>tantas columnas como quepan</strong>, cada una de 15rem como mínimo. Es responsive sin media queries.</li></ul>\n<p><strong>Las líneas</strong>: con 3 columnas hay <strong>4 líneas verticales</strong> (1, 2, 3, 4). Para que un hijo ocupe varias celdas:</p>\n<pre class=\"codigo\" data-lang=\"css\"><code>.cabecera { grid-column: 1 / 4; }     /* de la línea 1 a la 4 = las 3 columnas */\n.cabecera { grid-column: 1 / -1; }    /* de la primera a la última línea */\n.lateral  { grid-row: 2 / 4; }        /* ocupa las filas 2 y 3 */\n.grande   { grid-column: span 2; }    /* ocupa 2 columnas desde donde esté */</code></pre>\n<p><strong>Áreas con nombre</strong> (la forma más clara de maquetar un boceto):</p>\n<pre class=\"codigo\" data-lang=\"css\"><code>.pagina {\n  display: grid;\n  grid-template-columns: 1fr 3fr;\n  grid-template-areas:\n    &quot;cabecera cabecera&quot;\n    &quot;lateral  contenido&quot;\n    &quot;pie      pie&quot;;\n}\nheader { grid-area: cabecera; }\naside  { grid-area: lateral; }\nmain   { grid-area: contenido; }\nfooter { grid-area: pie; }</code></pre>\n<p>Cada string es una fila; cada palabra, una columna. Repetir un nombre hace que el área se extienda.</p>\n<p><strong>Alinear dentro de las celdas</strong>: <code>justify-items</code> (horizontal), <code>align-items</code> (vertical), <code>place-items: center</code> (las dos).</p>\n<p><strong>¿Flexbox o Grid?</strong></p>\n<ul><li><strong>Flexbox</strong>: una dimensión. Para <strong>componentes</strong>: menús, filas de botones, centrar algo.</li><li><strong>Grid</strong>: dos dimensiones. Para la <strong>estructura de la página</strong> y rejillas de tarjetas.</li><li>Se combinan: Grid para la página y Flexbox dentro de cada zona.</li></ul>"
   },
   {
    "id": "t7",
    "titulo": "Responsive y medidas relativas",
    "html": "<ul><li><strong>Medidas relativas</strong> (las que pide la Práctica 04): <code>%</code> (del padre), <code>rem</code> (de la letra raíz), <code>em</code> (de la letra del padre), <code>vw</code> / <code>vh</code> (1 % del ancho o alto de la ventana), <code>fr</code> (en Grid). <strong>Evita <code>px</code></strong> para anchos.</li><li><strong>Meta viewport</strong> (sin ella, el móvil muestra la web en miniatura):</p>\n<pre class=\"codigo\" data-lang=\"html\"><code>&lt;meta name=&quot;viewport&quot; content=&quot;width=device-width, initial-scale=1.0&quot;&gt;</code></</li><li><strong>Mobile first</strong>: primero los estilos para móvil (todo en una columna) y luego, con <code>@media (min-width: …)</code>, los cambios para pantallas grandes.</p>\n<pre class=\"codigo\" data-lang=\"css\"><code>.tarjetas { display: grid; grid-template-columns: 1fr; }            /* móvil */\n@media (min-width: 48rem) {                                         /* tablet en adelante */\n  .tarjetas { grid-template-columns: repeat(3, 1fr); }\n}</code></</li><li>Imágenes que no se salen: <code>img { max-width: 100%; height: auto; }</code>.</li></ul>"
   },
   {
    "id": "t8",
    "titulo": "Por si acaso (está en la guía de la asignatura)",
    "html": "<ul><li><strong>UI</strong> (interfaz visual) frente a <strong>UX</strong> (toda la experiencia del usuario).</li><li>Del boceto al producto: <strong>boceto → wireframe</strong> (estructura, cajas) <strong>→ mockup</strong> (aspecto visual final, estático) <strong>→ prototipo</strong> (navegable). Herramientas: Figma, Penpot.</li><li><strong>Especificidad CSS</strong> (de menos a más): etiqueta &lt; clase / pseudoclase / atributo &lt; <code>#id</code> &lt; estilo en línea &lt; <code>!important</code>.</li><li><strong>Accesibilidad (WCAG)</strong>: principios <strong>POUR</strong> (Perceptible, Operable, Comprensible, Robusto); <code>alt</code> en las imágenes, contraste suficiente, <code>&lt;label&gt;</code> en los campos, no transmitir información solo con el color.</li></ul>"
   }
  ],
  "chuleta": "<ul><li>Diseño = <strong>prever la solución</strong>. Interfaz = comunicación entre dos sistemas; web = sobre sistemas distribuidos</li><li>5 claves: <strong>U</strong>tilidad y valor · <strong>E</strong>xperiencia de uso · <strong>R</strong>esolución de problemas · <strong>D</strong>urabilidad (física y cronológica) · <strong>A</strong>nticipación de interacciones</li><li>3 valores: <strong>funcional</strong> (necesidad) · <strong>social</strong> (imagen) · <strong>emocional</strong> (vínculo)</li><li><strong>60-30-10</strong>: base · secundario · acento</li><li>Análoga (contiguos) · complementaria (opuestos) · monocromática (1 color, 3 tonos) · triádica (triángulo)</li><li><code>clamp(mín, preferido con rem + vw, máx)</code>; tokens = variables en <code>:root</code>; ratio 1.125-1.2 en móvil y 1.618 en escritorio</li><li><code>box-sizing: border-box</code> → el width incluye padding y borde</li><li>Flex contenedor: <code>flex-direction</code>, <code>flex-wrap</code>, <code>flex-flow</code>, <code>justify-content</code> (principal), <code>align-items</code> (secundario), <code>align-content</code>, <code>gap</code></li><li>Flex hijos: <code>order</code>, <code>flex-grow</code>, <code>flex-shrink</code> (0 = no encoge), <code>flex-basis</code>, <code>flex</code>, <code>align-self</code></li><li>Grid: <code>grid-template-columns: repeat(3, 1fr)</code>, <code>gap</code>, <code>grid-column: 1 / -1</code>, <code>span 2</code>, <code>grid-template-areas</code> + <code>grid-area</code></li><li>Flex = 1 dimensión (componentes) · Grid = 2 dimensiones (página)</li><li>Relativas: <code>% rem em vw vh fr</code> · mobile first + <code>@media (min-width: …)</code> · meta viewport</li></ul>",
  "ejercicios": [
   {
    "tipo": "ejercicio",
    "id": "1",
    "grupo": "Teoría",
    "titulo": "",
    "html": "<p>¿De dónde viene la palabra &quot;diseño&quot; y qué significa diseñar?</p>",
    "solucion": "<p>Del italiano <em>disegno</em> (designio). Diseñar es <strong>prever la solución</strong> a un problema antes de construirla; no es solo estética.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "2",
    "grupo": "Teoría",
    "titulo": "",
    "html": "<p>Define interfaz, interfaz de usuario e interfaz web.</p>",
    "solucion": "<p>Interfaz: vía de comunicación entre dos sistemas. Interfaz de usuario: comunica a una persona con un sistema. Interfaz web: interfaz de usuario que funciona sobre sistemas distribuidos.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "3",
    "grupo": "Teoría",
    "titulo": "",
    "html": "<p>Enumera las 5 claves del buen diseño y pon un ejemplo de cada una con una app que uses.</p>",
    "solucion": "<p>Utilidad y valor · experiencia de uso · resolución de problemas · durabilidad · anticipación de interacciones. Ejemplos libres, por ejemplo con Google Maps: te lleva a un sitio (utilidad); es rápido y claro (experiencia); calcula la ruta con el tráfico real (resolución); lleva años sin quedarse anticuado (durabilidad cronológica); avisa antes de que te pases la salida (anticipación).</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "4",
    "grupo": "Teoría",
    "titulo": "",
    "html": "<p>Explica los 3 tipos de valor con el ejemplo de WhatsApp.</p>",
    "solucion": "<p>Funcional: enviar mensajes gratis. Social: es lo que usa todo el mundo, si no lo tienes te quedas fuera de los grupos. Emocional: conversaciones y fotos de gente querida que no quieres perder.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "5",
    "grupo": "Teoría",
    "titulo": "",
    "html": "<p>Explica la regla 60-30-10 y di qué elementos de una web pintarías con cada porcentaje.</p>",
    "solucion": "<p>60 % el color base (fondo), 30 % el secundario (cabecera, tarjetas, menú) y 10 % el acento (botones de acción, enlaces, avisos).</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "6",
    "grupo": "Teoría",
    "titulo": "",
    "html": "<p>Diferencia entre una combinación análoga y una complementaria. ¿Cuál usarías para que un botón destaque mucho?</p>",
    "solucion": "<p>Análoga: 3 colores contiguos, efecto armonioso. Complementaria: 2 colores opuestos, máximo contraste. Para que un botón destaque, la <strong>complementaria</strong>.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "7",
    "grupo": "Teoría",
    "titulo": "",
    "html": "<p>¿Qué hace <code>font-size: clamp(1rem, 0.9rem + 0.5vw, 1.25rem)</code>? ¿Qué pasa en un móvil muy estrecho y en una pantalla enorme?</p>",
    "solucion": "<p>El texto mide <code>0.9rem + 0.5vw</code>, que crece con el ancho de la ventana, pero <strong>nunca baja de 1rem</strong> (móvil estrecho) <strong>ni pasa de 1.25rem</strong> (pantalla enorme).</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "8",
    "grupo": "Teoría",
    "titulo": "",
    "html": "<p>¿Qué es un token de diseño y qué ventaja tiene? Escribe dos tokens en CSS.</p>",
    "solucion": "<p>Un valor de diseño centralizado en una variable CSS; si lo cambias, cambia en toda la web y todo es coherente. <code>:root { --color-acento: #e76f51; --m: clamp(1.15rem, 1rem + 0.8vw, 1.5rem); }</code></p>"
   },
   {
    "tipo": "ejercicio",
    "id": "9",
    "grupo": "Teoría",
    "titulo": "",
    "html": "<p>¿Por qué en móvil se usa un ratio tipográfico de 1.2 y no de 1.618?</p>",
    "solucion": "<p>Porque con 1.618 cada nivel crece demasiado y en una pantalla estrecha los títulos grandes (<code>h1</code>) desbordarían.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "10",
    "grupo": "Teoría",
    "titulo": "",
    "html": "<p>Diferencias entre Flexbox y Grid. ¿Cuándo usarías cada uno?</p>",
    "solucion": "<p>Flexbox es unidimensional (una fila o una columna): para componentes como menús o filas de botones. Grid es bidimensional (filas y columnas a la vez): para la estructura de la página y rejillas.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "11",
    "grupo": "Flexbox y Grid",
    "titulo": "",
    "html": "<p>Tienes un contenedor con <code>display: flex</code> y 3 hijos. Escribe el CSS para: (a) ponerlos en columna; (b) separarlos al máximo en horizontal; (c) centrarlos en vertical dentro de un contenedor de <code>50vh</code>.</p>",
    "solucion": "<p>(a) <code>flex-direction: column;</code> (b) <code>justify-content: space-between;</code> (c) <code>height: 50vh; align-items: center;</code></p>"
   },
   {
    "tipo": "ejercicio",
    "id": "12",
    "grupo": "Flexbox y Grid",
    "titulo": "",
    "html": "<p>Tres hijos con <code>flex-grow: 1</code>, <code>1</code> y <code>2</code>. Hay 400 px libres. ¿Cuánto espacio extra recibe cada uno?</p>",
    "solucion": "<p>Se reparte en 1 + 1 + 2 = 4 partes de 100 px: <strong>100, 100 y 200 px</strong>.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "13",
    "grupo": "Flexbox y Grid",
    "titulo": "",
    "html": "<p>¿Qué diferencia hay entre <code>flex-wrap: nowrap</code> y <code>flex-wrap: wrap</code>?</p>",
    "solucion": "<p><code>nowrap</code> (por defecto) mete todos en una línea y los aprieta; <code>wrap</code> los pasa a la línea siguiente cuando no caben.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "14",
    "grupo": "Flexbox y Grid",
    "titulo": "",
    "html": "<p>¿Qué hace <code>flex-shrink: 0</code>?</p>",
    "solucion": "<p>Que ese elemento <strong>no encoge</strong> aunque falte espacio.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "15",
    "grupo": "Flexbox y Grid",
    "titulo": "",
    "html": "<p>Con <code>grid-template-columns: repeat(4, 1fr)</code>, ¿cuántas líneas verticales hay? Escribe el CSS para que un elemento ocupe las 4 columnas de dos formas distintas.</p>",
    "solucion": "<p><strong>5 líneas</strong>. <code>grid-column: 1 / 5;</code> o <code>grid-column: 1 / -1;</code> (también <code>grid-column: span 4;</code>).</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "16",
    "grupo": "Flexbox y Grid",
    "titulo": "",
    "html": "<p>¿Qué significa <code>1fr 2fr 1fr</code>? Si el contenedor mide 80rem y no hay <code>gap</code>, ¿cuánto mide cada columna?</p>",
    "solucion": "<p>Tres columnas en proporción 1:2:1 (4 partes): <strong>20rem, 40rem y 20rem</strong>.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "17",
    "grupo": "Flexbox y Grid",
    "titulo": "",
    "html": "<p>Explica qué hace <code>grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr))</code>.</p>",
    "solucion": "<p>Crea tantas columnas como quepan, cada una de 15rem como mínimo; el espacio sobrante se reparte entre ellas (<code>1fr</code>). Al estrechar la pantalla baja el número de columnas sin usar media queries.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "M",
    "grupo": "Maquetar un boceto (como el examen)",
    "titulo": "Monta el boceto",
    "html": "<p>Reproduce este boceto con <strong>HTML semántico</strong> y <strong>medidas relativas</strong>. Hazlo <strong>dos veces</strong>: una <strong>solo con Flexbox</strong> y otra <strong>solo con Grid</strong>. En móvil todo debe quedar en una sola columna.</p>\n<pre class=\"codigo\"><code>+------------------------------------------------------+\n| LOGO                         Inicio  Cafés  Historia |  ← header (logo izquierda, menú derecha)\n+------------------------------------------------------+\n|                       BANNER                         |  ← sección a todo lo ancho\n+------------------------------------------------------+\n|   Tarjeta 1    |    Tarjeta 2     |    Tarjeta 3     |  ← 3 tarjetas iguales\n+------------------------------------------------------+\n|  Lateral (1/3)   |        Artículo (2/3)             |\n+------------------------------------------------------+\n|                        Pie                           |\n+------------------------------------------------------+</code></pre>",
    "solucion": "<h4>HTML (el mismo para las dos versiones)</h4><pre class=\"codigo\" data-lang=\"html\"><code>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;es&quot;&gt;\n&lt;head&gt;\n  &lt;meta charset=&quot;UTF-8&quot;&gt;\n  &lt;meta name=&quot;viewport&quot; content=&quot;width=device-width, initial-scale=1.0&quot;&gt;\n  &lt;title&gt;Café de especialidad&lt;/title&gt;\n  &lt;link rel=&quot;stylesheet&quot; href=&quot;estilos.css&quot;&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;div class=&quot;pagina&quot;&gt;\n    &lt;header class=&quot;cabecera&quot;&gt;\n      &lt;div class=&quot;logo&quot;&gt;LOGO&lt;/div&gt;\n      &lt;nav class=&quot;menu&quot;&gt;\n        &lt;a href=&quot;#&quot;&gt;Inicio&lt;/a&gt;\n        &lt;a href=&quot;#&quot;&gt;Cafés&lt;/a&gt;\n        &lt;a href=&quot;#&quot;&gt;Historia&lt;/a&gt;\n      &lt;/nav&gt;\n    &lt;/header&gt;\n    &lt;section class=&quot;banner&quot;&gt;BANNER&lt;/section&gt;\n    &lt;section class=&quot;tarjetas&quot;&gt;\n      &lt;article class=&quot;tarjeta&quot;&gt;Tarjeta 1&lt;/article&gt;\n      &lt;article class=&quot;tarjeta&quot;&gt;Tarjeta 2&lt;/article&gt;\n      &lt;article class=&quot;tarjeta&quot;&gt;Tarjeta 3&lt;/article&gt;\n    &lt;/section&gt;\n    &lt;aside class=&quot;lateral&quot;&gt;Lateral&lt;/aside&gt;\n    &lt;main class=&quot;articulo&quot;&gt;Artículo&lt;/main&gt;\n    &lt;footer class=&quot;pie&quot;&gt;Pie&lt;/footer&gt;\n  &lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>\n<h4>Versión solo con Flexbox</h4><pre class=\"codigo\" data-lang=\"css\"><code>* { box-sizing: border-box; margin: 0; padding: 0; }\n\n.pagina {\n  display: flex;\n  flex-wrap: wrap;            /* cada bloque baja de línea cuando no cabe */\n  gap: 1rem;\n  padding: 2%;\n}\n\n/* Móvil: todo a lo ancho, una columna */\n.cabecera, .banner, .tarjetas, .lateral, .articulo, .pie {\n  flex: 1 1 100%;\n}\n\n.cabecera {\n  display: flex;\n  flex-direction: column;     /* en móvil, logo encima del menú */\n  align-items: center;\n  gap: 0.5rem;\n}\n.menu { display: flex; gap: 1rem; }\n\n.banner { min-height: 30vh; }\n\n.tarjetas {\n  display: flex;\n  flex-direction: column;     /* móvil: una tarjeta debajo de otra */\n  gap: 1rem;\n}\n.tarjeta { flex: 1; }\n\n/* Desde tablet en adelante */\n@media (min-width: 48rem) {\n  .cabecera {\n    flex-direction: row;\n    justify-content: space-between;   /* logo a la izquierda, menú a la derecha */\n  }\n  .tarjetas { flex-direction: row; }  /* 3 tarjetas iguales en fila (flex: 1) */\n  .lateral  { flex: 1 1 0; }          /* 1 parte */\n  .articulo { flex: 2 1 0; }          /* 2 partes → 1/3 y 2/3 */\n}</code></pre>\n<h4>Versión solo con Grid</h4><pre class=\"codigo\" data-lang=\"css\"><code>* { box-sizing: border-box; margin: 0; padding: 0; }\n\n.pagina {\n  display: grid;\n  grid-template-columns: 1fr;          /* móvil: una columna */\n  grid-template-areas:\n    &quot;cabecera&quot;\n    &quot;banner&quot;\n    &quot;tarjetas&quot;\n    &quot;lateral&quot;\n    &quot;articulo&quot;\n    &quot;pie&quot;;\n  gap: 1rem;\n  padding: 2%;\n}\n.cabecera { grid-area: cabecera; }\n.banner   { grid-area: banner; min-height: 30vh; }\n.tarjetas { grid-area: tarjetas; }\n.lateral  { grid-area: lateral; }\n.articulo { grid-area: articulo; }\n.pie      { grid-area: pie; }\n\n.cabecera {\n  display: grid;\n  justify-items: center;               /* móvil: logo encima del menú, centrados */\n  gap: 0.5rem;\n}\n.menu {\n  display: grid;\n  grid-template-columns: repeat(3, auto);\n  gap: 1rem;\n}\n.tarjetas {\n  display: grid;\n  grid-template-columns: 1fr;          /* móvil: una tarjeta debajo de otra */\n  gap: 1rem;\n}\n\n@media (min-width: 48rem) {\n  .pagina {\n    grid-template-columns: 1fr 2fr;    /* 1/3 y 2/3 */\n    grid-template-areas:\n      &quot;cabecera cabecera&quot;\n      &quot;banner   banner&quot;\n      &quot;tarjetas tarjetas&quot;\n      &quot;lateral  articulo&quot;\n      &quot;pie      pie&quot;;\n  }\n  .cabecera {\n    grid-template-columns: 1fr auto;   /* logo ocupa lo que sobra, menú a la derecha */\n    align-items: center;\n    justify-items: stretch;\n  }\n  .tarjetas { grid-template-columns: repeat(3, 1fr); }\n}</code></pre>\n<p>Fíjate en que <strong>las dos versiones usan solo medidas relativas</strong> (<code>%</code>, <code>rem</code>, <code>vh</code>, <code>fr</code>) y en que, en la de Flexbox, el 1/3 y 2/3 sale de <code>flex-grow</code> 1 y 2 con <code>flex-basis: 0</code>.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "P",
    "grupo": "Maquetar un boceto (como el examen)",
    "titulo": "Tu Práctica 04",
    "html": "<p>El boceto está en <code>0615-DIW-Diseno-Interfaces/Tareas/2026-12-01 - Práctica 04 - Diseño con FlexBox y Grid Layout/boceto.png</code> (una cabecera con 3 cajas, un bloque izquierdo con 1 caja grande arriba y 2 pequeñas abajo, un bloque derecho grande y un pie con 5 cajas). Dibújalo en papel con sus clases y escribe el CSS en las dos versiones. Sigue sin entregar: si la pasas a limpio, de paso la entregas.</p>",
    "solucion": ""
   }
  ]
 },
 "despliegue": {
  "intro": "<p>En el campus hay cuatro documentos de Borja Alcaraz, además de la guía:</p>\n<ul><li><strong>Guía de la asignatura</strong> (RA1-RA6): arquitecturas web, servidores web, servidores de aplicaciones, FTP, DNS y LDAP, documentación y Git.</li><li><strong>XAMPP: solución de errores</strong> de Apache y MySQL.</li><li><strong>Instalación de Apache + PHP + MySQL/MariaDB en Windows sin XAMPP</strong>.</li><li><strong>Docker: servidor Apache con PHP y MySQL</strong> (<code>pro01-php-mysql.zip</code>).</li></ul>\n<p>No hay exámenes anteriores publicados. Lo más probable en papel: <strong>preguntas cortas de concepto</strong> (qué es, para qué sirve, diferencias), <strong>puertos y códigos HTTP</strong>, y <strong>escribir o completar configuración</strong> (líneas de <code>httpd.conf</code>, <code>php.ini</code> o un <code>docker-compose.yml</code>) y comandos. El examen vale el <strong>60 %</strong>.</p>",
  "temas": [
   {
    "id": "t1",
    "titulo": "Arquitectura web: quién habla con quién",
    "html": "<ul><li><strong>Cliente-servidor</strong>: el <strong>cliente</strong> (tu navegador) <strong>pide</strong> algo; el <strong>servidor</strong> (un ordenador siempre encendido) lo <strong>sirve</strong>.</li><li><strong>Arquitectura de 2 capas</strong>: cliente y servidor.</li><li><strong>Arquitectura de 3 capas</strong>: <strong>presentación</strong> (lo que ves: HTML, CSS, JS), <strong>lógica</strong> (el código del servidor: PHP, Java) y <strong>datos</strong> (la base de datos: MySQL).</li><li><strong>Monolítica</strong>: toda la aplicación en un solo bloque. <strong>Distribuida o de servicios</strong>: dividida en piezas que se comunican (microservicios).</li><li><strong>Entornos</strong>: <strong>desarrollo</strong> (tu ordenador) → <strong>pruebas</strong> → <strong>preproducción</strong> (copia de la real) → <strong>producción</strong> (la que usan los usuarios).</li></ul>"
   },
   {
    "id": "t2",
    "titulo": "Qué pasa cuando escribes una URL",
    "html": "<ol><li>Escribes <code>https://tienda.com/productos</code>.</li><li><strong>DNS</strong> traduce el nombre <code>tienda.com</code> a una <strong>IP</strong> (por ejemplo <code>93.184.216.34</code>).</li><li>El navegador se conecta a esa <strong>IP y puerto</strong> (443 para HTTPS) con <strong>TCP</strong>; si es HTTPS, además se cifra con <strong>TLS</strong>.</li><li>Envía una <strong>petición HTTP</strong> (<code>GET /productos</code>).</li><li>El <strong>servidor web</strong> la recibe; si hace falta lógica, la pasa al <strong>servidor de aplicaciones</strong> o a PHP, que consulta la <strong>base de datos</strong>.</li><li>Vuelve una <strong>respuesta HTTP</strong> con un <strong>código de estado</strong> y el contenido (HTML), y el navegador lo pinta.</li></ol>"
   },
   {
    "id": "t3",
    "titulo": "HTTP y puertos",
    "html": "<p><strong>Métodos HTTP</strong> (qué quieres hacer):</p>\n<div class=\"tabla\"><table><thead><tr><th>Método</th><th>Para qué</th><th>Ejemplo</th></tr></thead><tbody><tr><td data-l=\"Método\">GET</td><td data-l=\"Para qué\">Pedir datos</td><td data-l=\"Ejemplo\">Ver una página</td></tr><tr><td data-l=\"Método\">POST</td><td data-l=\"Para qué\">Enviar datos nuevos</td><td data-l=\"Ejemplo\">Enviar un formulario de registro</td></tr><tr><td data-l=\"Método\">PUT</td><td data-l=\"Para qué\">Reemplazar un recurso entero</td><td data-l=\"Ejemplo\">Actualizar un perfil completo</td></tr><tr><td data-l=\"Método\">PATCH</td><td data-l=\"Para qué\">Modificar una parte</td><td data-l=\"Ejemplo\">Cambiar solo el email</td></tr><tr><td data-l=\"Método\">DELETE</td><td data-l=\"Para qué\">Borrar</td><td data-l=\"Ejemplo\">Borrar un mensaje</td></tr></tbody></table></div>\n<p><strong>Códigos de estado</strong> (la primera cifra dice la familia):</p>\n<div class=\"tabla\"><table><thead><tr><th>Familia</th><th>Significado</th><th>Los que hay que saber</th></tr></thead><tbody><tr><td data-l=\"Familia\"><strong>2xx</strong></td><td data-l=\"Significado\">Éxito</td><td data-l=\"Los que hay que saber\"><strong>200</strong> OK · <strong>201</strong> Created (creado)</td></tr><tr><td data-l=\"Familia\"><strong>3xx</strong></td><td data-l=\"Significado\">Redirección</td><td data-l=\"Los que hay que saber\"><strong>301</strong> movido para siempre · <strong>302</strong> movido temporalmente · <strong>304</strong> no ha cambiado (usa la caché)</td></tr><tr><td data-l=\"Familia\"><strong>4xx</strong></td><td data-l=\"Significado\">Error <strong>del cliente</strong></td><td data-l=\"Los que hay que saber\"><strong>400</strong> petición mal hecha · <strong>401</strong> no autenticado (no has iniciado sesión) · <strong>403</strong> prohibido (sabe quién eres pero no tienes permiso) · <strong>404</strong> no encontrado</td></tr><tr><td data-l=\"Familia\"><strong>5xx</strong></td><td data-l=\"Significado\">Error <strong>del servidor</strong></td><td data-l=\"Los que hay que saber\"><strong>500</strong> error interno · <strong>502</strong> Bad Gateway (el proxy no obtiene respuesta del backend) · <strong>503</strong> servicio no disponible</td></tr></tbody></table></div>\n<p><strong>Puertos</strong> (la &quot;puerta&quot; del servidor por la que entra cada servicio). Apréndetelos:</p>\n<div class=\"tabla\"><table><thead><tr><th>Servicio</th><th>Puerto</th></tr></thead><tbody><tr><td data-l=\"Servicio\">HTTP</td><td data-l=\"Puerto\"><strong>80</strong></td></tr><tr><td data-l=\"Servicio\">HTTPS</td><td data-l=\"Puerto\"><strong>443</strong></td></tr><tr><td data-l=\"Servicio\">FTP</td><td data-l=\"Puerto\"><strong>21</strong> (control) y <strong>20</strong> (datos)</td></tr><tr><td data-l=\"Servicio\">SSH y SFTP</td><td data-l=\"Puerto\"><strong>22</strong></td></tr><tr><td data-l=\"Servicio\">DNS</td><td data-l=\"Puerto\"><strong>53</strong></td></tr><tr><td data-l=\"Servicio\">MySQL / MariaDB</td><td data-l=\"Puerto\"><strong>3306</strong></td></tr><tr><td data-l=\"Servicio\">Tomcat (y alternativo de HTTP)</td><td data-l=\"Puerto\"><strong>8080</strong></td></tr><tr><td data-l=\"Servicio\">LDAP / LDAPS</td><td data-l=\"Puerto\"><strong>389</strong> / <strong>636</strong></td></tr></tbody></table></div>"
   },
   {
    "id": "t4",
    "titulo": "Servidor web y servidor de aplicaciones",
    "html": "<ul><li><strong>Servidor web</strong> (<strong>Apache</strong>, <strong>Nginx</strong>): sirve archivos (HTML, CSS, imágenes) y reenvía peticiones. Con un módulo, Apache también ejecuta <strong>PHP</strong>.</li><li><strong>Servidor de aplicaciones</strong> (<strong>Tomcat</strong>, <strong>Payara</strong>, <strong>WildFly</strong>): ejecuta la <strong>lógica</strong> de aplicaciones Java. Se le despliega un archivo <strong>WAR</strong> en un <strong>contexto</strong> (<code>/miapp</code>).</li><li><strong>Proxy inverso</strong>: un servidor web que se pone <strong>delante</strong> y reenvía al backend: Internet → Nginx → Tomcat → base de datos.</li></ul>"
   },
   {
    "id": "t5",
    "titulo": "Apache instalado a mano (sin XAMPP)",
    "html": "<p><strong>XAMPP</strong> es un paquete que instala de golpe <strong>A</strong>pache, <strong>M</strong>ariaDB/MySQL, <strong>P</strong>HP y <strong>P</strong>erl (la X es &quot;cualquier sistema&quot;). El profesor os enseñó a hacerlo <strong>a mano</strong> para entender cada pieza.</p>\n<p><strong>Apache en Windows</strong>:</p>\n<ol><li>Descargar el binario de <strong>Apache Lounge</strong> (<code>httpd-2.4.xx-win64-VS17.zip</code>). En la web oficial <code>httpd.apache.org</code> solo está el código fuente, sin instalador para Windows.</li><li>Descomprimir en <strong><code>C:\\Apache24</code></strong>. Carpetas: <code>bin</code> (programas), <strong><code>conf</code></strong> (configuración, con <code>httpd.conf</code>), <strong><code>htdocs</code></strong> (la web que se publica), <code>logs</code> (registros), <code>modules</code>.</li><li>Arrancar: <code>cd C:\\Apache24\\bin</code> y <code>httpd</code>. Comprobar en <code>http://localhost/</code>.</li><li>Como <strong>servicio de Windows</strong> (CMD como administrador):</p>\n<pre class=\"codigo\"><code>&quot;C:\\Apache24\\bin\\httpd.exe&quot; -k install\nnet start apache2.4\nnet stop apache2.4\nhttpd -k restart        (reiniciar tras cambiar la configuración)</code></</li></ol>\n<p><strong><code>DocumentRoot</code></strong> = la <strong>carpeta que Apache publica</strong>. Se cambia en <code>httpd.conf</code>:</p>\n<pre class=\"codigo\" data-lang=\"apache\"><code>DocumentRoot &quot;C:/Apache24/htdocs&quot;\n&lt;Directory &quot;C:/Apache24/htdocs&quot;&gt;</code></pre>\n<p><strong>PHP en Apache</strong>:</p>\n<ol><li>Descargar PHP <strong>Thread Safe</strong> (x64) y descomprimir en <code>C:\\php</code>.</li><li>Añadir al final de <code>httpd.conf</code>:</p>\n<pre class=\"codigo\" data-lang=\"apache\"><code>LoadModule php_module &quot;C:/php/php8apache2_4.dll&quot;\nAddType application/x-httpd-php .php\nPHPIniDir &quot;C:/php&quot;</code></</li><li>Reiniciar Apache y probar con un archivo <code>phpinfo.php</code> que contenga <code>&lt;?php phpinfo(); ?&gt;</code> → <code>http://localhost/phpinfo.php</code>.</li></ol>\n<p><strong>MySQL o MariaDB</strong>: instalar como servicio en el puerto <strong>3306</strong> con contraseña de <code>root</code>; comprobar con <code>mysql -u root -p</code> y <code>SHOW DATABASES;</code>.</p>\n<p><strong>Conectar PHP con MySQL</strong>: en <code>C:\\php\\php.ini</code> (si no existe, renombrar <code>php.ini-development</code> a <code>php.ini</code>) <strong>quitar el <code>;</code></strong> de delante para activar:</p>\n<pre class=\"codigo\" data-lang=\"ini\"><code>extension_dir = &quot;C:/php/ext&quot;\nextension=mysqli\nextension=pdo_mysql</code></pre>\n<p>En los <code>.ini</code>, el <strong><code>;</code> comenta</strong> la línea (la desactiva). Después, reiniciar Apache.</p>\n<p><strong>Virtual Hosts</strong> (varias webs en un mismo servidor, según el nombre):</p>\n<pre class=\"codigo\" data-lang=\"apache\"><code>&lt;VirtualHost *:80&gt;\n  ServerName tienda.local\n  DocumentRoot &quot;C:/webs/tienda&quot;\n  ErrorLog &quot;logs/tienda_error.log&quot;\n  CustomLog &quot;logs/tienda_access.log&quot; combined\n&lt;/VirtualHost&gt;</code></pre>\n<p><strong>Logs</strong>: <code>access.log</code> guarda <strong>cada petición</strong>; <code>error.log</code>, <strong>los errores</strong>. Es lo primero que se mira cuando algo falla.</p>"
   },
   {
    "id": "t6",
    "titulo": "XAMPP: errores frecuentes",
    "html": "<div class=\"tabla\"><table><thead><tr><th>Problema</th><th>Por qué pasa</th><th>Solución</th></tr></thead><tbody><tr><td data-l=\"Problema\"><strong>Apache no arranca</strong></td><td data-l=\"Por qué pasa\">El puerto 80 o 443 está ocupado por otro programa</td><td data-l=\"Solución\">En <code>httpd.conf</code>: <code>Listen 8080</code> y <code>ServerName localhost:8080</code>; en <code>httpd-ssl.conf</code>: <code>Listen 4430</code>. Se entra por <code>http://localhost:8080/</code></td></tr><tr><td data-l=\"Problema\"><strong>MySQL no arranca</strong> (puerto ocupado)</td><td data-l=\"Por qué pasa\">Otro MySQL usa el 3306</td><td data-l=\"Solución\">En <code>my.ini</code>, cambiar <code>3306</code> por <code>3308</code> y en PHP conectar a <code>localhost:3308</code></td></tr><tr><td data-l=\"Problema\"><strong>MySQL no arranca</strong> (motor Aria dañado)</td><td data-l=\"Por qué pasa\">Archivos de log corruptos</td><td data-l=\"Solución\">Copia de seguridad de <code>mysql\\data</code>, borrar <code>aria_log.*</code>, ejecutar <code>aria_chk -r</code> como administrador; si sigue, restaurar desde <code>mysql\\backup</code></td></tr><tr><td data-l=\"Problema\"><strong>phpMyAdmin no entra</strong></td><td data-l=\"Por qué pasa\">Usuario o contraseña mal puestos</td><td data-l=\"Solución\">Corregir <code>user</code> y <code>password</code> en <code>phpMyAdmin\\config.inc.php</code>; si no sabes la contraseña, cambiarla con <code>ALTER USER 'root'@'localhost' IDENTIFIED BY '…'; FLUSH PRIVILEGES;</code></td></tr></tbody></table></div>"
   },
   {
    "id": "t7",
    "titulo": "Docker",
    "html": "<p><strong>La idea</strong>: en vez de instalar Apache, PHP y MySQL en tu ordenador, los ejecutas en <strong>contenedores</strong>: cajas aisladas que llevan dentro todo lo que necesitan. Funciona igual en cualquier ordenador.</p>\n<ul><li><strong>Imagen</strong>: la <strong>plantilla</strong> (como una receta). Por ejemplo <code>php:8.2-apache</code> o <code>mysql:8.0</code>. Se descargan de Docker Hub.</li><li><strong>Contenedor</strong>: una imagen <strong>en ejecución</strong> (el plato cocinado). De una imagen puedes sacar muchos contenedores.</li><li><strong>Máquina virtual frente a contenedor</strong>: una máquina virtual lleva <strong>su propio sistema operativo completo</strong> (pesa mucho y tarda en arrancar). Un contenedor <strong>comparte el núcleo del sistema anfitrión</strong>: es más ligero y arranca en segundos.</li><li><strong>Puertos <code>&quot;8081:80&quot;</code></strong>: <strong>anfitrión:contenedor</strong>. Lo que entra por el 8081 de tu ordenador va al 80 del contenedor.</li><li><strong>Volumen <code>&quot;./html:/var/www/html&quot;</code></strong>: <strong>carpeta de tu ordenador : carpeta del contenedor</strong>. Lo que guardes en <code>html</code> aparece dentro, y los datos no se pierden al borrar el contenedor.</li><li><strong>Variables de entorno</strong> (<code>environment</code>): configuración, como la contraseña de root de MySQL.</li><li><strong>Docker Compose</strong>: un archivo <code>docker-compose.yml</code> que describe <strong>varios contenedores juntos</strong> y los levanta con un solo comando.</li></ul>\n<p>El <code>docker-compose.yml</code> de clase (<code>pro01-php-mysql</code>):</p>\n<pre class=\"codigo\" data-lang=\"yaml\"><code>services:\n  servidor:                         # Apache + PHP\n    image: php:8.2-apache\n    container_name: mi-servidor-php\n    ports:\n      - &quot;80:80&quot;\n    volumes:\n      - &quot;./html:/var/www/html&quot;      # tu carpeta html es la web\n    command: sh -c &quot;docker-php-ext-install mysqli &amp;&amp; apache2-foreground&quot;\n\n  base-de-datos:                    # MySQL\n    image: mysql:8.0\n    container_name: mi-mysql\n    environment:\n      MYSQL_ROOT_PASSWORD: root\n      MYSQL_DATABASE: bd1\n    ports:\n      - &quot;3306:3306&quot;\n\n  phpmyadmin:                       # gestor web de la base de datos\n    image: phpmyadmin:latest\n    container_name: mi-phpmyadmin\n    ports:\n      - &quot;8081:80&quot;\n    environment:\n      PMA_HOST: base-de-datos       # se conecta al servicio por su nombre\n      MYSQL_ROOT_PASSWORD: root</code></pre>\n<ul><li>La web en <code>http://localhost</code> (puerto 80), phpMyAdmin en <code>http://localhost:8081</code> y MySQL desde fuera por el 3306.</li><li><code>PMA_HOST: base-de-datos</code>: dentro de Compose, <strong>los servicios se encuentran por su nombre</strong>.</li><li><code>docker-php-ext-install mysqli</code> instala en PHP la extensión para hablar con MySQL.</li></ul>\n<p><strong>Comandos</strong>:</p>\n<pre class=\"codigo\"><code>docker-compose up -d       levantar todo en segundo plano (-d)\ndocker-compose stop        detener sin borrar\ndocker-compose start       volver a arrancar\ndocker-compose down        apagar y BORRAR los contenedores\ndocker ps                  ver los contenedores en marcha\ndocker images              ver las imágenes descargadas\ndocker logs mi-mysql       ver el registro de un contenedor\ndocker exec -it mi-mysql mysql -u root -p     entrar a MySQL dentro del contenedor</code></pre>\n<p>Un <strong>Dockerfile</strong> sirve para crear <strong>tu propia imagen</strong>:</p>\n<pre class=\"codigo\" data-lang=\"dockerfile\"><code>FROM php:8.3-apache        # imagen de partida\nCOPY . /var/www/html/      # copia tu web dentro\nEXPOSE 80                  # puerto que usa</code></pre>"
   },
   {
    "id": "t8",
    "titulo": "Por si acaso (resto de la guía, aún sin dar en profundidad)",
    "html": "<ul><li><strong>Virtualización y nube</strong>: hipervisor y máquinas virtuales; <strong>IaaS</strong> (te alquilan la infraestructura: servidores), <strong>PaaS</strong> (la plataforma para desplegar tu código), <strong>SaaS</strong> (el programa ya hecho, como Gmail).</li><li><strong>HTTPS</strong>: certificado firmado por una <strong>CA</strong> (de confianza) o <strong>autofirmado</strong> (el navegador avisa). Gratis con <strong>Let's Encrypt / Certbot</strong>.</li><li><strong>FTP</strong>: 21 control y 20 datos; modo <strong>activo</strong> (el servidor abre la conexión de datos, choca con cortafuegos) y <strong>pasivo</strong> (lo abre el cliente; el habitual). <strong>SFTP</strong> va <strong>sobre SSH</strong> (puerto 22); <strong>FTPS</strong> es FTP con TLS.</li><li><strong>DNS</strong>: registros <strong>A</strong> (nombre → IPv4), <strong>AAAA</strong> (IPv6), <strong>CNAME</strong> (alias), <strong>MX</strong> (correo), <strong>NS</strong>, <strong>TXT</strong>, <strong>SOA</strong>; TTL = tiempo en caché. Herramientas: <code>nslookup</code>, <code>dig</code>.</li><li><strong>LDAP</strong>: directorio jerárquico para la autenticación centralizada; cada entrada tiene un <strong>DN</strong> como <code>uid=ana,ou=alumnos,dc=daw,dc=local</code>.</li><li><strong>Git y CI/CD</strong>: <code>add</code> → <code>commit</code> → <code>push</code>; un pipeline hace <strong>build → test → deploy</strong> con cada push; <strong>nunca subas contraseñas ni <code>.env</code></strong>.</li></ul>"
   }
  ],
  "chuleta": "<ul><li>2 capas (cliente-servidor) · 3 capas (presentación, lógica, datos)</li><li>URL → <strong>DNS</strong> → IP:puerto → TCP (+TLS) → petición HTTP → servidor → BD → respuesta</li><li>GET pedir · POST crear · PUT reemplazar · PATCH modificar · DELETE borrar</li><li>2xx bien · 3xx redirección · <strong>4xx culpa del cliente</strong> (401 sin login, 403 sin permiso, 404 no existe) · <strong>5xx culpa del servidor</strong></li><li><strong>80</strong> HTTP · <strong>443</strong> HTTPS · <strong>21/20</strong> FTP · <strong>22</strong> SSH/SFTP · <strong>53</strong> DNS · <strong>3306</strong> MySQL · <strong>8080</strong> Tomcat</li><li>Servidor web (Apache, Nginx: estáticos y proxy) frente a servidor de aplicaciones (Tomcat: ejecuta Java, WAR)</li><li>Apache Windows: Apache Lounge → <code>C:\\Apache24</code> → <code>conf\\httpd.conf</code> → <code>htdocs</code> → <code>httpd -k install</code> / <code>net start apache2.4</code> / <code>httpd -k restart</code></li><li><code>DocumentRoot</code> = carpeta publicada</li><li>PHP: <code>LoadModule php_module</code>, <code>AddType application/x-httpd-php .php</code>, <code>PHPIniDir</code>; en <code>php.ini</code> quitar <code>;</code> a <code>extension=mysqli</code></li><li>XAMPP: puerto ocupado → <code>Listen 8080</code>; MySQL → 3308 en <code>my.ini</code>; phpMyAdmin → <code>config.inc.php</code></li><li><strong>Imagen</strong> = plantilla · <strong>contenedor</strong> = imagen en marcha · contenedor comparte núcleo, la VM lleva su SO</li><li><code>ports: &quot;anfitrión:contenedor&quot;</code> · <code>volumes: &quot;./local:/contenedor&quot;</code> · <code>environment</code> = configuración</li><li><code>docker-compose up -d / stop / start / down</code> · <code>docker ps</code> · <code>docker exec -it</code></li></ul>",
  "ejercicios": [
   {
    "tipo": "ejercicio",
    "id": "1",
    "grupo": "",
    "titulo": "",
    "html": "<p>Dibuja la arquitectura de 3 capas de una tienda online y di qué tecnología va en cada capa.</p>",
    "solucion": "<p><strong>Presentación</strong>: navegador con HTML, CSS y JavaScript. <strong>Lógica</strong>: servidor web Apache con PHP (o Tomcat con Java). <strong>Datos</strong>: MySQL o MariaDB.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "2",
    "grupo": "",
    "titulo": "",
    "html": "<p>Explica paso a paso qué pasa desde que escribes <code>https://digitechfp.com</code> hasta que ves la página.</p>",
    "solucion": "<p>DNS traduce <code>digitechfp.com</code> a una IP → el navegador abre una conexión TCP con esa IP en el puerto 443 y la cifra con TLS → envía <code>GET /</code> → el servidor web procesa la petición (y si hace falta consulta la base de datos) → responde <code>200 OK</code> con el HTML → el navegador pide el CSS, el JS y las imágenes y pinta la página.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "3",
    "grupo": "",
    "titulo": "",
    "html": "<p>Completa: HTTP __ · HTTPS __ · SSH __ · FTP __ y __ · DNS __ · MySQL __ · Tomcat __.</p>",
    "solucion": "<p>80 · 443 · 22 · 21 y 20 · 53 · 3306 · 8080.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "4",
    "grupo": "",
    "titulo": "",
    "html": "<p>¿Qué método HTTP usarías para: (a) enviar un formulario de registro; (b) ver un producto; (c) borrar un comentario; (d) cambiar solo la contraseña?</p>",
    "solucion": "<p>(a) POST; (b) GET; (c) DELETE; (d) PATCH.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "5",
    "grupo": "",
    "titulo": "",
    "html": "<p>Explica la diferencia entre 401 y 403, y entre 404 y 500. ¿De quién es la &quot;culpa&quot; en cada caso?</p>",
    "solucion": "<p><strong>401</strong>: no te has identificado (falta iniciar sesión). <strong>403</strong>: el servidor sabe quién eres, pero no tienes permiso. Ambos son errores del <strong>cliente</strong> (4xx). <strong>404</strong>: el recurso no existe (cliente: URL mal). <strong>500</strong>: falla el código o la configuración del <strong>servidor</strong>.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "6",
    "grupo": "",
    "titulo": "",
    "html": "<p>Diferencia entre servidor web y servidor de aplicaciones, con dos ejemplos de cada uno.</p>",
    "solucion": "<p><strong>Servidor web</strong>: sirve archivos estáticos y hace de proxy (Apache, Nginx). <strong>Servidor de aplicaciones</strong>: ejecuta la lógica de la aplicación, por ejemplo Java desplegado como WAR (Tomcat, WildFly, Payara).</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "7",
    "grupo": "",
    "titulo": "",
    "html": "<p>¿Qué es <code>DocumentRoot</code>? Escribe las líneas de <code>httpd.conf</code> para publicar la carpeta <code>D:/miweb</code>.</p>",
    "solucion": "<p>La carpeta que Apache publica en la web.</p>\n<pre class=\"codigo\" data-lang=\"apache\"><code>DocumentRoot &quot;D:/miweb&quot;\n&lt;Directory &quot;D:/miweb&quot;&gt;</code></pre>\n<p>y reiniciar Apache (<code>httpd -k restart</code>).</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "8",
    "grupo": "",
    "titulo": "",
    "html": "<p>Escribe las tres líneas que hay que añadir a <code>httpd.conf</code> para que Apache ejecute PHP instalado en <code>C:\\php</code>. ¿Cómo compruebas que funciona?</p>",
    "solucion": "<pre class=\"codigo\" data-lang=\"apache\"><code>LoadModule php_module &quot;C:/php/php8apache2_4.dll&quot;\nAddType application/x-httpd-php .php\nPHPIniDir &quot;C:/php&quot;</code></pre>\n<p>Reiniciar Apache, crear <code>htdocs/phpinfo.php</code> con <code>&lt;?php phpinfo(); ?&gt;</code> y abrir <code>http://localhost/phpinfo.php</code>.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "9",
    "grupo": "",
    "titulo": "",
    "html": "<p>Tienes Apache y PHP funcionando, pero <code>mysqli_connect</code> da error de &quot;función no definida&quot;. ¿Qué archivo tocas y qué cambias?</p>",
    "solucion": "<p>En <code>C:\\php\\php.ini</code>, quitar el <code>;</code> de <code>extension=mysqli</code> (y de <code>extension_dir = &quot;C:/php/ext&quot;</code>). Guardar y reiniciar Apache.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "10",
    "grupo": "",
    "titulo": "",
    "html": "<p>XAMPP: Apache no arranca porque el puerto 80 lo usa otro programa. ¿Qué cambias y en qué archivo? ¿Con qué URL entras después?</p>",
    "solucion": "<p>En <code>httpd.conf</code>, <code>Listen 8080</code> y <code>ServerName localhost:8080</code> (y en <code>httpd-ssl.conf</code>, <code>Listen 4430</code> si choca el 443). Se entra por <code>http://localhost:8080/</code>.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "11",
    "grupo": "",
    "titulo": "",
    "html": "<p>Escribe un Virtual Host para <code>blog.local</code> que publique <code>C:/webs/blog</code>.</p>",
    "solucion": "<pre class=\"codigo\" data-lang=\"apache\"><code>&lt;VirtualHost *:80&gt;\n  ServerName blog.local\n  DocumentRoot &quot;C:/webs/blog&quot;\n  ErrorLog &quot;logs/blog_error.log&quot;\n  CustomLog &quot;logs/blog_access.log&quot; combined\n&lt;/VirtualHost&gt;</code></pre>"
   },
   {
    "tipo": "ejercicio",
    "id": "12",
    "grupo": "",
    "titulo": "",
    "html": "<p>Diferencias entre una máquina virtual y un contenedor. ¿Y entre una imagen y un contenedor?</p>",
    "solucion": "<p>La <strong>máquina virtual</strong> lleva su propio sistema operativo completo: pesa más y tarda en arrancar. El <strong>contenedor</strong> comparte el núcleo del anfitrión: es ligero y arranca en segundos. La <strong>imagen</strong> es la plantilla de solo lectura; el <strong>contenedor</strong> es una imagen en ejecución (de una imagen salen muchos contenedores).</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "13",
    "grupo": "",
    "titulo": "",
    "html": "<p>En <code>ports: - &quot;8081:80&quot;</code>, ¿qué es el 8081 y qué es el 80? ¿Para qué sirve un volumen?</p>",
    "solucion": "<p><strong>8081</strong> es el puerto de <strong>tu ordenador</strong> (anfitrión); <strong>80</strong>, el del <strong>contenedor</strong>. Un volumen conecta una carpeta de tu ordenador con una del contenedor: los datos <strong>persisten</strong> aunque borres el contenedor y puedes editar los archivos desde fuera.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "14",
    "grupo": "",
    "titulo": "",
    "html": "<p><strong>Escribe de memoria</strong> un <code>docker-compose.yml</code> con tres servicios: Apache+PHP (puerto 80, carpeta <code>./html</code>), MySQL 8 (contraseña de root <code>root</code>, base de datos <code>tienda</code>) y phpMyAdmin (puerto 8081).</p>",
    "solucion": "<pre class=\"codigo\" data-lang=\"yaml\"><code>services:\n  servidor:\n    image: php:8.2-apache\n    ports:\n      - &quot;80:80&quot;\n    volumes:\n      - &quot;./html:/var/www/html&quot;\n    command: sh -c &quot;docker-php-ext-install mysqli &amp;&amp; apache2-foreground&quot;\n  base-de-datos:\n    image: mysql:8.0\n    environment:\n      MYSQL_ROOT_PASSWORD: root\n      MYSQL_DATABASE: tienda\n    ports:\n      - &quot;3306:3306&quot;\n  phpmyadmin:\n    image: phpmyadmin:latest\n    ports:\n      - &quot;8081:80&quot;\n    environment:\n      PMA_HOST: base-de-datos\n      MYSQL_ROOT_PASSWORD: root</code></pre>\n<p>Ojo con la <strong>sangría</strong>: en YAML los espacios marcan qué va dentro de qué (nunca tabuladores).</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "15",
    "grupo": "",
    "titulo": "",
    "html": "<p>¿Qué comando usarías para: (a) levantar todo en segundo plano; (b) pararlo sin borrar nada; (c) apagarlo y borrar los contenedores; (d) ver qué contenedores están en marcha; (e) entrar a MySQL dentro del contenedor <code>mi-mysql</code>?</p>",
    "solucion": "<p>(a) <code>docker-compose up -d</code>; (b) <code>docker-compose stop</code>; (c) <code>docker-compose down</code>; (d) <code>docker ps</code>; (e) <code>docker exec -it mi-mysql mysql -u root -p</code>.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "16",
    "grupo": "",
    "titulo": "",
    "html": "<p>¿Por qué phpMyAdmin puede usar <code>PMA_HOST: base-de-datos</code> en vez de una IP?</p>",
    "solucion": "<p>Porque Docker Compose crea una red interna en la que <strong>cada servicio se encuentra por su nombre</strong>, así que no hace falta saber la IP.</p>"
   }
  ]
 },
 "ciber": {
  "intro": "<p>Material del campus (profesor: Gustavo):</p>\n<ul><li><strong>Tema 0</strong>: por qué hace falta la ciberseguridad (presentación de la asignatura).</li><li><strong>Tema 1</strong> (53 diapositivas): pilares de la ciberseguridad, terminología (activos, vulnerabilidad, amenaza, riesgo, ataque, impacto), ataque de día cero, tiempo de reacción, tipos de ataques, el ENS con la herramienta CLARA y la gestión de contraseñas.</li><li><strong>Práctica 0</strong>: el informe <strong>Unit42</strong> de respuesta a incidentes.</li><li><strong>Práctica 1</strong>: tratarte a ti mismo como una empresa (activos, vulnerabilidades, amenazas, riesgo e impacto).</li></ul>\n<p>Reglas que importan para el examen:</p>\n<ul><li><strong>Prueba escrita: mínimo un 5</strong> para hacer media con las prácticas.</li><li><strong>Ortografía</strong>: resta <strong>0,1 por cada tilde</strong> y <strong>0,2 por cualquier otra falta</strong>, hasta −1 punto. En un examen de definiciones eso es mucho: repasa la lista de palabras del apartado 10.</li><li>Con un <strong>20 % de faltas sin justificar</strong> pierdes el examen de esa evaluación.</li></ul>",
  "temas": [
   {
    "id": "t1",
    "titulo": "Los pilares de la ciberseguridad",
    "html": "<p>La ciberseguridad protege la información de una organización. Se apoya en <strong>cuatro pilares</strong>; los tres primeros forman la <strong>tríada CIA</strong> (<em>Confidentiality, Integrity, Availability</em>).</p>\n<div class=\"tabla\"><table><thead><tr><th>Pilar</th><th>Qué garantiza</th><th>Cómo se consigue</th></tr></thead><tbody><tr><td data-l=\"Pilar\"><strong>Confidencialidad</strong></td><td data-l=\"Qué garantiza\">Que solo acceda a la información <strong>quien tiene autorización</strong>, según lo que <strong>necesita conocer</strong> para su trabajo</td><td data-l=\"Cómo se consigue\">Gestión de <strong>privilegios</strong> y control de acceso físico (tarjetas, huella, armarios con llave) o lógico (login, permisos); <strong>cifrado</strong>. Los datos personales son los más sensibles (<strong>RGPD</strong>)</td></tr><tr><td data-l=\"Pilar\"><strong>Integridad</strong></td><td data-l=\"Qué garantiza\">Que los datos sean <strong>exactos y fiables</strong>: solo el personal autorizado puede <strong>modificarlos</strong></td><td data-l=\"Cómo se consigue\"><strong>Monitorizar el tráfico</strong> (detectar intrusiones), <strong>auditorías</strong>, control de cambios (<strong>logs</strong>), <strong>copias de seguridad</strong>, cifrado</td></tr><tr><td data-l=\"Pilar\"><strong>Disponibilidad</strong></td><td data-l=\"Qué garantiza\">Que la información y los recursos estén <strong>accesibles cuando se necesitan</strong> para quien está autorizado</td><td data-l=\"Cómo se consigue\"><strong>SLA</strong> (acuerdos de nivel de servicio), <strong>redundancia y alta disponibilidad (HA)</strong>, <strong>clústeres</strong>, <strong>RAID</strong> de discos, <strong>balanceo de carga</strong>, copias de seguridad</td></tr><tr><td data-l=\"Pilar\"><strong>No repudio</strong></td><td data-l=\"Qué garantiza\">Que <strong>nadie pueda negar</strong> haber participado en una operación (irrenunciabilidad)</td><td data-l=\"Cómo se consigue\"><strong>Identificación</strong> (decir quién eres) + <strong>autenticación</strong> (demostrarlo). Se materializa con <strong>certificados electrónicos y firma digital</strong></td></tr></tbody></table></div>\n<p>Ejemplos para no confundirlos:</p>\n<ul><li>Alguien lee tus correos sin permiso → falla la <strong>confidencialidad</strong>.</li><li>Alguien cambia la nota de un examen en la base de datos → falla la <strong>integridad</strong>.</li><li>La web del banco se cae por un ataque DDoS → falla la <strong>disponibilidad</strong>.</li><li>Firmas un contrato con certificado digital y luego dices que no fuiste tú → lo impide el <strong>no repudio</strong>.</li></ul>"
   },
   {
    "id": "t2",
    "titulo": "Activos",
    "html": "<p>Los <strong>activos</strong> son los <strong>recursos TIC de la empresa</strong> que se usan para gestionar la información y que <strong>hay que proteger</strong>. Hay cinco tipos:</p>\n<div class=\"tabla\"><table><thead><tr><th>Tipo</th><th>Ejemplos</th></tr></thead><tbody><tr><td data-l=\"Tipo\"><strong>De información</strong></td><td data-l=\"Ejemplos\">Datos de las bases de datos, código fuente, registros de clientes, contratos, manuales</td></tr><tr><td data-l=\"Tipo\"><strong>De software</strong></td><td data-l=\"Ejemplos\">Aplicaciones comerciales, sistemas operativos, programas a medida, herramientas de desarrollo</td></tr><tr><td data-l=\"Tipo\"><strong>Físicos</strong></td><td data-l=\"Ejemplos\">Servidores, portátiles, ordenadores, móviles, dispositivos de red, almacenamiento, instalaciones</td></tr><tr><td data-l=\"Tipo\"><strong>Personal</strong></td><td data-l=\"Ejemplos\">Directivos, proveedores, contratistas</td></tr><tr><td data-l=\"Tipo\"><strong>Servicios</strong></td><td data-l=\"Ejemplos\">Nube, proveedores de Internet (ISP), suministro eléctrico, climatización</td></tr></tbody></table></div>\n<p><strong>Directrices sobre activos</strong> (qué debe hacer una empresa con ellos):</p>\n<ol><li><strong>Inventario</strong> de lo tangible y lo intangible.</li><li><strong>Propietario</strong> asignado a cada activo.</li><li><strong>Uso aceptable</strong> (normas de uso).</li><li><strong>Clasificación</strong> de la información según su <strong>valor, criticidad y sensibilidad</strong>.</li><li><strong>Etiquetado y manipulación</strong> con procedimientos definidos.</li><li><strong>Devolución</strong> de los activos (por ejemplo, cuando alguien deja la empresa).</li><li><strong>Gestión de los dispositivos de almacenamiento</strong>: control, transporte y <strong>eliminación segura</strong>.</li></ol>"
   },
   {
    "id": "t3",
    "titulo": "Vulnerabilidad y amenaza",
    "html": "<ul><li><strong>Vulnerabilidad</strong>: cualquier <strong>fallo, error o debilidad</strong> en el <strong>diseño, la implementación, la configuración o la gestión</strong> de un sistema que un atacante puede aprovechar. Pone en peligro la confidencialidad, la integridad o la disponibilidad.</p>\n<ul><li><strong>CVE</strong> (<em>Common Vulnerabilities and Exposures</em>): catálogo público de vulnerabilidades que mantiene <strong>MITRE</strong>. Cada una tiene un código <strong>CVE-AAAA-NNNNN</strong> (año y número).</li><li><strong>CCE</strong> (<em>Common Configuration Enumeration</em>): catálogo de fallos <strong>de configuración</strong>.</li><</li><li><strong>Amenaza</strong>: cualquier <strong>circunstancia, evento o acción</strong> que puede <strong>causar daño</strong> a los sistemas <strong>aprovechando una vulnerabilidad</strong>.</p>\n<ul><li>Por su causa: <strong>intencionadas</strong> (un atacante), <strong>accidentales</strong> (un empleado borra algo sin querer) o <strong>físico-ambientales</strong> (incendio, inundación).</li><li>Por su origen: <strong>externas</strong> o <strong>internas</strong>. Las internas suelen ser <strong>más peligrosas</strong>, porque quien ataca ya tiene acceso y conoce el sistema.</li><li>La <strong>ISO 27001</strong> recomienda la <strong>defensa en profundidad</strong>: varias capas de protección, <strong>mínimo privilegio</strong> (cada uno con los permisos justos), acciones supervisadas y acuerdos de confidencialidad.</li><</li></ul>\n<p><strong>Para no liarte</strong>: la <strong>vulnerabilidad</strong> es el punto débil (una ventana que no cierra); la <strong>amenaza</strong> es lo que puede aprovecharlo (un ladrón que pasa por la calle).</p>"
   },
   {
    "id": "t4",
    "titulo": "Riesgo, ataque e impacto",
    "html": "<ul><li><strong>Riesgo</strong>: la <strong>probabilidad</strong> de que una amenaza se materialice aprovechando una vulnerabilidad. Según la <strong>ISO/IEC 27001</strong>, el riesgo es el <strong>eje central</strong> de toda la estrategia de seguridad.</li><li><strong>Ataque</strong>: un riesgo con probabilidad del <strong>100 %</strong>, es decir, un <strong>riesgo materializado</strong>. Todo ataque es un <strong>incidente de seguridad</strong>.</li><li><strong>Impacto</strong>: la <strong>consecuencia, el coste o el daño</strong> que sufre la organización cuando el incidente ocurre (impacto alto, bajo…).</li><li><strong>Fórmula clave</strong>: <strong>Riesgo = Amenaza × Vulnerabilidad × Impacto</strong>. Si cualquiera de los tres es cero, no hay riesgo.</li><li><strong>El sistema 100 % seguro no existe.</strong></li></ul>\n<p>Siguiendo el ejemplo de la casa: la ventana que no cierra es la <strong>vulnerabilidad</strong>; el ladrón, la <strong>amenaza</strong>; la posibilidad de que entre, el <strong>riesgo</strong>; que entre de verdad, el <strong>ataque</strong>; lo que te roba y el susto, el <strong>impacto</strong>.</p>\n<p><strong>Tipos de impacto</strong>:</p>\n<div class=\"tabla\"><table><thead><tr><th>Impacto</th><th>Qué ocurre</th></tr></thead><tbody><tr><td data-l=\"Impacto\">En la <strong>confidencialidad</strong></td><td data-l=\"Qué ocurre\">Acceso no autorizado a datos: filtraciones, robo de información</td></tr><tr><td data-l=\"Impacto\">En la <strong>integridad</strong></td><td data-l=\"Qué ocurre\">Datos alterados o manipulados</td></tr><tr><td data-l=\"Impacto\">En la <strong>disponibilidad</strong></td><td data-l=\"Qué ocurre\">Servicios caídos, por ejemplo por un DDoS</td></tr><tr><td data-l=\"Impacto\"><strong>Económico</strong></td><td data-l=\"Qué ocurre\">Costes de recuperación, demandas, multas</td></tr><tr><td data-l=\"Impacto\"><strong>Reputacional</strong></td><td data-l=\"Qué ocurre\">Pérdida de confianza de clientes y socios</td></tr><tr><td data-l=\"Impacto\"><strong>Operativo</strong></td><td data-l=\"Qué ocurre\">Recursos técnicos y humanos gastados en gestionar el incidente</td></tr><tr><td data-l=\"Impacto\"><strong>Corporativo-normativo</strong></td><td data-l=\"Qué ocurre\">Sanciones legales por incumplir normas como el <strong>RGPD</strong> (GDPR)</td></tr><tr><td data-l=\"Impacto\"><strong>Acumulado</strong></td><td data-l=\"Qué ocurre\">Efecto en cadena (un malware que se propaga)</td></tr></tbody></table></div>"
   },
   {
    "id": "t5",
    "titulo": "Gestionar riesgos y ataques",
    "html": "<p><strong>Gestión de riesgos</strong>: primero se <strong>evalúan</strong> (identificarlos, medir su probabilidad y estimar su impacto) y después se <strong>tratan</strong> de una de estas <strong>cuatro formas</strong>:</p>\n<div class=\"tabla\"><table><thead><tr><th>Tratamiento</th><th>Qué es</th><th>Ejemplo</th></tr></thead><tbody><tr><td data-l=\"Tratamiento\"><strong>Mitigar</strong></td><td data-l=\"Qué es\">Poner controles que lo reduzcan</td><td data-l=\"Ejemplo\">Instalar un antivirus, hacer copias de seguridad</td></tr><tr><td data-l=\"Tratamiento\"><strong>Transferir</strong></td><td data-l=\"Qué es\">Pasárselo a otro</td><td data-l=\"Ejemplo\">Contratar un ciberseguro</td></tr><tr><td data-l=\"Tratamiento\"><strong>Aceptar</strong></td><td data-l=\"Qué es\">Asumirlo conscientemente (es pequeño o caro de evitar)</td><td data-l=\"Ejemplo\">Aceptar que un PC de pruebas sin datos pueda fallar</td></tr><tr><td data-l=\"Tratamiento\"><strong>Evitar</strong></td><td data-l=\"Qué es\">Eliminar la actividad que lo provoca</td><td data-l=\"Ejemplo\">Dejar de guardar datos de tarjetas en tu servidor</td></tr></tbody></table></div>\n<p><strong>Gestión de ataques</strong> (las defensas a veces fallan; hay que estar preparado):</p>\n<ol><li><strong>Herramientas de detección</strong>: <strong>SIEM</strong> (centraliza y analiza los registros), <strong>IDS</strong> (detecta intrusiones), <strong>IPS</strong> (las detecta <strong>y las bloquea</strong>).</li><li><strong>Contención y respuesta</strong> con procedimientos documentados.</li><li><strong>Recuperación</strong> con el <strong>BCP</strong> (plan de continuidad del negocio: seguir funcionando) y el <strong>DRP</strong> (plan de recuperación ante desastres: volver a la normalidad).</li><li><strong>Mejora continua</strong>: aprender del incidente.</li></ol>\n<p><strong>Ataque de día cero (zero-day)</strong>: aprovecha una vulnerabilidad <strong>desconocida para el fabricante y para los usuarios</strong>, así que <strong>no tiene parche</strong>. Su riesgo es alto porque se salta las defensas tradicionales. Se combate con seguridad <strong>proactiva</strong>: detección basada en el <strong>comportamiento</strong>, actualizaciones automáticas y vigilancia constante.</p>\n<p><strong>Tiempo de reacción</strong>: el tiempo entre que se <strong>detecta</strong> una amenaza y se ponen en marcha las medidas de <strong>respuesta y mitigación</strong>. Cuanto más corto, mejor se contiene el daño. Es un indicador de la <strong>madurez</strong> de la seguridad. Lo mejoran la <strong>automatización de alertas</strong>, la <strong>formación continua</strong> y tener <strong>planes definidos</strong> de antemano.</p>"
   },
   {
    "id": "t6",
    "titulo": "Tipos de ataques",
    "html": "<p><strong>Según su naturaleza</strong>:</p>\n<ul><li><strong>Ingeniería social</strong>: <strong>manipular a las personas</strong> para que revelen información o hagan algo peligroso, sin técnica avanzada. <strong>Phishing</strong> (por correo), <strong>smishing</strong> (por SMS), <strong>vishing</strong> (por llamada de voz).</li><li><strong>Malware</strong>: software malicioso hecho para dañar, interrumpir o entrar sin permiso: virus, gusanos, troyanos, <strong>ransomware</strong> (cifra tus datos y pide rescate), spyware, adware.</li><li><strong>DoS / DDoS</strong>: saturar un servicio con muchísimo <strong>tráfico o peticiones</strong> hasta tirarlo (DDoS = desde muchos equipos a la vez).</li><li><strong>Vulnerabilidades técnicas</strong>: aprovechar fallos del software, el hardware o la configuración: <strong>exploits</strong>, <strong>inyección SQL</strong>, <strong>XSS</strong>, fallos del sistema operativo.</li></ul>\n<p><strong>Según el objetivo de quien ataca</strong>:</p>\n<div class=\"tabla\"><table><thead><tr><th>Quién</th><th>Qué ataca</th><th>Objetivo</th><th>Ejemplos</th></tr></thead><tbody><tr><td data-l=\"Quién\"><strong>Hacker</strong></td><td data-l=\"Qué ataca\">—</td><td data-l=\"Objetivo\"><strong>Saltarse</strong> la seguridad para acceder; <strong>hacking ético</strong>, ayuda a mejorar los sistemas</td><td data-l=\"Ejemplos\">Auditorías de seguridad</td></tr><tr><td data-l=\"Quién\"><strong>Cracker</strong> (&quot;hacker malo&quot;)</td><td data-l=\"Qué ataca\"><strong>Integridad</strong></td><td data-l=\"Objetivo\"><strong>Romper</strong> la seguridad para hacer daño</td><td data-l=\"Ejemplos\">Romper protecciones de software o de copia</td></tr><tr><td data-l=\"Quién\"><strong>Crasher</strong></td><td data-l=\"Qué ataca\"><strong>Disponibilidad</strong></td><td data-l=\"Objetivo\">Que los sistemas <strong>dejen de funcionar</strong></td><td data-l=\"Ejemplos\">Destrucción física, denegación de servicio</td></tr><tr><td data-l=\"Quién\"><strong>Phreaker</strong></td><td data-l=\"Qué ataca\"><strong>Confidencialidad</strong></td><td data-l=\"Objetivo\">Usar ilegalmente servicios privados; ataques <strong>silenciosos</strong></td><td data-l=\"Ejemplos\">Keylogger, spoofing, sniffing, MitM</td></tr></tbody></table></div>\n<p><strong>Según el origen</strong>:</p>\n<ul><li><strong>Internos</strong>: desde dentro de la organización (personal, exempleados, colaboradores). <strong>Potencialmente devastadores</strong>.</li><li><strong>Externos</strong>: desde fuera (curiosos, mercenarios). Buscan usar servicios sin autorización, conseguir acceso para lanzar después un ataque interno u obtener información privilegiada.</li></ul>\n<p><strong>Según la metodología</strong>:</p>\n<ul><li><strong>Directos</strong>: el atacante interactúa directamente con el objetivo (fuerza bruta, explotar una vulnerabilidad, MitM).</li><li><strong>Indirectos</strong>: usa <strong>intermediarios</strong> o equipos infectados (<strong>botnets</strong>).</li><li><strong>Combinados</strong>: mezcla técnicas (un phishing que descarga malware; un ransomware que usa ingeniería social).</li></ul>"
   },
   {
    "id": "t7",
    "titulo": "Gestión de contraseñas",
    "html": "<p>Es clave para la <strong>identificación</strong> y la <strong>autenticación</strong>. Buenas prácticas del tema:</p>\n<ul><li><strong>Almacenamiento</strong>: no se guardan a la vista ni se dan a terceros.</li><li><strong>Cambio</strong>: al menos <strong>una vez al mes</strong>.</li><li><strong>Formato</strong>: <strong>10 caracteres como mínimo</strong>, con <strong>mayúsculas, minúsculas, números y símbolos</strong>.</li><li><strong>Secuencia</strong>: no repetir contraseñas anteriores ni usar secuencias lógicas (fechas, teléfonos).</li><li>Una contraseña larga y compleja <strong>no sirve</strong> si apareció en una <strong>filtración</strong>, si usa <strong>palabras de diccionario</strong> o si la <strong>reutilizas</strong> en varias webs: se rompe enseguida.</li></ul>"
   },
   {
    "id": "t8",
    "titulo": "ENS y CLARA",
    "html": "<ul><li><strong>ENS (Esquema Nacional de Seguridad)</strong>: regulado por el <strong>Real Decreto 311/2022, de 3 de mayo</strong>. Fija las condiciones de seguridad para confiar en los medios electrónicos.</li><li><strong>Obligatorio</strong> para el <strong>sector público</strong> (Administración General del Estado, comunidades autónomas, entidades locales) y para las <strong>empresas privadas que les prestan servicios</strong> tecnológicos (la cadena de suministro).</li><li><strong>CLARA</strong>: herramienta del <strong>CCN-CERT</strong> que <strong>audita</strong> si un equipo Windows cumple las medidas técnicas del ENS. En clase se ejecutó con la categoría <strong>ALTA</strong> (la que usa por defecto).</li></ul>"
   },
   {
    "id": "t9",
    "titulo": "Informe Unit42 2026 (Práctica 0)",
    "html": "<p><strong>Las 4 tendencias</strong>:</p>\n<ol><li><strong>La IA multiplica la fuerza de los atacantes</strong>: acelera todo el ciclo del ataque.</li><li><strong>La identidad es la vía de ataque más fiable</strong>: estuvo en casi el <strong>90 %</strong> de las investigaciones.</li><li><strong>La cadena de suministro de software</strong>: abuso de integraciones SaaS, herramientas de proveedores y dependencias.</li><li><strong>Actores estatales</strong>: sigilo y persistencia (empleos falsos, identidades sintéticas, ataques a la virtualización).</li></ol>\n<p><strong>Cifras clave</strong> (apréndetelas como pares):</p>\n<div class=\"tabla\"><table><thead><tr><th>Dato</th><th>Cifra</th></tr></thead><tbody><tr><td data-l=\"Dato\">Tiempo hasta robar datos en el 25 % de ataques más rápidos</td><td data-l=\"Cifra\"><strong>72 min en 2025</strong> frente a <strong>285 min en 2024</strong> (casi 4 veces más rápido)</td></tr><tr><td data-l=\"Dato\">Robos de datos en menos de una hora</td><td data-l=\"Cifra\">del <strong>19 %</strong> al <strong>22 %</strong></td></tr><tr><td data-l=\"Dato\">Accesos iniciales con técnicas de identidad</td><td data-l=\"Cifra\"><strong>65 %</strong></td></tr><tr><td data-l=\"Dato\">Identidades en la nube con permisos excesivos</td><td data-l=\"Cifra\"><strong>99 %</strong> (de más de 680.000 analizadas)</td></tr><tr><td data-l=\"Dato\">Vector de acceso inicial más frecuente</td><td data-l=\"Cifra\"><strong>Phishing 22 %</strong> y <strong>vulnerabilidades 22 %</strong> (empate)</td></tr><tr><td data-l=\"Dato\">En grandes empresas</td><td data-l=\"Cifra\">vulnerabilidades <strong>26 %</strong>, phishing <strong>17 %</strong></td></tr><tr><td data-l=\"Dato\">Extorsiones que cifran datos</td><td data-l=\"Cifra\"><strong>78 %</strong> (antes, 90 % o más): el cifrado ya es opcional; lo que importa es <strong>robar y extorsionar</strong></td></tr><tr><td data-l=\"Dato\">Víctimas que recuperaron sus copias sin pagar</td><td data-l=\"Cifra\"><strong>41 %</strong></td></tr><tr><td data-l=\"Dato\">Casos en que los atacantes dañaron las copias</td><td data-l=\"Cifra\"><strong>26 %</strong></td></tr><tr><td data-l=\"Dato\">Vulnerabilidades en dependencias transitivas (indirectas)</td><td data-l=\"Cifra\"><strong>más del 60 %</strong></td></tr><tr><td data-l=\"Dato\">Intrusiones con varias superficies de ataque</td><td data-l=\"Cifra\"><strong>87 %</strong></td></tr><tr><td data-l=\"Dato\">Intrusiones que pasaron por el navegador</td><td data-l=\"Cifra\"><strong>48 %</strong></td></tr><tr><td data-l=\"Dato\">Brechas con fallos evitables</td><td data-l=\"Cifra\"><strong>más del 90 %</strong></td></tr></tbody></table></div>\n<p><strong>Defensas recomendadas</strong>: <strong>confianza cero</strong> (<em>zero trust</em>: no fiarse de nada por defecto), reforzar la <strong>IAM</strong> (gestión de identidades y accesos) y un <strong>SOC</strong> (centro de operaciones de seguridad) con respuesta automatizada.</p>"
   },
   {
    "id": "t10",
    "titulo": "Ortografía: palabras que vas a escribir",
    "html": "<p>Escríbelas bien (cada tilde que falte, −0,1):</p>\n<p><strong>información · protección · autorización · autenticación · identificación · vulnerabilidad · amenaza · disponibilidad · confidencialidad · integridad · contraseña · política · auditoría · ingeniería · categoría · técnica · físico · lógico · electrónico · público · útil · días · están · también · además · según · través · está · más · cómo / como · qué / que</strong></p>\n<p>Recuerda: <strong>&quot;más&quot;</strong> con tilde es cantidad (<em>más seguro</em>); <strong>&quot;mas&quot;</strong> sin tilde es &quot;pero&quot; (casi no se usa). <strong>&quot;Qué&quot;, &quot;cómo&quot;, &quot;cuándo&quot;</strong> llevan tilde solo en preguntas y exclamaciones.</p>"
   }
  ],
  "chuleta": "<ul><li><strong>Pilares</strong>: confidencialidad (solo autorizados, cifrado) · integridad (datos exactos, logs, auditorías) · disponibilidad (accesible: SLA, HA, RAID, clúster, balanceo) · <strong>no repudio</strong> (nadie puede negar: identificación + autenticación, firma digital)</li><li><strong>Activo</strong> = recurso TIC a proteger: información, software, físicos, personal, servicios</li><li><strong>Vulnerabilidad</strong> = debilidad (diseño, implementación, configuración, gestión). CVE (MITRE, CVE-AAAA-NNNNN) · CCE (configuración)</li><li><strong>Amenaza</strong> = lo que puede causar daño aprovechando una vulnerabilidad. Intencionada, accidental, físico-ambiental · externa / interna (más peligrosa)</li><li><strong>Riesgo</strong> = probabilidad · <strong>Ataque</strong> = riesgo al 100 % · <strong>Impacto</strong> = consecuencia</li><li><strong>Riesgo = Amenaza × Vulnerabilidad × Impacto</strong> · el 100 % seguro no existe</li><li>Tratar el riesgo: <strong>mitigar, transferir, aceptar, evitar</strong></li><li>Ataques: SIEM/IDS/IPS → contención → recuperación (BCP, DRP) → mejora</li><li>Día cero: sin parche; defensa proactiva por comportamiento</li><li>Naturaleza: ingeniería social, malware, DoS/DDoS, vulnerabilidades técnicas</li><li>Objetivo: hacker (ético) · cracker (integridad) · crasher (disponibilidad) · phreaker (confidencialidad)</li><li>Origen: interno / externo · Metodología: directo / indirecto (botnets) / combinado</li><li>Contraseñas: ≥ 10 caracteres mixtos, cambio mensual, sin secuencias, no reutilizar</li><li>ENS = RD 311/2022, obligatorio en el sector público y sus proveedores · CLARA = auditoría ENS del CCN-CERT</li><li>Unit42: 72/285 min · 65 % identidad · 99 % permisos excesivos · 22/22 phishing y vulnerabilidades · 78 % cifrado · 41 % / 26 % copias · &gt;60 % transitivas</li></ul>",
  "ejercicios": [
   {
    "tipo": "nota",
    "grupo": "",
    "html": "<p>Responde <strong>con frases completas y sin faltas</strong>, como en el examen.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "1",
    "grupo": "",
    "titulo": "",
    "html": "<p>Define los cuatro pilares de la ciberseguridad y pon un ejemplo de un ataque contra cada uno de los tres primeros.</p>",
    "solucion": "<p><strong>Confidencialidad</strong>: solo accede a la información quien tiene autorización y necesita conocerla (ataque: robo de una base de datos de clientes). <strong>Integridad</strong>: los datos son exactos y solo los modifica quien está autorizado (ataque: alguien cambia el importe de una transferencia). <strong>Disponibilidad</strong>: la información está accesible cuando hace falta (ataque: un DDoS que tira la web). <strong>No repudio</strong>: nadie puede negar haber participado en una operación.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "2",
    "grupo": "",
    "titulo": "",
    "html": "<p>¿Qué es el no repudio y qué mecanismos lo hacen posible?</p>",
    "solucion": "<p>Es la irrenunciabilidad: ninguna de las partes puede negar su participación. Se apoya en la <strong>identificación</strong> (decir quién eres) y la <strong>autenticación</strong> (verificar que eres quien dices ser), y se materializa con <strong>certificados electrónicos y firma digital</strong>.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "3",
    "grupo": "",
    "titulo": "",
    "html": "<p>Enumera los cinco tipos de activos con dos ejemplos de cada uno para un instituto.</p>",
    "solucion": "<p><strong>Información</strong>: expedientes de alumnos, notas. <strong>Software</strong>: la plataforma Moodle, el sistema operativo de los equipos. <strong>Físicos</strong>: servidores, ordenadores del aula. <strong>Personal</strong>: profesores, el proveedor de mantenimiento. <strong>Servicios</strong>: conexión a Internet, suministro eléctrico.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "4",
    "grupo": "",
    "titulo": "",
    "html": "<p>Enumera al menos cinco directrices sobre la gestión de activos.</p>",
    "solucion": "<p>Inventario de activos; propietario de cada activo; uso aceptable; clasificación según valor, criticidad y sensibilidad; etiquetado y manipulación; devolución de activos; gestión y eliminación segura de los soportes de almacenamiento.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "5",
    "grupo": "",
    "titulo": "",
    "html": "<p>Define vulnerabilidad y amenaza, y explica la diferencia con un ejemplo de la vida real.</p>",
    "solucion": "<p><strong>Vulnerabilidad</strong>: fallo o debilidad del sistema que se puede aprovechar. <strong>Amenaza</strong>: circunstancia o acción que puede causar daño aprovechando una vulnerabilidad. Ejemplo: una puerta sin cerradura (vulnerabilidad) y un ladrón (amenaza).</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "6",
    "grupo": "",
    "titulo": "",
    "html": "<p>¿Qué son CVE y CCE? ¿Quién mantiene el catálogo CVE y qué formato tiene su código?</p>",
    "solucion": "<p><strong>CVE</strong>: catálogo público de vulnerabilidades conocidas, mantenido por <strong>MITRE</strong>, con códigos <strong>CVE-AAAA-NNNNN</strong> (por ejemplo, CVE-2026-12345). <strong>CCE</strong>: catálogo de fallos de configuración.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "7",
    "grupo": "",
    "titulo": "",
    "html": "<p>¿Por qué se dice que las amenazas internas suelen ser más peligrosas que las externas?</p>",
    "solucion": "<p>Porque quien ataca desde dentro <strong>ya tiene acceso</strong> al sistema y <strong>lo conoce</strong>, así que se salta muchas defensas.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "8",
    "grupo": "",
    "titulo": "",
    "html": "<p>Define riesgo, ataque e impacto. Escribe la fórmula del riesgo y explica qué pasa si la vulnerabilidad es cero.</p>",
    "solucion": "<p><strong>Riesgo</strong>: probabilidad de que una amenaza se materialice aprovechando una vulnerabilidad. <strong>Ataque</strong>: riesgo materializado (probabilidad del 100 %), es un incidente de seguridad. <strong>Impacto</strong>: consecuencia o daño que sufre la organización. <strong>Riesgo = Amenaza × Vulnerabilidad × Impacto</strong>: si la vulnerabilidad es cero, el riesgo es cero (aunque en la práctica ningún sistema es 100 % seguro).</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "9",
    "grupo": "",
    "titulo": "",
    "html": "<p>Una empresa guarda los datos de sus clientes en un servidor sin copias de seguridad. Propón un ejemplo de cada una de las cuatro formas de tratar ese riesgo.</p>",
    "solucion": "<p><strong>Mitigar</strong>: hacer copias de seguridad diarias y cifrar el disco. <strong>Transferir</strong>: contratar un ciberseguro o un servicio en la nube con copias. <strong>Aceptar</strong>: asumir el riesgo de forma consciente si los datos fueran poco importantes. <strong>Evitar</strong>: dejar de guardar esos datos en el servidor propio.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "10",
    "grupo": "",
    "titulo": "",
    "html": "<p>Explica las fases de la gestión de un ataque y qué son el BCP y el DRP.</p>",
    "solucion": "<p><strong>Detección</strong> con herramientas (SIEM, IDS, IPS) → <strong>contención y respuesta</strong> con procedimientos documentados → <strong>recuperación</strong> → <strong>mejora continua</strong>. <strong>BCP</strong>: plan de continuidad del negocio (seguir funcionando durante el incidente). <strong>DRP</strong>: plan de recuperación ante desastres (restaurar los sistemas).</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "11",
    "grupo": "",
    "titulo": "",
    "html": "<p>¿Qué es un ataque de día cero y por qué es tan peligroso? ¿Cómo se defiende una empresa?</p>",
    "solucion": "<p>Ataque que aprovecha una vulnerabilidad desconocida para el fabricante y los usuarios, por lo que no tiene parche. Es peligroso porque esquiva las defensas tradicionales y causa mucho daño en poco tiempo. Defensa proactiva: detección basada en el comportamiento, actualizaciones automáticas y vigilancia constante.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "12",
    "grupo": "",
    "titulo": "",
    "html": "<p>¿Qué es el tiempo de reacción y qué factores lo mejoran?</p>",
    "solucion": "<p>Es el intervalo entre la detección de una amenaza y la puesta en marcha de la respuesta. Lo mejoran la automatización de las alertas, la formación continua del personal y tener planes y procedimientos definidos de antemano.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "13",
    "grupo": "",
    "titulo": "",
    "html": "<p>Clasifica estos ataques según su naturaleza: (a) un SMS falso de Correos; (b) un ransomware; (c) una inyección SQL en un formulario; (d) 10.000 equipos infectados saturando una web.</p>",
    "solucion": "<p>(a) Ingeniería social (smishing). (b) Malware. (c) Vulnerabilidad técnica. (d) DDoS (y metodología indirecta, con una botnet).</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "14",
    "grupo": "",
    "titulo": "",
    "html": "<p>Diferencia entre hacker, cracker, crasher y phreaker, indicando qué pilar ataca cada uno.</p>",
    "solucion": "<p><strong>Hacker</strong>: se salta la seguridad para acceder, de forma ética, para mejorar los sistemas. <strong>Cracker</strong>: rompe la seguridad para hacer daño (integridad). <strong>Crasher</strong>: hace que los sistemas dejen de funcionar (disponibilidad). <strong>Phreaker</strong>: usa ilegalmente servicios privados de forma silenciosa, con keyloggers o sniffing (confidencialidad).</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "15",
    "grupo": "",
    "titulo": "",
    "html": "<p>Escribe cuatro buenas prácticas sobre contraseñas. ¿Por qué una contraseña larga puede no ser segura?</p>",
    "solucion": "<p>No guardarlas a la vista ni compartirlas; cambiarlas al menos una vez al mes; 10 caracteres como mínimo con mayúsculas, minúsculas, números y símbolos; no usar secuencias lógicas ni repetir contraseñas anteriores. Una contraseña larga no es segura si ya apareció en una filtración, si contiene palabras del diccionario o si se reutiliza en varias webs.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "16",
    "grupo": "",
    "titulo": "",
    "html": "<p>¿Qué es el ENS, qué ley lo regula y a quién obliga? ¿Para qué sirve CLARA?</p>",
    "solucion": "<p>El <strong>Esquema Nacional de Seguridad</strong> fija las condiciones de seguridad de los medios electrónicos. Lo regula el <strong>Real Decreto 311/2022, de 3 de mayo</strong>. Obliga al <strong>sector público</strong> y a las <strong>empresas privadas que le prestan servicios</strong> tecnológicos. <strong>CLARA</strong>, del CCN-CERT, audita si un equipo Windows cumple las medidas técnicas del ENS.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "17",
    "grupo": "",
    "titulo": "",
    "html": "<p>Resume las cuatro tendencias del informe Unit42 y explica qué significa &quot;la identidad es el nuevo perímetro&quot; con dos cifras del informe.</p>",
    "solucion": "<p>La IA acelera los ataques; la identidad es la vía de ataque más fiable; la cadena de suministro de software (SaaS, proveedores, dependencias); los actores estatales con sigilo y persistencia. &quot;La identidad es el nuevo perímetro&quot; significa que, con la nube y el trabajo en remoto, ya no basta con proteger la red: los atacantes entran con credenciales. Cifras: el <strong>65 %</strong> de los accesos iniciales usó técnicas de identidad y el <strong>99 %</strong> de las identidades en la nube tenía permisos excesivos.</p>"
   },
   {
    "tipo": "ejercicio",
    "id": "18",
    "grupo": "",
    "titulo": "",
    "html": "<p><strong>Práctica 1 en papel</strong>: tú eres una empresa. Elige tres activos tuyos (uno de información, uno físico y un servicio) y para cada uno escribe una vulnerabilidad, una amenaza, el nivel de riesgo y el impacto.</p>",
    "solucion": "<p>Ejemplo. <strong>Información: las fotos del móvil</strong>. Vulnerabilidad: sin copia de seguridad. Amenaza: que se rompa o te lo roben. Riesgo: medio. Impacto: pérdida de recuerdos (emocional) e incluso de documentos. <strong>Físico: el portátil</strong>. Vulnerabilidad: sin contraseña de inicio. Amenaza: que alguien lo use en clase cuando te levantas. Riesgo: bajo en casa, alto en lugares públicos. Impacto: acceso a tus cuentas (confidencialidad). <strong>Servicio: la conexión wifi de casa</strong>. Vulnerabilidad: la contraseña que trae el router por defecto. Amenaza: un vecino que entra en tu red. Riesgo: medio. Impacto: lentitud (disponibilidad) y espionaje del tráfico (confidencialidad).</p>"
   }
  ]
 }
};
