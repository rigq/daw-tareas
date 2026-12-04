# DIW · Diseño de interfaces web desde cero

[← Volver al plan](README.md)

## Qué entra y cómo es el examen

Lo dado en clase y en el campus:

- **Teoría 001 · Introducción al diseño**: qué es diseño e interfaz, las 5 claves del buen diseño, los 3 tipos de valor y el color.
- **Tipografía fluida y tokens** (`clamp()`, `rem`, `vw`, variables CSS).
- **Flexbox** (presentación de Borja Alcaraz) y **Grid Layout**.
- Prácticas: 01 (analizar una app), 02 (tienda de abrigos con Flexbox), 03 (web de café solo con Grid), 04 (un boceto maquetado con Flexbox y con Grid, con medidas relativas).

El examen vale el **60 %** del trimestre. Lo más probable en papel:

- Preguntas de **teoría** (definir, enumerar, poner ejemplos).
- **Te dan un boceto y escribes el HTML y el CSS** que lo reproduce, con Flexbox o con Grid y medidas relativas (como en la Práctica 04).

---

## Explicado desde cero

### 1. Qué es diseño y qué es una interfaz

- **Diseño** viene del italiano *disegno* (designio): **prever la solución a un problema** antes de construirla. No es solo que sea bonito: en una app interna de un banco o de la Administración lo primero es que **funcione**.
- **Interfaz**: la vía por la que **se comunican dos sistemas**.
  - **Interfaz de usuario**: comunica a una **persona** con un sistema (botones, menús, pantallas).
  - **Interfaz web**: una interfaz de usuario que funciona sobre **sistemas distribuidos** (en la web, cliente y servidor).

### 2. Las 5 claves del buen diseño

Apréndelas en orden y con un ejemplo cada una (truco: **"U-E-R-D-A"**: **U**tilidad, **E**xperiencia, **R**esolución, **D**urabilidad, **A**nticipación).

1. **Utilidad y valor**: sirve para algo y aporta valor. Hay **tres tipos de valor**:
   - **Funcional**: resuelve una necesidad. *X sirve para opinar; Instagram, para mostrar lo que te gusta.*
   - **Social**: la imagen que das al usarlo. *Usar X transmite compromiso; usar Instagram, estar a la moda.*
   - **Emocional**: el vínculo con momentos de tu vida; explica que sigas usándolo. *Las fotos de un viaje en Instagram.*
2. **Experiencia de uso**: la **satisfacción** al usarlo. Debe parecer robusto, eficiente y potente, y a la vez sencillo, bonito y equilibrado.
3. **Resolución de problemas**: resuelve **mejor** un problema que ya existía o resuelve uno **nuevo**. *Ejemplo: el diseño adaptativo, que recoloca el contenido según el tamaño de pantalla.*
4. **Durabilidad**: **física** (la estructura aguanta) y **cronológica** (no se queda anticuado).
5. **Anticipación de interacciones**: prever cómo lo va a usar la gente para **evitar usos incorrectos**. *Ejemplo: desactivar el botón "Pagar" hasta que el formulario esté completo.*

### 3. Color y tipografía

**Regla 60-30-10** (reparto de colores en una pantalla):
- **60 %** color **base** o dominante: da equilibrio (normalmente el fondo).
- **30 %** color **secundario**: equilibra con el base (cabecera, tarjetas).
- **10 %** color de **acento**: llama la atención (botones de acción, enlaces).

**Combinaciones en el círculo cromático**:

| Combinación | Cómo se eligen | Resultado |
|---|---|---|
| **Análoga** | 3 colores **contiguos** (amarillo, naranja, rojo) | Armoniosa, tranquila |
| **Complementaria** | 2 colores **opuestos** (azul y naranja) | Máximo contraste: uno principal y otro para detalles |
| **Monocromática** | **1 color en 3 tonos** (azul claro, medio, oscuro) | Sobria, elegante |
| **Triádica** | 3 colores en **triángulo** (rojo, amarillo, azul) | Muy colorida, viva |

**Tipografía fluida con tokens**:
- Un **token de diseño** es un valor guardado una vez y reutilizado en toda la web. En CSS son **variables** dentro de `:root`: `--s`, `--m`, `--xl`… Si cambias el token, cambia en todas partes.
- **Tipografía fluida**: el tamaño del texto crece **poco a poco** con el ancho de la pantalla, sin saltos. Se hace con **`clamp(mínimo, preferido, máximo)`**:
  - nunca baja del **mínimo** ni pasa del **máximo**;
  - el **preferido** mezcla `rem` (tamaño fijo de base) y `vw` (porcentaje del ancho de la ventana), y por eso crece con la pantalla.
- **Escala modular**: cada tamaño es el anterior multiplicado por un **ratio**. En móvil se usa un ratio pequeño (**1.125-1.2**) y en escritorio la **escala áurea (1.618)**; en móvil 1.618 haría los `h1` enormes y desbordarían.
- `1rem` = tamaño de letra de la raíz (**16 px** por defecto). El `line-height` se pone **sin unidad** (1.5).

```css
:root {
  --s:   clamp(1rem, 0.95rem + 0.25vw, 1.125rem);  /* párrafo */
  --xl:  clamp(1.6rem, 1.2rem + 2vw, 2.5rem);      /* h2 */
  --xxl: clamp(2rem, 1.4rem + 3vw, 3.25rem);       /* h1 */
}
h1 { font-size: var(--xxl); line-height: 1.15; }
p  { font-size: var(--s);   line-height: 1.5; }
```

### 4. Antes de maquetar: HTML semántico y modelo de caja

**HTML semántico**: usa etiquetas que dicen **qué es** cada parte. En un boceto, cada caja grande suele ser una de estas:

```html
<header>  cabecera (logo, título)
<nav>     menú de navegación
<main>    contenido principal (solo uno por página)
<section> sección temática
<article> contenido independiente (una tarjeta, una noticia)
<aside>   contenido lateral
<footer>  pie de página
```

**Modelo de caja**: todo elemento es una caja con capas, de dentro afuera: **contenido → `padding` (relleno) → `border` (borde) → `margin` (margen exterior)**.

```css
* { box-sizing: border-box; margin: 0; padding: 0; }
```
Con `box-sizing: border-box`, el `width` **incluye** el padding y el borde, así que un `width: 50%` ocupa de verdad la mitad. Ponlo siempre al principio.

### 5. Flexbox (una dimensión)

Flexbox coloca elementos **en una fila o en una columna**. Siempre hay un **contenedor** (al que le pones `display: flex`) y sus **hijos directos** (los *flex items*).

```html
<div class="contenedor">
  <div class="caja">1</div>
  <div class="caja">2</div>
  <div class="caja">3</div>
</div>
```

**Los dos ejes**: el **principal** va en la dirección de `flex-direction` (con `row`, horizontal) y el **secundario** es el perpendicular.
- `justify-content` reparte en el eje **principal** (con `row`: izquierda-derecha).
- `align-items` alinea en el eje **secundario** (con `row`: arriba-abajo). Para verlo, el contenedor necesita altura (`height: 25vh`).
- Si cambias a `flex-direction: column`, **se intercambian**.

**Propiedades del contenedor**:

| Propiedad | Valores | Qué hace |
|---|---|---|
| `display` | `flex` | Activa Flexbox |
| `flex-direction` | **`row`** · `column` · `row-reverse` · `column-reverse` | Dirección: fila (por defecto), columna o al revés |
| `flex-wrap` | **`nowrap`** · `wrap` · `wrap-reverse` | Si no caben: se aprietan en una línea (por defecto) o **saltan a la siguiente** |
| `flex-flow` | `row wrap`, `column nowrap`… | Atajo de `flex-direction` + `flex-wrap` |
| `justify-content` | **`flex-start`** · `flex-end` · `center` · `space-between` · `space-around` · `space-evenly` | Reparto en el eje principal |
| `align-items` | **`stretch`** · `flex-start` · `flex-end` · `center` · `baseline` | Alineación en el eje secundario |
| `align-content` | igual que `justify-content` + `stretch` | Reparte **las líneas** cuando hay `wrap` y varias filas |
| `gap` | `1rem`, `2%` | Espacio entre los hijos |

- `space-between`: el primero pegado al inicio, el último al final, el resto repartido.
- `space-around`: cada elemento con el mismo espacio a cada lado (en los extremos queda la mitad).
- `space-evenly`: todos los huecos iguales, también los de los extremos.

**Propiedades de los hijos**:

| Propiedad | Por defecto | Qué hace |
|---|---|---|
| `order` | `0` | Cambia el orden visual (menor número, antes) |
| `flex-grow` | `0` | Cuánto **crece** para ocupar el espacio libre. Con `1` en todos, se reparten igual; uno con `2` coge el doble de espacio libre |
| `flex-shrink` | `1` | Cuánto **encoge** si no cabe. Con `0` **no encoge** |
| `flex-basis` | `auto` | Tamaño inicial antes de crecer o encoger (`20%`, `200px`) |
| `flex` | `0 1 auto` | Atajo de grow, shrink y basis: `flex: 1` = todos iguales |
| `align-self` | — | Como `align-items`, pero solo para ese hijo |

**Recetas**:
```css
/* Centrar algo en horizontal y vertical */
.centrar { display: flex; justify-content: center; align-items: center; height: 100vh; }

/* Menú: logo a la izquierda, enlaces a la derecha */
header { display: flex; justify-content: space-between; align-items: center; }

/* Tarjetas que bajan de línea cuando no caben */
.tarjetas { display: flex; flex-wrap: wrap; gap: 2%; }
.tarjeta  { flex: 1 1 30%; }   /* 3 por fila; si no caben, bajan */
```

### 6. Grid Layout (dos dimensiones)

Grid divide el contenedor en **filas y columnas a la vez**, como una tabla, y colocas los hijos en sus celdas.

```css
.contenedor {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;   /* 3 columnas; la del medio el doble */
  grid-template-rows: auto 1fr auto;    /* 3 filas */
  gap: 1rem;                            /* hueco entre celdas */
}
```

- **`fr`** = una **fracción del espacio libre**. `1fr 1fr 1fr` son 3 columnas iguales; `1fr 2fr` reparte en 3 partes y da 2 a la segunda.
- **`repeat(3, 1fr)`** = `1fr 1fr 1fr`.
- **`repeat(auto-fit, minmax(15rem, 1fr))`**: crea **tantas columnas como quepan**, cada una de 15rem como mínimo. Es responsive sin media queries.

**Las líneas**: con 3 columnas hay **4 líneas verticales** (1, 2, 3, 4). Para que un hijo ocupe varias celdas:

```css
.cabecera { grid-column: 1 / 4; }     /* de la línea 1 a la 4 = las 3 columnas */
.cabecera { grid-column: 1 / -1; }    /* de la primera a la última línea */
.lateral  { grid-row: 2 / 4; }        /* ocupa las filas 2 y 3 */
.grande   { grid-column: span 2; }    /* ocupa 2 columnas desde donde esté */
```

**Áreas con nombre** (la forma más clara de maquetar un boceto):

```css
.pagina {
  display: grid;
  grid-template-columns: 1fr 3fr;
  grid-template-areas:
    "cabecera cabecera"
    "lateral  contenido"
    "pie      pie";
}
header { grid-area: cabecera; }
aside  { grid-area: lateral; }
main   { grid-area: contenido; }
footer { grid-area: pie; }
```
Cada string es una fila; cada palabra, una columna. Repetir un nombre hace que el área se extienda.

**Alinear dentro de las celdas**: `justify-items` (horizontal), `align-items` (vertical), `place-items: center` (las dos).

**¿Flexbox o Grid?**
- **Flexbox**: una dimensión. Para **componentes**: menús, filas de botones, centrar algo.
- **Grid**: dos dimensiones. Para la **estructura de la página** y rejillas de tarjetas.
- Se combinan: Grid para la página y Flexbox dentro de cada zona.

### 7. Responsive y medidas relativas

- **Medidas relativas** (las que pide la Práctica 04): `%` (del padre), `rem` (de la letra raíz), `em` (de la letra del padre), `vw` / `vh` (1 % del ancho o alto de la ventana), `fr` (en Grid). **Evita `px`** para anchos.
- **Meta viewport** (sin ella, el móvil muestra la web en miniatura):
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ```
- **Mobile first**: primero los estilos para móvil (todo en una columna) y luego, con `@media (min-width: …)`, los cambios para pantallas grandes.
  ```css
  .tarjetas { display: grid; grid-template-columns: 1fr; }            /* móvil */
  @media (min-width: 48rem) {                                         /* tablet en adelante */
    .tarjetas { grid-template-columns: repeat(3, 1fr); }
  }
  ```
- Imágenes que no se salen: `img { max-width: 100%; height: auto; }`.

### 8. Por si acaso (está en la guía de la asignatura)

- **UI** (interfaz visual) frente a **UX** (toda la experiencia del usuario).
- Del boceto al producto: **boceto → wireframe** (estructura, cajas) **→ mockup** (aspecto visual final, estático) **→ prototipo** (navegable). Herramientas: Figma, Penpot.
- **Especificidad CSS** (de menos a más): etiqueta < clase / pseudoclase / atributo < `#id` < estilo en línea < `!important`.
- **Accesibilidad (WCAG)**: principios **POUR** (Perceptible, Operable, Comprensible, Robusto); `alt` en las imágenes, contraste suficiente, `<label>` en los campos, no transmitir información solo con el color.

---

## Chuleta (repaso del último día)

- Diseño = **prever la solución**. Interfaz = comunicación entre dos sistemas; web = sobre sistemas distribuidos
- 5 claves: **U**tilidad y valor · **E**xperiencia de uso · **R**esolución de problemas · **D**urabilidad (física y cronológica) · **A**nticipación de interacciones
- 3 valores: **funcional** (necesidad) · **social** (imagen) · **emocional** (vínculo)
- **60-30-10**: base · secundario · acento
- Análoga (contiguos) · complementaria (opuestos) · monocromática (1 color, 3 tonos) · triádica (triángulo)
- `clamp(mín, preferido con rem + vw, máx)`; tokens = variables en `:root`; ratio 1.125-1.2 en móvil y 1.618 en escritorio
- `box-sizing: border-box` → el width incluye padding y borde
- Flex contenedor: `flex-direction`, `flex-wrap`, `flex-flow`, `justify-content` (principal), `align-items` (secundario), `align-content`, `gap`
- Flex hijos: `order`, `flex-grow`, `flex-shrink` (0 = no encoge), `flex-basis`, `flex`, `align-self`
- Grid: `grid-template-columns: repeat(3, 1fr)`, `gap`, `grid-column: 1 / -1`, `span 2`, `grid-template-areas` + `grid-area`
- Flex = 1 dimensión (componentes) · Grid = 2 dimensiones (página)
- Relativas: `% rem em vw vh fr` · mobile first + `@media (min-width: …)` · meta viewport

---

## Ejercicios en papel

### Teoría

1. ¿De dónde viene la palabra "diseño" y qué significa diseñar?
2. Define interfaz, interfaz de usuario e interfaz web.
3. Enumera las 5 claves del buen diseño y pon un ejemplo de cada una con una app que uses.
4. Explica los 3 tipos de valor con el ejemplo de WhatsApp.
5. Explica la regla 60-30-10 y di qué elementos de una web pintarías con cada porcentaje.
6. Diferencia entre una combinación análoga y una complementaria. ¿Cuál usarías para que un botón destaque mucho?
7. ¿Qué hace `font-size: clamp(1rem, 0.9rem + 0.5vw, 1.25rem)`? ¿Qué pasa en un móvil muy estrecho y en una pantalla enorme?
8. ¿Qué es un token de diseño y qué ventaja tiene? Escribe dos tokens en CSS.
9. ¿Por qué en móvil se usa un ratio tipográfico de 1.2 y no de 1.618?
10. Diferencias entre Flexbox y Grid. ¿Cuándo usarías cada uno?

### Flexbox y Grid

11. Tienes un contenedor con `display: flex` y 3 hijos. Escribe el CSS para: (a) ponerlos en columna; (b) separarlos al máximo en horizontal; (c) centrarlos en vertical dentro de un contenedor de `50vh`.
12. Tres hijos con `flex-grow: 1`, `1` y `2`. Hay 400 px libres. ¿Cuánto espacio extra recibe cada uno?
13. ¿Qué diferencia hay entre `flex-wrap: nowrap` y `flex-wrap: wrap`?
14. ¿Qué hace `flex-shrink: 0`?
15. Con `grid-template-columns: repeat(4, 1fr)`, ¿cuántas líneas verticales hay? Escribe el CSS para que un elemento ocupe las 4 columnas de dos formas distintas.
16. ¿Qué significa `1fr 2fr 1fr`? Si el contenedor mide 80rem y no hay `gap`, ¿cuánto mide cada columna?
17. Explica qué hace `grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr))`.

### Maquetar un boceto (como el examen)

**M · Monta el boceto.** Reproduce este boceto con **HTML semántico** y **medidas relativas**. Hazlo **dos veces**: una **solo con Flexbox** y otra **solo con Grid**. En móvil todo debe quedar en una sola columna.

```
+------------------------------------------------------+
| LOGO                         Inicio  Cafés  Historia |  ← header (logo izquierda, menú derecha)
+------------------------------------------------------+
|                       BANNER                         |  ← sección a todo lo ancho
+------------------------------------------------------+
|   Tarjeta 1    |    Tarjeta 2     |    Tarjeta 3     |  ← 3 tarjetas iguales
+------------------------------------------------------+
|  Lateral (1/3)   |        Artículo (2/3)             |
+------------------------------------------------------+
|                        Pie                           |
+------------------------------------------------------+
```

**P · Tu Práctica 04.** El boceto está en `0615-DIW-Diseno-Interfaces/Tareas/2026-12-01 - Práctica 04 - Diseño con FlexBox y Grid Layout/boceto.png` (una cabecera con 3 cajas, un bloque izquierdo con 1 caja grande arriba y 2 pequeñas abajo, un bloque derecho grande y un pie con 5 cajas). Dibújalo en papel con sus clases y escribe el CSS en las dos versiones. Sigue sin entregar: si la pasas a limpio, de paso la entregas.

---

## Soluciones

### Teoría

1. Del italiano *disegno* (designio). Diseñar es **prever la solución** a un problema antes de construirla; no es solo estética.
2. Interfaz: vía de comunicación entre dos sistemas. Interfaz de usuario: comunica a una persona con un sistema. Interfaz web: interfaz de usuario que funciona sobre sistemas distribuidos.
3. Utilidad y valor · experiencia de uso · resolución de problemas · durabilidad · anticipación de interacciones. Ejemplos libres, por ejemplo con Google Maps: te lleva a un sitio (utilidad); es rápido y claro (experiencia); calcula la ruta con el tráfico real (resolución); lleva años sin quedarse anticuado (durabilidad cronológica); avisa antes de que te pases la salida (anticipación).
4. Funcional: enviar mensajes gratis. Social: es lo que usa todo el mundo, si no lo tienes te quedas fuera de los grupos. Emocional: conversaciones y fotos de gente querida que no quieres perder.
5. 60 % el color base (fondo), 30 % el secundario (cabecera, tarjetas, menú) y 10 % el acento (botones de acción, enlaces, avisos).
6. Análoga: 3 colores contiguos, efecto armonioso. Complementaria: 2 colores opuestos, máximo contraste. Para que un botón destaque, la **complementaria**.
7. El texto mide `0.9rem + 0.5vw`, que crece con el ancho de la ventana, pero **nunca baja de 1rem** (móvil estrecho) **ni pasa de 1.25rem** (pantalla enorme).
8. Un valor de diseño centralizado en una variable CSS; si lo cambias, cambia en toda la web y todo es coherente. `:root { --color-acento: #e76f51; --m: clamp(1.15rem, 1rem + 0.8vw, 1.5rem); }`
9. Porque con 1.618 cada nivel crece demasiado y en una pantalla estrecha los títulos grandes (`h1`) desbordarían.
10. Flexbox es unidimensional (una fila o una columna): para componentes como menús o filas de botones. Grid es bidimensional (filas y columnas a la vez): para la estructura de la página y rejillas.
11. (a) `flex-direction: column;` (b) `justify-content: space-between;` (c) `height: 50vh; align-items: center;`
12. Se reparte en 1 + 1 + 2 = 4 partes de 100 px: **100, 100 y 200 px**.
13. `nowrap` (por defecto) mete todos en una línea y los aprieta; `wrap` los pasa a la línea siguiente cuando no caben.
14. Que ese elemento **no encoge** aunque falte espacio.
15. **5 líneas**. `grid-column: 1 / 5;` o `grid-column: 1 / -1;` (también `grid-column: span 4;`).
16. Tres columnas en proporción 1:2:1 (4 partes): **20rem, 40rem y 20rem**.
17. Crea tantas columnas como quepan, cada una de 15rem como mínimo; el espacio sobrante se reparte entre ellas (`1fr`). Al estrechar la pantalla baja el número de columnas sin usar media queries.

### M · HTML (el mismo para las dos versiones)

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Café de especialidad</title>
  <link rel="stylesheet" href="estilos.css">
</head>
<body>
  <div class="pagina">
    <header class="cabecera">
      <div class="logo">LOGO</div>
      <nav class="menu">
        <a href="#">Inicio</a>
        <a href="#">Cafés</a>
        <a href="#">Historia</a>
      </nav>
    </header>
    <section class="banner">BANNER</section>
    <section class="tarjetas">
      <article class="tarjeta">Tarjeta 1</article>
      <article class="tarjeta">Tarjeta 2</article>
      <article class="tarjeta">Tarjeta 3</article>
    </section>
    <aside class="lateral">Lateral</aside>
    <main class="articulo">Artículo</main>
    <footer class="pie">Pie</footer>
  </div>
</body>
</html>
```

### M · Versión solo con Flexbox

```css
* { box-sizing: border-box; margin: 0; padding: 0; }

.pagina {
  display: flex;
  flex-wrap: wrap;            /* cada bloque baja de línea cuando no cabe */
  gap: 1rem;
  padding: 2%;
}

/* Móvil: todo a lo ancho, una columna */
.cabecera, .banner, .tarjetas, .lateral, .articulo, .pie {
  flex: 1 1 100%;
}

.cabecera {
  display: flex;
  flex-direction: column;     /* en móvil, logo encima del menú */
  align-items: center;
  gap: 0.5rem;
}
.menu { display: flex; gap: 1rem; }

.banner { min-height: 30vh; }

.tarjetas {
  display: flex;
  flex-direction: column;     /* móvil: una tarjeta debajo de otra */
  gap: 1rem;
}
.tarjeta { flex: 1; }

/* Desde tablet en adelante */
@media (min-width: 48rem) {
  .cabecera {
    flex-direction: row;
    justify-content: space-between;   /* logo a la izquierda, menú a la derecha */
  }
  .tarjetas { flex-direction: row; }  /* 3 tarjetas iguales en fila (flex: 1) */
  .lateral  { flex: 1 1 0; }          /* 1 parte */
  .articulo { flex: 2 1 0; }          /* 2 partes → 1/3 y 2/3 */
}
```

### M · Versión solo con Grid

```css
* { box-sizing: border-box; margin: 0; padding: 0; }

.pagina {
  display: grid;
  grid-template-columns: 1fr;          /* móvil: una columna */
  grid-template-areas:
    "cabecera"
    "banner"
    "tarjetas"
    "lateral"
    "articulo"
    "pie";
  gap: 1rem;
  padding: 2%;
}
.cabecera { grid-area: cabecera; }
.banner   { grid-area: banner; min-height: 30vh; }
.tarjetas { grid-area: tarjetas; }
.lateral  { grid-area: lateral; }
.articulo { grid-area: articulo; }
.pie      { grid-area: pie; }

.cabecera {
  display: grid;
  justify-items: center;               /* móvil: logo encima del menú, centrados */
  gap: 0.5rem;
}
.menu {
  display: grid;
  grid-template-columns: repeat(3, auto);
  gap: 1rem;
}
.tarjetas {
  display: grid;
  grid-template-columns: 1fr;          /* móvil: una tarjeta debajo de otra */
  gap: 1rem;
}

@media (min-width: 48rem) {
  .pagina {
    grid-template-columns: 1fr 2fr;    /* 1/3 y 2/3 */
    grid-template-areas:
      "cabecera cabecera"
      "banner   banner"
      "tarjetas tarjetas"
      "lateral  articulo"
      "pie      pie";
  }
  .cabecera {
    grid-template-columns: 1fr auto;   /* logo ocupa lo que sobra, menú a la derecha */
    align-items: center;
    justify-items: stretch;
  }
  .tarjetas { grid-template-columns: repeat(3, 1fr); }
}
```

Fíjate en que **las dos versiones usan solo medidas relativas** (`%`, `rem`, `vh`, `fr`) y en que, en la de Flexbox, el 1/3 y 2/3 sale de `flex-grow` 1 y 2 con `flex-basis: 0`.
