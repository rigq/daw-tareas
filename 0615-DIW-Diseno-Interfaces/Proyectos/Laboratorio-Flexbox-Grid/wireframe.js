(() => {
    "use strict";

    /* ------------------------------------------------------------------
       El HTML final del wireframe
       ------------------------------------------------------------------ */
    const HTML_FINAL = `<div class="pagina">

  <header class="cabecera">
    <div class="tarjeta"></div>
    <div class="tarjeta"></div>
    <div class="tarjeta"></div>
  </header>

  <aside class="lateral">
    <div class="destacado"></div>
    <div class="mini"></div>
    <div class="mini"></div>
  </aside>

  <main class="principal"></main>

  <footer class="pie">
    <div class="boton"></div>
    <div class="boton"></div>
    <div class="boton"></div>
    <div class="boton"></div>
    <div class="boton"></div>
  </footer>

</div>`;

    // En el paso 0 todavía no hay código: solo el árbol de cajas que vemos en el dibujo.
    const ARBOL = `pagina                 (el rectángulo grande)
├── cabecera           3 tarjetas en fila
│   └── tarjeta ×3
├── lateral            1 caja ancha + 2 pequeñas
│   ├── destacado
│   └── mini ×2
├── principal          la caja grande, vacía
└── pie                5 botones en fila
    └── boton ×5`;

    /* ------------------------------------------------------------------
       El CSS final, regla a regla.
       Cada declaración lleva el número del paso en el que aparece:
       [propiedad, valor, paso, comentario opcional]
       ------------------------------------------------------------------ */
    const R = (selector, declaraciones) => ({ selector, declaraciones });

    const CSS = [
        R("*", [
            ["box-sizing", "border-box", 2, "el borde y el padding no suman ancho"]
        ]),
        R("body", [
            ["margin", "0", 2],
            ["padding", "16px", 2]
        ]),
        R(".pagina, .cabecera, .lateral, .principal, .pie,\n.tarjeta, .destacado, .mini, .boton", [
            ["border", "2px solid #16213e", 2],
            ["border-radius", "14px", 2]
        ]),
        R(".pagina", [
            ["padding", "20px", 2],
            ["display", "grid", 3],
            ["grid-template-columns", "1fr 1fr", 3, "2 columnas iguales"],
            ["grid-template-areas", ['"cabecera cabecera"', '"lateral  principal"', '"pie      pie"'], 3],
            ["gap", "16px", 3]
        ]),
        R(".cabecera", [
            ["grid-area", "cabecera", 3],
            ["display", "flex", 4, "las tarjetas, en fila"],
            ["justify-content", "center", 4, "el grupo, centrado"],
            ["gap", "16px", 4],
            ["padding", "12px", 4]
        ]),
        R(".tarjeta", [
            ["height", "70px", 2],
            ["flex", "1", 4, "mismo ancho para las 3"],
            ["max-width", "130px", 4]
        ]),
        R(".lateral", [
            ["grid-area", "lateral", 3],
            ["display", "grid", 5],
            ["grid-template-columns", "repeat(2, 60px)", 5],
            ["gap", "12px", 5],
            ["justify-content", "center", 5, "la rejilla, centrada en horizontal"],
            ["align-content", "center", 5, "y en vertical"]
        ]),
        R(".destacado", [
            ["height", "70px", 2],
            ["grid-column", "span 2", 5, "ocupa las 2 columnas"]
        ]),
        R(".mini", [
            ["height", "70px", 2]
        ]),
        R(".principal", [
            ["grid-area", "principal", 3],
            ["min-height", "200px", 2]
        ]),
        R(".pie", [
            ["grid-area", "pie", 3],
            ["display", "flex", 6],
            ["justify-content", "space-evenly", 6, "mismo hueco entre todos"],
            ["align-items", "center", 6],
            ["padding", "12px", 6]
        ]),
        R(".boton", [
            ["width", "54px", 2, "vacío: sin ancho mediría 0 en flex"],
            ["height", "40px", 2]
        ]),
        {
            media: "(max-width: 480px)",
            reglas: [
                R(".pagina", [
                    ["grid-template-columns", "1fr", 7],
                    ["grid-template-areas", ['"cabecera"', '"lateral"', '"principal"', '"pie"'], 7]
                ]),
                R(".pie", [
                    ["flex-wrap", "wrap", 7],
                    ["gap", "8px", 7]
                ])
            ]
        }
    ];

    /* ------------------------------------------------------------------
       Los pasos
       ------------------------------------------------------------------ */
    const zona = (color, nombre, contiene, sistema, motivo) =>
        `<tr><td><span class="muestra" style="background:${color}"></span><code>.${nombre}</code></td>` +
        `<td>${contiene}</td><td>${sistema}</td><td>${motivo}</td></tr>`;

    const GRID = `<span class="sis sis-grid">Grid</span>`;
    const FLEX = `<span class="sis sis-flex">Flexbox</span>`;
    const NADA = `<span class="sis sis-nada">Nada</span>`;

    const PASOS = [
        {
            corto: "Analizar",
            titulo: "Analiza el wireframe",
            texto: `
                <p>Antes de escribir código, busca <strong>rectángulos dentro de rectángulos</strong>. Cada rectángulo que tiene otros dentro será un <strong>contenedor</strong> (un elemento padre) y lo que tiene dentro, sus <strong>hijos</strong>.</p>
                <p>En este wireframe hay un contenedor grande con cuatro zonas. Para cada una nos preguntamos: ¿sus hijos van en <em>una sola línea</em> o en <em>filas y columnas</em>?</p>
                <table class="wf-zonas">
                    <thead><tr><th>Zona</th><th>Qué tiene dentro</th><th>Sistema</th><th>Por qué</th></tr></thead>
                    <tbody>
                        ${zona("#ffffff", "pagina", "4 zonas", GRID, "Hay 3 filas y 2 columnas, y la cabecera y el pie ocupan las dos columnas.")}
                        ${zona("#fff1c9", "cabecera", "3 tarjetas", FLEX, "Una sola fila de cajas iguales.")}
                        ${zona("#cdf3e6", "lateral", "1 caja ancha y 2 pequeñas", GRID, "2 columnas, y la caja de arriba ocupa las dos.")}
                        ${zona("#d9e7ff", "principal", "nada", NADA, "Es una caja vacía: Grid ya la estira a su celda.")}
                        ${zona("#f9d9e8", "pie", "5 botones", FLEX, "Una sola fila de cajas repartidas.")}
                    </tbody>
                </table>`,
            claves: [
                "Regla rápida: hijos en <strong>una línea</strong> → Flexbox. Hijos en <strong>filas y columnas a la vez</strong> → Grid.",
                "Se pueden mezclar: un hijo de un grid puede ser a su vez un contenedor flex (la cabecera y el pie).",
                "En el panel de código de abajo tienes el árbol de cajas: es el esquema del HTML que vamos a escribir."
            ]
        },
        {
            corto: "HTML",
            titulo: "Escribe el HTML",
            texto: `
                <p>Traduce cada rectángulo del árbol a una etiqueta. Para las zonas usa etiquetas con significado: <code>&lt;header&gt;</code>, <code>&lt;aside&gt;</code> (contenido lateral), <code>&lt;main&gt;</code> (contenido principal) y <code>&lt;footer&gt;</code>.</p>
                <p>Las cajas pequeñas son <code>&lt;div&gt;</code> con una clase que diga qué son. En una página de verdad serían imágenes, enlaces o botones; aquí son huecos, como en el wireframe.</p>
                <p>El orden en el HTML es el orden de lectura: cabecera, lateral, principal y pie.</p>`,
            claves: [
                "Un <code>div</code> vacío mide <strong>0 px de alto</strong>: si desmarcas «Ver clases» la vista queda en blanco. Con la casilla marcada se añade un relleno solo para que veas qué hay dentro de qué.",
                "Sin CSS todo va <strong>uno debajo de otro</strong>: es el flujo normal de los elementos de bloque.",
                "Los nombres de las clases salen del análisis: así el CSS se entiende solo."
            ]
        },
        {
            corto: "Bordes",
            titulo: "Estilos base: bordes y tamaños",
            texto: `
                <p>Dibuja los bordes redondeados del wireframe y da un tamaño a las cajas, porque están vacías y si no medirían 0.</p>
                <p>Todavía <strong>no hay maquetación</strong>: todo sigue apilado. Así es más fácil ver lo que cambia cuando lleguen Grid y Flexbox.</p>`,
            claves: [
                "<code>box-sizing: border-box</code> hace que el <code>padding</code> y el borde vayan <em>dentro</em> del ancho, no sumados.",
                "Un selector con comas (<code>.pagina, .cabecera, …</code>) aplica la misma regla a todos sin repetirla.",
                "A <code>.boton</code> le damos <code>width</code> ya: dentro de un contenedor flex, una caja vacía sin ancho mide 0."
            ]
        },
        {
            corto: "Grid página",
            titulo: "Grid para la página",
            texto: `
                <p>La página es una rejilla de <strong>3 filas × 2 columnas</strong>: en el centro hay dos columnas, y la cabecera y el pie ocupan el ancho entero.</p>
                <p>Con <code>grid-template-areas</code> dibujas la rejilla con nombres, fila a fila. Después cada hijo dice en qué zona va con <code>grid-area</code>.</p>`,
            claves: [
                "Cada texto entre comillas es <strong>una fila</strong>; cada palabra, <strong>una columna</strong>. Repetir un nombre (<code>\"cabecera cabecera\"</code>) hace que esa zona ocupe varias celdas.",
                "Las filas no se definen: Grid las crea según haga falta y cada una mide lo que su contenido.",
                "<code>.lateral</code> se estira hasta la altura de <code>.principal</code> sin hacer nada: en Grid, <code>align-items</code> vale <code>stretch</code> por defecto."
            ]
        },
        {
            corto: "Flex cabecera",
            titulo: "Flexbox en la cabecera",
            texto: `
                <p>Tres tarjetas en una sola fila: es trabajo para Flexbox. Al poner <code>display: flex</code> en <code>.cabecera</code>, sus hijos se colocan en fila.</p>
                <p>Con <code>flex: 1</code> las tres se reparten el ancho a partes iguales y <code>max-width</code> evita que crezcan demasiado. Como ya no llenan la fila, <code>justify-content: center</code> centra el grupo.</p>`,
            claves: [
                "<code>.cabecera</code> es a la vez <strong>hija</strong> del grid (lleva <code>grid-area</code>) y <strong>contenedor</strong> flex de las tarjetas.",
                "Prueba a quitar <code>max-width</code> en Codear o en tu editor: las tarjetas ocuparán toda la cabecera.",
                "<code>gap</code> separa las tarjetas entre sí; <code>padding</code> las separa del borde de la cabecera."
            ]
        },
        {
            corto: "Grid lateral",
            titulo: "Grid en el panel lateral",
            texto: `
                <p>Una caja ancha arriba y dos pequeñas debajo, alineadas: son <strong>2 columnas</strong> y la caja de arriba ocupa las dos.</p>
                <p><code>grid-template-columns: repeat(2, 60px)</code> crea las columnas y <code>grid-column: span 2</code> hace que <code>.destacado</code> ocupe ambas. Las <code>.mini</code> bajan solas a la siguiente fila.</p>`,
            claves: [
                "<code>justify-content</code> y <code>align-content</code> mueven <strong>la rejilla entera</strong> dentro del panel (no cada caja). Por eso las cajas quedan en el centro.",
                "Las columnas miden 60px fijos porque el panel es más ancho que lo que necesitan; con <code>1fr</code> llenarían todo el panel.",
                "Alternativa con Flexbox: <code>flex-wrap: wrap</code> en <code>.lateral</code> y <code>flex-basis: 100%</code> en <code>.destacado</code>. Con Grid las columnas quedan alineadas sin cálculos."
            ]
        },
        {
            corto: "Flex pie",
            titulo: "Flexbox en el pie",
            texto: `
                <p>Cinco botones en una fila: otra vez Flexbox. <code>justify-content: space-evenly</code> deja <strong>el mismo hueco</strong> entre todos los botones y también en los extremos.</p>
                <p><code>align-items: center</code> los centra en vertical dentro del pie. Con esto el wireframe está completo.</p>`,
            claves: [
                "Compara <code>space-between</code>, <code>space-around</code> y <code>space-evenly</code> en la pestaña Laboratorio: la diferencia está en los huecos de los extremos.",
                "Fíjate en el resultado final: Grid para la <strong>estructura</strong> de la página, Flexbox para las <strong>filas</strong> de dentro.",
                "Desmarca «Ver clases» para ver el wireframe limpio, igual que el dibujo."
            ]
        },
        {
            corto: "Móvil",
            titulo: "Extra: que se adapte al móvil",
            texto: `
                <p>En una pantalla estrecha dos columnas no caben. Con una <code>@media</code> cambias la plantilla del grid a <strong>una sola columna</strong> y reordenas las áreas una debajo de otra.</p>
                <p>La vista se ha puesto en «Móvil» para que lo veas. Pulsa «Escritorio» para comparar.</p>`,
            claves: [
                "Solo cambia el <strong>contenedor</strong> (<code>.pagina</code>): los hijos siguen con su <code>grid-area</code> y se recolocan solos.",
                "En el pie, <code>flex-wrap: wrap</code> deja que los botones bajen de línea si no caben.",
                "Pulsa «Copiar» en los dos paneles y tendrás la página completa para estudiarla o modificarla."
            ]
        }
    ];

    const ULTIMO = PASOS.length - 1;

    /* ------------------------------------------------------------------
       CSS de ayuda que solo existe en la vista (no forma parte del código)
       ------------------------------------------------------------------ */
    const AYUDA_CLASES = `
        [class] { position: relative; }
        [class]::before {
            content: attr(class);
            position: absolute; top: 3px; left: 6px;
            font: 10px/1 Consolas, monospace; color: #5a6684;
            pointer-events: none; white-space: nowrap;
        }`;
    // Solo en el paso 1: sin CSS los div vacíos miden 0, así que se les da un poco de
    // relleno para que la etiqueta se lea y se vea qué está dentro de qué.
    const AYUDA_CONTORNOS = `
        body { font-size: 0; }
        [class] { outline: 1px dashed #5a6684; outline-offset: -1px; padding: 15px 6px 4px; margin: 3px 0; }`;
    const AYUDA_ZONAS = `
        .cabecera { background: #fff1c9; }
        .lateral { background: #cdf3e6; }
        .principal { background: #d9e7ff; }
        .pie { background: #f9d9e8; }`;

    /* ------------------------------------------------------------------
       Generar el código de un paso
       ------------------------------------------------------------------ */
    const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    // Devuelve líneas { html, texto, nueva } con el CSS que existe en el paso n.
    function lineasCss(n) {
        const lineas = [];
        const linea = (html, texto, nueva) => lineas.push({ html, texto, nueva });

        function regla(r, sangria) {
            const decl = r.declaraciones.filter((d) => d[2] <= n);
            if (!decl.length) return;
            const reglaNueva = Math.min(...decl.map((d) => d[2])) === n;

            if (lineas.length && !lineas[lineas.length - 1].texto.endsWith("{")) linea("", "", false);

            const selectores = r.selector.split("\n");
            selectores.forEach((s, i) => {
                const fin = i === selectores.length - 1 ? " {" : "";
                linea(`${sangria}<span class="s">${esc(s)}</span>${fin}`, `${sangria}${s}${fin}`, reglaNueva);
            });

            for (const [prop, valor, paso, nota] of decl) {
                const nueva = paso === n;
                const comentario = nota ? ` <span class="c">/* ${esc(nota)} */</span>` : "";
                const comentarioTxt = nota ? ` /* ${nota} */` : "";
                const p = `${sangria}  <span class="p">${prop}</span>:`;
                if (Array.isArray(valor)) {
                    linea(p, `${sangria}  ${prop}:`, nueva);
                    valor.forEach((v, i) => {
                        const fin = i === valor.length - 1 ? ";" : "";
                        linea(`${sangria}    <span class="v">${esc(v)}</span>${fin}`, `${sangria}    ${v}${fin}`, nueva);
                    });
                } else {
                    linea(`${p} <span class="v">${esc(valor)}</span>;${comentario}`,
                          `${sangria}  ${prop}: ${valor};${comentarioTxt}`, nueva);
                }
            }
            linea(`${sangria}}`, `${sangria}}`, reglaNueva);
        }

        for (const r of CSS) {
            if (r.media) {
                const hay = r.reglas.some((rr) => rr.declaraciones.some((d) => d[2] <= n));
                if (!hay) continue;
                const nueva = r.reglas.every((rr) => rr.declaraciones.every((d) => d[2] >= n));
                linea("", "", false);
                linea(`<span class="s">@media ${esc(r.media)}</span> {`, `@media ${r.media} {`, nueva);
                r.reglas.forEach((rr) => regla(rr, "  "));
                linea("}", "}", nueva);
            } else {
                regla(r, "");
            }
        }
        return lineas;
    }

    function resaltarHtml(texto) {
        let h = esc(texto);
        // Primero las clases: así la segunda sustitución no toca las comillas de los <span>.
        h = h.replace(/class="([^"]*)"/g, `<span class="p">class</span>=<span class="v">"$1"</span>`);
        h = h.replace(/(&lt;\/?)([a-z]+)/g, `$1<span class="s">$2</span>`);
        return h;
    }

    function lineasHtml(n) {
        if (n === 0) {
            return ARBOL.split("\n").map((t) => ({ html: `<span class="c">${esc(t)}</span>`, texto: t, nueva: false }));
        }
        return HTML_FINAL.split("\n").map((t) => ({ html: resaltarHtml(t), texto: t, nueva: n === 1 }));
    }

    const pintarLineas = (lineas) =>
        lineas.map((l) => `<span class="linea${l.nueva ? " nueva" : ""}">${l.html || " "}</span>`).join("");

    const textoPlano = (lineas) => lineas.map((l) => l.texto).join("\n");

    /* ------------------------------------------------------------------
       Interfaz
       ------------------------------------------------------------------ */
    const $ = (id) => document.getElementById(id);
    const el = {
        lista: $("lista-pasos"),
        numero: $("paso-numero"),
        titulo: $("paso-titulo"),
        texto: $("paso-texto"),
        claves: $("paso-claves"),
        anterior: $("anterior"),
        siguiente: $("siguiente"),
        marco: $("marco"),
        marcoCaja: $("marco-caja"),
        verClases: $("ver-clases"),
        html: $("codigo-html"),
        css: $("codigo-css"),
        etiquetaHtml: $("etiqueta-html")
    };

    let paso = 0;
    const vistos = new Set([0]);
    let copias = { html: "", css: "" };

    function construirLista() {
        PASOS.forEach((p, i) => {
            const li = document.createElement("li");
            const b = document.createElement("button");
            b.type = "button";
            b.innerHTML = `<span class="num">${i}</span>${p.corto}`;
            b.addEventListener("click", () => ir(i));
            li.append(b);
            el.lista.append(li);
        });
    }

    function documento(n) {
        // En el paso 0 se enseña el resultado final con cada zona coloreada.
        const css = textoPlano(lineasCss(n === 0 ? ULTIMO : n));
        let ayuda = "";
        if (n === 0) ayuda += AYUDA_ZONAS;
        if (el.verClases.checked) ayuda += AYUDA_CLASES + (n === 1 ? AYUDA_CONTORNOS : "");
        return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style>` +
               `<style>${ayuda}</style></head><body>${HTML_FINAL}</body></html>`;
    }

    function ajustarAltura() {
        const doc = el.marco.contentDocument;
        if (!doc || !doc.documentElement) return;
        const alto = Math.ceil(doc.documentElement.getBoundingClientRect().height);
        el.marco.style.height = Math.max(240, alto + 4) + "px";
    }

    function pintarVista() {
        el.marco.addEventListener("load", ajustarAltura, { once: true });
        el.marco.srcdoc = documento(paso);
    }

    function ponerAncho(ancho) {
        el.marcoCaja.classList.toggle("movil", ancho === "movil");
        document.querySelectorAll("[data-ancho]").forEach((b) =>
            b.setAttribute("aria-pressed", String(b.dataset.ancho === ancho)));
        setTimeout(ajustarAltura, 320);
    }

    function pintar({ enfocar = false } = {}) {
        const p = PASOS[paso];
        el.numero.textContent = `Paso ${paso} de ${ULTIMO}`;
        el.titulo.textContent = p.titulo;
        el.texto.innerHTML = p.texto;
        el.claves.innerHTML = p.claves.map((c) => `<li>${c}</li>`).join("");

        el.anterior.disabled = paso === 0;
        el.siguiente.disabled = paso === ULTIMO;

        el.lista.querySelectorAll("button").forEach((b, i) => {
            if (i === paso) b.setAttribute("aria-current", "step");
            else b.removeAttribute("aria-current");
            b.classList.toggle("visto", vistos.has(i) && i !== paso);
        });

        const lh = lineasHtml(paso);
        const lc = lineasCss(paso);
        el.etiquetaHtml.textContent = paso === 0 ? "Árbol de cajas (aún no es código)" : "HTML";
        el.html.innerHTML = pintarLineas(lh);
        el.css.innerHTML = lc.length
            ? pintarLineas(lc)
            : `<span class="c">/* Todavía no hay CSS: llega en el paso 2 */</span>`;
        copias = { html: textoPlano(lh), css: textoPlano(lc) };

        pintarVista();
        if (enfocar) el.titulo.focus({ preventScroll: true });
    }

    function ir(n) {
        paso = Math.max(0, Math.min(ULTIMO, n));
        vistos.add(paso);
        history.replaceState(null, "", `#paso-${paso}`);
        ponerAncho(paso === ULTIMO ? "movil" : "escritorio");
        pintar({ enfocar: true });
    }

    /* ------------------------------------------------------------------
       Eventos
       ------------------------------------------------------------------ */
    el.anterior.addEventListener("click", () => ir(paso - 1));
    el.siguiente.addEventListener("click", () => ir(paso + 1));
    el.verClases.addEventListener("change", pintarVista);
    document.querySelectorAll("[data-ancho]").forEach((b) =>
        b.addEventListener("click", () => ponerAncho(b.dataset.ancho)));
    window.addEventListener("resize", ajustarAltura);

    document.querySelectorAll("[data-copiar]").forEach((b) => {
        b.addEventListener("click", async () => {
            const original = b.textContent;
            try {
                await navigator.clipboard.writeText(copias[b.dataset.copiar]);
                b.textContent = "¡Copiado!";
            } catch {
                b.textContent = "No se pudo copiar";
            }
            setTimeout(() => { b.textContent = original; }, 1400);
        });
    });

    construirLista();
    const desdeEnlace = /^#paso-(\d+)$/.exec(location.hash);
    paso = desdeEnlace ? Math.min(ULTIMO, Number(desdeEnlace[1])) : 0;
    vistos.add(paso);
    if (paso === ULTIMO) ponerAncho("movil");
    pintar();
})();
