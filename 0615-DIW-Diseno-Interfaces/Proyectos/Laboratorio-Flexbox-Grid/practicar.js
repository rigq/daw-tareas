(() => {
    "use strict";

    const COLORES = ["#ff7a59", "#ffc233", "#33c9a0", "#4cb0ff", "#a78bfa", "#ff8fb1", "#7bd957", "#ff9f43"];
    const CLAVE_GUARDADO = "flexgrid-mejores";

    /* ------------------------------------------------------------------
       Contenido. Tres tipos de pregunta:
       - opcion: se elige una respuesta de texto (con dibujo opcional).
       - imagen: se lee un código y se elige el dibujo correcto.
       - hueco:  se completa un hueco del código.
       "correcta" es siempre el índice dentro de "opciones" tal como se escribe aquí;
       al mostrarlas se mezclan.
       ------------------------------------------------------------------ */
    const F = (extra = {}) => ({ display: "flex", gap: "6px", ...extra });
    const G = (extra = {}) => ({ display: "grid", "grid-template-columns": "repeat(3, 1fr)", "grid-auto-rows": "56px", gap: "8px", ...extra });
    const GI = (extra = {}) => ({ display: "grid", "grid-template-columns": "repeat(2, 1fr)", "grid-auto-rows": "44px", gap: "6px", ...extra });

    const LECCIONES = [
        {
            id: "flex-1", modo: "flex", titulo: "Flexbox: la dirección",
            descripcion: "display: flex, flex-direction y gap.",
            preguntas: [
                { tipo: "hueco", enunciado: "¿Cómo conviertes un contenedor en flexbox?",
                  codigo: ".contenedor {\n  display: ___;\n}",
                  opciones: ["flex", "block", "inline", "grid"], correcta: 0,
                  explicacion: "display: flex convierte a los hijos directos en cajas flexibles que se colocan en una fila." },
                { tipo: "opcion", enunciado: "Por defecto, ¿hacia dónde coloca Flexbox las cajas?",
                  opciones: ["En fila, de izquierda a derecha", "En columna, de arriba abajo", "En fila, de derecha a izquierda", "Una encima de otra"], correcta: 0,
                  explicacion: "El valor por defecto es flex-direction: row, una fila de izquierda a derecha." },
                { tipo: "opcion", enunciado: "¿Qué valor de flex-direction produce esta disposición?",
                  vista: { css: F({ "flex-direction": "column" }), cajas: 3 },
                  opciones: ["row", "column", "row-reverse", "column-reverse"], codigoOpciones: true, correcta: 1,
                  explicacion: "column apila las cajas de arriba abajo." },
                { tipo: "imagen", enunciado: "Elige el dibujo que corresponde a este código.",
                  codigo: "flex-direction: row-reverse;", base: F(), cajas: 3,
                  opciones: ["row", "row-reverse", "column", "column-reverse"].map((v) => ({ "flex-direction": v })), correcta: 1,
                  explicacion: "row-reverse mantiene la fila pero empieza por la derecha: el orden queda 3, 2, 1." },
                { tipo: "opcion", enunciado: "Con flex-direction: column, ¿cuál es el eje principal?",
                  opciones: ["El vertical", "El horizontal", "Ninguno", "Los dos"], correcta: 0,
                  explicacion: "El eje principal sigue siempre la dirección de las cajas. En column va de arriba abajo, así que es el vertical." },
                { tipo: "hueco", enunciado: "Quieres 20px de separación entre las cajas.",
                  codigo: ".contenedor {\n  display: flex;\n  ___: 20px;\n}",
                  opciones: ["gap", "margin", "padding", "border"], correcta: 0,
                  explicacion: "gap separa las cajas entre sí sin tocar los márgenes de cada una." }
            ]
        },
        {
            id: "flex-2", modo: "flex", titulo: "Flexbox: alinear y repartir",
            descripcion: "justify-content, align-items y flex-wrap.",
            preguntas: [
                { tipo: "imagen", enunciado: "Elige el dibujo que corresponde a este código.",
                  codigo: "justify-content: center;", base: F(), cajas: 3,
                  opciones: ["flex-start", "center", "flex-end", "space-between"].map((v) => ({ "justify-content": v })), correcta: 1,
                  explicacion: "center agrupa las cajas en el centro del eje principal." },
                { tipo: "opcion", enunciado: "¿Qué valor de justify-content produce esto?",
                  vista: { css: F({ "justify-content": "space-between" }), cajas: 3 },
                  opciones: ["space-between", "space-around", "space-evenly", "center"], codigoOpciones: true, correcta: 0,
                  explicacion: "space-between pega la primera caja a un extremo y la última al otro, y reparte el hueco entre ellas." },
                { tipo: "opcion", enunciado: "¿Qué valor de align-items produce esto?",
                  vista: { css: F({ "align-items": "center" }), cajas: 3 },
                  opciones: ["center", "flex-start", "flex-end", "stretch"], codigoOpciones: true, correcta: 0,
                  explicacion: "center coloca las cajas a mitad del eje cruzado; aquí, a media altura." },
                { tipo: "imagen", enunciado: "Elige el dibujo que corresponde a este código.",
                  codigo: "align-items: flex-end;", base: F(), cajas: 3,
                  opciones: ["flex-start", "center", "flex-end", "stretch"].map((v) => ({ "align-items": v })), correcta: 2,
                  explicacion: "flex-end pega las cajas al final del eje cruzado: abajo, cuando van en fila." },
                { tipo: "hueco", enunciado: "Quieres las cajas justo en el centro, en horizontal y en vertical. ¿Qué falta?",
                  codigo: ".contenedor {\n  display: flex;\n  justify-content: center;\n  align-items: ___;\n}",
                  opciones: ["center", "flex-start", "stretch", "space-between"], correcta: 0,
                  explicacion: "justify-content: center centra en el eje principal y align-items: center, en el cruzado. Juntos, centran del todo." },
                { tipo: "opcion", enunciado: "Con flex-direction: column, ¿qué propiedad mueve las cajas en vertical?",
                  opciones: ["justify-content", "align-items", "flex-wrap", "gap"], codigoOpciones: true, correcta: 0,
                  explicacion: "justify-content trabaja siempre en el eje principal. Con column, el principal es el vertical." },
                { tipo: "opcion", enunciado: "¿Qué ha hecho flex-wrap: wrap en este dibujo?",
                  vista: { css: F({ "flex-wrap": "wrap", gap: "12px" }), cajas: 8, cajasCss: { flex: "0 0 74px" } },
                  opciones: ["Las cajas que no caben pasan a otra línea", "Las cajas se hacen más pequeñas para caber", "Las cajas se colocan al revés", "Las cajas que no caben se ocultan"], correcta: 0,
                  explicacion: "Sin wrap (nowrap) todas las cajas se quedan en una línea y se aprietan. Con wrap, las que no caben bajan a la línea siguiente." }
            ]
        },
        {
            id: "grid-1", modo: "grid", titulo: "Grid: las columnas",
            descripcion: "display: grid, grid-template-columns y la unidad fr.",
            preguntas: [
                { tipo: "hueco", enunciado: "¿Cómo creas una cuadrícula?",
                  codigo: ".contenedor {\n  display: ___;\n}",
                  opciones: ["grid", "flex", "table", "block"], correcta: 0,
                  explicacion: "display: grid convierte el contenedor en una cuadrícula con filas y columnas." },
                { tipo: "opcion", enunciado: "¿Qué grid-template-columns produce esto?",
                  vista: { css: G(), cajas: 6 },
                  opciones: ["repeat(3, 1fr)", "repeat(2, 1fr)", "1fr 2fr", "repeat(6, 1fr)"], codigoOpciones: true, correcta: 0,
                  explicacion: "Hay 3 columnas del mismo ancho, y 6 cajas que forman 2 filas." },
                { tipo: "imagen", enunciado: "Elige el dibujo que corresponde a este código.",
                  codigo: "grid-template-columns: 1fr 2fr;", base: GI(), cajas: 4,
                  opciones: ["1fr 2fr", "2fr 1fr", "repeat(2, 1fr)", "repeat(3, 1fr)"].map((v) => ({ "grid-template-columns": v })), correcta: 0,
                  explicacion: "La primera columna recibe 1 parte del espacio y la segunda, 2: es el doble de ancha." },
                { tipo: "opcion", enunciado: "¿Qué significa 1fr?",
                  opciones: ["Una parte del espacio libre del contenedor", "Un píxel de ancho", "Una fila", "El 1 % del ancho de la página"], correcta: 0,
                  explicacion: "fr es una unidad flexible: reparte el espacio libre. Por eso 1fr 2fr da a la segunda columna el doble de espacio." },
                { tipo: "hueco", enunciado: "Quieres 4 columnas iguales.",
                  codigo: ".contenedor {\n  display: grid;\n  grid-template-columns: ___(4, 1fr);\n}",
                  opciones: ["repeat", "columns", "minmax", "grid"], correcta: 0,
                  explicacion: "repeat(4, 1fr) es la forma corta de escribir 1fr 1fr 1fr 1fr." },
                { tipo: "opcion", enunciado: "En este dibujo, ¿cuántas veces más ancha es la segunda columna que la primera?",
                  vista: { css: G({ "grid-template-columns": "1fr 2fr" }), cajas: 4 },
                  opciones: ["El doble", "La mitad", "Igual de ancha", "Tres veces"], correcta: 0,
                  explicacion: "El código es 1fr 2fr: la segunda columna recibe el doble de espacio." }
            ]
        },
        {
            id: "grid-2", modo: "grid", titulo: "Grid: celdas y huecos",
            descripcion: "gap, grid-column, justify-items y align-items.",
            preguntas: [
                { tipo: "hueco", enunciado: "Quieres 16px de separación entre filas y columnas.",
                  codigo: ".contenedor {\n  display: grid;\n  ___: 16px;\n}",
                  opciones: ["gap", "margin", "padding", "columns"], correcta: 0,
                  explicacion: "gap pone el mismo hueco entre filas y columnas. Si quieres valores distintos: gap: 16px 8px (filas, columnas)." },
                { tipo: "opcion", enunciado: "La caja 1 ocupa dos columnas. ¿Qué regla lleva esa caja?",
                  vista: { css: G(), cajas: 5, primeroCss: { "grid-column": "span 2" } },
                  opciones: ["grid-column: span 2;", "grid-row: span 2;", "column-span: 2;", "width: 2;"], codigoOpciones: true, correcta: 0,
                  explicacion: "grid-column: span 2 hace que la caja se extienda por 2 columnas. grid-row haría lo mismo con las filas." },
                { tipo: "imagen", enunciado: "Elige el dibujo que corresponde a este código.",
                  codigo: "justify-items: center;", base: GI(), cajas: 4,
                  opciones: ["start", "center", "end", "stretch"].map((v) => ({ "justify-items": v })), correcta: 1,
                  explicacion: "justify-items coloca cada caja dentro de su celda en horizontal. Con center, queda en medio." },
                { tipo: "opcion", enunciado: "¿Qué valor de align-items produce esto?",
                  vista: { css: G({ "grid-template-columns": "repeat(2, 1fr)", "grid-auto-rows": "60px", "align-items": "end" }), cajas: 4 },
                  opciones: ["end", "start", "center", "stretch"], codigoOpciones: true, correcta: 0,
                  explicacion: "align-items coloca cada caja dentro de su celda en vertical. Con end, queda pegada abajo." },
                { tipo: "opcion", enunciado: "En Grid, ¿quién crea las filas?",
                  opciones: ["Se crean solas según las cajas que haya", "Hay que declararlas siempre una por una", "Hay tantas como columnas", "Solo existe una fila"], correcta: 0,
                  explicacion: "Cuando las cajas no caben en la fila anterior, Grid añade filas nuevas. Su altura se ajusta con grid-auto-rows." },
                { tipo: "opcion", enunciado: "¿Cuándo usarías Grid en lugar de Flexbox?",
                  opciones: ["Cuando necesito controlar filas y columnas a la vez", "Cuando solo tengo una fila de botones", "Cuando solo quiero centrar un texto", "Nunca: Flexbox lo hace todo"], correcta: 0,
                  explicacion: "Flexbox organiza en una dimensión (una fila o una columna). Grid, en dos: filas y columnas a la vez." }
            ]
        }
    ];

    /* ------------------------------------------------------------------
       Utilidades
       ------------------------------------------------------------------ */
    const $ = (id) => document.getElementById(id);
    const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const mezclar = (a) => {
        const r = [...a];
        for (let i = r.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [r[i], r[j]] = [r[j], r[i]];
        }
        return r;
    };
    const estilar = (el, css) => { for (const [p, v] of Object.entries(css)) el.style.setProperty(p, v); };

    function leerGuardado() {
        try { return JSON.parse(localStorage.getItem(CLAVE_GUARDADO)) || {}; } catch { return {}; }
    }
    function escribirGuardado(datos) {
        try { localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(datos)); } catch { /* sin almacenamiento: no pasa nada */ }
    }

    function mini({ css, cajas, cajasCss, primeroCss }) {
        const d = document.createElement("div");
        d.className = "escenario minimo";
        estilar(d, css);
        for (let i = 0; i < cajas; i++) {
            const c = document.createElement("div");
            c.className = "caja";
            c.style.setProperty("--c", COLORES[i % COLORES.length]);
            c.textContent = i + 1;
            if (cajasCss) estilar(c, cajasCss);
            if (i === 0 && primeroCss) estilar(c, primeroCss);
            d.append(c);
        }
        return d;
    }

    /* ------------------------------------------------------------------
       Estado de la lección en curso
       ------------------------------------------------------------------ */
    let leccion = null;
    let cola = [];            // preguntas pendientes (las falladas vuelven al final)
    let actual = null;        // { q, intento }
    let orden = [];           // orden en que se muestran las opciones (índices originales)
    let seleccion = null;     // índice original de la opción elegida
    let fase = "pregunta";    // "pregunta" o "resultado"
    let hechas = 0;
    let acertadasALaPrimera = 0;

    const pantallas = { lecciones: $("pantalla-lecciones"), pregunta: $("pantalla-pregunta"), fin: $("pantalla-fin") };
    const el = {
        lecciones: $("lecciones"), enunciado: $("enunciado"), medio: $("medio"), opciones: $("opciones"),
        pie: $("pie"), mensaje: $("mensaje"), comprobar: $("comprobar"),
        progreso: $("progreso"), barra: $("progreso-barra")
    };

    function mostrar(nombre) {
        for (const [k, p] of Object.entries(pantallas)) p.hidden = k !== nombre;
        window.scrollTo(0, 0);
    }

    /* ------------------------------------------------------------------
       Lista de lecciones
       ------------------------------------------------------------------ */
    function pintarLecciones() {
        const guardado = leerGuardado();
        el.lecciones.innerHTML = LECCIONES.map((l) => {
            const mejor = guardado[l.id];
            const marca = mejor === undefined
                ? `<span class="mejor nuevo">Nueva</span>`
                : `<span class="mejor" aria-label="Mejor resultado">${mejor} %</span>`;
            return `<button type="button" class="tarjeta-leccion" data-id="${l.id}" data-modo="${l.modo}">
                        <h2>${l.titulo}</h2>
                        <p>${l.descripcion} ${l.preguntas.length} preguntas.</p>
                        ${marca}
                    </button>`;
        }).join("");
        document.body.dataset.modo = "flex";
        mostrar("lecciones");
    }

    /* ------------------------------------------------------------------
       Flujo de preguntas
       ------------------------------------------------------------------ */
    function iniciar(l) {
        leccion = l;
        cola = l.preguntas.map((q) => ({ q, intento: 0 }));
        hechas = 0;
        acertadasALaPrimera = 0;
        document.body.dataset.modo = l.modo;
        actualizarProgreso();
        mostrar("pregunta");
        siguiente();
    }

    function actualizarProgreso() {
        const pct = Math.round((hechas / leccion.preguntas.length) * 100);
        el.barra.style.width = pct + "%";
        el.progreso.setAttribute("aria-valuenow", String(pct));
    }

    function siguiente() {
        if (!cola.length) return terminar();
        actual = cola[0];
        seleccion = null;
        fase = "pregunta";
        dibujarPregunta(actual.q);
        el.pie.className = "pie";
        el.mensaje.innerHTML = "";
        el.comprobar.textContent = "Comprobar";
        el.comprobar.disabled = true;
        el.enunciado.focus();
    }

    function dibujarPregunta(q) {
        el.enunciado.textContent = q.enunciado;
        el.medio.innerHTML = "";
        el.opciones.innerHTML = "";
        el.opciones.className = "";

        if (q.vista) el.medio.append(mini(q.vista));
        if (q.codigo) {
            const pre = document.createElement("pre");
            pre.className = "codigo-mini";
            const html = esc(q.codigo).replace("___", `<span class="hueco" id="hueco">&nbsp;</span>`);
            pre.innerHTML = `<code>${html}</code>`;
            el.medio.append(pre);
        }

        orden = mezclar(q.opciones.map((_, i) => i));
        el.opciones.className = q.tipo === "imagen" ? "opciones-imagen" : q.tipo === "hueco" ? "opciones-chips" : "opciones-texto";

        orden.forEach((indice, posicion) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "respuesta";
            b.dataset.i = indice;
            b.setAttribute("aria-pressed", "false");
            if (q.tipo === "imagen") {
                b.classList.add("imagen");
                b.setAttribute("aria-label", `Dibujo ${posicion + 1}`);
                b.append(mini({ css: { ...q.base, ...q.opciones[indice] }, cajas: q.cajas }));
            } else {
                if (q.tipo === "hueco" || q.codigoOpciones) b.classList.add("codigo");
                b.textContent = q.opciones[indice];
            }
            el.opciones.append(b);
        });
    }

    function elegir(boton) {
        if (fase !== "pregunta") return;
        seleccion = Number(boton.dataset.i);
        el.opciones.querySelectorAll(".respuesta").forEach((b) => {
            b.setAttribute("aria-pressed", String(b === boton));
        });
        const hueco = $("hueco");
        if (hueco) hueco.textContent = actual.q.opciones[seleccion];
        el.comprobar.disabled = false;
    }

    const FRASES_OK = ["¡Correcto!", "¡Muy bien!", "¡Así se hace!", "¡Perfecto!"];

    function comprobar() {
        const q = actual.q;
        const acierto = seleccion === q.correcta;

        el.opciones.querySelectorAll(".respuesta").forEach((b) => {
            const i = Number(b.dataset.i);
            b.disabled = true;
            if (i === q.correcta) b.classList.add("correcta");
            else if (i === seleccion) b.classList.add("incorrecta");
        });

        cola.shift();
        if (acierto) {
            if (actual.intento === 0) acertadasALaPrimera++;
            hechas++;
            actualizarProgreso();
            el.pie.className = "pie ok";
            el.mensaje.innerHTML = `<strong>${FRASES_OK[Math.floor(Math.random() * FRASES_OK.length)]}</strong><span>${esc(q.explicacion)}</span>`;
        } else {
            actual.intento++;
            cola.push(actual);
            const correcta = q.tipo === "imagen" ? "el dibujo marcado en verde" : q.opciones[q.correcta];
            el.pie.className = "pie mal";
            el.mensaje.innerHTML = `<strong>Casi</strong><span>La respuesta era <b>${esc(correcta)}</b>. ${esc(q.explicacion)} Volverá a salir al final.</span>`;
        }

        fase = "resultado";
        el.comprobar.textContent = "Continuar";
        el.comprobar.disabled = false;
        el.comprobar.focus();
    }

    function terminar() {
        const total = leccion.preguntas.length;
        const pct = Math.round((acertadasALaPrimera / total) * 100);

        const guardado = leerGuardado();
        if (guardado[leccion.id] === undefined || pct > guardado[leccion.id]) {
            guardado[leccion.id] = pct;
            escribirGuardado(guardado);
        }

        $("fin-titulo").textContent = pct >= 90 ? "¡Lección perfecta!" : pct >= 60 ? "¡Lección completada!" : "Lección completada: repásala";
        $("fin-nota").textContent = pct + " %";
        $("fin-detalle").textContent = `Has acertado ${acertadasALaPrimera} de ${total} preguntas a la primera.` +
            (pct < 100 ? " Repítela para mejorar tu resultado." : "");
        mostrar("fin");
        $("fin-titulo").focus();
    }

    /* ------------------------------------------------------------------
       Eventos
       ------------------------------------------------------------------ */
    el.lecciones.addEventListener("click", (e) => {
        const b = e.target.closest(".tarjeta-leccion");
        if (b) iniciar(LECCIONES.find((l) => l.id === b.dataset.id));
    });

    el.opciones.addEventListener("click", (e) => {
        const b = e.target.closest(".respuesta");
        if (b) elegir(b);
    });

    el.comprobar.addEventListener("click", () => (fase === "pregunta" ? comprobar() : siguiente()));
    $("salir").addEventListener("click", pintarLecciones);
    $("volver").addEventListener("click", pintarLecciones);
    $("repetir").addEventListener("click", () => iniciar(leccion));

    pintarLecciones();
})();
