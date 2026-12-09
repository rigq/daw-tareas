// DIW · Diseño de interfaces: test, tarjetas y laboratorios de Flexbox, Grid, color y clamp().
(window.MATERIAS ??= {}).diw = (() => {
  const Q = (q, ok, no, e = '') => ({ q, ok, no, e });
  const test = [
    Q('¿De dónde viene la palabra "diseño" y qué significa diseñar?', 'Del italiano *disegno* (designio): prever la solución a un problema', ['Del inglés *design*: decorar un producto', 'Del latín *signum*: dibujar con arte', 'Del francés *dessin*: hacer bocetos bonitos'], 'Diseñar no es solo estética: en una app interna lo primero es que funcione.'),
    Q('¿Qué es una interfaz?', 'La vía de comunicación entre dos sistemas', ['La parte bonita de una web', 'El código CSS de una página', 'Un programa de diseño como Figma']),
    Q('¿Qué es una interfaz web?', 'Una interfaz de usuario que funciona sobre sistemas distribuidos', ['Cualquier pantalla de un móvil', 'La comunicación entre dos servidores', 'El HTML de una página sin CSS']),
    Q('¿Cuál de estas NO es una de las 5 claves del buen diseño?', 'Precio bajo', ['Durabilidad', 'Anticipación de interacciones', 'Experiencia de uso'], 'Las 5: utilidad y valor, experiencia de uso, resolución de problemas, durabilidad y anticipación de interacciones.'),
    Q('El valor **social** de una app es…', 'La imagen que proyectas al usarla', ['La necesidad que resuelve', 'El vínculo con momentos de tu vida', 'Lo que cuesta descargarla']),
    Q('El valor **emocional** de una app es…', 'El vínculo con momentos de tu vida, que explica que sigas usándola', ['Lo divertida que es', 'La imagen que das al usarla', 'Que resuelva una necesidad']),
    Q('El valor **funcional** de una app es…', 'Que resuelve una necesidad', ['Que es bonita', 'Que la usa mucha gente', 'Que te trae recuerdos']),
    Q('La durabilidad **cronológica** significa que…', 'El diseño no se queda anticuado con el tiempo', ['La estructura aguanta golpes', 'La web carga rápido', 'Se puede usar sin conexión']),
    Q('El diseño adaptativo (recolocar el contenido según la pantalla) es un ejemplo de…', 'Resolución de problemas', ['Durabilidad', 'Valor emocional', 'Anticipación de interacciones']),
    Q('Desactivar el botón "Pagar" hasta que el formulario esté completo es un ejemplo de…', 'Anticipación de interacciones', ['Durabilidad física', 'Valor social', 'Regla 60-30-10']),
    Q('En la regla 60-30-10, el 10 % es el color…', 'De acento, para lo que debe llamar la atención (botones de acción)', ['Base, normalmente el fondo', 'Secundario, para cabecera y tarjetas', 'Del texto']),
    Q('Una combinación de color **complementaria** usa…', '2 colores opuestos en el círculo cromático: máximo contraste', ['3 colores contiguos', 'Un color en 3 tonos', '3 colores en triángulo']),
    Q('Una combinación **análoga** usa…', '3 colores contiguos en el círculo: resultado armonioso', ['2 colores opuestos', '3 colores en triángulo', 'Blanco, negro y gris']),
    Q('Una combinación **monocromática** usa…', 'Un solo color en 3 tonos: resultado sobrio', ['3 colores contiguos', '2 colores opuestos', '3 colores en triángulo']),
    Q('Una combinación **triádica** usa…', '3 colores en triángulo en el círculo: muy colorida', ['3 colores contiguos', 'Un color en 3 tonos', '2 colores opuestos']),
    Q('Con `font-size: clamp(1rem, 0.9rem + 0.5vw, 1.25rem)`, en una pantalla enorme el texto mide…', '1.25rem: nunca pasa del máximo', ['0.9rem + 0.5vw sin límite', '1rem', 'Depende del navegador'], 'clamp(mínimo, preferido, máximo).'),
    Q('¿Qué es un token de diseño?', 'Un valor centralizado en una variable CSS de `:root` que se reutiliza en toda la web', ['Una clave para entrar en Figma', 'Una clase de Bootstrap', 'Una fuente de Google Fonts']),
    Q('¿Por qué en móvil se usa un ratio tipográfico de 1.125-1.2 y no 1.618?', 'Con 1.618 los títulos crecerían tanto que desbordarían la pantalla', ['Porque 1.618 no existe en CSS', 'Porque los móviles no admiten rem', 'Porque el móvil tiene más píxeles']),
    Q('`1rem` equivale a…', 'El tamaño de letra de la raíz (16 px por defecto)', ['El tamaño de letra del padre', '1 % del ancho de la ventana', 'Siempre 10 px']),
    Q('Con `box-sizing: border-box`…', 'El `width` incluye el padding y el borde', ['El `width` incluye también el margin', 'El padding se suma fuera del width', 'Los bordes desaparecen']),
    Q('Flexbox es un modelo…', 'Unidimensional: una fila o una columna', ['Bidimensional: filas y columnas a la vez', 'Solo para imágenes', 'Solo para tablas']),
    Q('Con `flex-direction: row`, `justify-content` reparte los elementos…', 'En horizontal (eje principal)', ['En vertical', 'En diagonal', 'Solo cuando hay wrap']),
    Q('¿Qué hace falta para ver el efecto de `align-items` en un contenedor flex en fila?', 'Que el contenedor tenga altura (por ejemplo `height: 25vh`)', ['Que los hijos tengan `order`', 'Poner `flex-wrap: wrap`', 'Usar `display: grid`']),
    Q('`flex-wrap: wrap` hace que…', 'Los elementos que no caben pasen a la línea siguiente', ['Se aprieten todos en una línea', 'Se oculten los que no caben', 'Se pongan en columna']),
    Q('`flex-shrink: 0` significa que el elemento…', 'No encoge aunque falte espacio', ['No crece', 'Desaparece', 'Se coloca el primero']),
    Q('Tres hijos con `flex-grow` 1, 1 y 2 y 400 px libres. ¿Cuánto extra recibe cada uno?', '100, 100 y 200 px', ['133 px cada uno', '200, 200 y 400 px', '100, 100 y 400 px'], 'Se reparte en 1 + 1 + 2 = 4 partes.'),
    Q('¿Cuál es el valor por defecto de `flex-direction`?', '`row`', ['`column`', '`row-reverse`', '`wrap`']),
    Q('`justify-content: space-between` coloca…', 'El primero al inicio, el último al final y el resto repartido', ['Todos centrados', 'El mismo espacio a cada lado de cada uno', 'Todos al final']),
    Q('¿Qué propiedad cambia el orden visual de un hijo flex?', '`order`', ['`flex-basis`', '`align-self`', '`z-index`']),
    Q('Con `grid-template-columns: repeat(4, 1fr)`, ¿cuántas líneas verticales hay?', '5', ['4', '3', '8']),
    Q('`grid-column: 1 / -1` hace que el elemento…', 'Ocupe desde la primera hasta la última línea: todo el ancho', ['Ocupe solo la primera columna', 'Se salga de la rejilla', 'Desaparezca']),
    Q('Con `grid-template-columns: 1fr 2fr 1fr` en un contenedor de 80rem sin gap, las columnas miden…', '20rem, 40rem y 20rem', ['26,6rem cada una', '10rem, 20rem y 10rem', '1rem, 2rem y 1rem']),
    Q('`repeat(auto-fit, minmax(15rem, 1fr))` crea…', 'Tantas columnas como quepan, de 15rem como mínimo', ['Siempre 15 columnas', 'Una sola columna de 15rem', 'Columnas de 1fr sin mínimo']),
    Q('En `grid-template-areas`, cada string es…', 'Una fila de la rejilla', ['Una columna', 'Un elemento HTML', 'Un color']),
    Q('Mobile first significa…', 'Escribir primero los estilos de móvil y añadir `@media (min-width: …)` para pantallas grandes', ['Hacer solo la versión móvil', 'Usar `max-width` en todas las media queries', 'Diseñar en el móvil con una app']),
    Q('¿Cuál de estas medidas NO es relativa?', '`px`', ['`rem`', '`%`', '`vw`']),
    Q('¿Qué etiqueta semántica es para el contenido principal (una por página)?', '`<main>`', ['`<section>`', '`<article>`', '`<aside>`']),
    Q('Diferencia entre wireframe y mockup', 'El wireframe muestra la estructura; el mockup, el aspecto visual final', ['Son lo mismo', 'El mockup es navegable y el wireframe no', 'El wireframe lleva colores y el mockup no']),
    Q('¿Para qué sirve `<meta name="viewport" content="width=device-width, initial-scale=1.0">`?', 'Para que el móvil use su ancho real y no muestre la web en miniatura', ['Para cargar las fuentes', 'Para que la web sea accesible', 'Para activar Flexbox']),
  ];

  const T = (t, a, b) => ({ t, a, b });
  const tarjetas = [
    T('Diseño', '¿Qué es diseñar?', 'Prever la solución a un problema (del italiano *disegno*, designio). No es solo estética.'),
    T('Diseño', 'Interfaz, interfaz de usuario e interfaz web', 'Interfaz: comunicación entre dos sistemas. De usuario: entre una persona y un sistema. Web: interfaz de usuario sobre sistemas distribuidos.'),
    T('Diseño', 'Las 5 claves del buen diseño', 'Utilidad y valor · experiencia de uso · resolución de problemas · durabilidad · anticipación de interacciones (U-E-R-D-A).'),
    T('Diseño', 'Los 3 tipos de valor', 'Funcional (resuelve una necesidad) · social (la imagen que das) · emocional (el vínculo con tu vida).'),
    T('Diseño', 'Los dos tipos de durabilidad', 'Física (la estructura aguanta) y cronológica (no se queda anticuado).'),
    T('Diseño', 'Experiencia de uso', 'La satisfacción al usarlo: robusto, eficiente y potente, y a la vez sencillo, bonito y equilibrado.'),
    T('Color', 'Regla 60-30-10', '60 % color base (fondo) · 30 % secundario (cabecera, tarjetas) · 10 % acento (botones de acción).'),
    T('Color', 'Las 4 combinaciones del círculo cromático', 'Análoga (3 contiguos) · complementaria (2 opuestos) · monocromática (1 color, 3 tonos) · triádica (3 en triángulo).'),
    T('Tipografía', '¿Qué hace `clamp(mín, preferido, máx)`?', 'Usa el valor preferido (que crece con la pantalla al mezclar rem y vw), pero nunca baja del mínimo ni pasa del máximo.'),
    T('Tipografía', '¿Qué es un token de diseño?', 'Un valor guardado una vez en una variable CSS de `:root` (`--m`, `--xl`) y reutilizado en toda la web.'),
    T('Tipografía', 'Escala modular: ratios', 'Cada tamaño es el anterior × ratio. Móvil 1.125-1.2; escritorio 1.618 (escala áurea).'),
    T('Tipografía', '`rem`, `em`, `vw` y `vh`', 'rem: letra de la raíz (16 px) · em: letra del padre · vw / vh: 1 % del ancho / alto de la ventana.'),
    T('Caja', 'Modelo de caja (de dentro afuera)', 'Contenido → padding → border → margin.'),
    T('Caja', '¿Qué hace `box-sizing: border-box`?', 'Que el width incluya el padding y el borde.'),
    T('Caja', 'Etiquetas semánticas para maquetar un boceto', '`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`.'),
    T('Flexbox', 'Propiedades del contenedor flex', '`display:flex`, `flex-direction`, `flex-wrap`, `flex-flow`, `justify-content`, `align-items`, `align-content`, `gap`.'),
    T('Flexbox', 'Propiedades de los hijos flex', '`order`, `flex-grow`, `flex-shrink`, `flex-basis`, `flex` (atajo) y `align-self`.'),
    T('Flexbox', '`justify-content` y `align-items`', '`justify-content` reparte en el eje principal; `align-items` alinea en el secundario. Con `column` se intercambian.'),
    T('Flexbox', 'Valores de `justify-content`', '`flex-start` (defecto), `flex-end`, `center`, `space-between`, `space-around`, `space-evenly`.'),
    T('Flexbox', 'Valores de `align-items`', '`stretch` (defecto), `flex-start`, `flex-end`, `center`, `baseline`.'),
    T('Flexbox', '`flex-flow: column wrap` equivale a…', '`flex-direction: column` + `flex-wrap: wrap`.'),
    T('Flexbox', 'Centrar algo en horizontal y vertical', '`display:flex; justify-content:center; align-items:center;` y una altura en el contenedor.'),
    T('Flexbox', 'Logo a la izquierda y menú a la derecha', '`header { display:flex; justify-content:space-between; align-items:center; }`'),
    T('Grid', '¿Qué es `fr`?', 'Una fracción del espacio libre. `1fr 2fr` da a la segunda columna el doble.'),
    T('Grid', 'Ocupar todas las columnas', '`grid-column: 1 / -1;` (o `1 / 5` con 4 columnas, o `span 4`).'),
    T('Grid', 'Rejilla responsive sin media queries', '`grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));`'),
    T('Grid', 'Cómo funciona `grid-template-areas`', 'Cada string es una fila y cada palabra una columna; los hijos se colocan con `grid-area: nombre`.'),
    T('Grid', '¿Flexbox o Grid?', 'Flexbox: una dimensión, para componentes (menús, botones). Grid: dos dimensiones, para la página y rejillas.'),
    T('Responsive', 'Mobile first', 'Estilos base para móvil y después `@media (min-width: 48rem) { … }` para pantallas grandes.'),
    T('Responsive', 'Imágenes que no se salen', '`img { max-width: 100%; height: auto; }`'),
    T('Por si acaso', 'Boceto, wireframe, mockup y prototipo', 'Boceto (a mano) → wireframe (estructura) → mockup (aspecto visual) → prototipo (navegable).'),
    T('Por si acaso', 'Principios POUR de accesibilidad', 'Perceptible, Operable, Comprensible, Robusto.'),
  ];

  // ---------- Laboratorios ----------
  const opciones = (id, lista, sel) => `<select id="${id}">${lista.map(v => `<option${v === sel ? ' selected' : ''}>${v}</option>`).join('')}</select>`;
  const cajaCss = 'border-radius:8px;display:grid;place-items:center;font-weight:700;min-height:44px;min-width:44px;padding:6px;';
  const colores = ['#c2185b', '#1d3fbf', '#0b7a75', '#e08a00', '#6a3fb5', '#d7263d'];

  function labFlex(el) {
    const P = {
      'Por defecto': { fd: 'row', fw: 'nowrap', jc: 'flex-start', ai: 'stretch', ac: 'stretch', gap: 8, n: 4, alto: 30, g1: 0, o1: 0 },
      'Centrar': { fd: 'row', fw: 'nowrap', jc: 'center', ai: 'center', ac: 'stretch', gap: 8, n: 1, alto: 30, g1: 0, o1: 0 },
      'Menú (space-between)': { fd: 'row', fw: 'nowrap', jc: 'space-between', ai: 'center', ac: 'stretch', gap: 8, n: 3, alto: 15, g1: 0, o1: 0 },
      'Tarjetas que bajan (wrap)': { fd: 'row', fw: 'wrap', jc: 'flex-start', ai: 'stretch', ac: 'flex-start', gap: 12, n: 9, alto: 40, g1: 0, o1: 0 },
      'Columna': { fd: 'column', fw: 'nowrap', jc: 'space-around', ai: 'center', ac: 'stretch', gap: 8, n: 3, alto: 40, g1: 0, o1: 0 },
    };
    el.innerHTML = `<h2>Laboratorio de Flexbox</h2><p>Cambia las propiedades del contenedor y mira qué pasa. Abajo tienes el CSS que lo produce.</p>
      <div class="barra">${Object.keys(P).map(k => `<button data-p="${k}">${k}</button>`).join('')}</div>
      <div class="ctrl">
        <label>flex-direction ${opciones('fd', ['row', 'column', 'row-reverse', 'column-reverse'])}</label>
        <label>flex-wrap ${opciones('fw', ['nowrap', 'wrap', 'wrap-reverse'])}</label>
        <label>justify-content ${opciones('jc', ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly'])}</label>
        <label>align-items ${opciones('ai', ['stretch', 'flex-start', 'flex-end', 'center', 'baseline'])}</label>
        <label>align-content ${opciones('ac', ['stretch', 'flex-start', 'flex-end', 'center', 'space-between', 'space-around'])}</label>
        <label>gap (px) <input id="gap" type="number" min="0" max="40"></label>
        <label>Número de cajas <input id="n" type="number" min="1" max="14"></label>
        <label>Alto del contenedor (vh) <input id="alto" type="number" min="10" max="70"></label>
        <label>Caja 1: flex-grow <input id="g1" type="number" min="0" max="5"></label>
        <label>Caja 1: order <input id="o1" type="number" min="-3" max="5"></label>
      </div>
      <div id="flex-cont" style="border:2px dashed var(--borde);border-radius:12px;padding:8px;background:var(--tinte);resize:horizontal;overflow:auto;max-width:100%"></div>
      <p class="nota">Puedes estrechar el contenedor arrastrando su esquina inferior derecha para ver el efecto de wrap.</p>
      <pre class="codigo"><code id="flex-css"></code></pre>`;
    const ids = ['fd', 'fw', 'jc', 'ai', 'ac', 'gap', 'n', 'alto', 'g1', 'o1'];
    const poner = p => ids.forEach(k => { el.querySelector('#' + k).value = p[k]; });
    const pinta = () => {
      const v = Object.fromEntries(ids.map(k => [k, el.querySelector('#' + k).value]));
      const c = el.querySelector('#flex-cont');
      c.style.cssText += `;display:flex;flex-direction:${v.fd};flex-wrap:${v.fw};justify-content:${v.jc};align-items:${v.ai};align-content:${v.ac};gap:${v.gap}px;height:${v.alto}vh`;
      const n = Math.max(1, Math.min(14, +v.n || 1));
      c.innerHTML = Array.from({ length: n }, (_, i) => `<div style="${cajaCss}background:${colores[i % colores.length]};color:#fff;width:${v.fw === 'nowrap' ? 'auto' : '22%'};font-size:${16 + (i % 3) * 4}px;${i === 0 ? `flex-grow:${v.g1};order:${v.o1};` : ''}">${i + 1}</div>`).join('');
      el.querySelector('#flex-css').textContent = `.contenedor {\n  display: flex;\n  flex-direction: ${v.fd};\n  flex-wrap: ${v.fw};\n  justify-content: ${v.jc};\n  align-items: ${v.ai};\n  align-content: ${v.ac};\n  gap: ${v.gap}px;\n  height: ${v.alto}vh;\n}${+v.g1 || +v.o1 ? `\n.caja:nth-child(1) {\n  flex-grow: ${v.g1};\n  order: ${v.o1};\n}` : ''}`;
    };
    el.addEventListener('input', pinta);
    el.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) { poner(P[b.dataset.p]); pinta(); } });
    poner(P['Por defecto']); pinta();
  }

  function labGrid(el) {
    const P = {
      '3 columnas iguales': { cols: 'repeat(3, 1fr)', filas: 'auto', gap: 10, n: 6, c1: 'auto', f1: 'auto' },
      '1fr 2fr 1fr': { cols: '1fr 2fr 1fr', filas: 'auto', gap: 10, n: 6, c1: 'auto', f1: 'auto' },
      'Caja 1 a todo lo ancho': { cols: 'repeat(3, 1fr)', filas: 'auto', gap: 10, n: 7, c1: '1 / -1', f1: 'auto' },
      'Caja 1 alta (2 filas)': { cols: 'repeat(3, 1fr)', filas: 'repeat(3, 60px)', gap: 10, n: 7, c1: 'auto', f1: '1 / 3' },
      'auto-fit + minmax': { cols: 'repeat(auto-fit, minmax(120px, 1fr))', filas: 'auto', gap: 10, n: 8, c1: 'auto', f1: 'auto' },
    };
    el.innerHTML = `<h2>Laboratorio de Grid</h2><p>Escribe los valores como en el examen. Si algo no es CSS válido, se marca en rojo.</p>
      <div class="barra">${Object.keys(P).map(k => `<button data-p="${k}">${k}</button>`).join('')}</div>
      <div class="ctrl">
        <label>grid-template-columns <input id="cols" class="hueco" spellcheck="false"></label>
        <label>grid-template-rows <input id="filas" class="hueco" spellcheck="false"></label>
        <label>gap (px) <input id="ggap" type="number" min="0" max="40"></label>
        <label>Número de cajas <input id="gn" type="number" min="1" max="16"></label>
        <label>Caja 1: grid-column <input id="c1" class="hueco" spellcheck="false"></label>
        <label>Caja 1: grid-row <input id="f1" class="hueco" spellcheck="false"></label>
      </div>
      <div id="grid-cont" style="border:2px dashed var(--borde);border-radius:12px;padding:8px;background:var(--tinte);resize:horizontal;overflow:auto;max-width:100%"></div>
      <pre class="codigo"><code id="grid-css"></code></pre>
      <h3>Áreas con nombre</h3><p>Edita las filas de <code>grid-template-areas</code> (una por línea, entre comillas) y las columnas.</p>
      <div class="dos"><div><label for="areas">grid-template-areas</label><textarea id="areas" spellcheck="false">"cabecera cabecera"
"lateral  contenido"
"pie      pie"</textarea><label for="acols">grid-template-columns</label> <input id="acols" class="hueco" value="1fr 3fr" spellcheck="false"></div>
      <div id="areas-cont" style="display:grid;gap:8px;min-height:240px"></div></div>`;
    const ids = ['cols', 'filas', 'ggap', 'gn', 'c1', 'f1'];
    const valido = (prop, v) => !window.CSS?.supports || CSS.supports(prop, v);
    const pinta = () => {
      const v = Object.fromEntries(ids.map(k => [k, el.querySelector('#' + k).value.trim()]));
      [['cols', 'grid-template-columns'], ['filas', 'grid-template-rows'], ['c1', 'grid-column'], ['f1', 'grid-row']].forEach(([k, p]) => {
        const ok = valido(p, v[k] || 'auto'); el.querySelector('#' + k).classList.toggle('mal', !ok);
      });
      const c = el.querySelector('#grid-cont');
      c.style.display = 'grid'; c.style.gridTemplateColumns = v.cols; c.style.gridTemplateRows = v.filas; c.style.gap = `${v.ggap}px`;
      const n = Math.max(1, Math.min(16, +v.gn || 1));
      c.innerHTML = Array.from({ length: n }, (_, i) => `<div style="${cajaCss}background:${colores[i % colores.length]};color:#fff;${i === 0 ? `grid-column:${v.c1 || 'auto'};grid-row:${v.f1 || 'auto'};` : ''}">${i + 1}</div>`).join('');
      el.querySelector('#grid-css').textContent = `.contenedor {\n  display: grid;\n  grid-template-columns: ${v.cols};\n  grid-template-rows: ${v.filas};\n  gap: ${v.ggap}px;\n}${v.c1 !== 'auto' || v.f1 !== 'auto' ? `\n.caja:nth-child(1) {\n  grid-column: ${v.c1};\n  grid-row: ${v.f1};\n}` : ''}`;
      // Áreas
      const a = el.querySelector('#areas').value, ac = el.querySelector('#acols').value;
      const cont = el.querySelector('#areas-cont');
      const plantilla = a.split('\n').map(s => s.trim()).filter(Boolean).join(' ');
      const okA = valido('grid-template-areas', plantilla);
      el.querySelector('#areas').style.borderColor = okA ? '' : 'var(--rojo)';
      const nombres = [...new Set(plantilla.replace(/"/g, ' ').split(/\s+/).filter(x => x && x !== '.'))];
      cont.style.gridTemplateAreas = okA ? plantilla : ''; cont.style.gridTemplateColumns = ac;
      cont.innerHTML = okA ? nombres.map((nm, i) => `<div style="${cajaCss}grid-area:${nm};background:${colores[i % colores.length]};color:#fff">${nm}</div>`).join('') : '<p class="ko">Las filas no forman rectángulos o no tienen el mismo número de columnas.</p>';
    };
    el.addEventListener('input', pinta);
    el.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) { const p = P[b.dataset.p]; el.querySelector('#cols').value = p.cols; el.querySelector('#filas').value = p.filas; el.querySelector('#ggap').value = p.gap; el.querySelector('#gn').value = p.n; el.querySelector('#c1').value = p.c1; el.querySelector('#f1').value = p.f1; pinta(); } });
    el.querySelector('[data-p]').click();
  }

  function labColor(el) {
    el.innerHTML = `<h2>Laboratorio de color</h2><p>Elige un tono base y una combinación. A la derecha se aplica con la regla 60-30-10.</p>
      <div class="ctrl"><label>Tono base: <span id="tono-v"></span>° <input id="tono" type="range" min="0" max="359" value="200"></label>
      <label>Combinación ${opciones('comb', ['Análoga', 'Complementaria', 'Monocromática', 'Triádica'], 'Complementaria')}</label></div>
      <div class="dos"><div id="muestras"></div><div id="maqueta" style="border-radius:12px;overflow:hidden;border:1px solid var(--borde)"></div></div>
      <div id="reparto" style="display:flex;height:36px;border-radius:8px;overflow:hidden;margin-top:14px;font-weight:700;font-size:14px"></div>`;
    const hsl = (h, s, l) => `hsl(${((h % 360) + 360) % 360} ${s}% ${l}%)`;
    const pinta = () => {
      const h = +el.querySelector('#tono').value, comb = el.querySelector('#comb').value;
      el.querySelector('#tono-v').textContent = h;
      const juegos = {
        'Análoga': { c: [hsl(h - 30, 65, 50), hsl(h, 65, 50), hsl(h + 30, 65, 50)], d: '3 colores contiguos: armoniosa.' },
        'Complementaria': { c: [hsl(h, 65, 45), hsl(h + 180, 75, 50)], d: '2 colores opuestos: máximo contraste.' },
        'Monocromática': { c: [hsl(h, 60, 25), hsl(h, 60, 50), hsl(h, 60, 78)], d: 'Un color en 3 tonos: sobria.' },
        'Triádica': { c: [hsl(h, 70, 50), hsl(h + 120, 70, 50), hsl(h + 240, 70, 50)], d: '3 colores en triángulo: muy colorida.' },
      };
      el.querySelector('#muestras').innerHTML = Object.entries(juegos).map(([k, j]) => `<div style="margin-bottom:10px"><strong>${k}</strong> <span class="nota">${j.d}</span><div style="display:flex;gap:6px;margin-top:4px">${j.c.map(c => `<span style="flex:1;height:36px;border-radius:6px;background:${c}"></span>`).join('')}</div></div>`).join('');
      const j = juegos[comb].c;
      const base = hsl(h, 40, 94), secundario = comb === 'Monocromática' ? j[0] : j[0], acento = comb === 'Monocromática' ? j[1] : j[j.length - 1];
      el.querySelector('#maqueta').innerHTML = `<div style="background:${base};color:#1a1a1a;padding:14px;min-height:260px;display:grid;gap:10px">
        <div style="background:${secundario};color:#fff;padding:10px;border-radius:8px;font-weight:700">Cabecera (30 %)</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div style="background:${secundario};opacity:.85;color:#fff;padding:12px;border-radius:8px">Tarjeta</div><div style="background:${secundario};opacity:.85;color:#fff;padding:12px;border-radius:8px">Tarjeta</div></div>
        <p style="margin:0">Fondo y texto: color base (60 %).</p>
        <button style="background:${acento};color:#fff;border:0;justify-self:start">Comprar (acento, 10 %)</button></div>`;
      el.querySelector('#reparto').innerHTML = `<span style="flex:60;background:${base};color:#1a1a1a;display:grid;place-items:center">60 % base</span><span style="flex:30;background:${secundario};color:#fff;display:grid;place-items:center">30 %</span><span style="flex:10;background:${acento};color:#fff;display:grid;place-items:center">10</span>`;
    };
    el.addEventListener('input', pinta); pinta();
  }

  function labClamp(el) {
    el.innerHTML = `<h2>Laboratorio de <code>clamp()</code> y escala tipográfica</h2>
      <p>Mueve el ancho de la pantalla y mira cómo cambia el tamaño. 1rem = 16 px.</p>
      <div class="ctrl"><label>Mínimo (rem) <input id="cmin" type="number" step="0.05" value="2"></label>
        <label>Preferido: rem <input id="cbase" type="number" step="0.05" value="1.4"></label>
        <label>Preferido: + vw <input id="cvw" type="number" step="0.1" value="3"></label>
        <label>Máximo (rem) <input id="cmax" type="number" step="0.05" value="3.25"></label></div>
      <label>Ancho de la pantalla: <span id="w-v"></span> px <input id="ancho" type="range" min="320" max="1920" value="390" style="width:100%"></label>
      <pre class="codigo"><code id="clamp-css"></code></pre>
      <p id="clamp-res" style="font-weight:700"></p>
      <div style="border:1px solid var(--borde);border-radius:10px;padding:12px;background:var(--papel);overflow:hidden"><span id="clamp-txt" style="font-family:Archivo,sans-serif;font-weight:800;line-height:1.1">Título de ejemplo</span></div>
      <h3>Escala modular</h3><p>Base 16 px. Compara el ratio de móvil con el áureo de escritorio.</p>
      <div class="tabla"><table id="escala"></table></div>`;
    const pinta = () => {
      const g = id => +el.querySelector('#' + id).value;
      const W = g('ancho'), min = g('cmin') * 16, max = g('cmax') * 16, pref = g('cbase') * 16 + g('cvw') * W / 100;
      const px = Math.min(max, Math.max(min, pref));
      el.querySelector('#w-v').textContent = W;
      el.querySelector('#clamp-css').textContent = `h1 { font-size: clamp(${g('cmin')}rem, ${g('cbase')}rem + ${g('cvw')}vw, ${g('cmax')}rem); }`;
      el.querySelector('#clamp-res').innerHTML = `Preferido = ${g('cbase')} × 16 + ${g('cvw')} × ${W} / 100 = ${pref.toFixed(1)} px → mide <span style="color:var(--boli)">${px.toFixed(1)} px</span> ${pref < min ? '(manda el mínimo)' : pref > max ? '(manda el máximo)' : '(manda el preferido)'}`;
      el.querySelector('#clamp-txt').style.fontSize = `${px}px`;
      const filas = ['p', 'h4', 'h3', 'h2', 'h1'];
      el.querySelector('#escala').innerHTML = `<thead><tr><th>Nivel</th><th>Ratio 1.2 (móvil)</th><th>Ratio 1.618 (escritorio)</th></tr></thead><tbody>${filas.map((f, i) => `<tr><td>${f}</td><td>${(16 * 1.2 ** i).toFixed(1)} px</td><td>${(16 * 1.618 ** i).toFixed(1)} px</td></tr>`).join('')}</tbody>`;
    };
    el.addEventListener('input', pinta); pinta();
  }

  function lab(el) {
    el.innerHTML = ['flex', 'grid', 'color', 'clamp'].map(k => `<section class="hoja lab" id="lab-${k}"></section>`).join('');
    labFlex(el.querySelector('#lab-flex')); labGrid(el.querySelector('#lab-grid'));
    labColor(el.querySelector('#lab-color')); labClamp(el.querySelector('#lab-clamp'));
  }

  return { nombre: 'Diseño de interfaces', test, tarjetas, lab };
})();
