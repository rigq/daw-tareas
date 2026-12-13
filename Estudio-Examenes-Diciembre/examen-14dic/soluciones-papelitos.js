// Soluciones de los ejercicios en papel (fotos del 13/12). Ejecuta: node soluciones-papelitos.js
// Cópialas A MANO antes de mirarlas: en el examen no hay consola.

// ───────── Ejercicio 3 · Mezcla de configuración con objetos anidados (2 puntos) ─────────
console.log("\n== Ejercicio 3 ==");
const configBase = {
  servidor: "127.0.0.1",
  puerto: 3000,
  ssl: false,
  opciones: { tiempoEspera: 5000, reintentos: 2 },
};

// El truco: {...a, ...b} es una copia SUPERFICIAL. Si solo hiciéramos eso,
// configExtra.opciones sustituiría al objeto entero y se perdería reintentos: 2.
// Por eso "opciones" se mezcla aparte, también con propagación.
// Ojo: para devolver un objeto desde una flecha sin llaves, va entre paréntesis ( {...} ).
const combinarConfig = (configExtra = {}) => ({
  ...configBase,
  ...configExtra,
  opciones: { ...configBase.opciones, ...configExtra.opciones }, // ...undefined no falla
});

console.log(combinarConfig({ opciones: { tiempoEspera: 0 } }).opciones); // { tiempoEspera: 0, reintentos: 2 }

const configFinal = combinarConfig({ puerto: 8443, ssl: true, opciones: { tiempoEspera: 0 } });

// Desestructuración anidada con alias: nombreOriginal: nombreNuevo
const { servidor, ssl, opciones: { tiempoEspera: limiteTiempo } } = configFinal;
console.log(servidor, ssl, limiteTiempo); // 127.0.0.1 true 0

// limiteTiempo es 0, así que la aserción FALLA y la consola muestra:
// "Assertion failed: El tiempo límite debe ser mayor que 0" (no lanza error, el programa sigue)
console.assert(limiteTiempo > 0, "El tiempo límite debe ser mayor que 0");

// ───────── Ejercicio 7 · Cuenta bancaria con #pin privado ─────────
console.log("\n== Ejercicio 7 ==");
class CuentaBancaria {
  #pin; // los campos privados se declaran arriba de la clase

  constructor(titular, pin) {
    this.titular = titular; // pública
    this.#pin = pin;        // privada
  }

  get pin() {
    return "**" + this.#pin.slice(-2);
  }

  set pin(nuevoPin) {
    // OJO: aquí se escribe this.#pin, nunca this.pin (llamaría al setter otra vez: bucle infinito)
    if (typeof nuevoPin === "string" && nuevoPin.length === 4 && !nuevoPin.includes(" ")) {
      this.#pin = nuevoPin;
    } else {
      console.warn("PIN no válido"); // el texto exacto del enunciado
    }
  }
}

const miCuenta = new CuentaBancaria("Alberto", "4829");
miCuenta.pin = "12 4"; console.log(miCuenta.pin); // warn + **29
miCuenta.pin = "99";   console.log(miCuenta.pin); // warn + **29
miCuenta.pin = "7351"; console.log(miCuenta.pin); // **51

// ───────── Ejercicio 9 · Errores personalizados ─────────
console.log("\n== Ejercicio 9 ==");
class EdadFueraDeRangoError extends Error {
  constructor(mensaje, campo) {
    super(mensaje);          // SIEMPRE antes de usar this
    this.name = "EdadFueraDeRangoError";
    this.campo = campo;
  }
}

function validarEdad(edad) {
  if (!Number.isInteger(edad)) throw new TypeError("La edad debe ser un número entero");
  if (edad <= 0) throw new EdadFueraDeRangoError("La edad debe ser mayor que 0", "edad");
  return true;
}

for (const valor of [-5, "veinte", 25]) {
  try {
    validarEdad(valor);
    console.log(valor, "es válida");
  } catch (err) {
    if (err instanceof TypeError) {
      console.log("TypeError:", err.message);
    } else if (err instanceof EdadFueraDeRangoError) {
      console.log("Fuera de rango:", err.message, "· campo:", err.campo);
    }
  } finally {
    console.log("Comprobación terminada"); // se ejecuta SIEMPRE, haya error o no
  }
}

// ───────── Ejercicio 10 · Reintentos automáticos ─────────
console.log("\n== Ejercicio 10 ==");
function conectarServidor() {
  if (Math.random() < 0.7) {
    throw new Error("Fallo de conexión");
  }
  return "CONECTADO";
}

function ejecutarConReintentos(tarea, maxIntentos) {
  let intento = 0;
  let ultimoError;
  while (intento < maxIntentos) {
    intento++;
    try {
      return tarea();          // si funciona, el return sale de la función al momento
    } catch (err) {
      ultimoError = err;       // guardamos el error y el while sigue
      console.log(`Intento ${intento} fallido: ${err.message}`);
    }
  }
  throw ultimoError;           // agotados los intentos: relanzamos el último
}

try {
  const resultado = ejecutarConReintentos(conectarServidor, 5); // la función se pasa SIN paréntesis
  console.log("Se logró conectar:", resultado);
} catch (err) {
  console.log("Error final:", err.message);
}

// ───────── Ejercicio 11 · console.time / count / group ─────────
console.log("\n== Ejercicio 11 ==");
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

console.time("array");                       // la etiqueta de time y timeEnd tiene que ser IGUAL
console.log(buscarEnArray(listaNombres, "Diego"));
console.count("busquedas");                  // busquedas: 1
console.timeEnd("array");                    // array: 0.05ms (por ejemplo)

console.time("set");
console.log(buscarEnSet(conjuntoNombres, "Diego"));
console.count("busquedas");                  // busquedas: 2
console.timeEnd("set");

console.countReset("busquedas");             // vuelve a 0
console.groupEnd();
// Array: recorre uno a uno (O(n)). Set: has() va directo (O(1)). Con 4 nombres casi no se nota.

// ───────── Ejercicio 12 · Truthy / falsy SIN if ni switch ─────────
console.log("\n== Ejercicio 12 ==");
const valoresPrueba = [0, "0", "", " ", null, undefined, false, [], {}];
const tablaResultados = [];

valoresPrueba.forEach((valor) => {
  tablaResultados.push({
    texto: String(valor),
    tipo: typeof valor,
    evaluacion: valor ? "truthy" : "falsy", // ternario en vez de if
    igualDebilFalse: valor == false,
    igualEstrictoFalse: valor === false,
  });
});

console.table(tablaResultados);
// Lo que tienes que saber escribir de memoria:
// texto        tipo        evaluacion  ==false  ===false
// "0"          number      falsy       true     false
// "0"          string      truthy      true     false   ← "0" es truthy pero == false (se convierte a 0)
// ""           string      falsy       true     false
// " "          string      truthy      true     false   ← " " se convierte a 0
// "null"       object      falsy       false    false   ← null solo es == a null/undefined
// "undefined"  undefined   falsy       false    false
// "false"      boolean     falsy       true     true    ← el único === false
// ""           object      truthy      true     false   ← [] es truthy pero [] == false
// "[object Object]" object truthy      false    false
