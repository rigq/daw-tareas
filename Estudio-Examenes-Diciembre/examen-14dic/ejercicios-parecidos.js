// Ejercicios PARECIDOS a los del examen, sacados de las tareas del campus de DWEC:
//   · Actividad autónoma BOM + Storage (10/12): navigator, location, screen, localStorage, JSON, Date, Math, RegExp
//   · Ejercicios de Tarea Evaluados (atracción, nóminas, correos, perfil con Map)
//   · Ejercicios combinados (Map, Set, slice/splice, break/continue)
//   · Import y Export (export/import, console.count/trace/time/group)
//   · Expedición Científica (clase + Map + Set)
// Formato "papelito": lee el ENUNCIADO, escríbelo a bolígrafo, y solo después mira la SOLUCIÓN.
// Ejecuta: node ejercicios-parecidos.js

// Solo para poder probarlo en Node: en el navegador estos objetos ya existen y esto no hace falta.
if (typeof localStorage === "undefined") {
  const crear = () => { const d = {}; return {
    getItem: (k) => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v); },
    removeItem: (k) => { delete d[k]; }, clear: () => { for (const k in d) delete d[k]; } }; };
  globalThis.localStorage = crear();
  globalThis.sessionStorage = crear();
  globalThis.window = { location: { href: "http://127.0.0.1:5500/index.html" }, screen: { width: 1920 } };
}

// ═══════════════ Ejercicio A · Diagnóstico del navegador (BOM) · RA1-RA3 ═══════════════
// ENUNCIADO
// • Crea una función flecha analizarEntornoCliente() que devuelva un objeto con: userAgent
//   (navigator.userAgent), idioma (navigator.language), plataforma (navigator.platform, y si no
//   existe "desconocida" usando ??), urlActual (window.location.href) y anchoPantalla (window.screen.width).
// • Añade la propiedad ejecucion: "cliente" y muestra el objeto con console.table().
// • Explica en un comentario la diferencia entre <script defer>, <script async> y <script type="module">.
console.log("\n== A · BOM ==");
const analizarEntornoCliente = () => ({
  userAgent: navigator.userAgent,
  idioma: navigator.language,
  plataforma: navigator.platform ?? "desconocida", // ?? solo usa el valor de la derecha si es null/undefined
  urlActual: window.location.href,
  anchoPantalla: window.screen.width,
  ejecucion: "cliente",
});
console.table(analizarEntornoCliente());
// defer  → descarga en paralelo y ejecuta al TERMINAR de leer el HTML, en orden.
// async  → descarga en paralelo y ejecuta EN CUANTO llega (sin orden). Para scripts sueltos (analítica).
// module → se comporta como defer, permite import/export y necesita servidor (Live Server), no file://.
// BOM = objetos del navegador: window, navigator, location, screen, history. DOM = el documento (document).

// ═══════════════ Ejercicio B · Contador de visitas con localStorage y JSON · RA3 ═══════════════
// ENUNCIADO
// • Crea gestionarAlmacenamiento() que lea la clave "daw_visitas" de localStorage (si no existe vale 0),
//   la incremente y la guarde.
// • Guarda el objeto config = { modulo: "0612", curso: "2.º DAW", activo: true } en localStorage con
//   JSON.stringify y recupéralo con JSON.parse.
// • Guarda en sessionStorage la clave "sesion_activa" con "ok".
// • Devuelve { visitas, configLeida, fechaISO: new Date().toISOString(), id } donde id es un entero
//   aleatorio de 4 cifras (1000-9999) con Math.floor y Math.random.
console.log("\n== B · Storage ==");
function gestionarAlmacenamiento() {
  // localStorage SOLO guarda strings: getItem devuelve "3" (texto) o null si no existe
  const visitas = Number(localStorage.getItem("daw_visitas") ?? 0) + 1;
  localStorage.setItem("daw_visitas", String(visitas));

  const config = { modulo: "0612", curso: "2.º DAW", activo: true };
  localStorage.setItem("daw_config", JSON.stringify(config));        // objeto → texto
  const configLeida = JSON.parse(localStorage.getItem("daw_config")); // texto → objeto

  sessionStorage.setItem("sesion_activa", "ok");

  const fechaISO = new Date().toISOString();
  const id = Math.floor(Math.random() * 9000) + 1000; // random da [0, 1) → *9000 → [0, 9000) → +1000
  return { visitas, configLeida, fechaISO, id };
}
console.log(gestionarAlmacenamiento().visitas); // 1
console.log(gestionarAlmacenamiento().visitas); // 2
// localStorage: persiste aunque cierres el navegador. sessionStorage: se borra al cerrar la pestaña.
// Cookie: se envía al SERVIDOR en cada petición, tiene caducidad y ~4 KB. Se ven en F12 → Application.

// ═══════════════ Ejercicio C · Validar código con RegExp + excepciones · RA2-RA4 ═══════════════
// ENUNCIADO
// • Crea validarCodigoAcceso(codigo) que lance Error("El código no puede estar vacío") si no es string
//   o está vacío, y Error(`Formato inválido: ${codigo}`) si no cumple el formato
//   3 mayúsculas - 4 dígitos - 2 mayúsculas (ej. "DAW-2026-JS"). Si es válido devuelve { codigo, valido: true }.
// • Prueba "DAW-2026-JS", "daw-2026-js", "" y "DAW-26-JS" dentro de try/catch/finally.
// • DEPURACIÓN: en el starter del campus el patrón era /^[A-Z]{3}-[0000][A-Z]{2}$/. ¿Por qué falla?
console.log("\n== C · RegExp ==");
function validarCodigoAcceso(codigo) {
  if (typeof codigo !== "string" || codigo.trim() === "") {
    throw new Error("El código no puede estar vacío");
  }
  const patron = /^[A-Z]{3}-\d{4}-[A-Z]{2}$/; // ^ inicio, $ fin, \d dígito, {4} exactamente 4
  if (!patron.test(codigo)) {
    throw new Error(`Formato inválido: ${codigo}`);
  }
  return { codigo, valido: true };
}
for (const c of ["DAW-2026-JS", "daw-2026-js", "", "DAW-26-JS"]) {
  try {
    console.log(validarCodigoAcceso(c));
  } catch (err) {
    console.warn("Error capturado:", err.message);
  } finally {
    console.info("Validación de", JSON.stringify(c), "terminada");
  }
}
// Fallo del starter: [0000] es UN SOLO carácter que puede ser "0" (los corchetes son "uno de estos"),
// y además falta el segundo guion. Lo correcto es \d{4}-  (o [0-9]{4}-).
// Chuleta RegExp: \d dígito · \w letra/número/_ · \s espacio · [A-Z] rango · + uno o más · * cero o más
//                 ? opcional · {n} exactamente n · {n,m} entre n y m · ^ $ inicio/fin · /i sin distinguir mayúsculas
// Email sencillo: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i   ·  DNI: /^\d{8}[A-Z]$/

// ═══════════════ Ejercicio D · Cola de una atracción (métodos de array) · RA3 ═══════════════
// ENUNCIADO (Tarea evaluada 1, campus)
// • Lista inicial ["Ana", "Carlos", "Bea", "David"]. Añade de golpe "Zoe" y "Leo" al principio y "Mateo" al final.
// • Quita el último (aforo). Atiende al primero (quítalo y muestra su nombre).
// • Recorre la lista: índice par → "acceso preferente", impar → "acceso estándar".
// • Muestra con slice los elementos de la 2.ª a la 4.ª posición.
console.log("\n== D · Atracción ==");
const cola = ["Ana", "Carlos", "Bea", "David"];
cola.unshift("Zoe", "Leo");     // al principio (los dos de golpe, en ese orden)
cola.push("Mateo");             // al final
cola.pop();                     // quita el último → "Mateo"
const atendido = cola.shift();  // quita el primero → "Zoe"
console.log("Atendido:", atendido);
for (let i = 0; i < cola.length; i++) {
  console.log(`${i} ${cola[i]}: ${i % 2 === 0 ? "acceso preferente" : "acceso estándar"}`);
}
console.log(cola.slice(1, 4)); // posiciones 1, 2, 3 (el fin NO se incluye) → [ 'Ana', 'Carlos', 'Bea' ]
// slice NO cambia el array; splice(inicio, cuántos, ...nuevos) SÍ lo cambia.

// ═══════════════ Ejercicio E · Nóminas (parámetros por defecto, switch) · RA2-RA4 ═══════════════
// ENUNCIADO (Tarea evaluada 2, campus)
// • calcularNomina(horas = 40, tarifa = 15, departamento = 1): bruto = horas * tarifa; las horas por
//   encima de 40 se pagan un 50 % más (usa +=).
// • Guarda en una const una función anónima clasificar(bruto): >= 2000 "Nivel Alto", >= 1000 "Nivel Medio",
//   si no "Nivel Básico".
// • Con switch sobre departamento suma un complemento: 1 Administración +100, 2 Desarrollo +200,
//   3 Sistemas +150, otro +0. Muestra total y nivel.
console.log("\n== E · Nóminas ==");
const clasificar = function (bruto) {
  if (bruto >= 2000) return "Nivel Alto";
  if (bruto >= 1000 && bruto < 2000) return "Nivel Medio";
  return "Nivel Básico";
};
function calcularNomina(horas = 40, tarifa = 15, departamento = 1) {
  let bruto = Math.min(horas, 40) * tarifa;
  if (horas > 40) {
    bruto += (horas - 40) * tarifa * 1.5;
  }
  let complemento;
  switch (departamento) {
    case 1: complemento = 100; break;   // sin break "se cuela" al siguiente case (fall-through)
    case 2: complemento = 200; break;
    case 3: complemento = 150; break;
    default: complemento = 0;
  }
  const total = bruto + complemento;
  console.log(`Bruto ${bruto} € · total ${total} € · ${clasificar(bruto)}`);
  return total;
}
calcularNomina();            // 40*15 = 600 → total 700, Nivel Básico
calcularNomina(50, 30, 2);   // 1200 + 10*30*1.5=450 → 1650 → total 1850, Nivel Medio
calcularNomina(undefined, 60, 3); // undefined activa el valor por defecto: 40*60 = 2400 → Nivel Alto

// ═══════════════ Ejercicio F · Correos únicos con Set + break/continue · RA3 ═══════════════
// ENUNCIADO (Tarea evaluada 3, campus)
// • Partiendo de ["admin@daw.com","user1@daw.com","admin@daw.com","user2@daw.com","user1@daw.com"],
//   quita duplicados con un Set. Si "root@daw.com" no está, añádelo.
// • Vuelve a array y recórrelo con for...of: salta "user2@daw.com" con continue, para el bucle con
//   break si encuentras "root@daw.com", y muestra los demás.
console.log("\n== F · Correos ==");
const correos = new Set(["admin@daw.com", "user1@daw.com", "admin@daw.com", "user2@daw.com", "user1@daw.com"]);
if (!correos.has("root@daw.com")) correos.add("root@daw.com");
console.log("Únicos:", correos.size); // 4
for (const correo of Array.from(correos)) { // también [...correos]
  if (correo === "user2@daw.com") continue;
  if (correo === "root@daw.com") break;
  console.log(correo.toUpperCase());
}

// ═══════════════ Ejercicio G · Perfil con Map · RA3 ═══════════════
// ENUNCIADO (Tarea evaluada 4, campus)
// • Map con nombre "Lucía", rol "Estudiante", edad 22, activo true. Añade alias "Lucy" y cambia rol a
//   "Desarrolladora". Muestra el nombre, comprueba si existe "edad", borra "activo".
// • Muestra el tamaño, las claves y los valores. Vacíalo y comprueba que el tamaño es 0.
console.log("\n== G · Map ==");
const perfil = new Map([["nombre", "Lucía"], ["rol", "Estudiante"], ["edad", 22], ["activo", true]]);
perfil.set("alias", "Lucy").set("rol", "Desarrolladora"); // set devuelve el Map: se puede encadenar
console.log(perfil.get("nombre"), perfil.has("edad"));    // Lucía true
perfil.delete("activo");
console.log(perfil.size, [...perfil.keys()], [...perfil.values()]);
for (const [clave, valor] of perfil) console.log(`${clave} → ${valor}`);
perfil.clear();
console.log(perfil.size === 0); // true
// Map: .set .get .has .delete .size .clear · Object: obj.clave, "clave" in obj, delete obj.clave, Object.keys(obj).length

// ═══════════════ Ejercicio H · Clase MuestraCientifica + Map + Set · RA4 ═══════════════
// ENUNCIADO (Expedición Científica, campus)
// • Clase MuestraCientifica con constructor(codigo, planeta, peso, costoPorGramo): guarda el código en
//   mayúsculas y calcula costoTotal = peso * costoPorGramo. Método obtenerClasificacion(): peso > 100
//   "Muestra pesada", si no "Muestra ligera". Si el peso no es un número positivo, lanza un RangeError.
// • Guarda las muestras en un Map (clave: código) y los planetas visitados en un Set.
// • Recorre el Map y muestra "MARTE-99 (Marte): 240 € · Muestra pesada".
console.log("\n== H · Clase + Map + Set ==");
class MuestraCientifica {
  constructor(codigo, planeta, peso, costoPorGramo) {
    if (typeof peso !== "number" || peso <= 0) {
      throw new RangeError("El peso debe ser un número positivo");
    }
    this.codigo = codigo.toUpperCase();
    this.planeta = planeta;
    this.peso = peso;
    this.costoTotal = peso * costoPorGramo;
  }
  obtenerClasificacion() {
    return this.peso > 100 ? "Muestra pesada" : "Muestra ligera";
  }
}
const muestras = new Map();
const planetas = new Set();
const datos = [["marte-99", "Marte", 120, 2], ["luna-01", "Luna", 50, 3], ["europa-7", "Europa", -4, 5], ["luna-02", "Luna", 80, 3]];
for (const [codigo, planeta, peso, coste] of datos) {
  try {
    const m = new MuestraCientifica(codigo, planeta, peso, coste);
    muestras.set(m.codigo, m);
    planetas.add(m.planeta);
  } catch (err) {
    console.error(`${err.name} en ${codigo}: ${err.message}`);
  }
}
muestras.forEach((m, codigo) => console.log(`${codigo} (${m.planeta}): ${m.costoTotal} € · ${m.obtenerClasificacion()}`));
console.log("Planetas:", [...planetas].join(", "), "· muestras:", muestras.size); // Marte, Luna · 3

// ═══════════════ Ejercicio I · Módulos + console.count/trace · RA1-RA4 ═══════════════
// ENUNCIADO (Import y Export, campus)
// • En temperatura.mjs: export nombrado celsiusAFahrenheit(c) = c*9/5+32, export const KELVIN = 273.15,
//   y export DEFAULT celsiusAKelvin(c).
// • En app.mjs importa los tres, convierte 0, 100 y 37 contando con console.count("conversion"),
//   reinicia el contador y llama a console.trace("Rastro") dentro de una función validarRango(c).
// (Se escribe en dos archivos; aquí va el contenido como comentario y la lógica en línea.)
//   // temperatura.mjs
//   export const KELVIN = 273.15;
//   export function celsiusAFahrenheit(c) { return (c * 9) / 5 + 32; }
//   export default function celsiusAKelvin(c) { return c + KELVIN; }
//   // app.mjs  → el default va FUERA de las llaves y le pones el nombre que quieras
//   import celsiusAKelvin, { celsiusAFahrenheit, KELVIN } from "./temperatura.mjs";
//   // CommonJS (.cjs): module.exports = Rectangle;   const Rectangle = require("./rectangle.cjs");
console.log("\n== I · count / trace ==");
const celsiusAFahrenheit = (c) => (c * 9) / 5 + 32;
for (const c of [0, 100, 37]) {
  console.count("conversion");             // conversion: 1, 2, 3
  console.log(`${c} ºC = ${celsiusAFahrenheit(c)} ºF`);
}
console.countReset("conversion");
console.count("conversion");               // conversion: 1 otra vez
function validarRango(c) {
  if (c < -273.15) console.error("Por debajo del cero absoluto");
  console.trace("Rastro de conversión");   // muestra la pila de llamadas (quién llamó a quién)
}
validarRango(-300);
