# Papelitos del profesor: enunciados

Hazlos **a bolígrafo y sin mirar**, y manda la foto a Claude para que te los corrija. Las soluciones están en `soluciones-papelitos.js` (Ej. 3, 7, 9, 10, 11, 12) y en `soluciones-2/` (Ej. 4, 5, 14, 15): no las abras antes de hacerlos.

---

## Ejercicio 3 · Mezcla de configuración con objetos anidados · VALOR: 2,00 PUNTOS
- Declara el objeto `configBase = { servidor: "127.0.0.1", puerto: 3000, ssl: false, opciones: { tiempoEspera: 5000, reintentos: 2 } }`.
- Crea una función flecha `combinarConfig = (configExtra = {}) => ...` que devuelva un nuevo objeto mezclando `configBase` y `configExtra` con propagación (`...`), asegurándose de que el objeto interno `opciones` también se mezcle sin perder `reintentos: 2` cuando `configExtra` solo pase `{ opciones: { tiempoEspera: 0 } }`.
- Guarda el resultado de `combinarConfig({ puerto: 8443, ssl: true, opciones: { tiempoEspera: 0 } })` en `configFinal`, extrae mediante desestructuración `servidor`, `ssl` y `tiempoEspera` (renombrada a `limiteTiempo`) y ejecuta `console.assert(limiteTiempo > 0, "El tiempo límite debe ser mayor que 0")`.

*Contenidos: operador de propagación, objetos anidados, desestructuración con alias, console.assert.*

## Ejercicio 4 · Procesamiento controlado de una cola de tareas · VALOR: 2,00 PUNTOS
- Declara el array `let colaTareas = ["INICIO", "LIMPIEZA", "SINCRONIZAR", "PARADA_CRITICA", "INFORME", "VERIFICAR"]` y el contador `let tareasEjecutadas = 0`.
- Elimina el primer elemento de `colaTareas` con `.shift()`, añade `"ARCHIVAR"` al final con `.push()` y extrae los 4 primeros elementos en una constante llamada `loteActual` usando `.slice(0, 4)`.
- Recorre `loteActual` con un bucle `for` clásico: si la tarea es `"LIMPIEZA"`, sáltala con `continue`; si es `"PARADA_CRITICA"`, muestra `console.warn("Proceso detenido por PARADA_CRITICA")` y sal del bucle con `break`; para cualquier otra tarea, suma 1 a `tareasEjecutadas` e imprímela. Muestra al final `tareasEjecutadas`.

*Contenidos: métodos de arrays (shift, push, slice), bucle for, continue, break, console.warn.*

## Ejercicio 5 · Clonación de ficha de alumno y fuga por referencia · Estándar
- Crea un objeto llamado `fichaOriginal` con las propiedades `nombre: "Lucía"`, `curso: 1` y `direccion: { ciudad: "Madrid", cp: 28001 }`.
- Crea un objeto llamado `clonDeFicha` copiando `fichaOriginal` mediante el operador de propagación (`{...fichaOriginal}`). A continuación, cambia `clonDeFicha.curso = 2` y `clonDeFicha.direccion.ciudad = "Sevilla"`.
- Imprime por consola `fichaOriginal === clonDeFicha`, `fichaOriginal.curso`, `clonDeFicha.curso`, `fichaOriginal.direccion.ciudad` y `clonDeFicha.direccion.ciudad`. Escribe un comentario explicando por qué la comparación `===` da `false` y por qué la ciudad cambia en ambos objetos.

*Contenidos: operador de propagación, copia superficial, objetos anidados, igualdad estricta (===).*

## Ejercicio 7 · Cuenta bancaria con saldo privado y validación · Estándar
- Crea una clase llamada `CuentaBancaria` con una propiedad pública `titular` y una propiedad privada `#pin`.
- Define un getter `get pin()` que devuelva el PIN ocultando los primeros caracteres: `"**" + this.#pin.slice(-2)`. Define un setter `set pin(nuevoPin)` que solo cambie `#pin` si `nuevoPin` es un string de exactamente 4 caracteres sin espacios; si no cumple, debe mostrar `console.warn("PIN no válido")`.
- Crea una instancia `const miCuenta = new CuentaBancaria("Alberto", "4829")`. Intenta cambiar `miCuenta.pin = "12 4"` y `miCuenta.pin = "99"`, luego asígnale `miCuenta.pin = "7351"` e imprime `miCuenta.pin` tras cada cambio.

*Contenidos: clases, propiedades privadas (#), getters y setters, slice(), includes(), console.warn.*

## Ejercicio 9 · Errores personalizados al validar edad · Estándar
- Crea una clase de error personalizada llamada `EdadFueraDeRangoError` que herede de `Error`. Su `constructor(mensaje, campo)` debe llamar a `super(mensaje)` y guardar `this.campo = campo`.
- Crea una función `validarEdad(edad)` que lance un `TypeError("La edad debe ser un número entero")` si `!Number.isInteger(edad)`, y que lance `EdadFueraDeRangoError("La edad debe ser mayor que 0", "edad")` si `edad <= 0`.
- Prueba `validarEdad(-5)`, `validarEdad("veinte")` y `validarEdad(25)` dentro de un bloque try-catch-finally, diferenciando con `instanceof` si el error es `TypeError` o `EdadFueraDeRangoError` (mostrando `err.campo`), y asegurando que `finally` imprima siempre `"Comprobación terminada"`.

*Contenidos: excepciones personalizadas (extends Error), TypeError, Number.isInteger, instanceof, try-catch-finally.*

## Ejercicio 10 · Reintentos automáticos ante fallo de conexión · Estándar
- Crea una función `conectarServidor()` que genere un número aleatorio con `Math.random()`: si es menor que 0.7 debe lanzar `new Error("Fallo de conexión")`, y en caso contrario debe devolver `"CONECTADO"`.
- Crea una función `ejecutarConReintentos(tarea, maxIntentos)` que utilice un bucle `while` y un bloque try-catch para ejecutar `tarea()` hasta un máximo de `maxIntentos` veces. Si `tarea()` funciona, debe devolver su resultado inmediatamente; si agota todos los intentos, debe lanzar el último error capturado.
- Llama a `ejecutarConReintentos(conectarServidor, 5)` dentro de un try-catch e imprime si se logró conectar o el mensaje de error final.

*Contenidos: funciones como parámetro, bucle while, try-catch, relanzamiento de excepciones (throw).*

## Ejercicio 11 · Medición de tiempos y contadores en consola · Estándar
- Crea dos funciones: `buscarEnArray(lista, elemento)` que busque `elemento` recorriendo `lista` con un bucle `for`, y `buscarEnSet(conjunto, elemento)` que devuelva `conjunto.has(elemento)`.
- Declara `listaNombres = ["Ana", "Luis", "Marta", "Diego"]` y `conjuntoNombres = new Set(listaNombres)`.
- Agrupa las pruebas en consola con `console.group("ComparativaBusqueda")` y `console.groupEnd()`. Mide cuánto tarda cada función con `console.time(...)` y `console.timeEnd(...)`, cuenta cuántas búsquedas haces con `console.count("busquedas")` y reinicia el contador al final con `console.countReset("busquedas")`.

*Contenidos: console.group, console.time/timeEnd, console.count/countReset, Array vs Set.*

## Ejercicio 12 · Tabla de valores truthy / falsy y comparaciones · PROHIBIDO: if, switch
- Declara el array `valoresPrueba = [0, "0", "", " ", null, undefined, false, [], {}]` y un array vacío llamado `tablaResultados = []`.
- Recorre `valoresPrueba` con `.forEach()` y añade a `tablaResultados` un objeto por cada elemento con las propiedades: `texto: String(valor)`, `tipo: typeof valor`, `evaluacion: valor ? "truthy" : "falsy"`, `igualDebilFalse: valor == false` e `igualEstrictoFalse: valor === false`.
- Muestra el resultado completo en formato tabla usando `console.table(tablaResultados)`.

*Contenidos: coerción de tipos, == frente a ===, truthy/falsy, forEach, console.table.*

## Ejercicio 14 · Organización de código con ES Modules · ES Modules estricto
- Indica mediante un comentario qué línea exacta debe añadirse en el archivo `package.json` para que Node.js permita usar `import` y `export`.
- Escribe el código de un archivo llamado `utilidadesRed.js` que exporte de forma nombrada la constante `MAX_CONEXIONES = 10` y la clase `Servidor` (con `constructor(ip)`), y que exporte por defecto (`export default`) la función `comprobarIp(ip)` que devuelva `` `Comprobando ${ip}` ``.
- Escribe el código de un archivo `principal.js` que importe `comprobarIp`, `MAX_CONEXIONES` renombrada como `LIMITE_CONEXIONES` y `Servidor` desde `"./utilidadesRed.js"`, cree una instancia de `Servidor` y muestre el resultado por consola.

*Contenidos: package.json (type: module), export nombrado y default, import con alias (as).*

## Ejercicio 15 · Permisos pendientes sin usar if · PROHIBIDO: if
- Declara dos conjuntos Set: `permisosActuales = new Set(["leer", "listar"])` y `permisosNecesarios = new Set(["leer", "escribir", "borrar", "listar"])`, además de un conjunto vacío `permisosFaltantes = new Set()`.
- Recorre `permisosNecesarios` usando `.forEach()` y, sin utilizar la palabra `if`, añade a `permisosFaltantes` únicamente aquellos permisos que NO estén en `permisosActuales` (pista: usa `!permisosActuales.has(permiso) && permisosFaltantes.add(permiso)`).
- Convierte `permisosFaltantes` a un array usando el operador de propagación (`[...permisosFaltantes]`) e imprímelo por consola.

*Contenidos: Set (.has, .add), forEach, cortocircuito lógico (&&), propagación ([...set]).*
