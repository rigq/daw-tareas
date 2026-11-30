(() => {
    "use strict";

    const COLORES = ["#ff7a59", "#ffc233", "#33c9a0", "#4cb0ff", "#a78bfa", "#ff8fb1", "#7bd957", "#ff9f43"];
    const MIN_CAJAS = 1;
    const MAX_CAJAS = 8;

    /* ------------------------------------------------------------------
       Configuración de cada modo. Todo sale de aquí: los controles, el
       CSS que se aplica, el código que se muestra y los retos.
       ------------------------------------------------------------------ */
    const MODOS = {
        flex: {
            selector: ".contenedor",
            defecto: { direction: "row", justify: "flex-start", align: "stretch", wrap: "nowrap", gap: 12, count: 5, crecen: false },
            grupos: [
                { clave: "direction", prop: "flex-direction", ayuda: "Hacia dónde se colocan las cajas.",
                  opciones: ["row", "row-reverse", "column", "column-reverse"] },
                { clave: "justify", prop: "justify-content", ayuda: "Reparte las cajas a lo largo del eje principal.",
                  opciones: ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"] },
                { clave: "align", prop: "align-items", ayuda: "Coloca las cajas en el eje cruzado.",
                  opciones: ["stretch", "flex-start", "center", "flex-end"] },
                { clave: "wrap", prop: "flex-wrap", ayuda: "¿Pueden saltar a otra línea cuando no caben?",
                  opciones: ["nowrap", "wrap"] }
            ],
            extra: { clave: "crecen", texto: "Que las cajas ocupen el espacio sobrante",
                     regla: { selector: ".caja", prop: "flex", valor: "1" } },
            estilos: (s) => ({
                "display": "flex",
                "flex-direction": s.direction,
                "justify-content": s.justify,
                "align-items": s.align,
                "flex-wrap": s.wrap,
                "gap": s.gap + "px"
            }),
            nota: (s, c) => {
                const h = s.direction.startsWith("row");
                return `Eje principal: ${h ? "horizontal" : "vertical"}. Por eso justify-content mueve las cajas en ${h ? "horizontal" : "vertical"} y align-items en ${h ? "vertical" : "horizontal"}.`;
            },
            retos: [
                { titulo: "Centrado perfecto", count: 3, meta: { justify: "center", align: "center" },
                  texto: "Deja las cajas en el centro del contenedor, tanto en horizontal como en vertical." },
                { titulo: "Extremos", count: 3, meta: { justify: "space-between", align: "center" },
                  texto: "Separa las cajas todo lo posible: la primera pegada a un lado, la última al otro, y todas a media altura." },
                { titulo: "Pila a la derecha", count: 3, meta: { direction: "column", align: "flex-end" },
                  texto: "Apila las cajas en una columna pegada al lado derecho." },
                { titulo: "Salto de línea", count: 8, meta: { wrap: "wrap", gap: 32 },
                  texto: "Con 8 cajas y 32px de separación, haz que las que no caben pasen a la línea de abajo." }
            ]
        },

        grid: {
            selector: ".contenedor",
            defecto: { cols: "repeat(3, 1fr)", justifyItems: "stretch", alignItems: "stretch", gap: 12, count: 6, destaca: false },
            grupos: [
                { clave: "cols", prop: "grid-template-columns", ayuda: "Cuántas columnas hay y cuánto mide cada una (fr = parte del espacio libre).",
                  opciones: ["repeat(2, 1fr)", "repeat(3, 1fr)", "repeat(4, 1fr)", "1fr 2fr", "100px 1fr", "repeat(auto-fit, minmax(90px, 1fr))"] },
                { clave: "justifyItems", prop: "justify-items", ayuda: "Coloca cada caja dentro de su celda, en horizontal.",
                  opciones: ["stretch", "start", "center", "end"] },
                { clave: "alignItems", prop: "align-items", ayuda: "Coloca cada caja dentro de su celda, en vertical.",
                  opciones: ["stretch", "start", "center", "end"] }
            ],
            extra: { clave: "destaca", texto: "Que la caja 1 ocupe 2 columnas",
                     regla: { selector: ".caja:first-child", prop: "grid-column", valor: "span 2" } },
            estilos: (s) => ({
                "display": "grid",
                "grid-template-columns": s.cols,
                "grid-auto-rows": "minmax(64px, auto)",
                "justify-items": s.justifyItems,
                "align-items": s.alignItems,
                "gap": s.gap + "px"
            }),
            nota: (s, c) => {
                const cs = getComputedStyle(c);
                const columnas = cs.gridTemplateColumns.split(" ").length;
                const filas = cs.gridTemplateRows.split(" ").length;
                return `Resultado: ${columnas} columnas y ${filas} ${filas === 1 ? "fila" : "filas"}. Las filas se crean solas según las cajas que haya.`;
            },
            retos: [
                { titulo: "Cuatro columnas", count: 8, meta: { cols: "repeat(4, 1fr)" },
                  texto: "Reparte las 8 cajas en 4 columnas del mismo ancho." },
                { titulo: "Barra lateral", count: 4, meta: { cols: "1fr 2fr" },
                  texto: "Haz que la segunda columna sea el doble de ancha que la primera." },
                { titulo: "Caja destacada", count: 5, meta: { destaca: true },
                  texto: "Haz que la primera caja ocupe dos columnas." },
                { titulo: "Todo centrado", count: 6, meta: { justifyItems: "center", alignItems: "center" },
                  texto: "Deja cada caja en el centro de su celda, en horizontal y en vertical." }
            ]
        }
    };

    /* ------------------------------------------------------------------
       Estado
       ------------------------------------------------------------------ */
    const estado = { flex: { ...MODOS.flex.defecto }, grid: { ...MODOS.grid.defecto } };
    const retoActivo = { flex: null, grid: null };
    const resueltos = { flex: new Set(), grid: new Set() };
    let modo = "flex";

    const $ = (id) => document.getElementById(id);
    const el = {
        controles: $("controles"), escenario: $("escenario"), nota: $("nota"), codigo: $("codigo"),
        copiar: $("copiar"), chips: $("chips"), retoVacio: $("reto-vacio"), reto: $("reto"),
        retoTitulo: $("reto-titulo"), retoDescripcion: $("reto-descripcion"),
        comprobar: $("comprobar"), resultado: $("resultado"), objetivo: $("objetivo")
    };
    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

    /* ------------------------------------------------------------------
       Pintar cajas
       ------------------------------------------------------------------ */
    function pintar(contenedor, m, s, nombreModo) {
        while (contenedor.children.length < s.count) {
            const i = contenedor.children.length;
            const caja = document.createElement("div");
            caja.className = "caja";
            caja.style.setProperty("--c", COLORES[i % COLORES.length]);
            caja.textContent = i + 1;
            contenedor.append(caja);
        }
        while (contenedor.children.length > s.count) contenedor.lastElementChild.remove();

        contenedor.dataset.modo = nombreModo;
        contenedor.removeAttribute("style");
        for (const [prop, valor] of Object.entries(m.estilos(s))) contenedor.style.setProperty(prop, valor);
        contenedor.classList.toggle("extra-activo", Boolean(s[m.extra.clave]));
    }

    // Las cajas se deslizan hasta su nueva posición (técnica FLIP).
    function animar(posicionesAntes) {
        if (reducirMovimiento.matches) return;
        [...el.escenario.children].forEach((caja, i) => {
            const antes = posicionesAntes[i];
            if (!antes) return;
            const ahora = caja.getBoundingClientRect();
            const dx = antes.left - ahora.left;
            const dy = antes.top - ahora.top;
            if (!dx && !dy) return;
            caja.animate(
                [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }],
                { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" }
            );
        });
    }

    /* ------------------------------------------------------------------
       Controles
       ------------------------------------------------------------------ */
    function construirControles() {
        const m = MODOS[modo];
        const grupos = m.grupos.map((g) => `
            <fieldset class="grupo">
                <legend>${g.prop}</legend>
                <p class="ayuda">${g.ayuda}</p>
                <div class="opciones">
                    ${g.opciones.map((o) => `<button type="button" class="opcion" data-clave="${g.clave}" data-valor="${o}" aria-pressed="false">${o}</button>`).join("")}
                </div>
            </fieldset>`).join("");

        el.controles.innerHTML = `
            ${grupos}
            <fieldset class="grupo">
                <legend>gap</legend>
                <p class="ayuda">El espacio entre las cajas.</p>
                <label class="rango">
                    <input type="range" id="gap" min="0" max="40" step="2" aria-label="Separación entre cajas (gap)">
                    <output id="gap-valor"></output>
                </label>
            </fieldset>
            <fieldset class="grupo">
                <legend>Número de cajas</legend>
                <div class="contador">
                    <button type="button" data-accion="menos" aria-label="Quitar una caja">−</button>
                    <output id="cuenta" aria-live="polite"></output>
                    <button type="button" data-accion="mas" aria-label="Añadir una caja">+</button>
                </div>
            </fieldset>
            <label class="extra">
                <input type="checkbox" id="extra">
                <span>${m.extra.texto}</span>
            </label>
            <button type="button" class="boton secundario" data-accion="reiniciar">Restablecer</button>`;
    }

    function sincronizar() {
        const m = MODOS[modo], s = estado[modo];
        el.controles.querySelectorAll(".opcion").forEach((b) => {
            b.setAttribute("aria-pressed", String(String(s[b.dataset.clave]) === b.dataset.valor));
        });
        $("gap").value = s.gap;
        $("gap-valor").textContent = s.gap + "px";
        $("cuenta").textContent = s.count;
        $("extra").checked = Boolean(s[m.extra.clave]);
        el.controles.querySelector('[data-accion="menos"]').disabled = s.count <= MIN_CAJAS;
        el.controles.querySelector('[data-accion="mas"]').disabled = s.count >= MAX_CAJAS;
    }

    /* ------------------------------------------------------------------
       Código y nota
       ------------------------------------------------------------------ */
    function mostrarCodigo() {
        const m = MODOS[modo], s = estado[modo];
        const lineas = Object.entries(m.estilos(s))
            .map(([p, v]) => `  <span class="p">${p}</span>: <span class="v">${v}</span>;`)
            .join("\n");
        let html = `<span class="s">${m.selector}</span> {\n${lineas}\n}`;
        if (s[m.extra.clave]) {
            const r = m.extra.regla;
            html += `\n\n<span class="s">${r.selector}</span> {\n  <span class="p">${r.prop}</span>: <span class="v">${r.valor}</span>;\n}`;
        }
        el.codigo.innerHTML = html;
    }

    /* ------------------------------------------------------------------
       Retos
       ------------------------------------------------------------------ */
    function construirChips() {
        el.chips.innerHTML = MODOS[modo].retos.map((r, i) => `
            <button type="button" class="chip${resueltos[modo].has(i) ? " resuelto" : ""}"
                    data-reto="${i}" aria-pressed="${retoActivo[modo] === i}">${r.titulo}</button>`).join("");
    }

    function mostrarReto() {
        const i = retoActivo[modo];
        const hay = i !== null;
        el.reto.hidden = !hay;
        el.retoVacio.hidden = hay;
        el.resultado.textContent = "";
        el.resultado.className = "resultado";
        if (!hay) return;

        const m = MODOS[modo], r = m.retos[i];
        el.retoTitulo.textContent = r.titulo;
        el.retoDescripcion.textContent = r.texto;
        pintar(el.objetivo, m, { ...m.defecto, ...r.meta, count: r.count }, modo);
    }

    function elegirReto(i) {
        const m = MODOS[modo];
        retoActivo[modo] = i;
        estado[modo] = { ...m.defecto, count: m.retos[i].count };
        construirChips();
        mostrarReto();
        render();
    }

    function comprobar() {
        const m = MODOS[modo], s = estado[modo], i = retoActivo[modo];
        const meta = m.retos[i].meta;
        const fallos = Object.keys(meta).filter((k) => s[k] !== meta[k]);

        if (!fallos.length) {
            resueltos[modo].add(i);
            construirChips();
            el.resultado.textContent = "¡Conseguido! Tus cajas coinciden con el objetivo.";
            el.resultado.className = "resultado ok";
            return;
        }
        const nombres = fallos.map((k) => {
            if (k === m.extra.clave) return m.extra.texto.toLowerCase();
            return k === "gap" ? "gap" : m.grupos.find((g) => g.clave === k).prop;
        });
        el.resultado.textContent = `Todavía no. Revisa: ${nombres.join(", ")}.`;
        el.resultado.className = "resultado mal";
    }

    /* ------------------------------------------------------------------
       Render general
       ------------------------------------------------------------------ */
    function render({ animado = true } = {}) {
        const m = MODOS[modo], s = estado[modo];
        const antes = [...el.escenario.children].map((c) => c.getBoundingClientRect());
        pintar(el.escenario, m, s, modo);
        if (animado) animar(antes);
        sincronizar();
        mostrarCodigo();
        el.nota.textContent = m.nota(s, el.escenario);
    }

    function cambiarModo(nuevo) {
        modo = nuevo;
        document.body.dataset.modo = nuevo;
        document.querySelectorAll(".pestanas button").forEach((b) => {
            b.setAttribute("aria-selected", String(b.dataset.modo === nuevo));
        });
        construirControles();
        construirChips();
        mostrarReto();
        render({ animado: false });
    }

    /* ------------------------------------------------------------------
       Eventos
       ------------------------------------------------------------------ */
    document.querySelector(".pestanas").addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (b && b.dataset.modo !== modo) cambiarModo(b.dataset.modo);
    });

    el.controles.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        const s = estado[modo];
        if (b.classList.contains("opcion")) {
            const original = MODOS[modo].defecto[b.dataset.clave];
            s[b.dataset.clave] = typeof original === "number" ? Number(b.dataset.valor) : b.dataset.valor;
        } else if (b.dataset.accion === "mas") {
            s.count = Math.min(MAX_CAJAS, s.count + 1);
        } else if (b.dataset.accion === "menos") {
            s.count = Math.max(MIN_CAJAS, s.count - 1);
        } else if (b.dataset.accion === "reiniciar") {
            const i = retoActivo[modo];
            estado[modo] = { ...MODOS[modo].defecto, ...(i !== null ? { count: MODOS[modo].retos[i].count } : {}) };
        } else {
            return;
        }
        el.resultado.textContent = "";
        render();
    });

    el.controles.addEventListener("input", (e) => {
        if (e.target.id === "gap") {
            estado[modo].gap = Number(e.target.value);
            el.resultado.textContent = "";
            render({ animado: false });
        }
    });

    el.controles.addEventListener("change", (e) => {
        if (e.target.id === "extra") {
            estado[modo][MODOS[modo].extra.clave] = e.target.checked;
            el.resultado.textContent = "";
            render();
        }
    });

    el.chips.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (b) elegirReto(Number(b.dataset.reto));
    });

    el.comprobar.addEventListener("click", comprobar);

    el.copiar.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(el.codigo.textContent);
            el.copiar.textContent = "Copiado";
        } catch {
            el.copiar.textContent = "Selecciona y copia";
        }
        setTimeout(() => { el.copiar.textContent = "Copiar"; }, 1600);
    });

    // El número de columnas del Grid depende del ancho: se recalcula al cambiar la ventana.
    window.addEventListener("resize", () => {
        el.nota.textContent = MODOS[modo].nota(estado[modo], el.escenario);
    });

    cambiarModo("flex");
})();
