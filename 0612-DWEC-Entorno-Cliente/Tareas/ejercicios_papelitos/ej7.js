class CuentaBancaria {
    #pin;
    constructor(titular, pin) {
        this.titular = titular;
        this.#pin = pin;
    }

    get pin() {
    return "**" + this.#pin.slice(-2);
  }

  set pin(nuevoPin) {
    if (typeof nuevoPin === 'string' && nuevoPin.length === 4 && !nuevoPin.includes(" ")) {
      this.#pin = nuevoPin;
    } else {
        console.warn("El PIN no válido.");
    }
  }
}


const miCuenta = new CuentaBancaria ("Juanin", "2992")

miCuenta.pin = ("9911")
console.log(miCuenta.pin)

miCuenta.pin = ("99 1")
console.log(miCuenta.pin)

miCuenta.pin = ("91")
console.log(miCuenta.pin)

miCuenta.pin = ("HOLA")
console.log(miCuenta.pin)
