(() => {
    "use strict";

    const COLORES = ["#ff7a59", "#ffc233", "#33c9a0", "#4cb0ff", "#a78bfa", "#ff8fb1", "#7bd957", "#ff9f43"];
    const CLAVE_GUARDADO = "flexgrid-codear";
    const TOLERANCIA = 2; // píxeles de margen al comparar posiciones y tamaños

    /* ------------------------------------------------------------------
       Documento que se carga dentro de cada marco. El HTML y este CSS base
       son fijos: el alumno solo escribe el CSS que va después.
       ------------------------------------------------------------------ */
    const BASE = `
        *{box-sizing:border-box}
        html,body{margin:0}
        body{padding:6px;font:700 13px/1 system-ui,sans-serif;color:#16213e;background-color:#fbfcff;
             background-image:linear-gradient(#d3dcec 1px,transparent 1px),linear-gradient(90deg,#d3dcec 1px,transparent 1px);
             background-size:16px 16px}
        .contenedor{width:320px;padding:8px;border:2px dashed #16213e;background:rgba(255,255,255,.75)}
        .caja{display:grid;place-items:center;border:2px solid #16213e;border-radius:6px;background:var(--c)}`;

    // El objetivo se dibuja como un wireframe: mismas medidas, sin color.
    const WIREFRAME = `.caja{background:#fff;border-style:dashed;color:#5a6684}`;

    /* ------------------------------------------------------------------
       Retos. "extra" es CSS fijo del reto (tamaño de las cajas...).
       "solucion" es la referencia: se dibuja como objetivo y se compara con tu resultado.
       "requiere" son reglas que el contenedor debe cumplir de verdad.
       ------------------------------------------------------------------ */
    const RETOS = [
        {
            id: "fila", tag: "Flexbox", nivel: "Fácil", titulo: "Tres cajas en fila",
            enunciado: "Coloca las 3 cajas en una fila, con 16px de separación entre ellas.",
            cajas: ["1", "2", "3"], alto: 120,
            extra: ".caja{width:64px;height:64px}",
            solucion: ".contenedor {\n  display: flex;\n  gap: 16px;\n}",
            requiere: [{ prop: "display", valor: "flex", texto: "El contenedor usa display: flex" }],
            pistas: ["Convierte el contenedor en flexbox con display: flex.", "Para separar las cajas usa gap: 16px."]
        },
        {
            id: "centrado", tag: "Flexbox", nivel: "Fácil", titulo: "Centrado perfecto",
            enunciado: "Deja la caja justo en el centro del contenedor, en horizontal y en vertical.",
            cajas: ["1"], alto: 230,
            extra: ".contenedor{height:200px}.caja{width:80px;height:80px}",
            solucion: ".contenedor {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}",
            requiere: [{ prop: "display", valor: "flex", texto: "El contenedor usa display: flex" }],
            pistas: ["Empieza con display: flex.", "justify-content mueve las cajas en horizontal (eje principal).", "align-items las mueve en vertical (eje cruzado). Los dos con el valor center."]
        },
        {
            id: "extremos", tag: "Flexbox", nivel: "Fácil", titulo: "Extremos",
            enunciado: "La primera caja pegada a la izquierda, la última a la derecha, y todas a media altura.",
            cajas: ["1", "2", "3"], alto: 150,
            extra: ".contenedor{height:120px}.caja{width:56px;height:56px}",
            solucion: ".contenedor {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}",
            requiere: [{ prop: "display", valor: "flex", texto: "El contenedor usa display: flex" }],
            pistas: ["justify-content reparte las cajas en horizontal.", "space-between pega la primera y la última a los extremos y deja el hueco entre las demás.", "align-items: center las centra en vertical."]
        },
        {
            id: "pila-derecha", tag: "Flexbox", nivel: "Medio", titulo: "Pila a la derecha",
            enunciado: "Apila las cajas en una columna, separadas 10px y pegadas al lado derecho.",
            cajas: ["1", "2", "3"], alto: 250,
            extra: ".contenedor{height:220px}.caja{width:70px;height:40px}",
            solucion: ".contenedor {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 10px;\n}",
            requiere: [
                { prop: "display", valor: "flex", texto: "El contenedor usa display: flex" },
                { prop: "flex-direction", valor: "column", texto: "Las cajas van en columna (flex-direction: column)" }
            ],
            pistas: ["flex-direction: column apila las cajas de arriba abajo.", "Con column, el eje principal es el vertical, así que el horizontal es el cruzado.", "Lo que mueve las cajas en el eje cruzado es align-items: flex-end."]
        },
        {
            id: "salto", tag: "Flexbox", nivel: "Medio", titulo: "Salto de línea",
            enunciado: "Son 6 cajas de 90px en un contenedor de 320px. Haz que las que no caben pasen a la línea de abajo, con 12px de separación.",
            cajas: ["1", "2", "3", "4", "5", "6"], alto: 190,
            extra: ".caja{width:90px;height:50px}",
            solucion: ".contenedor {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}",
            requiere: [
                { prop: "display", valor: "flex", texto: "El contenedor usa display: flex" },
                { prop: "flex-wrap", valor: "wrap", texto: "Las cajas saltan de línea (flex-wrap: wrap)" }
            ],
            pistas: ["Por defecto flexbox mete todo en una línea (nowrap).", "flex-wrap: wrap permite que las cajas pasen a la línea siguiente.", "Añade gap: 12px para separarlas."]
        },
        {
            id: "tarjeta", tag: "Flexbox", nivel: "Medio", titulo: "Foto y texto",
            enunciado: "Una tarjeta con una foto de 80px y un texto. El texto debe ocupar todo el ancho que sobra. Deja 12px entre los dos.",
            cajas: ["Foto", "Texto"], alto: 130,
            extra: ".caja{height:80px}.caja:first-child{width:80px}",
            solucion: ".contenedor {\n  display: flex;\n  gap: 12px;\n}\n\n.caja:last-child {\n  flex: 1;\n}",
            requiere: [{ prop: "display", valor: "flex", texto: "El contenedor usa display: flex" }],
            pistas: ["Primero display: flex y gap: 12px.", "flex: 1 hace que una caja se estire y ocupe el espacio que sobra.", "Aplícalo solo a la segunda caja con .caja:last-child { … }"]
        },
        {
            id: "tres-columnas", tag: "Grid", nivel: "Fácil", titulo: "Tres columnas iguales",
            enunciado: "Reparte las 6 cajas en 3 columnas del mismo ancho, con 10px de separación entre filas y columnas.",
            cajas: ["1", "2", "3", "4", "5", "6"], alto: 160,
            extra: ".caja{height:50px}",
            solucion: ".contenedor {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n}",
            requiere: [{ prop: "display", valor: "grid", texto: "El contenedor usa display: grid" }],
            pistas: ["Activa la cuadrícula con display: grid.", "grid-template-columns define las columnas. repeat(3, 1fr) son 3 iguales.", "gap: 10px separa filas y columnas a la vez."]
        },
        {
            id: "barra-lateral", tag: "Grid", nivel: "Fácil", titulo: "Barra lateral",
            enunciado: "Dos columnas: la segunda el doble de ancha que la primera. Separación de 10px.",
            cajas: ["Menú", "Contenido", "Anuncio", "Pie"], alto: 160,
            extra: ".caja{height:56px}",
            solucion: ".contenedor {\n  display: grid;\n  grid-template-columns: 1fr 2fr;\n  gap: 10px;\n}",
            requiere: [{ prop: "display", valor: "grid", texto: "El contenedor usa display: grid" }],
            pistas: ["display: grid y gap: 10px.", "1fr es una parte del espacio libre. Si la segunda columna es el doble, ¿qué escribirías?", "grid-template-columns: 1fr 2fr;"]
        },
        {
            id: "destacada", tag: "Grid", nivel: "Medio", titulo: "Caja destacada",
            enunciado: "3 columnas iguales con 8px de separación, y la caja 1 ocupando dos columnas.",
            cajas: ["1", "2", "3", "4", "5"], alto: 160,
            extra: ".caja{height:50px}",
            solucion: ".contenedor {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n}\n\n.caja:first-child {\n  grid-column: span 2;\n}",
            requiere: [{ prop: "display", valor: "grid", texto: "El contenedor usa display: grid" }],
            pistas: ["Empieza con la cuadrícula de 3 columnas iguales y gap: 8px.", "grid-column: span 2 hace que una caja ocupe 2 columnas.", "Aplícalo solo a la primera: .caja:first-child { … }"]
        },
        {
            id: "celdas", tag: "Grid", nivel: "Medio", titulo: "Cada una en su celda",
            enunciado: "Dos columnas iguales, filas de 80px de alto y cada caja centrada dentro de su celda.",
            cajas: ["1", "2", "3", "4"], alto: 210,
            extra: ".caja{width:50px;height:50px}",
            solucion: ".contenedor {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  grid-auto-rows: 80px;\n  justify-items: center;\n  align-items: center;\n}",
            requiere: [{ prop: "display", valor: "grid", texto: "El contenedor usa display: grid" }],
            pistas: ["Dos columnas iguales: grid-template-columns: repeat(2, 1fr).", "grid-auto-rows fija la altura de las filas que se crean solas.", "justify-items centra la caja en su celda en horizontal y align-items, en vertical."]
        }
    ];

    /* ------------------------------------------------------------------
       Utilidades
       ------------------------------------------------------------------ */
    const $ = (id) => document.getElementById(id);
    const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    function leerGuardado() {
        try { return JSON.parse(localStorage.getItem(CLAVE_GUARDADO)) || {}; } catch { return {}; }
    }
    function escribirGuardado() {
        try { localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(guardado)); } catch { /* sin almacenamiento */ }
    }

    const guardado = leerGuardado(); // { idReto: { codigo, resuelto } }
    const empezar = ".contenedor {\n  \n}";

    function htmlDeCajas(reto) {
        return reto.cajas
            .map((t, i) => `<div class="caja" style="--c:${COLORES[i % COLORES.length]}">${esc(t)}</div>`)
            .join("");
    }

    function documento(reto, css, wireframe) {
        return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE}${reto.extra}${wireframe ? WIREFRAME : ""}</style>` +
               `<style id="u">${css}</style></head><body><div class="contenedor">${htmlDeCajas(reto)}</div></body></html>`;
    }

    function cargar(marco, html) {
        return new Promise((resolver) => {
            marco.addEventListener("load", resolver, { once: true });
            marco.srcdoc = html;
        });
    }

    /* ------------------------------------------------------------------
       Avisos de CSS: propiedades o valores que el navegador no entiende
       ------------------------------------------------------------------ */
    function avisosDeCss(css) {
        const limpio = css.replace(/\/\*[\s\S]*?\*\//g, "");
        const avisos = [];
        const abre = (limpio.match(/{/g) || []).length;
        const cierra = (limpio.match(/}/g) || []).length;
        if (abre !== cierra) avisos.push("Hay llaves { } sin cerrar.");

        const bloque = /([^{}]+)\{([^{}]*)\}/g;
        let m;
        while ((m = bloque.exec(limpio))) {
            for (const decl of m[2].split(";")) {
                const texto = decl.trim();
                if (!texto) continue;
                const i = texto.indexOf(":");
                if (i < 0) { avisos.push(`Falta ":" en «${texto}».`); continue; }
                const prop = texto.slice(0, i).trim();
                const valor = texto.slice(i + 1).trim();
                if (!CSS.supports(prop, valor)) avisos.push(`«${prop}: ${valor}» no es válido: revisa el nombre o el valor.`);
            }
        }
        return avisos;
    }

    /* ------------------------------------------------------------------
       Pruebas: se compara tu resultado con el objetivo
       ------------------------------------------------------------------ */
    function medir(doc) {
        const cont = doc.querySelector(".contenedor");
        const o = cont.getBoundingClientRect();
        return [...cont.querySelectorAll(".caja")].map((c) => {
            const r = c.getBoundingClientRect();
            return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
        });
    }

    function describirDiferencia(i, reto, tuya, esperada) {
        const partes = [];
        const dx = Math.round(tuya.x - esperada.x);
        const dy = Math.round(tuya.y - esperada.y);
        const movimientos = [];
        if (Math.abs(dx) > TOLERANCIA) movimientos.push(`${Math.abs(dx)}px más a la ${dx < 0 ? "izquierda" : "derecha"}`);
        if (Math.abs(dy) > TOLERANCIA) movimientos.push(`${Math.abs(dy)}px más ${dy < 0 ? "arriba" : "abajo"}`);
        if (movimientos.length) partes.push(`está ${movimientos.join(" y ")} de lo debido`);
        if (Math.abs(tuya.w - esperada.w) > TOLERANCIA || Math.abs(tuya.h - esperada.h) > TOLERANCIA) {
            partes.push(`mide ${Math.round(tuya.w)}×${Math.round(tuya.h)} y debería medir ${Math.round(esperada.w)}×${Math.round(esperada.h)}`);
        }
        return `Caja ${i + 1} («${reto.cajas[i]}»): ${partes.join(" y ")}.`;
    }

    function ejecutarPruebas(reto, docTuyo, docObjetivo) {
        const lineas = [];
        const contTuyo = docTuyo.querySelector(".contenedor");
        const estilo = docTuyo.defaultView.getComputedStyle(contTuyo);

        for (const r of reto.requiere) {
            lineas.push({ ok: estilo.getPropertyValue(r.prop) === r.valor, texto: r.texto });
        }

        const tuyas = medir(docTuyo);
        const esperadas = medir(docObjetivo);
        esperadas.forEach((e, i) => {
            const t = tuyas[i];
            const ok = Math.abs(t.x - e.x) <= TOLERANCIA && Math.abs(t.y - e.y) <= TOLERANCIA &&
                       Math.abs(t.w - e.w) <= TOLERANCIA && Math.abs(t.h - e.h) <= TOLERANCIA;
            lineas.push({
                ok,
                texto: ok ? `Caja ${i + 1} («${reto.cajas[i]}») está en su sitio.` : describirDiferencia(i, reto, t, e)
            });
        });
        return lineas;
    }

    /* ------------------------------------------------------------------
       Estado de la pantalla
       ------------------------------------------------------------------ */
    let reto = null;
    let pistasMostradas = 0;
    let temporizador = null;
    let cargado = false;

    const el = {
        pantallaLista: $("pantalla-lista"), pantallaReto: $("pantalla-reto"), lista: $("lista-retos"),
        titulo: $("reto-titulo"), enunciado: $("reto-enunciado"), html: $("reto-html"),
        marcoObjetivo: $("marco-objetivo"), marcoTuyo: $("marco-tuyo"),
        codigo: $("codigo"), pista: $("pista"), pistas: $("pistas"), solucion: $("solucion"),
        resumen: $("resumen"), lineas: $("lineas"), aviso: $("aviso-resuelto"), siguiente: $("siguiente")
    };

    function pintarLista() {
        el.lista.innerHTML = RETOS.map((r) => {
            const hecho = guardado[r.id]?.resuelto;
            return `<button type="button" class="tarjeta-reto" data-id="${r.id}" data-modo="${r.tag.toLowerCase()}">
                        <h2>${r.titulo}</h2>
                        <p class="meta"><span>${r.tag} · ${r.nivel}</span>${hecho ? '<span class="hecho">✓ Resuelto</span>' : ""}</p>
                    </button>`;
        }).join("");
        document.body.dataset.modo = "flex";
        el.pantallaLista.hidden = false;
        el.pantallaReto.hidden = true;
    }

    async function abrir(id) {
        reto = RETOS.find((r) => r.id === id);
        pistasMostradas = 0;
        cargado = false;
        document.body.dataset.modo = reto.tag.toLowerCase();

        el.pantallaLista.hidden = true;
        el.pantallaReto.hidden = false;
        el.titulo.textContent = reto.titulo;
        el.enunciado.textContent = reto.enunciado;
        el.html.textContent = `<div class="contenedor">\n` + reto.cajas.map((t) => `  <div class="caja">${t}</div>`).join("\n") + `\n</div>`;
        el.solucion.textContent = reto.solucion;
        el.pistas.innerHTML = "";
        el.pista.disabled = false;
        el.pista.textContent = `Pista (0/${reto.pistas.length})`;
        el.aviso.hidden = true;
        el.resumen.textContent = "Cargando…";
        el.resumen.className = "consola-resumen";
        el.lineas.innerHTML = "";
        el.marcoObjetivo.style.height = reto.alto + "px";
        el.marcoTuyo.style.height = reto.alto + "px";
        window.scrollTo(0, 0);

        el.codigo.value = guardado[reto.id]?.codigo ?? empezar;

        await Promise.all([
            cargar(el.marcoObjetivo, documento(reto, reto.solucion, true)),
            cargar(el.marcoTuyo, documento(reto, "", false))
        ]);
        cargado = true;
        actualizar();

        el.titulo.focus();
    }

    function actualizar() {
        if (!cargado) return;
        const docTuyo = el.marcoTuyo.contentDocument;
        docTuyo.getElementById("u").textContent = el.codigo.value;

        const lineas = ejecutarPruebas(reto, docTuyo, el.marcoObjetivo.contentDocument);
        const avisos = avisosDeCss(el.codigo.value);
        const pasadas = lineas.filter((l) => l.ok).length;
        const resuelto = pasadas === lineas.length;

        el.resumen.textContent = resuelto
            ? `Todas las pruebas superadas (${pasadas}/${lineas.length})`
            : `${pasadas}/${lineas.length} pruebas superadas`;
        el.resumen.className = "consola-resumen" + (resuelto ? " ok" : "");

        el.lineas.innerHTML =
            avisos.map((a) => `<li class="aviso">${esc(a)}</li>`).join("") +
            lineas.map((l) => `<li class="${l.ok ? "ok" : "mal"}">${esc(l.texto)}</li>`).join("");

        const habiaResuelto = Boolean(guardado[reto.id]?.resuelto);
        guardado[reto.id] = { codigo: el.codigo.value, resuelto: habiaResuelto || resuelto };
        escribirGuardado();
        el.aviso.hidden = !resuelto;

        const i = RETOS.indexOf(reto);
        el.siguiente.hidden = i === RETOS.length - 1;
    }

    /* ------------------------------------------------------------------
       Eventos
       ------------------------------------------------------------------ */
    el.lista.addEventListener("click", (e) => {
        const b = e.target.closest(".tarjeta-reto");
        if (b) abrir(b.dataset.id);
    });

    $("volver").addEventListener("click", pintarLista);

    el.siguiente.addEventListener("click", () => abrir(RETOS[RETOS.indexOf(reto) + 1].id));

    el.codigo.addEventListener("input", () => {
        clearTimeout(temporizador);
        temporizador = setTimeout(actualizar, 120);
    });

    // Tab escribe dos espacios; Esc libera el teclado para poder salir del editor.
    let liberarTab = false;
    el.codigo.addEventListener("keydown", (e) => {
        if (e.key === "Escape") { liberarTab = true; return; }
        if (e.key === "Tab" && !liberarTab && !e.shiftKey) {
            e.preventDefault();
            const { selectionStart: a, selectionEnd: b, value } = el.codigo;
            el.codigo.value = value.slice(0, a) + "  " + value.slice(b);
            el.codigo.selectionStart = el.codigo.selectionEnd = a + 2;
            el.codigo.dispatchEvent(new Event("input"));
            return;
        }
        liberarTab = false;
    });

    el.pista.addEventListener("click", () => {
        if (pistasMostradas >= reto.pistas.length) return;
        const li = document.createElement("li");
        li.textContent = reto.pistas[pistasMostradas++];
        el.pistas.append(li);
        el.pista.textContent = `Pista (${pistasMostradas}/${reto.pistas.length})`;
        el.pista.disabled = pistasMostradas >= reto.pistas.length;
    });

    $("restablecer").addEventListener("click", () => {
        el.codigo.value = empezar;
        actualizar();
        el.codigo.focus();
        el.codigo.selectionStart = el.codigo.selectionEnd = empezar.indexOf("\n  ") + 3;
    });

    pintarLista();
})();
