// console

// Objeto de JavaScript para mostrar mensajes y buscar fallos
// Navegador: F12 y pestaña "Console". Node: node 20-console-methods.js

// log: mensaje general
let userName = "Jorge"
let age = 47

console.log("mensaje general")
console.log(`Me llamo ${userName} y tengo ${age} años`)
console.log("%s tiene %d años", userName, age) // %s texto, %d número
console.log("%cTexto con estilo", "color: blue") // %c CSS, solo en navegador

// error: mensaje de error (en rojo), no detiene el programa
console.error("mensaje de error")

// warn: advertencia (en amarillo)
console.warn("mensaje de advertencia")

// info: mensaje informativo
console.info("mensaje informativo")

// debug: depuración, en Chrome hay que activar el nivel "Verbose"
console.debug("mensaje de depuración")

// table: muestra datos en forma de tabla
let users = [
    { name: "Jorge", age: 47 },
    { name: "Ana", age: 25 }
]
console.table(users)
console.table(users, ["name"]) // solo la columna name

// group y groupEnd: agrupan mensajes con sangría
// groupCollapsed hace lo mismo, pero aparece cerrado en el navegador
console.group("Usuario")
console.log("Nombre: Jorge")
console.groupEnd()

// time, timeLog y timeEnd: cronómetro (la etiqueta debe ser igual)
console.time("bucle")
for (let i = 0; i < 1000000; i++) {}
console.timeLog("bucle") // tiempo parcial
console.timeEnd("bucle") // tiempo final y se para

// count y countReset: cuentan cuántas veces se ejecuta
console.count("clic") // clic: 1
console.count("clic") // clic: 2
console.countReset("clic") // vuelve a cero

// assert: muestra el mensaje solo si la condición es falsa
console.assert(age < 18, "No es menor de edad")

// trace: muestra desde dónde se ha llamado a una función
function greet() {
    console.trace("¿Quién me ha llamado?")
}
greet()

// dir: muestra las propiedades de un objeto
console.dir(users[0])

// dirxml: muestra un elemento como árbol HTML (en Node funciona como log)
console.dirxml(users[0])

// clear: limpia la consola (comentado para no borrar lo anterior)
// console.clear()
