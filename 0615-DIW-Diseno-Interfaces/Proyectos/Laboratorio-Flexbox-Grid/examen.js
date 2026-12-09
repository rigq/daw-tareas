(() => {
    "use strict";

    const CLAVE_GUARDADO = "flexgrid-examen";
    const TOLERANCIA = 2;      // píxeles de margen al comparar posiciones y tamaños
    const ANCHO_MARCO = 512;   // el iframe mide siempre esto y se reduce con transform si no cabe
    const ALTO_REAL = 380;

    /* ------------------------------------------------------------------
       Documento de los marcos
       ------------------------------------------------------------------ */
    const BASE = `
        html,body{margin:0}
        body{padding:8px;font:600 11px/1 system-ui,sans-serif;background-color:#fbfcff;
             background-image:linear-gradient(#d3dcec 1px,transparent 1px),linear-gradient(90deg,#d3dcec 1px,transparent 1px);
             background-size:16px 16px}`;

    // "Rayos X": dibuja la estructura del HTML aunque todavía no haya CSS.
    const RAYOS_X = `
        .rx div,.rx header,.rx main,.rx section,.rx footer{display:block;position:relative;margin:4px 0;padding:16px 6px 4px;
            outline:2px dashed #7d8fc2;outline-offset:-2px;background:rgba(255,255,255,.75)}
        .rx .caja{display:inline-block;width:92px;margin:3px;padding:15px 2px 3px}
        .rx [data-rx]::before{content:attr(data-rx);position:absolute;top:3px;left:6px;white-space:nowrap;
            font:600 9px/1 ui-monospace,Consolas,monospace;color:#3b5bff}`;

    function documento(html, css, rayosX) {
        return `<!DOCTYPE html><html${rayosX ? ' class="rx"' : ""}><head><meta charset="utf-8">` +
               `<style>${BASE}${rayosX ? RAYOS_X : ""}</style><style id="u">${css}</style></head><body>${html}</body></html>`;
    }

    function cargar(marco, html) {
        return new Promise((resolver) => {
            marco.addEventListener("load", resolver, { once: true });
            marco.srcdoc = html;
        });
    }

    function etiquetarRayosX(doc) {
        doc.querySelectorAll("body *").forEach((e) => {
            const clases = e.className.trim().split(/\s+/).filter(Boolean);
            e.dataset.rx = e.tagName.toLowerCase() + (clases.length ? "." + clases.join(".") : "");
        });
    }

    /* ------------------------------------------------------------------
       El código del examen, construido por trozos para poder enseñarlo
       paso a paso. La versión final es la solución de referencia.
       ------------------------------------------------------------------ */
    const caja = (clases = "caja") => `<div class="${clases}"></div>`;
    const cajas = (n, sangria) => Array.from({ length: n }, () => sangria + caja()).join("\n");

    const HTML = {
        pagina: `<div class="pagina">\n</div>`,
        zonas: `<div class="pagina">\n  <header class="cabecera"></header>\n  <main class="principal"></main>\n  <footer class="pie"></footer>\n</div>`,
        cabecera: `<div class="pagina">\n  <header class="cabecera">\n${cajas(3, "    ")}\n  </header>\n  <main class="principal"></main>\n  <footer class="pie"></footer>\n</div>`,
        principal: `<div class="pagina">\n  <header class="cabecera">\n${cajas(3, "    ")}\n  </header>\n  <main class="principal">\n    <section class="panel">\n      ${caja("caja ancha")}\n${cajas(2, "      ")}\n    </section>\n    ${caja("caja grande")}\n  </main>\n  <footer class="pie"></footer>\n</div>`
    };
    HTML.pie = HTML.principal.replace(`<footer class="pie"></footer>`, `<footer class="pie">\n${cajas(5, "    ")}\n  </footer>`);

    const regla = (selector, declaraciones) => `${selector} {\n${declaraciones.map((d) => `  ${d}`).join("\n")}\n}`;
    const unir = (...reglas) => reglas.join("\n\n");

    const BORDE = "2px solid #16213e";
    const R = {
        reset: regla("*", ["box-sizing: border-box;"]),
        paginaMarco: ["width: 480px;", "padding: 16px;", `border: ${BORDE};`, "border-radius: 18px;"],
        paginaColumna: ["display: flex;", "flex-direction: column;", "gap: 14px;"],
        zonas: regla(".cabecera,\n.panel,\n.pie", ["padding: 14px;", `border: ${BORDE};`, "border-radius: 14px;"]),
        caja: regla(".caja", ["height: 48px;", `border: ${BORDE};`, "border-radius: 10px;"]),
        cabecera: regla(".cabecera", ["display: flex;", "justify-content: space-evenly;"]),
        cabeceraCaja: regla(".cabecera .caja", ["width: 100px;"]),
        principal: regla(".principal", ["display: grid;", "grid-template-columns: 1fr 1fr;", "gap: 16px;"]),
        panel: regla(".panel", ["display: grid;", "grid-template-columns: 1fr 1fr;", "gap: 10px;"]),
        ancha: regla(".caja.ancha", ["grid-column: span 2;"]),
        grande: regla(".caja.grande", ["height: auto;"]),
        pie: regla(".pie", ["display: flex;", "gap: 12px;"]),
        pieCaja: regla(".pie .caja", ["width: 56px;", "height: 40px;"])
    };

    const ESTILOS = {
        reset: unir(R.reset),
        marcos: unir(R.reset, regla(".pagina", R.paginaMarco), R.zonas, R.caja),
        columna: unir(R.reset, regla(".pagina", [...R.paginaMarco, ...R.paginaColumna]), R.zonas, R.caja)
    };
    ESTILOS.cabecera = unir(ESTILOS.columna, R.cabecera, R.cabeceraCaja);
    ESTILOS.principal = unir(ESTILOS.cabecera, R.principal);
    ESTILOS.panel = unir(ESTILOS.principal, R.panel, R.ancha);
    ESTILOS.grande = unir(ESTILOS.panel, R.grande);
    ESTILOS.pie = unir(ESTILOS.grande, R.pie, R.pieCaja);

    /* ------------------------------------------------------------------
       Los pasos de la guía
       vista: "objetivo" (resultado final), "rayosx" (estructura) o "real" (con CSS)
       ------------------------------------------------------------------ */
    const PASOS = [
        {
            tipo: "Pensar", titulo: "Lee el wireframe antes de teclear", vista: "objetivo", sinCodigo: true,
            objetivo: "Mira el dibujo de fuera hacia dentro. El marco grande contiene tres zonas, y cada zona contiene cajas. Si lo piensas como un árbol, el HTML sale solo.",
            lineas: [
                ["pagina", "El marco de fuera. Contiene las tres zonas."],
                ["cabecera", "La banda de arriba, con 3 cajas."],
                ["principal", "La zona de en medio, partida en dos mitades: el panel de la izquierda (1 caja ancha y 2 pequeñas) y 1 caja grande a la derecha."],
                ["pie", "La banda de abajo, con 5 cajas."]
            ],
            porque: "Un wireframe son rectángulos dentro de rectángulos. Cada rectángulo que contiene a otros será un elemento padre; los que no contienen nada son cajas. Decide primero los padres (la estructura, que es el HTML) y después cómo se colocan sus hijos (el layout, que es el CSS)."
        },
        {
            tipo: "HTML", titulo: "El marco de la página", vista: "rayosx", html: HTML.pagina, css: "",
            objetivo: "Empezamos por el elemento que lo contiene todo.",
            lineas: [
                ['<div class="pagina">', "Un div es una caja genérica, sin significado. La clase pagina es el nombre con el que la encontraremos desde el CSS."],
                ["</div>", "Toda etiqueta que se abre se cierra. Lo que escribas entre las dos queda dentro de la página."]
            ],
            porque: "Hace falta un contenedor que envuelva todo: así le puedes dar un ancho, un borde y organizar a sus hijos sin tocar el resto de la web. Usamos una clase (y no un id) porque las clases se pueden reutilizar y son lo habitual en CSS."
        },
        {
            tipo: "HTML", titulo: "Las tres zonas", vista: "rayosx", html: HTML.zonas, css: "",
            objetivo: "Dentro de la página caben tres zonas, una debajo de otra, igual que en el dibujo.",
            lineas: [
                ['<header class="cabecera">', "Etiqueta semántica: dice que esa parte es la cabecera. Se ve igual que un div, pero los lectores de pantalla y los buscadores entienden mejor la página."],
                ['<main class="principal">', "El contenido principal. Solo debe haber uno por página."],
                ['<footer class="pie">', "El pie de la página."]
            ],
            porque: "Van en este orden porque el wireframe se lee de arriba abajo: cabecera, principal y pie. Usar etiquetas con significado en lugar de tres div es una buena práctica, y en un examen de diseño de interfaces se valora."
        },
        {
            tipo: "HTML", titulo: "Las 3 cajas de la cabecera", vista: "rayosx", html: HTML.cabecera, css: "",
            objetivo: "Cada rectángulo pequeño del dibujo es un div con la clase caja.",
            lineas: [
                ['<div class="caja"></div>', "Una caja vacía (el wireframe no tiene contenido). Va dentro de la cabecera porque en el dibujo está dentro de esa banda. Escribimos 3 porque hay 3."]
            ],
            porque: "Todas las cajas llevan la misma clase, caja. Así el borde y el redondeo se escriben una sola vez en el CSS y valen para las 11 cajas del dibujo."
        },
        {
            tipo: "HTML", titulo: "La zona principal: panel y caja grande", vista: "rayosx", html: HTML.principal, css: "",
            objetivo: "La zona central tiene dos mitades. La izquierda agrupa tres cajas; la derecha es una sola caja.",
            lineas: [
                ['<section class="panel">', "Agrupa la mitad izquierda. section es otra etiqueta semántica: un bloque con contenido relacionado."],
                ['<div class="caja ancha"></div>', "Dos clases separadas por un espacio: es una caja (comparte el estilo de todas) y además es la ancha (tendrá una regla propia)."],
                ['<div class="caja grande"></div>', "La caja de la derecha. Está fuera del panel pero dentro de main, al mismo nivel que el panel."]
            ],
            porque: "El panel necesita ser un elemento propio porque tiene su borde y tres cajas dentro. La caja grande, en cambio, es solo una caja. Fíjate en la sangría (los espacios del principio de cada línea): indica qué está dentro de qué."
        },
        {
            tipo: "HTML", titulo: "Las 5 cajas del pie", vista: "rayosx", html: HTML.pie, css: "",
            objetivo: "Última zona del HTML: cinco cajas dentro del pie.",
            lineas: [
                ['<div class="caja"></div>', "Igual que en la cabecera, pero 5 veces."]
            ],
            porque: "Ya tienes todo el HTML. Sin CSS, las cajas vacías no se ven y los bloques se apilan uno debajo de otro; la vista con líneas discontinuas te enseña esa estructura. Ahora toca darle forma con el CSS."
        },
        {
            tipo: "CSS", titulo: "Reset de tamaños: box-sizing", vista: "rayosx", html: HTML.pie, css: ESTILOS.reset,
            objetivo: "Lo primero que se escribe en casi cualquier CSS.",
            lineas: [
                ["* {", "El asterisco selecciona todos los elementos de la página."],
                ["box-sizing: border-box;", "Hace que el ancho y el alto incluyan el padding y el borde. Sin esto, una caja de 480px con 16px de padding y 2px de borde mediría 520px."]
            ],
            porque: "Con border-box, el número que escribes es el tamaño final de la caja, y las cuentas del layout salen. Si te olvidas, todo se ensancha un poco y el resultado ya no coincide con el dibujo."
        },
        {
            tipo: "CSS", titulo: "Dibujar los marcos: bordes y esquinas", vista: "real", html: HTML.pie, css: ESTILOS.marcos,
            objetivo: "Primero el aspecto: los contornos que se ven en el wireframe.",
            lineas: [
                ["width: 480px;", "Ancho fijo de la página."],
                ["padding: 16px;", "Espacio interior: separa el borde del marco de lo que lleva dentro."],
                ["border: 2px solid #16213e;", "Dibuja el contorno. Tres valores: grosor, tipo de línea y color."],
                ["border-radius: 18px;", "Redondea las esquinas."],
                [".cabecera, .panel, .pie { … }", "Los selectores separados por comas comparten las mismas reglas: las tres bandas se ven igual, con 14px de padding y esquinas de 14px."],
                [".caja { … }", "Todas las cajas comparten alto (48px), borde y esquinas redondeadas (10px)."]
            ],
            porque: "Los radios bajan según el tamaño del marco (18, 14 y 10): así el dibujo queda armónico. Fíjate en que todavía está todo apilado en una columna: es lo que hacen los elementos de bloque por defecto. En el siguiente paso lo colocamos."
        },
        {
            tipo: "CSS", titulo: "La página en columna", vista: "real", html: HTML.pie, css: ESTILOS.columna,
            objetivo: "Añadimos tres líneas a la regla de .pagina para controlar la separación entre las zonas.",
            lineas: [
                ["display: flex;", "Convierte la página en un contenedor flex: sus hijos directos (cabecera, principal y pie) se colocan con flexbox."],
                ["flex-direction: column;", "Los hijos van en columna, de arriba abajo, como en el wireframe."],
                ["gap: 14px;", "Separa las tres zonas 14px sin tener que poner márgenes a cada una."]
            ],
            porque: "Ya se apilaban solas, pero con flex y gap controlas la separación desde el padre con una sola línea. Es la forma moderna de espaciar y evita márgenes sueltos por todas partes."
        },
        {
            tipo: "CSS", titulo: "La cabecera: 3 cajas en fila", vista: "real", html: HTML.pie, css: ESTILOS.cabecera,
            objetivo: "Las tres cajas de arriba van en fila, repartidas por toda la banda.",
            lineas: [
                ["display: flex;", "La cabecera pasa a ser flex: sus tres cajas se colocan en fila (flex-direction: row es el valor por defecto)."],
                ["justify-content: space-evenly;", "Reparte las cajas por el eje principal (el horizontal) dejando el mismo hueco entre ellas y en los extremos."],
                [".cabecera .caja { width: 100px; }", "Selector descendiente: solo las cajas que están dentro de la cabecera. Sin ancho, una caja flex mide lo que ocupa su contenido, que aquí es casi nada."]
            ],
            porque: "Aquí hay una sola dimensión (una fila) y queremos que se repartan por toda la banda: es un caso de flexbox. Usamos space-evenly y no gap porque el dibujo no las pega, las reparte."
        },
        {
            tipo: "CSS", titulo: "La zona principal: dos mitades", vista: "real", html: HTML.pie, css: ESTILOS.principal,
            objetivo: "La zona central son dos mitades iguales: una rejilla de dos columnas.",
            lineas: [
                ["display: grid;", "Activa la rejilla: el contenedor ahora tiene filas y columnas."],
                ["grid-template-columns: 1fr 1fr;", "Dos columnas iguales. fr es una parte del espacio libre: 1fr 1fr significa mitad y mitad."],
                ["gap: 16px;", "Hueco entre las dos columnas."]
            ],
            porque: "Aquí usamos Grid y no Flex porque lo que importa es que haya dos columnas exactas. Regla práctica: flexbox cuando piensas en una fila o una columna; grid cuando piensas en filas y columnas a la vez. La caja grande todavía se ve pequeña: la arreglamos dos pasos más abajo."
        },
        {
            tipo: "CSS", titulo: "El panel: una rejilla dentro de otra", vista: "real", html: HTML.pie, css: ESTILOS.panel,
            objetivo: "La mitad izquierda tiene dos columnas, y la primera caja ocupa las dos.",
            lineas: [
                [".panel { display: grid; … }", "Otra rejilla de dos columnas con 10px de hueco, dentro de la rejilla principal."],
                [".caja.ancha { grid-column: span 2; }", "El selector con dos clases pegadas (sin espacio) elige la caja que es caja Y ancha. span 2 hace que ocupe 2 columnas."]
            ],
            porque: "Las rejillas se pueden anidar: cada contenedor decide cómo coloca a sus hijos directos. La caja ancha ocupa la primera fila entera y las otras dos caen en la fila de abajo, una por columna. No hace falta decirles dónde va cada una: Grid las coloca por orden."
        },
        {
            tipo: "CSS", titulo: "La caja grande a toda la altura", vista: "real", html: HTML.pie, css: ESTILOS.grande,
            objetivo: "La caja de la derecha debe medir lo mismo de alto que el panel.",
            lineas: [
                [".caja.grande { height: auto; }", "Quita el alto de 48px que heredaba de .caja. Sin alto fijo, la caja se estira hasta ocupar toda la altura de su fila en la rejilla."]
            ],
            porque: "En vez de calcular píxeles, dejamos que Grid la estire: si el panel cambia de altura, la caja grande cambia con él. Funciona porque, por defecto, Grid estira a los hijos que no tienen alto fijo (align-items vale stretch)."
        },
        {
            tipo: "CSS", titulo: "El pie: 5 cajas pegadas a la izquierda", vista: "real", html: HTML.pie, css: ESTILOS.pie,
            objetivo: "Última zona: cinco cajas pequeñas en fila, con un hueco fijo.",
            lineas: [
                [".pie { display: flex; gap: 12px; }", "Flex en fila. gap fija el hueco entre cajas, que quedan pegadas al principio."],
                [".pie .caja { width: 56px; height: 40px; }", "Más pequeñas que las demás. Este selector es más específico que .caja, así que gana."]
            ],
            porque: "La diferencia con la cabecera es clave: space-evenly reparte las cajas por toda la banda, mientras que gap solo fija el hueco entre ellas y las deja pegadas al inicio. Elegir una u otra depende de lo que veas en el dibujo."
        },
        {
            tipo: "Repaso", titulo: "Repaso: cómo abordar el examen", vista: "objetivo", html: HTML.pie, css: ESTILOS.pie, sinResaltado: true,
            objetivo: "Este es el código completo. Antes de pasar a hacerlo tú, repasa el método y los fallos más típicos.",
            lineas: [
                ["1. Estructura primero", "Padres antes que hijos y la misma clase para cosas iguales."],
                ["2. Reset y aspecto", "box-sizing, bordes y esquinas redondeadas."],
                ["3. Layout", "Una fila o una columna: flex. Filas y columnas a la vez: grid."],
                ["Fallo: .caja .ancha", "Con espacio busca un .ancha DENTRO de una .caja. Para dos clases en el mismo elemento se escriben pegadas: .caja.ancha."],
                ["Fallo: display en el hijo", "display: flex o grid va en el padre, que es quien reparte a sus hijos."],
                ["Fallo: alto fijo en la caja grande", "Si le dejas height: 48px no se estira."],
                ["Fallo: etiquetas sin cerrar", "Si falta un </div>, todo lo que va después se mete donde no toca."]
            ],
            porque: "En el examen, dedica los primeros minutos a mirar el dibujo y escribir la estructura en el HTML. Con la estructura bien hecha, el CSS es solo ir zona por zona decidiendo si es fila, columna o rejilla."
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
    const guardado = leerGuardado();

    // Líneas de "ahora" que no estaban en "antes" (subsecuencia común más larga).
    function lineasNuevas(antes, ahora) {
        const a = antes ? antes.split("\n") : [];
        const b = ahora ? ahora.split("\n") : [];
        const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
        for (let i = a.length - 1; i >= 0; i--) {
            for (let j = b.length - 1; j >= 0; j--) {
                dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
            }
        }
        const comunes = new Set();
        let i = 0, j = 0;
        while (i < a.length && j < b.length) {
            if (a[i] === b[j]) { comunes.add(j); i++; j++; }
            else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
            else j++;
        }
        return new Set(b.map((_, k) => k).filter((k) => !comunes.has(k)));
    }

    function pintarCodigo(destino, codigo, nuevas) {
        destino.innerHTML = codigo.split("\n")
            .map((linea, k) => `<span class="l${nuevas && nuevas.has(k) ? " nueva" : ""}">${esc(linea) || " "}</span>`)
            .join("");
    }

    // Escalado: el iframe mide 512px y se reduce si el contenedor es más estrecho.
    const escalados = [];
    function registrarEscala(contenedor, marco) {
        const e = { contenedor, marco, alto: ALTO_REAL, altoMax: Infinity };
        escalados.push(e);
        new ResizeObserver(() => ajustar(e)).observe(contenedor);
        return e;
    }
    function ajustar(e) {
        const ancho = e.contenedor.clientWidth;
        if (!ancho) return;
        // Se reduce si no cabe a lo ancho ni a lo alto (así la vista previa nunca ocupa más que la pantalla).
        const s = Math.min(1, ancho / ANCHO_MARCO, e.altoMax / e.alto);
        e.marco.style.height = e.alto + "px";
        e.marco.style.transform = `scale(${s})`;
        e.contenedor.style.height = e.alto * s + "px";
    }

    /* ------------------------------------------------------------------
       Guía paso a paso
       ------------------------------------------------------------------ */
    const g = {
        contador: $("contador-paso"), titulo: $("paso-titulo"), objetivo: $("paso-objetivo"),
        bloqueCodigo: $("paso-codigo"), html: $("paso-html"), bloqueCss: $("bloque-css"), css: $("paso-css"),
        leyenda: $("leyenda-codigo"), lineasBloque: $("paso-lineas-bloque"), lineas: $("paso-lineas"),
        porque: $("paso-porque"), anterior: $("anterior"), siguiente: $("siguiente-paso"),
        marco: $("marco-guia"), indice: $("indice-pasos"), vistaTitulo: $("vista-titulo")
    };
    const escalaGuia = registrarEscala($("escala-guia"), g.marco);
    escalaGuia.altoMax = 520;
    let paso = 0;
    let pedido = 0; // evita que una carga lenta pise a una más reciente

    g.indice.innerHTML = PASOS.map((p, i) =>
        `<li class="${p.tipo === "HTML" ? "html" : p.tipo === "CSS" ? "css" : ""}">
            <button type="button" data-paso="${i}" aria-label="Paso ${i + 1}: ${esc(p.titulo)}">${i + 1}</button>
        </li>`).join("");

    async function mostrarPaso(i, enfocar = true) {
        paso = i;
        const p = PASOS[i];
        const previo = PASOS[i - 1];

        g.contador.textContent = `Paso ${i + 1} de ${PASOS.length} · ${p.tipo}`;
        g.titulo.textContent = p.titulo;
        g.objetivo.textContent = p.objetivo;

        const conCodigo = !p.sinCodigo;
        g.bloqueCodigo.hidden = !conCodigo;
        if (conCodigo) {
            const resaltar = !p.sinResaltado;
            pintarCodigo(g.html, p.html, resaltar ? lineasNuevas(previo?.html ?? "", p.html) : null);
            g.bloqueCss.hidden = !p.css;
            if (p.css) pintarCodigo(g.css, p.css, resaltar ? lineasNuevas(previo?.css ?? "", p.css) : null);
            g.leyenda.hidden = !resaltar;
        }

        g.lineas.innerHTML = p.lineas.map(([cod, texto]) => `<dt><code>${esc(cod)}</code></dt><dd>${esc(texto)}</dd>`).join("");
        g.porque.textContent = p.porque;

        g.anterior.disabled = i === 0;
        g.siguiente.textContent = i === PASOS.length - 1 ? "Hazlo tú →" : "Siguiente →";
        g.indice.querySelectorAll("button").forEach((b) => {
            if (Number(b.dataset.paso) === i) b.setAttribute("aria-current", "step");
            else b.removeAttribute("aria-current");
        });

        if (enfocar) g.titulo.focus();

        // Vista previa
        const rayos = p.vista === "rayosx";
        g.vistaTitulo.textContent = rayos ? "Así se ve la estructura del HTML (líneas discontinuas)" : p.vista === "objetivo" ? "El resultado final" : "Así queda ahora";
        const html = p.vista === "objetivo" ? HTML.pie : p.html ?? HTML.pie;
        const css = p.vista === "objetivo" ? ESTILOS.pie : p.css ?? "";
        const mio = ++pedido;
        await cargar(g.marco, documento(html, css, rayos));
        if (mio !== pedido) return;
        const doc = g.marco.contentDocument;
        if (rayos) etiquetarRayosX(doc);
        // El marco se ajusta a la altura real del contenido (más 4px de los bordes del iframe).
        escalaGuia.alto = Math.max(120, Math.ceil(doc.body.getBoundingClientRect().height) + 4);
        ajustar(escalaGuia);
    }

    g.anterior.addEventListener("click", () => { if (paso > 0) mostrarPaso(paso - 1); });
    g.siguiente.addEventListener("click", () => {
        if (paso < PASOS.length - 1) mostrarPaso(paso + 1);
        else cambiarModo("practica");
    });
    g.indice.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (b) mostrarPaso(Number(b.dataset.paso));
    });

    /* ------------------------------------------------------------------
       Hazlo tú
       ------------------------------------------------------------------ */
    const PIEZAS = [
        { id: "pagina", nombre: "la página", sel: ".pagina", n: 1, texto: 'un <div class="pagina">' },
        { id: "cabecera", nombre: "la cabecera", sel: ".pagina > .cabecera", n: 1, tag: "HEADER", texto: 'un <header class="cabecera"> dentro de la página' },
        { id: "cab-cajas", nombre: "las cajas de la cabecera", sel: ".cabecera > .caja", n: 3, texto: "3 cajas (class=\"caja\") dentro de la cabecera" },
        { id: "principal", nombre: "la zona principal", sel: ".pagina > .principal", n: 1, tag: "MAIN", texto: 'un <main class="principal"> dentro de la página' },
        { id: "panel", nombre: "el panel", sel: ".principal > .panel", n: 1, tag: "SECTION", texto: 'un <section class="panel"> dentro de main' },
        { id: "panel-cajas", nombre: "las cajas del panel", sel: ".panel > .caja", n: 3, texto: "3 cajas dentro del panel" },
        { id: "ancha", nombre: "la caja ancha", sel: ".panel > .caja.ancha", n: 1, texto: 'una caja del panel con las clases "caja ancha"' },
        { id: "grande", nombre: "la caja grande", sel: ".principal > .caja.grande", n: 1, texto: 'una caja con las clases "caja grande" dentro de main, fuera del panel' },
        { id: "pie", nombre: "el pie", sel: ".pagina > .pie", n: 1, tag: "FOOTER", texto: 'un <footer class="pie"> dentro de la página' },
        { id: "pie-cajas", nombre: "las cajas del pie", sel: ".pie > .caja", n: 5, texto: "5 cajas dentro del pie" }
    ];

    const REQUIERE = [
        { sel: ".cabecera", prop: "display", valor: "flex", texto: "La cabecera usa display: flex" },
        { sel: ".principal", prop: "display", valor: "grid", texto: "La zona principal usa display: grid" },
        { sel: ".panel", prop: "display", valor: "grid", texto: "El panel usa display: grid" },
        { sel: ".pie", prop: "display", valor: "flex", texto: "El pie usa display: flex" }
    ];

    const GRUPOS = [
        { nombre: "El marco de la página", piezas: ["pagina"] },
        { nombre: "La cabecera y sus 3 cajas", piezas: ["cabecera", "cab-cajas"] },
        { nombre: "La zona central (panel y caja grande)", piezas: ["principal", "panel", "panel-cajas", "grande"] },
        { nombre: "El pie y sus 5 cajas", piezas: ["pie", "pie-cajas"] }
    ];

    const PISTAS = [
        "Empieza por el HTML y por los padres: la página y sus tres zonas (header, main y footer). Después las cajas.",
        'Cada caja es <div class="caja"></div>. La primera del panel lleva class="caja ancha" y la de la derecha, class="caja grande".',
        "En el CSS, primero el aspecto (bordes y radios de .pagina, de .cabecera/.panel/.pie y de .caja). Después el layout: flex en la página (columna), la cabecera y el pie; grid en .principal y .panel.",
        "Tres detalles: justify-content: space-evenly en la cabecera, grid-column: span 2 en .caja.ancha y height: auto en .caja.grande."
    ];

    const CSS_INICIAL = R.reset + "\n\n";

    const x = {
        html: $("ex-html"), css: $("ex-css"), pista: $("ex-pista"), pistas: $("ex-pistas"),
        marcoObjetivo: $("marco-objetivo"), marcoTuyo: $("marco-tuyo"),
        resumen: $("ex-resumen"), lineas: $("ex-lineas"), resuelto: $("ex-resuelto"),
        solHtml: $("ex-sol-html"), solCss: $("ex-sol-css")
    };
    const escalaObjetivo = registrarEscala($("escala-objetivo"), x.marcoObjetivo);
    const escalaTuyo = registrarEscala($("escala-tuyo"), x.marcoTuyo);
    let practicaLista = false;
    let pistasMostradas = 0;
    let temporizador = null;

    x.solHtml.textContent = HTML.pie;
    x.solCss.textContent = ESTILOS.pie;

    function piezas(doc, sel) { return [...doc.querySelectorAll(sel)]; }

    function medir(doc, el) {
        const pagina = doc.querySelector(".pagina").getBoundingClientRect();
        const r = el.getBoundingClientRect();
        return { x: r.left - pagina.left, y: r.top - pagina.top, w: r.width, h: r.height };
    }

    function describirDiferencia(nombre, t, e) {
        const partes = [];
        const dx = Math.round(t.x - e.x);
        const dy = Math.round(t.y - e.y);
        const mov = [];
        if (Math.abs(dx) > TOLERANCIA) mov.push(`${Math.abs(dx)}px más a la ${dx < 0 ? "izquierda" : "derecha"}`);
        if (Math.abs(dy) > TOLERANCIA) mov.push(`${Math.abs(dy)}px más ${dy < 0 ? "arriba" : "abajo"}`);
        if (mov.length) partes.push(`está ${mov.join(" y ")} de lo debido`);
        if (Math.abs(t.w - e.w) > TOLERANCIA || Math.abs(t.h - e.h) > TOLERANCIA) {
            partes.push(`mide ${Math.round(t.w)}×${Math.round(t.h)} y debería medir ${Math.round(e.w)}×${Math.round(e.h)}`);
        }
        return `${nombre}: ${partes.join(" y ")}.`;
    }

    function ejecutarPruebas(docTuyo, docObjetivo) {
        const lineas = [];

        // 1. Estructura del HTML
        let fallo = null;
        for (const p of PIEZAS) {
            const hay = piezas(docTuyo, p.sel).length;
            if (hay !== p.n) {
                fallo = `${hay < p.n ? "Falta algo" : "Sobra algo"}: se esperaba ${p.texto}, y hay ${hay}.`;
                break;
            }
        }
        lineas.push({ ok: !fallo, texto: fallo ?? "La estructura del HTML es correcta: página, cabecera, zona principal y pie, con todas sus cajas." });

        // 2. Etiquetas semánticas
        let tagMal = null;
        for (const p of PIEZAS.filter((q) => q.tag)) {
            const el = docTuyo.querySelector(p.sel);
            if (el && el.tagName !== p.tag) { tagMal = `${p.nombre[0].toUpperCase() + p.nombre.slice(1)} debería ser un <${p.tag.toLowerCase()}> y es un <${el.tagName.toLowerCase()}>.`; break; }
        }
        lineas.push({ ok: !tagMal && !fallo, texto: tagMal ?? (fallo ? "Etiquetas semánticas: completa antes la estructura." : "Usas header, main, section y footer donde corresponde.") });

        // 3. Flex y grid donde toca
        for (const r of REQUIERE) {
            const el = docTuyo.querySelector(r.sel);
            const ok = Boolean(el) && docTuyo.defaultView.getComputedStyle(el).getPropertyValue(r.prop) === r.valor;
            lineas.push({ ok, texto: r.texto });
        }

        // 4. Posición y tamaño de cada pieza, por grupos
        if (!docTuyo.querySelector(".pagina")) {
            lineas.push({ ok: false, texto: "Posiciones y tamaños: falta la página (class=\"pagina\"), así que no se puede medir nada." });
            return lineas;
        }
        for (const grupo of GRUPOS) {
            let problema = null;
            {
                for (const id of grupo.piezas) {
                    const p = PIEZAS.find((q) => q.id === id);
                    const esperados = piezas(docObjetivo, p.sel);
                    const tuyos = piezas(docTuyo, p.sel);
                    for (let i = 0; i < esperados.length; i++) {
                        const nombre = esperados.length > 1 ? `${p.nombre} (la ${i + 1})` : p.nombre;
                        if (!tuyos[i]) { problema = `Falta ${nombre}.`; break; }
                        const e = medir(docObjetivo, esperados[i]);
                        const t = medir(docTuyo, tuyos[i]);
                        const ok = Math.abs(t.x - e.x) <= TOLERANCIA && Math.abs(t.y - e.y) <= TOLERANCIA &&
                                   Math.abs(t.w - e.w) <= TOLERANCIA && Math.abs(t.h - e.h) <= TOLERANCIA;
                        if (!ok) { problema = describirDiferencia(nombre[0].toUpperCase() + nombre.slice(1), t, e); break; }
                    }
                    if (problema) break;
                }
            }
            lineas.push({ ok: !problema, texto: problema ?? `${grupo.nombre}: todo está en su sitio.` });
        }
        return lineas;
    }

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
        if ((limpio.match(/{/g) || []).length !== (limpio.match(/}/g) || []).length) avisos.push("Hay llaves { } sin cerrar.");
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

    function actualizarPractica() {
        if (!practicaLista) return;
        const docTuyo = x.marcoTuyo.contentDocument;
        docTuyo.body.innerHTML = x.html.value;
        docTuyo.getElementById("u").textContent = x.css.value;

        const lineas = ejecutarPruebas(docTuyo, x.marcoObjetivo.contentDocument);
        const avisos = [...avisosDeHtml(x.html.value), ...avisosDeCss(x.css.value)];
        const pasadas = lineas.filter((l) => l.ok).length;
        const resuelto = pasadas === lineas.length;

        x.resumen.textContent = resuelto ? `Todas las pruebas superadas (${pasadas}/${lineas.length})` : `${pasadas}/${lineas.length} pruebas superadas`;
        x.resumen.className = "consola-resumen" + (resuelto ? " ok" : "");
        x.lineas.innerHTML =
            avisos.map((a) => `<li class="aviso">${esc(a)}</li>`).join("") +
            lineas.map((l) => `<li class="${l.ok ? "ok" : "mal"}">${esc(l.texto)}</li>`).join("");
        x.resuelto.hidden = !resuelto;

        guardado.practica = { html: x.html.value, css: x.css.value, resuelto: Boolean(guardado.practica?.resuelto) || resuelto };
        escribirGuardado();
    }

    async function iniciarPractica() {
        if (practicaLista) return;
        x.html.value = guardado.practica?.html ?? "";
        x.css.value = guardado.practica?.css ?? CSS_INICIAL;
        ajustar(escalaObjetivo);
        ajustar(escalaTuyo);
        await Promise.all([
            cargar(x.marcoObjetivo, documento(HTML.pie, ESTILOS.pie, false)),
            cargar(x.marcoTuyo, documento("", "", false))
        ]);
        practicaLista = true;
        actualizarPractica();
    }

    // Tab escribe dos espacios; Esc libera el teclado para poder salir del editor.
    function prepararEditor(area) {
        let liberarTab = false;
        area.addEventListener("input", () => {
            clearTimeout(temporizador);
            temporizador = setTimeout(actualizarPractica, 120);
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
    prepararEditor(x.html);
    prepararEditor(x.css);

    x.pista.addEventListener("click", () => {
        if (pistasMostradas >= PISTAS.length) return;
        const li = document.createElement("li");
        li.textContent = PISTAS[pistasMostradas++];
        x.pistas.append(li);
        x.pista.textContent = `Pista (${pistasMostradas}/${PISTAS.length})`;
        x.pista.disabled = pistasMostradas >= PISTAS.length;
    });

    $("ex-reiniciar").addEventListener("click", () => {
        x.html.value = "";
        x.css.value = CSS_INICIAL;
        actualizarPractica();
        x.html.focus();
    });

    /* ------------------------------------------------------------------
       Cambio de modo
       ------------------------------------------------------------------ */
    function cambiarModo(modo) {
        const practica = modo === "practica";
        $("panel-guia").hidden = practica;
        $("panel-practica").hidden = !practica;
        $("modo-guia").setAttribute("aria-selected", String(!practica));
        $("modo-practica").setAttribute("aria-selected", String(practica));
        if (practica) {
            iniciarPractica();
            window.scrollTo(0, document.querySelector(".modos").offsetTop - 12);
        } else {
            ajustar(escalaGuia);
        }
    }

    $("modo-guia").addEventListener("click", () => cambiarModo("guia"));
    $("modo-practica").addEventListener("click", () => cambiarModo("practica"));

    mostrarPaso(0, false);
})();
