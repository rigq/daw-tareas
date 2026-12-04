// importación de módulos

// "import" sirve para usar en este archivo lo que otro archivo ha compartido con "export"
// Aquí usamos lo exportado en 21.export-modules.js
// Los import se ponen arriba del todo. "./" significa "en esta misma carpeta"

// con nombre: entre llaves y con el mismo nombre que en el export
import { PI, add, Person, product } from "./21.export-modules.js"

// default: sin llaves y con el nombre que queramos
import greet from "./21.export-modules.js"

// as: cambiar el nombre al importar (útil si ya existe uno igual)
import { subtract as minus } from "./21.export-modules.js"

// todo junto dentro de un objeto
import * as tools from "./21.export-modules.js"

// usar lo importado
console.log(PI)                // 3.1416
console.log(add(2, 3))         // 5
console.log(product(4, 5))     // 20
console.log(minus(10, 4))      // 6
console.log(greet("Jorge"))    // Hola Jorge

let person = new Person("Ana")
console.log(person.name)       // Ana

console.log(tools.city)            // Madrid
console.log(tools.default("Luis")) // el default se llama "default"

// lo que no tiene export no llega
console.log(tools.secret)      // undefined

// lo importado es de solo lectura, esto daría error:
// PI = 3

// default y con nombre en la misma línea:
// import greet, { PI } from "./21.export-modules.js"

// import dinámico: carga el módulo solo cuando hace falta (con await)
if (PI > 3) {
    const module = await import("./21.export-modules.js")
    console.log(module.add(1, 1)) // 2
}

// módulos que ya trae Node (no llevan "./")
import { platform } from "node:os"
console.log(platform()) // sistema operativo, en Windows: win32

// En el navegador, el HTML necesita type="module" (y abrirlo con Live Server)
// <script type="module" src="main.js"></script>
// Ojo: los módulos "node:" solo funcionan en Node. En el navegador, esa línea daría error
