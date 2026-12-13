// Ejercicio 14 · utilidadesRed.js
// package.json necesita la línea:  "type": "module"   (si no, Node trata los .js como CommonJS y import/export da SyntaxError)

export const MAX_CONEXIONES = 10;          // export nombrado

export class Servidor {                    // export nombrado
  constructor(ip) {
    this.ip = ip;
  }
}

export default function comprobarIp(ip) { // export por defecto: solo puede haber UNO por archivo
  return `Comprobando ${ip}`;              // comillas invertidas (backticks) para usar ${}
}
