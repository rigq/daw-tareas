# Touny — especificación de diseño (Práctica 03, DIW)

Enunciado: web para venta de café de especialidad maquetada **principalmente con CSS Grid**
(Flexbox solo si algo es claramente imposible con Grid; nada de floats ni frameworks).
Mínimo: inicio, catálogo de todos los cafés, historia de la empresa y de sus cafés.
Entrega: proyecto en ZIP.

## 1. La marca

**Touny** es una microtostaduría de Valencia (desde 2019). Compra directamente a fincas y vende
café de especialidad, cafeteras y accesorios para prepararlo en casa. *Touny* viene de su
fundador, Fabrizio Rigatouny, nacido en Venecia, que pasó diez años recorriendo países cafeteros
(de Etiopía a Brasil) buscando la mejor taza antes de abrir el tostador en Valencia. Tono: cercano, concreto, sin palabrería de "experiencia premium". Frases cortas.

**Idea central: el tueste como identidad.** El tueste decide el sabor; Touny tuesta claro para que
se note el origen. Todo el sistema visual sale de la **escala de tueste** (del grano crudo al casi
negro). Cada café lleva el color exacto de su tueste: el color es información, no decoración.

Lema: *Tostamos claro para que sepa a su origen.*

## 2. Tokens

### Color

Escala de tueste (8 pasos). Touny solo trabaja los pasos 2–5; los 6–8 existen en la escala para
explicar por qué no los hace.

| Paso | Nombre | Hex | Texto encima |
|---|---|---|---|
| 1 | Crudo | `#C9CDB0` | tinta |
| 2 | Canela | `#D9B98A` | tinta |
| 3 | Claro | `#C49A68` | tinta |
| 4 | Avellana | `#A8774B` | blanco |
| 5 | Medio | `#8A5A36` | blanco |
| 6 | Tostado | `#6B4128` | blanco |
| 7 | Oscuro | `#4A2C1C` | blanco |
| 8 | Muy oscuro | `#2E1C14` | blanco |

Base:
- Papel `#F7F7F4` — fondo (blanco frío, NO crema).
- Tinta `#1E1F1C` — texto principal.
- Gris báscula `#6E706A` — texto secundario (comprobar contraste AA sobre papel).
- Línea `#DCDDD6` — bordes y separadores finos.

Comprobar contraste AA de cada combinación texto/fondo; ajustar el hex del texto, nunca bajar AA.

### Tipografía (Google Fonts)

- **Hanken Grotesk** (300, 400, 600): logotipo, titulares, navegación, precios, botones.
  Titulares grandes en peso 300 con interletrado ligeramente negativo (-0.02em); el contraste
  viene del tamaño, no del peso.
- **Source Serif 4** (400, 400 italic, 600): texto de lectura (historia, descripciones, notas de cata).
  Interlineado 1.6 en serif, 1.4 en grotesca. Línea de lectura máx. ~68ch.
- Escala modular 1.25 con `clamp()` para tipografía fluida: `--t-0` 1rem … `--t-6` hasta ~6rem
  para el titular de portada.
- Prohibido: etiquetas en mayúsculas espaciadas, cursivas/colores para resaltar una sola palabra
  de un titular, flechas "→" en botones, fuente monoespaciada, separadores "·" en metadatos.

### Forma y espacio

- Rejilla base de **12 columnas** con `gap` de 1.5rem, márgenes laterales fluidos, ancho máx. ~1320px.
- Radios: 0 en bloques y fotos; 999px (píldora) solo en los controles (botones, filtros, chips de
  tueste). Dos radios, cada uno con significado: estructura recta, controles redondos.
- Sin sombras. La jerarquía se hace con espacio, tamaño y color.
- Espaciado en escala de 8px (`--s-1` 0.5rem … `--s-8` 8rem).

## 3. Principios

1. **El color de tueste es el único color.** No hay "color de acento" aparte: botones primarios en
   tinta, y el color aparece donde dice algo (el tueste de un café).
2. **Todo el atrevimiento en un sitio: la banda de tueste** de la portada. El resto, quieto.
3. **Grid visible en la composición:** anchos desiguales (7+5, 8+4, 4+4+4, 3+9), nunca filas
   infinitas de tarjetas idénticas. Alineación a la izquierda siempre; nada centrado salvo el
   contenido de las celdas de la banda.
4. **Grid con sentido:** donde se pueda, la posición en la rejilla codifica un dato
   (paso de tueste → columna; altitud → fila).
5. Una sola animación no provocada por el usuario: la entrada de la banda al cargar la portada.
   Lo demás solo reacciona a acciones (hover/focus/clic). Respetar `prefers-reduced-motion`.

## 4. Imágenes: placeholders

Por ahora **no hay fotos**. Cada imagen es un **placeholder diseñado** (un `<div>` o `<figure>`
con `aspect-ratio` fijo) que:
- usa como fondo el color de tueste del producto (o Línea `#DCDDD6` para cafeteras/accesorios),
- muestra en pequeño, abajo a la izquierda, qué foto irá ahí (ej. "Foto: bolsa Etiopía Guji 250 g"),
- tiene `role="img"` y `aria-label` descriptivo.

Las bolsas de café se dibujan como placeholder vertical (aspect-ratio 3/4) con el nombre del café
compuesto en Hanken Grotesk sobre el color de su tueste: deben leerse como "packaging", no como cajas
vacías. Así cambiarlas luego por `<img>` es trivial (misma caja, mismo `aspect-ratio`).

## 5. Contenido

### Cafés (8) — todos 250 g, con opción de 1 kg en la ficha

| Café | País / región | Finca | Altitud | Proceso | Tueste (paso) | Notas | 250 g |
|---|---|---|---|---|---|---|---|
| Guji Uraga | Etiopía, Guji | Cooperativa Uraga | 2150 m | Natural | 2 Canela | arándano, jazmín, cacao | 16,50 € |
| Nyeri Gatomboya | Kenia, Nyeri | Gatomboya | 1850 m | Lavado | 2 Canela | grosella negra, pomelo | 17,00 € |
| Huila Las Brisas | Colombia, Huila | Las Brisas (fam. Cuéllar) | 1750 m | Lavado | 3 Claro | panela, naranja, nuez | 13,50 € |
| Huehuetenango | Guatemala | El Injerto II | 1900 m | Lavado | 3 Claro | manzana roja, chocolate con leche | 14,00 € |
| Tarrazú Honey | Costa Rica | La Pastora | 1650 m | Honey | 3 Claro | miel, melocotón, almendra | 14,50 € |
| Gisenyi | Ruanda, Rubavu | Gisenyi Station | 1800 m | Lavado | 4 Avellana | ciruela, té negro | 15,00 € |
| Cerrado Mineiro | Brasil | Fazenda Santa Inês | 1150 m | Natural | 5 Medio | cacahuete, chocolate negro | 11,50 € |
| Descafeinado Huila | Colombia | (descafeinado con agua de caña) | 1700 m | Lavado | 4 Avellana | caramelo, cacao | 13,00 € |

El de Huila Las Brisas es el café con el que empezó la historia (ver Historia).
Cada café recomienda método: filtro (pasos 2–3) o espresso (pasos 4–5).

### Equipo (cafeteras y accesorios) — nombres genéricos, sin marcas reales

Cafeteras: Gotero cerámico 02 (24 €), Jarra de filtro de vidrio 6 tazas (49 €),
Prensa de émbolo 1 l (35 €), Cafetera de pistón manual (39 €), Cafetera italiana de acero 6 tazas (42 €).
Accesorios: Molinillo manual de muelas cónicas (89 €), Báscula con temporizador (45 €),
Hervidor de cuello de cisne (65 €), Filtros de papel 02 ×100 (6 €), Taza de gres Touny (14 €).

## 6. Páginas y composición

Archivos: `index.html`, `cafes.html`, `cafe-huila.html` (ficha, ejemplo de producto),
`equipo.html`, `historia.html`, `css/` (tokens.css, base.css, layout.css, componentes y páginas
como convenga), `js/` (mínimo imprescindible). Todas las páginas comparten cabecera y pie.

### Cabecera y pie (comunes)
- Cabecera en Grid: logotipo "touny" en minúsculas (Hanken 600) a la izquierda; navegación
  Cafés / Equipo / Historia; a la derecha "Cesta (2)". En móvil: menú desplegable con `<details>` o
  botón accesible.
- Pie en Grid de 12 col: dirección del tostador en Valencia, horario, enlaces, aviso de envío
  ("Tostamos los lunes y enviamos los martes").

### Inicio — `index.html`
1. **Banda de tueste (lo memorable).** Ocupa casi toda la primera pantalla.
   - Arriba a la izquierda: "Tostamos claro para que sepa a su origen." (Hanken 300, enorme) y un
     botón "Ver los cafés".
   - Debajo: la banda, un contenedor `display: grid` de 8 columnas, una por paso de tueste,
     cada celda con su color. Al pasar el ratón o enfocar con teclado (cada celda es un enlace o
     botón), esa celda se expande: el contenedor cambia `grid-template-columns`
     (p. ej. `1fr` → `4fr` para la activa) con transición, y la celda muestra el nombre del paso
     y los cafés de ese tueste (enlazan a la ficha / catálogo filtrado).
   - Celdas 6–8 (Tostado, Oscuro, Muy oscuro): al expandirse dicen
     "Aquí no tostamos. El tueste oscuro tapa el origen." 
   - Celda 1 (Crudo): "Así llega el grano a Valencia."
   - Animación de carga: las 8 celdas entran de izquierda a derecha en escalera (una sola vez).
   - En móvil la banda pasa a 8 filas (`grid-template-rows`), y se expande en vertical.
   - Implementación sugerida: `:has()` sobre el contenedor
     (`.banda:has(.paso-3:hover, .paso-3:focus-within) { grid-template-columns: ... }`) o una
     variable CSS que actualiza un JS mínimo. `grid-template-columns` es interpolable en
     navegadores actuales.
2. **Café del mes** (7+5 columnas): bolsa placeholder grande de Huila Las Brisas a la izquierda;
   a la derecha nombre, notas, precio, botón "Añadir a la cesta".
3. **Los otros cafés** (vista previa): 3 cafés en composición asimétrica (uno ocupa 2 filas) +
   enlace "Ver los 8 cafés".
4. **Equipo**: 8+4, una cafetera grande y dos accesorios apilados.
5. **Cómo trabajamos**: 3 pasos reales en secuencia (Compramos en finca → Tostamos claro los lunes →
   Enviamos el martes). Aquí sí van números, porque es una secuencia.

### Cafés — `cafes.html` (catálogo completo)
- Titular + una frase.
- Barra de filtros (Grid): por proceso (Todos, Lavado, Honey, Natural) y por método (Filtro,
  Espresso). Botones píldora con `aria-pressed`. JS mínimo para filtrar.
- **Interruptor de vista**: "Por tueste" / "Por altitud".
  - **Por tueste (por defecto):** la rejilla tiene 4 columnas = pasos 2, 3, 4, 5 (Canela, Claro,
    Avellana, Medio) con cabecera de color; cada café cae en su columna con `grid-column` según su
    tueste. La posición es el dato.
  - **Por altitud:** filas = franjas de altitud (2100+, 1900, 1700, 1500, <1300 m), columnas =
    procesos (Lavado, Honey, Natural). Cada café se coloca con `grid-row`/`grid-column` por sus datos.
    Etiquetas de altitud en el eje izquierdo.
  - En móvil ambas vistas pasan a una lista de una columna ordenada por el dato, con el chip de color.
- Cada café: bolsa placeholder (color de su tueste), nombre, país, notas, chip de tueste,
  precio, enlace a la ficha. Solo Huila tiene ficha real; las demás pueden enlazar a la misma ficha.

### Ficha de producto — `cafe-huila.html`
- Grid 7+5: a la izquierda la bolsa placeholder grande y dos placeholders pequeños (finca, grano).
- A la derecha: nombre, origen, precio, selector de peso (250 g / 1 kg) y molienda (grano,
  filtro, espresso, italiana), cantidad, "Añadir a la cesta" (al pulsar, confirmación visible
  "Añadido a la cesta" y el contador de la cabecera sube — JS mínimo).
- **Ficha técnica en Grid** (tabla de definiciones `dl` en 2 columnas): finca, región, altitud,
  variedad (Caturra, Castillo), proceso, tueste, cosecha (2026).
- **Posición en la escala**: la banda de 8 pasos en pequeño, con el paso 3 marcado.
- **Receta recomendada** (V60): 15 g, 250 ml, 93 °C, 2:45 — en 4 celdas de Grid, sobrias.

### Equipo — `equipo.html`
- Dos bloques: Cafeteras y Accesorios. Rejilla con `grid-template-columns: repeat(auto-fill, minmax(…))`
  pero rota por un elemento destacado que ocupa 2×2 (`grid-column: span 2; grid-row: span 2`).
- Cada producto: placeholder (gris Línea), nombre, una línea de para qué sirve, precio, botón.

### Historia — `historia.html`
- Inicio en 3+9: a la izquierda "2019" grande; a la derecha el relato de Fabrizio "Touny" Rigatouny
  (Venecia → diez años de fincas por el mundo → Huila → tostador de 5 kg en Russafa, Valencia).
- **Línea de tiempo en Grid** (es una secuencia, aquí sí van años): 2014 Huila, 2017 vuelta a
  Valencia, 2019 abre Touny, 2022 primer café comprado directamente a Las Brisas, 2025 tienda online.
  Cada hito como fila de Grid con el año en una columna estrecha.
- **Por qué tostamos claro**: la escala completa de 8 pasos explicada, cada paso con una frase
  (crudo: "verde y con olor a heno"; canela: "ácido, floral"; … muy oscuro: "solo sabe a tostado").
  Composición en Grid 8 columnas en escritorio, 2 en tablet, 1 en móvil.
- **Nuestros cafés**: cómo eligen fincas (altitud, proceso, relación directa), con un placeholder
  grande de foto de finca en 5+7.

## 7. Calidad mínima

- HTML semántico (header, nav, main, section con encabezados, footer), `lang="es"`.
- Responsive: escritorio, tablet (~768px) y móvil (~375px). Grid con `minmax`, `auto-fill`,
  áreas con nombre (`grid-template-areas`) para la cabecera y la ficha, y `subgrid` donde aporte
  (p. ej. alinear precio y botón entre tarjetas).
- Foco de teclado visible (anillo de 2px en tinta con offset), navegación completa por teclado.
- `prefers-reduced-motion`: sin animación de carga ni transición de la banda.
- Contraste AA.
- Comentarios en el CSS explicando qué técnica de Grid se usa en cada bloque (es para clase).
- Sin dependencias salvo Google Fonts.

## 8. Lo que decide el desarrollador

Nombres de clases, división exacta de archivos CSS, la copia secundaria (siguiendo el tono),
los breakpoints exactos y los detalles de interacción no especificados.
