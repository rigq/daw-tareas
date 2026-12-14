# Plan de estudio: exámenes en papel (14-17 de diciembre de 2026)

Plan para estudiar **desde cero** las cuatro asignaturas que entran, a partir de lo que hay en el campus.

> 🚨 **Lunes 14/12: PHP 9:00-10:00 (cuestionarios RA1-RA3) y JavaScript 11:30-13:30 (papel, RA1-RA4):** plan exprés en [examen-14dic/PLAN.md](examen-14dic/PLAN.md), con los ejercicios de las fotos resueltos.

## Web de estudio interactiva

Abre **[web/index.html](web/index.html)** en el navegador (doble clic). Tienes:

- **Portada**: el plan de la semana con casillas para marcar cada bloque, tu progreso por asignatura y la lista "Repasa esto" con lo que has fallado.
- **Una página por asignatura**, con seis pestañas:
  - **Aprende**: la teoría explicada desde cero, con un botón "Entendido" en cada tema.
  - **Chuleta**: el resumen de una página para el último repaso (se puede imprimir).
  - **Tarjetas**: preguntas y respuestas para memorizar; las que no sabes vuelven a salir.
  - **Test**: preguntas de opción múltiple que se corrigen solas, con explicación y "repetir falladas".
  - **Ejercicios**: los ejercicios en papel, con un espacio para apuntar y la solución escondida.
  - **Laboratorio**: herramientas para practicar (consola de JavaScript; laboratorios de Flexbox, Grid, color y `clamp()`; puertos, códigos HTTP, docker-compose para rellenar; clasificadores de ataques, calculadora de riesgo y entrenador de tildes).

Tu progreso se guarda en el navegador. El contenido de "Aprende", "Chuleta" y "Ejercicios" sale de estas guías en Markdown: si cambias una guía, ejecuta `node web/construir.mjs` para actualizar la web.

## Las guías

| Guía | Asignatura | Cómo crees que será el examen |
|---|---|---|
| [1-DWEC-JavaScript.md](1-DWEC-JavaScript.md) | Desarrollo web en entorno cliente | **Depuración de código** (encontrar y corregir errores) + ejercicios de código a bolígrafo |
| [2-DIW-Diseno-Interfaces.md](2-DIW-Diseno-Interfaces.md) | Diseño de interfaces web | Teoría (diseño, color, tipografía) + te dan un boceto y escribes el HTML y el CSS (Flexbox y Grid) |
| [3-Despliegue.md](3-Despliegue.md) | Despliegue de aplicaciones web | Preguntas cortas: arquitectura web, HTTP, puertos, Apache, XAMPP y Docker |
| [4-Ciberseguridad.md](4-Ciberseguridad.md) | Ciberseguridad | Definiciones y ejemplos: pilares, activos, amenaza, riesgo, ataques, Unit42 (**ojo a la ortografía**) |

Fuera del plan: Inglés, Servidor, Sostenibilidad, Prácticas, Tutoría, Digitalización e IPE II.

Cada guía tiene las mismas cinco partes: **qué entra**, **explicado desde cero**, **chuleta**, **ejercicios en papel** y **soluciones** (al final, para corregirte después).

---

## Cómo estudiar para un examen en papel

- **Escribe a mano desde el primer día.** En el examen no habrá autocompletado ni consola. Haz los ejercicios en folio y con bolígrafo, y solo después compruébalos en el ordenador (JS en el laboratorio de la web o con F12; HTML y CSS en un archivo).
- **Lee, tapa y repite.** Lee un apartado, tápalo y escribe de memoria lo que recuerdes. Lo que no te salga es lo que tienes que repasar.
- **Corrige y apunta tus fallos.** La web los junta en "Repasa esto"; el último día repasas eso, no todo el temario.
- **Bloques de 50 minutos y 10 de descanso.** Sin móvil durante el bloque.
- **Duerme.** Lo que estudias se fija mientras duermes.

---

## El plan, día a día

Unas **5 horas y media al día**, en bloques de 50 minutos. Las horas son orientativas: respeta el **orden** dentro de cada día. JavaScript sale **todos los días** porque programar a mano solo sale repitiendo.

> **Si os dan fechas de examen**, cambia el orden: el día anterior a cada examen haz su **chuleta**, su **test** y **todos sus ejercicios** otra vez.

### Lunes 14 · Fundamentos

| Bloque | Asignatura | Qué hacer |
|---|---|---|
| 1 | DWEC | Aprende 1-2: variables, tipos, `typeof`, operadores y coerción. Tarjetas |
| 2 | DWEC | Aprende 3-4: strings y condicionales (`switch` y su *fall-through*). Test |
| 3 | DWEC | Ejercicio A (tarifa de parking) a bolígrafo, sin mirar. Corrígelo |
| 4 | Ciberseguridad | Aprende 1-3: pilares (CIA + no repudio), activos, vulnerabilidad y amenaza. Tarjetas |
| 5 | Ciberseguridad | Aprende 4-5: riesgo, ataque, impacto, gestión, día cero. Ejercicios 1-12. Laboratorio: pilares y riesgo |
| 6 (30 min) | Repaso | Tapa y repite lo de hoy. Mira "Repasa esto" en la portada |

### Martes 15 · Estructuras y maquetación

| Bloque | Asignatura | Qué hacer |
|---|---|---|
| 1 | DWEC | Aprende 5-6: bucles y arrays (`slice` frente a `splice`). Test |
| 2 | DWEC | Aprende 7-8: Set, Map y funciones. Ejercicios B y C |
| 3 | DIW | Aprende 1-3: diseño, las 5 claves, los 3 valores, color y `clamp()`. Laboratorio de color y `clamp()` |
| 4 | DIW | Aprende 4-5: modelo de caja y Flexbox. Laboratorio de Flexbox. Ejercicios 11-14 |
| 5 | Despliegue | Aprende 1-3: arquitectura, flujo de una petición, HTTP y puertos. Laboratorio de puertos y códigos |
| 6 (30 min) | Repaso | Tapa y repite + "Repasa esto" |

### Miércoles 16 · Lo más nuevo y lo más técnico

| Bloque | Asignatura | Qué hacer |
|---|---|---|
| 1 | DWEC | Aprende 9-11: objetos, clases, `try/catch` y DOM. Tarjetas |
| 2 | DWEC | Ejercicios D y E. Compruébalos en la consola del laboratorio |
| 3 | DIW | Aprende 6-7: Grid y responsive. Laboratorio de Grid. Ejercicios 15-17 |
| 4 | DIW | Ejercicio M (maqueta el boceto con Flexbox y con Grid) en papel, y tu Práctica 04 |
| 5 | Despliegue | Aprende 4-6: servidor web y de aplicaciones, Apache a mano y XAMPP. Laboratorio: rellena `httpd.conf` |
| 6 | Despliegue | Aprende 7: Docker. Laboratorio: rellena el `docker-compose.yml`. Ejercicios |

### Jueves 17 · Cerrar temario y simulacro

| Bloque | Asignatura | Qué hacer |
|---|---|---|
| 1 | Ciberseguridad | Aprende 6-9: tipos de ataque, contraseñas, ENS y Unit42. Laboratorio: clasificadores y cifras |
| 2 | Ciberseguridad | Test completo + Ejercicios 13-18 + entrenador de tildes |
| 3 | DWEC | **Simulacro**: depuración G-L sin mirar + ejercicio F, en 50 minutos |
| 4 | Despliegue | Test completo y tarjetas |
| 5 | DIW | Test completo y tarjetas |
| 6 (30 min) | Repaso general | Las cuatro chuletas y "Repasa esto" |

---

## Lista de comprobación final

Si puedes hacer todo esto **sin mirar**, vas bien:

- [ ] DWEC: decir qué muestra `"5" + 2`, `"5" - 2`, `typeof null`, `[] == false`, `c++ + ++c`
- [ ] DWEC: escribir a mano un `switch` con `break`, un bucle `for...of` sobre un Map y una clase con `#privado` y `throw`
- [ ] DIW: explicar las 5 claves, la regla 60-30-10 y para qué sirve `clamp()`
- [ ] DIW: maquetar un boceto con Flexbox y con Grid usando medidas relativas
- [ ] Despliegue: puertos 80, 443, 21, 22, 53, 3306, 8080; familias de códigos HTTP; qué es `DocumentRoot`
- [ ] Despliegue: escribir un `docker-compose.yml` con Apache+PHP, MySQL y phpMyAdmin
- [ ] Ciberseguridad: definir los 4 pilares y los 6 términos con un ejemplo cada uno; Riesgo = Amenaza × Vulnerabilidad × Impacto
- [ ] Ciberseguridad: las 4 formas de tratar un riesgo y las cifras clave de Unit42

## Fuentes

Todo sale del campus, ya descargado en cada carpeta: los `RESUMEN.md` de `Apuntes/`, las presentaciones y PDFs (Flexbox, Docker, Apache sin XAMPP, Tema 1 de Ciberseguridad), los exámenes 1B y 1C de JavaScript y los enunciados de las tareas y prácticas.
