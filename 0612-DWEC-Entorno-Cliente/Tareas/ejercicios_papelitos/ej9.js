class EdadFueraDeRangoError extends Error {
    constructor(mensaje, campo) { 
        super(mensaje);
        this.campo = campo;
    }
}

    function validarEdad(edad) {
        if (!Number.isInteger(edad)) {
            throw new TypeError("La edad debe ser un número entero");
        }

        if (edad <= 0) {
            throw new EdadFueraDeRangoError("La edad debe ser mayor que 0", "edad");
        }
    return true
}

for (const valor of [-5, "veinte", 25]) {
  try {
    validarEdad(valor);
    console.log(`${valor} es válida`);
  } catch (err) {
    if (err instanceof TypeError) {
      console.log("TypeError:", err.message);
    } else if (err instanceof EdadFueraDeRangoError) {
      console.log("Fuera de rango:", err.message, "- campo:", err.campo);
    } else {
      throw err;
    }
  } finally {
    console.log("Comprobación terminada");
  }
}
