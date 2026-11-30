(() => {
    "use strict";

    const COLORES = ["#ff7a59", "#ffc233", "#33c9a0", "#4cb0ff", "#a78bfa", "#ff8fb1", "#7bd957", "#ff9f43"];

    const FLEX = { display: "flex", gap: "4px" };
    const GRID = { display: "grid", gap: "4px" };

    /* Cada grupo: una propiedad y un dibujo por cada valor.
       "variaciones" lleva el CSS del contenedor, de las cajas o de la primera caja. */
    const vals = (prop, valores) => valores.map((v) => ({ etiqueta: v, contenedor: { [prop]: v } }));

    const GRUPOS_FLEX = [
        { prop: "flex-direction", texto: "hacia dónde van", columnas: 2, alto: 78, cajas: 3, base: FLEX,
          variaciones: vals("flex-direction", ["row", "row-reverse", "column", "column-reverse"]) },
        { prop: "justify-content", texto: "eje principal", columnas: 3, alto: 44, cajas: 3, base: FLEX,
          variaciones: vals("justify-content", ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"]) },
        { prop: "align-items", texto: "eje cruzado", columnas: 2, alto: 58, cajas: 3, base: FLEX,
          variaciones: vals("align-items", ["stretch", "flex-start", "center", "flex-end"]) },
        { prop: "flex-wrap", texto: "¿saltan de línea?", columnas: 2, alto: 58, cajas: 8, base: { ...FLEX, gap: "8px" },
          variaciones: vals("flex-wrap", ["nowrap", "wrap"]) },
        { prop: "flex", texto: "reparten el espacio sobrante", columnas: 2, alto: 44, cajas: 3, base: FLEX,
          variaciones: [
              { etiqueta: "(sin flex)", contenedor: {} },
              { etiqueta: "flex: 1", contenedor: {}, cajas: { flex: "1" } }
          ] }
    ];

    const GRUPOS_GRID = [
        { prop: "grid-template-columns", texto: "columnas", columnas: 2, alto: 80, cajas: 6, base: GRID,
          variaciones: vals("grid-template-columns", ["repeat(2, 1fr)", "repeat(3, 1fr)", "1fr 2fr", "2fr 1fr"]) },
        { prop: "justify-items", texto: "la caja en su celda, horizontal", columnas: 2, alto: 58, cajas: 4,
          base: { ...GRID, "grid-template-columns": "repeat(2, 1fr)", "grid-auto-rows": "24px" },
          variaciones: vals("justify-items", ["stretch", "start", "center", "end"]) },
        { prop: "align-items", texto: "la caja en su celda, vertical", columnas: 2, alto: 58, cajas: 4,
          base: { ...GRID, "grid-template-columns": "repeat(2, 1fr)", "grid-auto-rows": "24px" },
          variaciones: vals("align-items", ["stretch", "start", "center", "end"]) },
        { prop: "grid-column", texto: "una caja ocupa varias columnas", columnas: 2, alto: 58, cajas: 5,
          base: { ...GRID, "grid-template-columns": "repeat(3, 1fr)" },
          variaciones: [
              { etiqueta: "(sin regla)", contenedor: {} },
              { etiqueta: "span 2  (en la caja 1)", contenedor: {}, primero: { "grid-column": "span 2" } }
          ] },
        { prop: "gap", texto: "espacio entre filas y columnas", columnas: 2, alto: 58, cajas: 4,
          base: { ...GRID, "grid-template-columns": "repeat(2, 1fr)" },
          variaciones: [
              { etiqueta: "gap: 4px", contenedor: { gap: "4px" } },
              { etiqueta: "gap: 12px", contenedor: { gap: "12px" } }
          ] }
    ];

    function estilar(el, css) {
        for (const [prop, valor] of Object.entries(css)) el.style.setProperty(prop, valor);
    }

    function dibujo(grupo, variacion) {
        const d = document.createElement("div");
        d.className = "mini-dibujo";
        d.style.height = grupo.alto + "px";
        estilar(d, grupo.base);
        estilar(d, variacion.contenedor);
        for (let i = 0; i < grupo.cajas; i++) {
            const c = document.createElement("div");
            c.className = "caja";
            c.style.setProperty("--c", COLORES[i % COLORES.length]);
            c.textContent = i + 1;
            if (variacion.cajas) estilar(c, variacion.cajas);
            if (i === 0 && variacion.primero) estilar(c, variacion.primero);
            d.append(c);
        }
        return d;
    }

    function pintarGrupos(destino, grupos) {
        for (const g of grupos) {
            const sec = document.createElement("div");
            sec.className = "grupo-chuleta";
            sec.innerHTML = `<h3>${g.prop} <small>${g.texto}</small></h3>`;
            const rejilla = document.createElement("div");
            rejilla.className = "minis";
            rejilla.style.gridTemplateColumns = `repeat(${g.columnas}, 1fr)`;
            for (const v of g.variaciones) {
                const fig = document.createElement("figure");
                fig.className = "mini-item";
                fig.append(dibujo(g, v));
                const cap = document.createElement("figcaption");
                cap.textContent = v.etiqueta;
                fig.append(cap);
                rejilla.append(fig);
            }
            sec.append(rejilla);
            destino.append(sec);
        }
    }

    pintarGrupos(document.getElementById("grupos-flex"), GRUPOS_FLEX);
    pintarGrupos(document.getElementById("grupos-grid"), GRUPOS_GRID);

    document.getElementById("imprimir").addEventListener("click", () => window.print());
})();
