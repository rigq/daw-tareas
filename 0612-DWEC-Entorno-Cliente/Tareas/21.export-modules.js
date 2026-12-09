// export modules

// Un módulo es un archivo .js. Lo que hay dentro es privado de ese archivo
// "export" sirve para compartirlo, y otro archivo lo recibe con "import"
// Sirve para dividir el código en partes, reutilizarlo y tenerlo ordenado

// export con nombre: se pone delante de lo que queremos compartir
export const PI = 3.1416

export function add(a, b) {
    return a + b
}

export class Circle {
    constructor(radius) {
        this.radius = radius
    }

    area() {
        return Math.PI * Math.pow(this.radius, 2)
    }

    perimeter() {
        return 2 * Math.PI * this.radius
    }
}

// sin export: solo se puede usar dentro de este archivo
const secret = "esto no sale de aquí"

// export al final: varias cosas a la vez, entre llaves
const city = "Madrid"
const subtract = (a, b) => a - b

export { city, subtract }

// as: exportar con otro nombre
function multiply(a, b) {
    return a * b
}

export { multiply as product }

// export default: lo principal del archivo, solo puede haber UNO
export default function greet(name) {
    return `Hola ${name}`
}

// Cómo se importa (esto iría en OTRO archivo, arriba del todo):

// Con nombre: entre llaves y con el mismo nombre
// import { PI, add, product } from "./21.export-modules.js"

// Default: sin llaves y con el nombre que quieras
// import greet from "./21.export-modules.js"

// Los dos a la vez
// import greet, { city } from "./21.export-modules.js"

// as: cambiar el nombre al importar
// import { add as sum } from "./21.export-modules.js"

// Todo junto dentro de un objeto: tools.PI, tools.add(1, 2), tools.default("Ana")
// import * as tools from "./21.export-modules.js"

// En el navegador, el HTML necesita type="module" (y abrirlo con Live Server)
// <script type="module" src="main.js"></script>
