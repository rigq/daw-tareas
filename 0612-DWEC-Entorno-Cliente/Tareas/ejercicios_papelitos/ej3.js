/* -- Ejercicio 3 · Mezcla de configuración con objetos anidados · VALOR: 2,00 PUNTOS
Declara el objeto configBase = { servidor: "127.0.0.1", puerto: 3000, ssl: false, opciones: { tiempoEspera: 5000, reintentos: 2 } }.
Crea una función flecha combinarConfig = (configExtra = {}) => ... que devuelva un nuevo objeto mezclando configBase y configExtra con propagación (...), asegurándose de que el objeto interno opciones también se mezcle sin perder reintentos: 2 cuando configExtra solo pase { opciones: { tiempoEspera: 0 } }.
Guarda el resultado de combinarConfig({ puerto: 8443, ssl: true, opciones: { tiempoEspera: 0 } }) en configFinal, extrae mediante desestructuración servidor, ssl y tiempoEspera (renombrada a limiteTiempo) y ejecuta console.assert(limiteTiempo > 0, "El tiempo límite debe ser mayor que 0").
Contenidos: operador de propagación, objetos anidados, desestructuración con alias, console.assert. */

// Ejecuta en la terminal:  node ej3.js

// ═══════════════════════════════════════════════════════════════════════
// PASO 0 · LO QUE TIENES QUE SABER ANTES (3 ideas)
// ═══════════════════════════════════════════════════════════════════════

// IDEA 1 · Los tres puntos "..." (propagación) VUELCAN las propiedades de un objeto dentro de otro.
const a = { x: 1, y: 2 };
const copia = { ...a };              // es como escribir { x: 1, y: 2 }
console.log("Idea 1:", copia);       // { x: 1, y: 2 }

// IDEA 2 · Si dos objetos tienen la MISMA propiedad, gana el que está más a la DERECHA.
const b = { y: 99, z: 3 };
const mezcla = { ...a, ...b };       // primero vuelca a { x:1, y:2 }, luego b { y:99, z:3 } y PISA la y
console.log("Idea 2:", mezcla);      // { x: 1, y: 99, z: 3 }

// IDEA 3 · La propagación solo mezcla el PRIMER NIVEL. Un objeto de dentro se sustituye ENTERO.
const base  = { nivel: { uno: 1, dos: 2 } };
const extra = { nivel: { uno: 100 } };
console.log("Idea 3:", { ...base, ...extra }); // { nivel: { uno: 100 } }  ← ¡se ha perdido "dos"!
// Ese es justo el problema del ejercicio: "opciones" es un objeto de dentro,
// y si no hacemos nada se pierde "reintentos: 2".

// ═══════════════════════════════════════════════════════════════════════
// PASO 1 · Declarar configBase (copiar el enunciado tal cual, con const)
// ═══════════════════════════════════════════════════════════════════════
const configBase = {
  servidor: "127.0.0.1",
  puerto: 3000,
  ssl: false,
  opciones: { tiempoEspera: 5000, reintentos: 2 }, // ← objeto DENTRO de otro objeto (anidado)
};

// ═══════════════════════════════════════════════════════════════════════
// PASO 2 · La función que mezcla
// ═══════════════════════════════════════════════════════════════════════
// Estructura:
//   const nombre = (parametro = valorPorDefecto) => ( objetoQueDevuelve );
//
// - (configExtra = {})  → si llaman a la función sin nada, configExtra vale {} y no peta.
// - => ({ ... })        → los PARÉNTESIS alrededor de las llaves son obligatorios para devolver un
//                         objeto. Sin ellos JS cree que { } es el cuerpo de la función y devuelve undefined.
const combinarConfig = (configExtra = {}) => ({
  ...configBase,   // 1º vuelca todo lo de la base: servidor, puerto, ssl, opciones
  ...configExtra,  // 2º vuelca lo de extra; lo que repita PISA a la base (Idea 2)
                   //    OJO: aquí "opciones" de extra ha sustituido ENTERA a la de base (Idea 3)

  // 3º Por eso volvemos a escribir "opciones" AL FINAL, construida mezclando las dos por dentro.
  //    Al ir la última, gana a la que se coló en el paso 2.
  opciones: {
    ...configBase.opciones,  // { tiempoEspera: 5000, reintentos: 2 }
    ...configExtra.opciones, // { tiempoEspera: 0 }  → pisa tiempoEspera, NO toca reintentos
  },
  // Si configExtra no trae opciones, configExtra.opciones es undefined, y ...undefined no hace
  // nada (no da error). Por eso esto funciona siempre, y tu versión a mano no.
});

// Comprobación que pide el enunciado: solo pasando { opciones: { tiempoEspera: 0 } }
console.log("Solo opciones:", combinarConfig({ opciones: { tiempoEspera: 0 } }));
// → servidor, puerto y ssl de la base, y opciones: { tiempoEspera: 0, reintentos: 2 }  ✔ no se pierde

// ═══════════════════════════════════════════════════════════════════════
// PASO 3 · Guardar el resultado en configFinal
// ═══════════════════════════════════════════════════════════════════════
const configFinal = combinarConfig({ puerto: 8443, ssl: true, opciones: { tiempoEspera: 0 } });
console.log("configFinal:", configFinal);
// { servidor: "127.0.0.1", puerto: 8443, ssl: true, opciones: { tiempoEspera: 0, reintentos: 2 } }

// ═══════════════════════════════════════════════════════════════════════
// PASO 4 · Desestructuración con alias
// ═══════════════════════════════════════════════════════════════════════
// Desestructurar = sacar propiedades de un objeto a variables sueltas, en una línea.
//   const { servidor } = configFinal;   es lo mismo que   const servidor = configFinal.servidor;
//
// Para algo que está DENTRO de opciones, "entras" en él:  opciones: { ... }
// Para RENOMBRAR:  nombreOriginal: nombreNuevo
//
//   opciones: { tiempoEspera: limiteTiempo }
//   ↑ entra en opciones   ↑ coge tiempoEspera   ↑ y guárdalo en una variable llamada limiteTiempo
const { servidor, ssl, opciones: { tiempoEspera: limiteTiempo } } = configFinal;
console.log("Desestructurado:", servidor, ssl, limiteTiempo); // 127.0.0.1 true 0
// Ojo: "opciones" y "tiempoEspera" NO se crean como variables; solo servidor, ssl y limiteTiempo.

// ═══════════════════════════════════════════════════════════════════════
// PASO 5 · console.assert
// ═══════════════════════════════════════════════════════════════════════
// console.assert(condicion, mensaje):
//   - si la condición es TRUE  → no muestra NADA
//   - si la condición es FALSE → muestra "Assertion failed: mensaje"
//   - nunca para el programa (no es un throw)
console.assert(limiteTiempo > 0, "El tiempo límite debe ser mayor que 0");
// limiteTiempo vale 0 → 0 > 0 es false → sale: Assertion failed: El tiempo límite debe ser mayor que 0
// Si en el examen preguntan "¿qué muestra la consola?", esa es la respuesta.

// ═══════════════════════════════════════════════════════════════════════
// TU INTENTO (para que veas qué fallaba)
// ═══════════════════════════════════════════════════════════════════════
// opciones: { configExtra.opciones.tiempoEspera, configBase.opciones.reintentos }
//   ✘ SyntaxError: dentro de { } cada cosa necesita "nombre: valor".
// opciones: { tiempoEspera: configExtra.opciones.tiempoEspera, reintentos: configBase.opciones.reintentos }
//   ✘ Funciona con este ejemplo, pero si llamas combinarConfig() sin opciones → TypeError
//     (undefined.tiempoEspera), y si no traen tiempoEspera pierdes el 5000. Además no usa propagación.
// configFinal = ...   ✘ falta const
