// console

// "console" es un objeto que ya viene incluido en JavaScript (en el navegador y en Node)
// Sirve para mostrar información mientras programamos: ver valores, avisar de errores,
// medir tiempos... Es la herramienta básica para depurar (buscar fallos)
// El usuario de la página NO ve estos mensajes, salvo que abra las herramientas de desarrollador

// Cómo se usa: objeto.método()
// console.log("hola")  ->  objeto "console", método "log", argumento "hola"

// Dónde se ven los mensajes:
// - Navegador: F12 (o Ctrl + Shift + I) y pestaña "Console"
// - Node: en la terminal, ejecutando  node 20-console-methods.js


// log

// Muestra un mensaje general. Es el que más se usa

console.log("mensaje general")

// Puede mostrar cualquier tipo de dato
console.log(47)
console.log(true)
console.log([1, 2, 3])
console.log({ name: "Jorge", age: 47 })
console.log(null)
console.log(undefined)

// Varios valores separados por comas (los separa con un espacio)
let userName = "Jorge"
let age = 47

console.log("Nombre:", userName, "Edad:", age)

// Concatenando con +
console.log("Me llamo " + userName + " y tengo " + age + " años")

// Con template literals (comillas invertidas), la forma más cómoda
console.log(`Me llamo ${userName} y tengo ${age} años`)

// Dentro de ${} se pueden hacer operaciones
console.log(`El año que viene tendré ${age + 1}`)

// Truco: metiendo las variables entre llaves se ve el nombre de la variable junto al valor
console.log({ userName, age })

// \n hace un salto de línea
console.log("Primera línea\nSegunda línea")


// error

// Muestra un mensaje de error
// En el navegador sale en rojo y con un icono de error
// OJO: solo muestra el mensaje, NO detiene el programa

console.error("mensaje de error")
console.log("el programa sigue funcionando después del error")

// Se usa mucho dentro del catch
try {
    let result = null
    console.log(result.length)
} catch (error) {
    console.error("Ha ocurrido un error:", error.message)
}


// warn

// Muestra una advertencia: algo que no rompe el programa pero hay que revisar
// En el navegador sale en amarillo y con un triángulo

console.warn("mensaje de advertencia")

let stock = 2

if (stock < 5) {
    console.warn(`Quedan pocas unidades: ${stock}`)
}


// info

// Muestra un mensaje informativo
// Se ve casi igual que log (algunos navegadores le ponen un icono de información)

console.info("mensaje informativo")


// debug

// Mensajes de depuración, para detalles que solo interesan al programador
// En Chrome están OCULTOS por defecto:
// hay que activar "Verbose" en el desplegable de niveles de la consola
// En Node se ven igual que un log

console.debug("mensaje de depuración")

// Resumen de niveles:
// debug -> detalles internos
// log   -> mensajes generales
// info  -> información
// warn  -> cuidado
// error -> algo ha fallado
// En la consola del navegador se puede filtrar por estos niveles


// Marcadores de formato

// Son huecos dentro del texto que se rellenan con los argumentos siguientes, en orden
// %s -> string (texto)
// %d o %i -> número entero
// %f -> número decimal
// %o y %O -> objeto
// %c -> estilos CSS

console.log("Hola %s", userName)
console.log("%s tiene %d años", userName, age)
console.log("El número pi es %f", 3.1416)
console.log("Entero: %i", 9.99) // muestra 9, corta los decimales sin redondear
console.log("Objeto: %o", { id: 1 })

// %c aplica estilos CSS al texto que va detrás (solo se ve en el navegador)
console.log("%cTexto con estilo", "color: blue; font-size: 20px; font-weight: bold")
console.log("%cCORRECTO%c todo ha ido bien", "background: green; color: white", "")


// table

// Muestra arrays y objetos en forma de tabla. Muy útil para leer muchos datos

// Array simple: una columna con el índice y otra con el valor
let fruits = ["manzana", "pera", "plátano"]
console.table(fruits)

// Objeto: una fila por cada propiedad
let car = { brand: "Seat", model: "Ibiza", year: 2020 }
console.table(car)

// Array de objetos: cada objeto es una fila y cada propiedad una columna
let users = [
    { name: "Jorge", age: 47, city: "Madrid" },
    { name: "Ana", age: 25, city: "Sevilla" },
    { name: "Luis", age: 31, city: "Valencia" }
]
console.table(users)

// El segundo argumento elige qué columnas mostrar
console.table(users, ["name", "city"])


// group, groupEnd y groupCollapsed

// Agrupan mensajes y los muestran con sangría (más adentro)
// group abre el grupo y groupEnd lo cierra

console.group("Datos del usuario")
console.log("Nombre: Jorge")
console.log("Edad: 47")
console.groupEnd()

console.log("esto ya está fuera del grupo")

// Se pueden meter grupos dentro de otros grupos
console.group("Grupo padre")
console.log("mensaje del padre")

console.group("Grupo hijo")
console.log("mensaje del hijo")
console.groupEnd()

console.log("otro mensaje del padre")
console.groupEnd()

// groupCollapsed es igual, pero en el navegador aparece cerrado
// y hay que hacer clic para abrirlo (en Node se ve como group)
console.groupCollapsed("Detalles (clic para abrir)")
console.log("detalle 1")
console.log("detalle 2")
console.groupEnd()


// time, timeLog y timeEnd

// Cronómetro para saber cuánto tarda un código
// time    -> arranca el cronómetro
// timeLog -> muestra el tiempo parcial, sin pararlo
// timeEnd -> muestra el tiempo final y lo para
// El texto es la etiqueta: tiene que ser EXACTAMENTE igual en los tres

console.time("bucle")

let total = 0
for (let i = 0; i < 1000000; i++) {
    total += i
}

console.timeLog("bucle") // tiempo parcial

for (let i = 0; i < 1000000; i++) {
    total += i
}

console.timeEnd("bucle") // tiempo final


// count y countReset

// count cuenta cuántas veces se ha ejecutado esa línea con esa etiqueta
// countReset pone ese contador a cero

console.count("clic") // clic: 1
console.count("clic") // clic: 2
console.count("clic") // clic: 3

console.countReset("clic")

console.count("clic") // clic: 1

// Sin etiqueta usa "default"
console.count() // default: 1

// Ejemplo: saber cuántas veces se llama a una función con cada valor
function greet(user) {
    console.count(user)
}

greet("Jorge") // Jorge: 1
greet("Ana")   // Ana: 1
greet("Jorge") // Jorge: 2


// assert

// Comprueba una condición y SOLO muestra el mensaje si es FALSA
// Si la condición es verdadera no aparece nada
// Tampoco detiene el programa

console.assert(10 > 5, "esto no se ve, porque la condición es verdadera")
console.assert(10 < 5, "esto sí se ve, porque la condición es falsa")

let userAge = 15
console.assert(userAge >= 18, "El usuario es menor de edad:", userAge)

// Es lo mismo que escribir:
// if (!(userAge >= 18)) {
//     console.error("El usuario es menor de edad:", userAge)
// }


// trace

// Muestra el "camino" que ha seguido el programa hasta llegar a esa línea
// (qué función ha llamado a cuál). Sirve para saber desde dónde se llama una función

function first() {
    second()
}

function second() {
    third()
}

function third() {
    console.trace("¿Cómo he llegado hasta aquí?")
}

first()
// Se lee de arriba abajo: third <- second <- first


// dir y dirxml

// dir muestra un objeto como una lista de sus propiedades
console.dir(car)

// Opciones de dir en Node: depth indica cuántos niveles de objetos anidados se abren
let nested = { a: { b: { c: { d: "fondo" } } } }
console.log(nested)                  // se corta y muestra [Object]
console.dir(nested, { depth: null }) // lo muestra entero

// En el navegador la diferencia se ve con elementos HTML:
// console.log(document.body) -> muestra las etiquetas HTML
// console.dir(document.body) -> muestra el elemento como objeto, con sus propiedades

// dirxml muestra un elemento como árbol HTML/XML (en Node funciona como log)
console.dirxml(car)


// clear

// Borra todo lo que haya en la consola
// Está comentado para no borrar los ejemplos anteriores

// console.clear()


// Un detalle importante del navegador

// Si haces log de un objeto y después lo cambias, al desplegarlo en el navegador
// puedes ver el valor NUEVO. Para guardar una "foto" del momento se hace una copia

let product = { name: "teclado", price: 20 }
console.log(structuredClone(product)) // copia del objeto en este momento
product.price = 30
console.log(product)


// Ejemplo final juntando varios métodos

let students = [
    { name: "Ana", grade: 8 },
    { name: "Luis", grade: 4 },
    { name: "Marta", grade: 11 }
]

console.group("Revisión de notas")
console.time("revisión")
console.table(students)

for (let student of students) {
    console.count("alumnos revisados")
    console.assert(student.grade <= 10, `Nota imposible en ${student.name}: ${student.grade}`)

    if (student.grade < 5) {
        console.warn(`${student.name} ha suspendido`)
    } else {
        console.log(`${student.name} ha aprobado`)
    }
}

console.timeEnd("revisión")
console.groupEnd()


// Resumen rápido

// log            -> mensaje general
// info           -> información
// debug          -> depuración (oculto por defecto en el navegador)
// warn           -> advertencia
// error          -> error
// table          -> datos en forma de tabla
// group          -> abre un grupo
// groupCollapsed -> abre un grupo cerrado
// groupEnd       -> cierra el grupo
// time           -> arranca un cronómetro
// timeLog        -> tiempo parcial
// timeEnd        -> tiempo final
// count          -> cuenta ejecuciones
// countReset     -> reinicia el contador
// assert         -> avisa solo si la condición es falsa
// trace          -> camino de llamadas
// dir            -> propiedades de un objeto
// dirxml         -> árbol HTML/XML
// clear          -> limpia la consola
