// Ejercicio 14 · principal.js
// El default va FUERA de las llaves; los nombrados DENTRO, y "as" les cambia el nombre.
// En ES Modules la extensión ".js" en la ruta es obligatoria.
import comprobarIp, { MAX_CONEXIONES as LIMITE_CONEXIONES, Servidor } from "./utilidadesRed.js";

const servidor = new Servidor("192.168.1.10");
console.log(comprobarIp(servidor.ip));                 // Comprobando 192.168.1.10
console.log("Límite de conexiones:", LIMITE_CONEXIONES); // 10
