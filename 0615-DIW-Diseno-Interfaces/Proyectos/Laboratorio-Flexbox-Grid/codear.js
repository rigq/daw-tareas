(() => {
    "use strict";

    const CLAVE_GUARDADO = "flexgrid-codear";
    const TOLERANCIA = 2; // píxeles de margen al comparar posiciones y tamaños
    const CSS_VACIO = ".contenedor {\n  \n}";

    /* ------------------------------------------------------------------
       Documento que se carga dentro de cada marco. Este CSS base es fijo:
       el alumno escribe el HTML y el CSS que van después.
       ------------------------------------------------------------------ */
    const BASE = `
        *{box-sizing:border-box}
        html,body{margin:0}
        body{padding:6px;font:700 13px/1 system-ui,sans-serif;color:#16213e;background-color:#fbfcff;
             background-image:linear-gradient(#d3dcec 1px,transparent 1px),linear-gradient(90deg,#d3dcec 1px,transparent 1px);
             background-size:16px 16px}
        .contenedor{width:320px;padding:8px;border:2px dashed #16213e;background:rgba(255,255,255,.75)}
        .caja{display:grid;place-items:center;border:2px solid #16213e;border-radius:6px;background:var(--c,#ffc233)}
        .caja:nth-child(8n+1){--c:#ff7a59}.caja:nth-child(8n+2){--c:#ffc233}.caja:nth-child(8n+3){--c:#33c9a0}
        .caja:nth-child(8n+4){--c:#4cb0ff}.caja:nth-child(8n+5){--c:#a78bfa}.caja:nth-child(8n+6){--c:#ff8fb1}
        .caja:nth-child(8n+7){--c:#7bd957}.caja:nth-child(8n){--c:#ff9f43}`;

    // El objetivo se dibuja como un wireframe: mismas medidas, sin color.
    const WIREFRAME = `.caja{background:#fff;border-style:dashed;color:#5a6684}`;

    /* ------------------------------------------------------------------
       Retos.
       - cajas: los textos de las cajas; define el HTML que se espera.
       - extra: CSS fijo del reto (tamaño de las cajas...).
       - solucion: CSS de referencia. Se dibuja como objetivo y se compara con tu resultado.
       - htmlInicial / cssInicial: lo que aparece en cada editor al empezar.
         Si no se indican, el HTML viene completo y el CSS vacío.
       - requiere: reglas que el contenedor debe cumplir de verdad.
       - trabajo: qué tienes que escribir (solo informativo).
       ------------------------------------------------------------------ */
    const FLEX_REQ = [{ prop: "display", valor: "flex", texto: "El contenedor usa display: flex" }];
    const GRID_REQ = [{ prop: "display", valor: "grid", texto: "El contenedor usa display: grid" }];
    const CONTENEDOR_VACIO = `<div class="contenedor">\n  \n</div>`;

    const RETOS = [
        {
            id: "monta", tag: "Flexbox", nivel: "Fácil", trabajo: "HTML", titulo: "Monta las cajas",
            enunciado: "El CSS ya está escrito. Escribe el HTML: dentro del contenedor van 4 cajas (class=\"caja\") con los números 1, 2, 3 y 4.",
            cajas: ["1", "2", "3", "4"], alto: 120,
            extra: ".caja{width:56px;height:56px}",
            solucion: ".contenedor {\n  display: flex;\n  gap: 10px;\n}",
            cssInicial: ".contenedor {\n  display: flex;\n  gap: 10px;\n}",
            htmlInicial: CONTENEDOR_VACIO,
            requiere: [],
            pistas: ["Cada caja es un <div class=\"caja\"> con su número escrito dentro.", "Escribe las 4 cajas una debajo de otra, dentro del <div class=\"contenedor\">.", "<div class=\"caja\">1</div>"]
        },
        {
            id: "fila", tag: "Flexbox", nivel: "Fácil", trabajo: "HTML + CSS", titulo: "Tres cajas en fila",
            enunciado: "Coloca las 3 cajas en una fila, con 16px de separación entre ellas.",
            cajas: ["1", "2", "3"], alto: 120,
            extra: ".caja{width:64px;height:64px}",
            solucion: ".contenedor {\n  display: flex;\n  gap: 16px;\n}",
            requiere: FLEX_REQ,
            pistas: ["Convierte el contenedor en flexbox con display: flex.", "Para separar las cajas usa gap: 16px."]
        },
        {
            id: "centrado", tag: "Flexbox", nivel: "Fácil", trabajo: "HTML + CSS", titulo: "Centrado perfecto",
            enunciado: "Deja la caja justo en el centro del contenedor, en horizontal y en vertical.",
            cajas: ["1"], alto: 230,
            extra: ".contenedor{height:200px}.caja{width:80px;height:80px}",
            solucion: ".contenedor {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}",
            requiere: FLEX_REQ,
            pistas: ["Empieza con display: flex.", "justify-content mueve las cajas en horizontal (eje principal).", "align-items las mueve en vertical (eje cruzado). Los dos con el valor center."]
        },
        {
            id: "extremos", tag: "Flexbox", nivel: "Fácil", trabajo: "HTML + CSS", titulo: "Extremos",
            enunciado: "La primera caja pegada a la izquierda, la última a la derecha, y todas a media altura.",
            cajas: ["1", "2", "3"], alto: 150,
            extra: ".contenedor{height:120px}.caja{width:56px;height:56px}",
            solucion: ".contenedor {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}",
            requiere: FLEX_REQ,
            pistas: ["justify-content reparte las cajas en horizontal.", "space-between pega la primera y la última a los extremos y deja el hueco entre las demás.", "align-items: center las centra en vertical."]
        },
        {
            id: "pila-derecha", tag: "Flexbox", nivel: "Medio", trabajo: "HTML + CSS", titulo: "Pila a la derecha",
            enunciado: "Apila las cajas en una columna, separadas 10px y pegadas al lado derecho.",
            cajas: ["1", "2", "3"], alto: 250,
            extra: ".contenedor{height:220px}.caja{width:70px;height:40px}",
            solucion: ".contenedor {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 10px;\n}",
            requiere: [
                ...FLEX_REQ,
                { prop: "flex-direction", valor: "column", texto: "Las cajas van en columna (flex-direction: column)" }
            ],
            pistas: ["flex-direction: column apila las cajas de arriba abajo.", "Con column, el eje principal es el vertical, así que el horizontal es el cruzado.", "Lo que mueve las cajas en el eje cruzado es align-items: flex-end."]
        },
        {
            id: "salto", tag: "Flexbox", nivel: "Medio", trabajo: "HTML + CSS", titulo: "Salto de línea",
            enunciado: "Son 6 cajas de 90px en un contenedor de 320px. Haz que las que no caben pasen a la línea de abajo, con 12px de separación.",
            cajas: ["1", "2", "3", "4", "5", "6"], alto: 190,
            extra: ".caja{width:90px;height:50px}",
            solucion: ".contenedor {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}",
            requiere: [
                ...FLEX_REQ,
                { prop: "flex-wrap", valor: "wrap", texto: "Las cajas saltan de línea (flex-wrap: wrap)" }
            ],
            pistas: ["Por defecto flexbox mete todo en una línea (nowrap).", "flex-wrap: wrap permite que las cajas pasen a la línea siguiente.", "Añade gap: 12px para separarlas."]
        },
        {
            id: "tarjeta", tag: "Flexbox", nivel: "Medio", trabajo: "HTML + CSS", titulo: "Foto y texto",
            enunciado: "Una tarjeta con una foto de 80px y un texto. El texto debe ocupar todo el ancho que sobra. Deja 12px entre los dos.",
            cajas: ["Foto", "Texto"], alto: 130,
            extra: ".caja{height:80px}.caja:first-child{width:80px}",
            solucion: ".contenedor {\n  display: flex;\n  gap: 12px;\n}\n\n.caja:last-child {\n  flex: 1;\n}",
            requiere: FLEX_REQ,
            pistas: ["Primero display: flex y gap: 12px.", "flex: 1 hace que una caja se estire y ocupe el espacio que sobra.", "Aplícalo solo a la segunda caja con .caja:last-child { … }"]
        },
        {
            id: "menu", tag: "Flexbox", nivel: "Difícil", trabajo: "HTML + CSS", titulo: "Barra de menú",
            enunciado: "Escribe el HTML de un menú con 3 cajas (Logo, Inicio y Contacto) y el CSS: todas centradas en vertical con 10px de separación, el Logo a la izquierda y las otras dos juntas a la derecha.",
            cajas: ["Logo", "Inicio", "Contacto"], alto: 130,
            extra: ".contenedor{height:90px}.caja{height:40px;padding:0 14px}",
            solucion: ".contenedor {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.caja:first-child {\n  margin-right: auto;\n}",
            requiere: FLEX_REQ,
            pistas: ["display: flex, align-items: center y gap: 10px.", "Un margen automático absorbe todo el espacio libre: margin-right: auto en el Logo empuja al resto a la derecha."]
        },
        {
            id: "completa", tag: "Grid", nivel: "Fácil", trabajo: "HTML", titulo: "Completa la cuadrícula",
            enunciado: "La cuadrícula ya tiene 3 columnas, pero le faltan cajas. Añade las que faltan hasta tener 6 (del 1 al 6).",
            cajas: ["1", "2", "3", "4", "5", "6"], alto: 160,
            extra: ".caja{height:50px}",
            solucion: ".contenedor {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n}",
            cssInicial: ".contenedor {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n}",
            htmlInicial: `<div class="contenedor">\n  <div class="caja">1</div>\n  <div class="caja">2</div>\n</div>`,
            requiere: [],
            pistas: ["Ahora hay 2 cajas y tienen que ser 6.", "Copia una línea <div class=\"caja\">…</div> y cambia el número.", "Las que faltan son la 3, la 4, la 5 y la 6, en ese orden."]
        },
        {
            id: "tres-columnas", tag: "Grid", nivel: "Fácil", trabajo: "HTML + CSS", titulo: "Tres columnas iguales",
            enunciado: "Reparte las 6 cajas en 3 columnas del mismo ancho, con 10px de separación entre filas y columnas.",
            cajas: ["1", "2", "3", "4", "5", "6"], alto: 160,
            extra: ".caja{height:50px}",
            solucion: ".contenedor {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n}",
            requiere: GRID_REQ,
            pistas: ["Activa la cuadrícula con display: grid.", "grid-template-columns define las columnas. repeat(3, 1fr) son 3 iguales.", "gap: 10px separa filas y columnas a la vez."]
        },
        {
            id: "barra-lateral", tag: "Grid", nivel: "Fácil", trabajo: "HTML + CSS", titulo: "Barra lateral",
            enunciado: "Dos columnas: la segunda el doble de ancha que la primera. Separación de 10px.",
            cajas: ["Menú", "Contenido", "Anuncio", "Pie"], alto: 160,
            extra: ".caja{height:56px}",
            solucion: ".contenedor {\n  display: grid;\n  grid-template-columns: 1fr 2fr;\n  gap: 10px;\n}",
            requiere: GRID_REQ,
            pistas: ["display: grid y gap: 10px.", "1fr es una parte del espacio libre. Si la segunda columna es el doble, ¿qué escribirías?", "grid-template-columns: 1fr 2fr;"]
        },
        {
            id: "destacada", tag: "Grid", nivel: "Medio", trabajo: "HTML + CSS", titulo: "Caja destacada",
            enunciado: "3 columnas iguales con 8px de separación, y la caja 1 ocupando dos columnas.",
            cajas: ["1", "2", "3", "4", "5"], alto: 160,
            extra: ".caja{height:50px}",
            solucion: ".contenedor {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n}\n\n.caja:first-child {\n  grid-column: span 2;\n}",
            requiere: GRID_REQ,
            pistas: ["Empieza con la cuadrícula de 3 columnas iguales y gap: 8px.", "grid-column: span 2 hace que una caja ocupe 2 columnas.", "Aplícalo solo a la primera: .caja:first-child { … }"]
        },
        {
            id: "celdas", tag: "Grid", nivel: "Medio", trabajo: "HTML + CSS", titulo: "Cada una en su celda",
            enunciado: "Dos columnas iguales, filas de 80px de alto y cada caja centrada dentro de su celda.",
            cajas: ["1", "2", "3", "4"], alto: 210,
            extra: ".caja{width:50px;height:50px}",
            solucion: ".contenedor {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  grid-auto-rows: 80px;\n  justify-items: center;\n  align-items: center;\n}",
            requiere: GRID_REQ,
            pistas: ["Dos columnas iguales: grid-template-columns: repeat(2, 1fr).", "grid-auto-rows fija la altura de las filas que se crean solas.", "justify-items centra la caja en su celda en horizontal y align-items, en vertical."]
        },
        {
            id: "galeria", tag: "Grid", nivel: "Difícil", trabajo: "HTML + CSS", titulo: "Galería con portada",
            enunciado: "Escribe el HTML de una galería de 5 cajas (del 1 al 5) y el CSS: 3 columnas iguales con 8px de separación, y la caja 1 ocupando las 3 columnas.",
            cajas: ["1", "2", "3", "4", "5"], alto: 170,
            extra: ".caja{height:50px}",
            solucion: ".contenedor {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n}\n\n.caja:first-child {\n  grid-column: 1 / -1;\n}",
            requiere: GRID_REQ,
            pistas: ["display: grid, grid-template-columns: repeat(3, 1fr) y gap: 8px.", "grid-column: span 3 sirve, y 1 / -1 significa \"de la primera línea a la última\": ocupa todas las columnas."]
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

    const guardado = leerGuardado(); // { idReto: { html, codigo, resuelto } }

    // El HTML que se espera, escrito tal cual lo escribiría una persona.
    const htmlCompleto = (reto) =>
        `<div class="contenedor">\n` + reto.cajas.map((t) => `  <div class="caja">${t}</div>`).join("\n") + `\n</div>`;
    // Por defecto el editor de HTML empieza vacío: el HTML también hay que escribirlo.
    const htmlInicial = (reto) => reto.htmlInicial ?? "";

    // Descripción de la estructura que se pide, igual que en un enunciado de examen.
    function descripcionEstructura(reto) {
        const n = reto.cajas.length;
        const textos = reto.cajas.map((t) => `«${esc(t)}»`).join(", ");
        return `<strong>HTML que debes escribir:</strong> un <code>&lt;div class="contenedor"&gt;</code> ` +
               `con ${n} ${n === 1 ? "caja" : "cajas"} dentro, cada una un <code>&lt;div class="caja"&gt;</code>, ` +
               `con ${n === 1 ? "el texto" : "los textos"} ${textos}${n === 1 ? "" : " en ese orden"}.`;
    }

    // Pistas del reto; si el HTML se escribe desde cero, la primera ayuda con la estructura.
    function pistasDe(reto) {
        if (reto.htmlInicial !== undefined) return reto.pistas;
        return [`Cada caja se escribe así: <div class="caja">${reto.cajas[0]}</div>. Todas van dentro del <div class="contenedor">.`, ...reto.pistas];
    }
    const cssInicial = (reto) => reto.cssInicial ?? CSS_VACIO;

    function documento(reto, html, css, wireframe) {
        return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE}${reto.extra}${wireframe ? WIREFRAME : ""}</style>` +
               `<style id="u">${css}</style></head><body>${html}</body></html>`;
    }

    function cargar(marco, html) {
        return new Promise((resolver) => {
            marco.addEventListener("load", resolver, { once: true });
            marco.srcdoc = html;
        });
    }

    /* ------------------------------------------------------------------
       Avisos: HTML mal cerrado y CSS que el navegador no entiende
       ------------------------------------------------------------------ */
    function avisosDeHtml(html) {
        const abre = (html.match(/<div\b/gi) || []).length;
        const cierra = (html.match(/<\/div>/gi) || []).length;
        if (abre > cierra) return ["Falta cerrar algún <div> con </div>."];
        if (cierra > abre) return ["Sobra algún </div>: no tiene su <div> de apertura."];
        return [];
    }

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
       Pruebas: la estructura HTML y la comparación con el objetivo
       ------------------------------------------------------------------ */
    function cajasDe(doc) {
        const cont = doc.querySelector(".contenedor");
        return { cont, cajas: cont ? [...cont.querySelectorAll(".caja")] : [] };
    }

    function medir(cont, cajas) {
        const o = cont.getBoundingClientRect();
        return cajas.map((c) => {
            const r = c.getBoundingClientRect();
            return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
        });
    }

    function pruebaHtml(reto, cont, cajas) {
        const esperados = reto.cajas;
        if (!cont) return { ok: false, texto: "Falta el elemento con class=\"contenedor\"." };
        if (cajas.length !== esperados.length) {
            return { ok: false, texto: `Dentro del contenedor hay ${cajas.length} cajas (class="caja") y deberían ser ${esperados.length}.` };
        }
        const textos = cajas.map((c) => c.textContent.trim());
        const mal = esperados.findIndex((t, i) => textos[i] !== t);
        if (mal >= 0) {
            return { ok: false, texto: `La caja ${mal + 1} dice «${textos[mal]}» y debería decir «${esperados[mal]}».` };
        }
        return { ok: true, texto: `El HTML es correcto: un contenedor con ${esperados.length} ${esperados.length === 1 ? "caja" : "cajas"}.` };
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
        const { cont, cajas } = cajasDe(docTuyo);
        const objetivo = cajasDe(docObjetivo);

        lineas.push(pruebaHtml(reto, cont, cajas));

        if (cont) {
            const estilo = docTuyo.defaultView.getComputedStyle(cont);
            for (const r of reto.requiere) {
                lineas.push({ ok: estilo.getPropertyValue(r.prop) === r.valor, texto: r.texto });
            }
        } else {
            for (const r of reto.requiere) lineas.push({ ok: false, texto: r.texto });
        }

        const esperadas = medir(objetivo.cont, objetivo.cajas);
        const tuyas = cont ? medir(cont, cajas) : [];
        esperadas.forEach((e, i) => {
            const t = tuyas[i];
            if (!t) {
                lineas.push({ ok: false, texto: `Caja ${i + 1} («${reto.cajas[i]}»): falta en tu HTML.` });
                return;
            }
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
    let pistasActuales = [];
    let temporizador = null;
    let cargado = false;

    const el = {
        pantallaLista: $("pantalla-lista"), pantallaReto: $("pantalla-reto"), lista: $("lista-retos"),
        titulo: $("reto-titulo"), enunciado: $("reto-enunciado"), estructura: $("reto-estructura"),
        marcoObjetivo: $("marco-objetivo"), marcoTuyo: $("marco-tuyo"),
        html: $("html"), codigo: $("codigo"), pista: $("pista"), pistas: $("pistas"),
        solucionHtml: $("solucion-html"), solucion: $("solucion"),
        resumen: $("resumen"), lineas: $("lineas"), aviso: $("aviso-resuelto"), siguiente: $("siguiente")
    };

    function pintarLista() {
        el.lista.innerHTML = RETOS.map((r) => {
            const hecho = guardado[r.id]?.resuelto;
            return `<button type="button" class="tarjeta-reto" data-id="${r.id}" data-modo="${r.tag.toLowerCase()}">
                        <h2>${r.titulo}</h2>
                        <p class="meta"><span>${r.tag} · ${r.nivel} · ${r.trabajo}</span>${hecho ? '<span class="hecho">✓</span>' : ""}</p>
                    </button>`;
        }).join("");
        document.body.dataset.modo = "flex";
        el.pantallaLista.hidden = false;
        el.pantallaReto.hidden = true;
    }

    async function abrir(id) {
        reto = RETOS.find((r) => r.id === id);
        pistasMostradas = 0;
        pistasActuales = pistasDe(reto);
        cargado = false;
        document.body.dataset.modo = reto.tag.toLowerCase();

        el.pantallaLista.hidden = true;
        el.pantallaReto.hidden = false;
        el.titulo.textContent = reto.titulo;
        el.enunciado.textContent = reto.enunciado;
        el.estructura.innerHTML = descripcionEstructura(reto);
        el.solucionHtml.textContent = htmlCompleto(reto);
        el.solucion.textContent = reto.solucion;
        el.pistas.innerHTML = "";
        el.pista.disabled = false;
        el.pista.textContent = `Pista (0/${pistasActuales.length})`;
        el.aviso.hidden = true;
        el.resumen.textContent = "Cargando…";
        el.resumen.className = "consola-resumen";
        el.lineas.innerHTML = "";
        el.marcoObjetivo.style.height = reto.alto + "px";
        el.marcoTuyo.style.height = reto.alto + "px";
        window.scrollTo(0, 0);

        el.html.value = guardado[reto.id]?.html ?? htmlInicial(reto);
        el.codigo.value = guardado[reto.id]?.codigo ?? cssInicial(reto);

        await Promise.all([
            cargar(el.marcoObjetivo, documento(reto, htmlCompleto(reto), reto.solucion, true)),
            cargar(el.marcoTuyo, documento(reto, "", "", false))
        ]);
        cargado = true;
        actualizar();

        el.titulo.focus();
    }

    function actualizar() {
        if (!cargado) return;
        const docTuyo = el.marcoTuyo.contentDocument;
        docTuyo.body.innerHTML = el.html.value;
        docTuyo.getElementById("u").textContent = el.codigo.value;

        const lineas = ejecutarPruebas(reto, docTuyo, el.marcoObjetivo.contentDocument);
        const avisos = [...avisosDeHtml(el.html.value), ...avisosDeCss(el.codigo.value)];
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
        guardado[reto.id] = { html: el.html.value, codigo: el.codigo.value, resuelto: habiaResuelto || resuelto };
        escribirGuardado();
        el.aviso.hidden = !resuelto;

        el.siguiente.hidden = RETOS.indexOf(reto) === RETOS.length - 1;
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

    // Tab escribe dos espacios; Esc libera el teclado para poder salir del editor.
    function prepararEditor(area) {
        let liberarTab = false;
        area.addEventListener("input", () => {
            clearTimeout(temporizador);
            temporizador = setTimeout(actualizar, 120);
        });
        area.addEventListener("keydown", (e) => {
            if (e.key === "Escape") { liberarTab = true; return; }
            if (e.key === "Tab" && !liberarTab && !e.shiftKey) {
                e.preventDefault();
                const { selectionStart: a, selectionEnd: b, value } = area;
                area.value = value.slice(0, a) + "  " + value.slice(b);
                area.selectionStart = area.selectionEnd = a + 2;
                area.dispatchEvent(new Event("input"));
                return;
            }
            liberarTab = false;
        });
    }
    prepararEditor(el.html);
    prepararEditor(el.codigo);

    el.pista.addEventListener("click", () => {
        if (pistasMostradas >= pistasActuales.length) return;
        const li = document.createElement("li");
        li.textContent = pistasActuales[pistasMostradas++];
        el.pistas.append(li);
        el.pista.textContent = `Pista (${pistasMostradas}/${pistasActuales.length})`;
        el.pista.disabled = pistasMostradas >= pistasActuales.length;
    });

    $("restablecer").addEventListener("click", () => {
        el.html.value = htmlInicial(reto);
        el.codigo.value = cssInicial(reto);
        actualizar();
        el.html.focus();
    });

    pintarLista();
})();
