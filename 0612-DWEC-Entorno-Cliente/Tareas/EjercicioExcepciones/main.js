// CLASE 1: verificación de la conexión
console.log("Sistema del laboratorio conectado correctamente.");

// CLASE 2: modelo de datos y colecciones
class MuestraCientifica {
    constructor(codigo, planeta, peso, costoPorGramo) {
        this.codigo = codigo.toUpperCase();
        this.planeta = planeta;
        this.peso = peso;
        this.costoTotal = peso * costoPorGramo;
    }

    obtenerClasificacion() {
        if (this.peso >= 300) {
            return "Muestra Pesada (Prioridad Alta)";
        } else if (this.peso >= 100) {
            return "Muestra Estándar";
        }
        return "Micromuestra";
    }
}

const tarifasPorPlaneta = new Map([["Luna", 10], ["Marte", 25], ["Europa", 50]]);
let historialMuestras = [];
let codigosRegistrados = new Set();
let planetasConMuestras = new Set();

// CLASE 3: lectura del DOM, validaciones y excepciones
function escribirConsola(mensaje, tipo) {
    document.getElementById("consola-estado").innerHTML = `<span class="${tipo}">${mensaje}</span>`;
}

function registrarMuestra() {
    const codigoInput = document.getElementById("codigo").value.trim();
    const planetaInput = document.getElementById("planeta").value;
    const pesoInput = Number(document.getElementById("peso").value);

    try {
        if (codigoInput === "") {
            throw new Error("El código de la muestra no puede estar vacío.");
        }
        if (codigosRegistrados.has(codigoInput.toUpperCase())) {
            throw new Error(`El código ${codigoInput.toUpperCase()} ya está registrado.`);
        }
        if (isNaN(pesoInput) || pesoInput <= 0 || pesoInput > 500) {
            throw new Error("El peso debe ser un número mayor que 0 y no superar los 500 g.");
        }

        const tarifa = tarifasPorPlaneta.get(planetaInput);
        const nueva = new MuestraCientifica(codigoInput, planetaInput, pesoInput, tarifa);

        historialMuestras.push(nueva);
        codigosRegistrados.add(nueva.codigo);
        planetasConMuestras.add(planetaInput);

        document.getElementById("codigo").value = "";
        document.getElementById("peso").value = "";

        actualizarTabla();
        actualizarProgreso();
        escribirConsola(`Muestra ${nueva.codigo} registrada. Costo de análisis: ${nueva.costoTotal} créditos.`, "ok");
    } catch (error) {
        escribirConsola(error.message, "error");
    }
}

// CLASE 4: tabla dinámica y nivel
function actualizarTabla() {
    const tbody = document.getElementById("cuerpo-tabla");
    tbody.innerHTML = "";

    for (let muestra of historialMuestras) {
        tbody.innerHTML += `<tr>
            <td>${muestra.codigo}</td>
            <td>${muestra.planeta}</td>
            <td>${muestra.peso}</td>
            <td>${muestra.costoTotal}</td>
            <td>${muestra.obtenerClasificacion()}</td>
        </tr>`;
    }

    document.getElementById("lista-planetas").innerHTML =
        Array.from(planetasConMuestras).join(" | ");
}

function actualizarProgreso() {
    const total = historialMuestras.length;
    document.getElementById("contador-muestras").innerHTML = total;

    let nivel = "Nivel 1 - Iniciado";
    if (total >= 4) {
        nivel = "Nivel 3 - Director Científico ⭐";
    } else if (total >= 2) {
        nivel = "Nivel 2 - Investigador Activo 🔬";
    }
    document.getElementById("nivel-lab").innerHTML = nivel;
}

// CLASE 5: reporte estadístico
function calcularEstadisticas() {
    const resumen = document.getElementById("resumen-datos");

    try {
        if (!(historialMuestras.length > 0)) {
            throw new Error("No hay muestras registradas para calcular el reporte.");
        }

        let pesoAcumulado = 0;
        let presupuestoTotal = 0;

        for (let i = 0; i < historialMuestras.length; i++) {
            pesoAcumulado += historialMuestras[i].peso;
            presupuestoTotal += historialMuestras[i].costoTotal;
        }

        const promedio = (pesoAcumulado / historialMuestras.length).toFixed(1);

        resumen.innerHTML = `
            <p>Total de muestras: <strong>${historialMuestras.length}</strong></p>
            <p>Peso total acumulado: <strong>${pesoAcumulado} g</strong></p>
            <p>Peso promedio por muestra: <strong>${promedio} g</strong></p>
            <p>Presupuesto total de análisis: <strong>${presupuestoTotal} créditos</strong></p>`;
    } catch (error) {
        resumen.innerHTML = `<span class="error">${error.message}</span>`;
    }
}
