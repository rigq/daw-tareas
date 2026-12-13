// Soluciones de los papelitos 4, 5 y 15. Ejecuta: node ejercicios-4-5-15.js   (el 14: node principal.js)

// ───────── Ejercicio 4 · Cola de tareas (2 puntos) ─────────
console.log("== Ejercicio 4 ==");
let colaTareas = ["INICIO", "LIMPIEZA", "SINCRONIZAR", "PARADA_CRITICA", "INFORME", "VERIFICAR"];
let tareasEjecutadas = 0;

colaTareas.shift();                       // quita "INICIO"
colaTareas.push("ARCHIVAR");              // al final
const loteActual = colaTareas.slice(0, 4); // índices 0,1,2,3 (el 4 NO entra)
console.log(loteActual); // [ 'LIMPIEZA', 'SINCRONIZAR', 'PARADA_CRITICA', 'INFORME' ]

for (let i = 0; i < loteActual.length; i++) {
  const tarea = loteActual[i];
  if (tarea === "LIMPIEZA") {
    continue;                              // salta a la siguiente vuelta
  }
  if (tarea === "PARADA_CRITICA") {
    console.warn("Proceso detenido por PARADA_CRITICA");
    break;                                 // sale del bucle: "INFORME" nunca se procesa
  }
  tareasEjecutadas++;
  console.log("Ejecutada:", tarea);        // solo SINCRONIZAR
}
console.log("Tareas ejecutadas:", tareasEjecutadas); // 1

// ───────── Ejercicio 5 · Copia superficial ─────────
console.log("\n== Ejercicio 5 ==");
const fichaOriginal = { nombre: "Lucía", curso: 1, direccion: { ciudad: "Madrid", cp: 28001 } };
const clonDeFicha = { ...fichaOriginal };
clonDeFicha.curso = 2;
clonDeFicha.direccion.ciudad = "Sevilla";

console.log(fichaOriginal === clonDeFicha);       // false
console.log(fichaOriginal.curso);                 // 1
console.log(clonDeFicha.curso);                   // 2
console.log(fichaOriginal.direccion.ciudad);      // Sevilla  ← ¡también cambia!
console.log(clonDeFicha.direccion.ciudad);        // Sevilla
// === con objetos compara REFERENCIAS (si son el mismo objeto en memoria), no el contenido.
// {...} crea un objeto NUEVO, así que la referencia es distinta → false.
// La propagación es una copia SUPERFICIAL: copia los valores primitivos (curso) pero de los objetos
// internos (direccion) solo copia la referencia. Los dos apuntan al MISMO objeto direccion,
// por eso cambiar la ciudad en el clon la cambia también en el original.
// Arreglo: { ...fichaOriginal, direccion: { ...fichaOriginal.direccion } } o structuredClone(fichaOriginal).

// ───────── Ejercicio 15 · Permisos sin if ─────────
console.log("\n== Ejercicio 15 ==");
const permisosActuales = new Set(["leer", "listar"]);
const permisosNecesarios = new Set(["leer", "escribir", "borrar", "listar"]);
const permisosFaltantes = new Set();

permisosNecesarios.forEach((permiso) => {
  // Cortocircuito: si la izquierda es false, && ya no evalúa la derecha (no añade).
  !permisosActuales.has(permiso) && permisosFaltantes.add(permiso);
});

console.log([...permisosFaltantes]); // [ 'escribir', 'borrar' ]
// Ojo al orden: !permisosActuales.has(p) — el ! niega el resultado de has. Sin el ! añadirías los que SÍ tiene.
