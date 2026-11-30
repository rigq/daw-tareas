PROYECTO INTEGRADOR • GUÍA DEL ESTUDIANTE
Centro de Control de Expedición Científica
Especificaciones técnicas paso a paso en 3 archivos (index.html → styles.css → main.js) — Clases 1 a 5
Metodología de trabajo en clase: Construiremos esta aplicación web trabajando en tres archivos separados
dentro de la misma carpeta: index.html, styles.css y main.js. En cada clase avanzaremos en orden estricto: [PASO
1 • HTML] maquetamos la estructura, [PASO 2 • CSS] aplicamos el diseño y [PASO 3 • JS] programamos la lógica.
No pases al siguiente bloque sin comprobar en el navegador que el anterior funciona.
CLASE 1
Arquitectura del proyecto y cabecera con indicadores dinámicos
Objetivo: Preparar los 3 archivos en la misma carpeta, enlazar CSS y JS, y crear la cabecera superior con marcadores
dinámicos.
[PASO 1 • index.html] Crea la estructura base y la tarjeta superior
▸ Configuración del documento: Crea un documento HTML5 con lang="es", <meta charset="UTF-8">, <meta
name="viewport" content="width=device-width, initial-scale=1.0"> y <title>Centro de Control de Expedición</title>.
▸ Fuentes y enlace CSS en <head>: Importa las fuentes de Google Fonts ('Orbitron' con pesos 600 y 800, y 'Rajdhani'
con pesos 400 y 600) y enlaza la hoja de estilos local con <link rel="stylesheet" href="styles.css">.
▸ Tarjeta de cabecera en <body>: Crea un <div class="caja"> que contenga: un <h1> con el texto '🔬 Centro de Control
de Expedición Científica', un <p> descriptivo ('Registra muestras planetarias, calcula costos de análisis y valida alertas
de laboratorio.') y un segundo <p> con los marcadores <span id="nivel-lab">Nivel 1 - Iniciado</span> y <span
id="contador-muestras">0</span>.
▸ Enlace JavaScript: Justo antes de cerrar </body>, coloca <script src="main.js"></script>.
[PASO 2 • styles.css] Aplica el fondo espacial, tipografías y estilo de tarjeta (.caja)
▸ Regla para body: Asigna background-color: #030712, color: #f3f4f6, font-family: 'Rajdhani', sans-serif, margin: 0 y
padding: 20px.
▸ Regla agrupada h1, h2, h3: Asigna font-family: 'Orbitron', sans-serif y color: #38bdf8.
▸ Clase .caja: Define background-color: rgba(17, 24, 39, 0.9), border: 1px solid #334155, border-radius: 15px, padding:
20px, margin: 20px auto y max-width: 950px.
[PASO 3 • main.js] Verifica la conexión entre archivos
▸ Mensaje en consola: Escribe console.log("Sistema del laboratorio conectado correctamente."); para comprobar en
la consola del navegador (tecla F12) que main.js carga sin errores.
CLASE 2
Formulario de captura en dos columnas y modelado de datos (Clase y Map)
Objetivo: Construir la zona izquierda donde el usuario escribe datos, estilizar los controles y crear en JS la clase
MuestraCientifica y las colecciones.
[PASO 1 • index.html] Maqueta la tarjeta dividida con el formulario a la izquierda
▸ Contenedor de dos columnas: Debajo de la primera caja (y antes de <script>), crea un <div class="caja doscolumnas"> con dos bloques <div> internos: el izquierdo para el formulario y el derecho reservado para las Clases 4 y
5.
▸ Controles del formulario (columna izquierda): Agrega un <h2> ('Registrar Nueva Muestra') y tres campos con sus
<label for="...">: (1) <input type="text" id="codigo" class="campo-texto" placeholder="Ej: MARTE-99">, (2) <select
id="planeta"> con tres <option> de valores exactos 'Luna', 'Marte' y 'Europa', y (3) <input type="number" id="peso"
class="campo-texto" placeholder="Ej: 120">.
▸ Botón guardar y caja de estado: Debajo de los inputs, añade <button class="boton"
onclick="registrarMuestra()">Analizar y Guardar Muestra</button> y <div id="consola-estado" class="alerta">Sistema
listo para recibir datos.</div>.
[PASO 2 • styles.css] Estiliza la cuadrícula, los inputs, el botón y la caja de alerta
▸ Clase .dos-columnas: Configura display: grid, grid-template-columns: 1fr 1fr y gap: 20px.
▸ Selector agrupado .campo-texto, select: Configura width: 92%, padding: 10px, margin: 8px 0 14px 0, backgroundcolor: #0f172a, border: 1px solid #38bdf8, border-radius: 6px y color: #fff.
▸ Clases .boton y .boton:hover: Para .boton usa width: 100%, padding: 12px, background-color: #2563eb, color:
white, font-family: 'Orbitron', sans-serif, font-weight: bold, border: none, border-radius: 8px, cursor: pointer y margintop: 8px. En :hover cambia a background-color: #38bdf8 y color: #030712.
▸ Clase .alerta: Configura padding: 12px, border-radius: 8px, margin-top: 12px, background-color: #0f172a y border:
1px solid #38bdf8.
[PASO 3 • main.js] Define la clase MuestraCientifica y las colecciones Map, Array y Set
▸ Clase MuestraCientifica: Define constructor(codigo, planeta, peso, costoPorGramo) que guarde this.codigo en
mayúsculas (.toUpperCase()), this.planeta, this.peso y calcule this.costoTotal = peso * costoPorGramo. Añade el
método obtenerClasificacion() que devuelva 'Muestra Pesada (Prioridad Alta)' si peso >= 300, 'Muestra Estándar' si
peso >= 100, o 'Micromuestra' si es menor.
▸ Colecciones globales: Declara const tarifasPorPlaneta = new Map([["Luna", 10], ["Marte", 25], ["Europa", 50]]);, un
Array vacío let historialMuestras = []; y dos Set vacíos: let codigosRegistrados = new Set(); y let planetasConMuestras =
new Set();.
CLASE 3
Lectura del DOM, validaciones y manejo de excepciones (try / catch)
Objetivo: Programar el botón 'Analizar y Guardar Muestra' para leer los inputs, validar errores con throw / try / catch y
guardar objetos.
[PASO 1 • index.html] Verificación de identificadores
▸ Sin cambios en HTML: Comprueba que los id exactos 'codigo', 'planeta', 'peso' y 'consola-estado' estén escritos sin
errores tipográficos.
[PASO 2 • styles.css] Agrega las clases de color para mensajes de error y éxito
▸ Clases .error y .ok: Define .error con color: #f87171 y font-weight: bold, y .ok con color: #4ade80 y font-weight:
bold.
[PASO 3 • main.js] Programa registrarMuestra() y escribirConsola()
▸ Captura de valores: Dentro de function registrarMuestra(), lee el código con
document.getElementById("codigo").value.trim(), el planeta con .value y el peso convertido con
Number(document.getElementById("peso").value).
▸ Validaciones en bloque try / catch: Lanza throw new Error(...) si: (1) codigoInput === "", (2)
codigosRegistrados.has(codigoInput.toUpperCase()) es verdadero, o (3) isNaN(pesoInput) || pesoInput <= 0 ||
pesoInput > 500. Captura en catch (error) y muestra error.message con tipo "error".
▸ Registro, limpieza y consola: Si todo es válido, obtén la tarifa con tarifasPorPlaneta.get(planetaInput), crea new
MuestraCientifica(...), guárdala con .push() en el Array y con .add() en ambos Set, vacía los inputs de código y peso
(.value = "") y llama a escribirConsola(mensaje, "ok"), función que inyecta <span class="${tipo}">${mensaje}</span>
en #consola-estado.
CLASE 4
Tabla dinámica con bucles (for...of) y subida de nivel en tiempo real
Objetivo: Maquetar la tabla de resultados y el panel de planetas activos, y programarlos en JS para actualizarse
automáticamente.
[PASO 1 • index.html] Agrega el bloque de planetas (Set) y la tarjeta inferior con la tabla
▸ Columna derecha (Set): Dentro del <div> derecho de la tarjeta dividida, añade <h3>Planetas con Muestras Activas
(Set)</h3> y <div id="lista-planetas" class="alerta">Ninguno</div>.
▸ Tarjeta inferior con tabla: Debajo de la tarjeta de dos columnas, crea una tercera <div class="caja"> con un <h2>
('Base de Datos de Muestras Registradas') y una <table class="tabla-datos"> con <thead> (5 columnas: Código,
Planeta, Peso (g), Costo Análisis, Clasificación) y <tbody id="cuerpo-tabla"> con una fila inicial <td colspan="5">No hay
muestras registradas todavía.</td>.
[PASO 2 • styles.css] Estiliza la tabla y sus celdas
▸ Reglas de .tabla-datos: Aplica width: 100%, border-collapse: collapse y margin-top: 15px a .tabla-datos. Aplica
border: 1px solid #475569, padding: 10px y text-align: left a .tabla-datos th, .tabla-datos td. Pinta .tabla-datos th con
background-color: #1e293b y color: #38bdf8.
[PASO 3 • main.js] Programa actualizarTabla() y actualizarProgreso()
▸ Función actualizarTabla(): Vacía tbody.innerHTML = "", recorre historialMuestras con for (let muestra of
historialMuestras) agregando (+=) cada fila <tr> con sus 5 celdas <td> (usando muestra.obtenerClasificacion() en la
última), y muestra los planetas únicos en #lista-planetas mediante Array.from(planetasConMuestras).join(" | ").
▸ Función actualizarProgreso(): Actualiza #contador-muestras con historialMuestras.length y cambia #nivel-lab a
'Nivel 2 - Investigador Activo 🔬' si total >= 2, o 'Nivel 3 - Director Científico ⭐' si total >= 4. Llama a actualizarTabla() y
actualizarProgreso() dentro de registrarMuestra() justo antes de escribirConsola().
CLASE 5
Reporte estadístico con bucle clásico (for) y diseño adaptable (@media)
Objetivo: Añadir el botón de reporte total y el panel de resumen científico, calcular sumas/promedios en JS y adaptar
columnas a móviles.
[PASO 1 • index.html] Agrega el segundo botón y el panel de resumen científico
▸ Botón de reporte (columna izquierda): Debajo del botón de guardar muestra, agrega <button class="boton botonsecundario" onclick="calcularEstadisticas()">Calcular Reporte Total</button>.
▸ Panel de resumen (columna derecha): Encima del <h3> de planetas activos, añade <h2>Resumen Científico</h2> y
<div id="resumen-datos" class="alerta">Aún no hay cálculos generados. Registra muestras y pulsa "Calcular Reporte
Total".</div>.
[PASO 2 • styles.css] Estiliza el botón secundario y añade la media query para móviles
▸ Clase .boton-secundario y @media: Define .boton-secundario con background-color: #0f766e y añade @media
(max-width: 768px) { .dos-columnas { grid-template-columns: 1fr; } } para apilar las columnas en pantallas estrechas.
[PASO 3 • main.js] Programa calcularEstadisticas() con acumuladores y bucle for
▸ Cálculo de totales y promedio: Valida con try/catch que historialMuestras.length > 0. Usa dos acumuladores
(pesoAcumulado y presupuestoTotal) y un bucle for clásico (for (let i = 0; i < historialMuestras.length; i++)) para
sumarlos, calcula el promedio con .toFixed(1) e imprime los 4 párrafos de resultado en #resumen-datos.