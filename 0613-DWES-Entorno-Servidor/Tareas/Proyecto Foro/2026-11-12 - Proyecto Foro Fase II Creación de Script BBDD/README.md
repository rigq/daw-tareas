# Proyecto Foro · Fase II: script de la base de datos

Entrega: [`sql/foro.sql`](sql/foro.sql). Implementa el modelo relacional de la **Fase I** (`usuarios`, `categorias`, `temas` y `mensajes`) y lo amplía con lo que necesitan las fases siguientes. Crea la base de datos `foro`, sus tablas, las claves, los índices de búsqueda, un *trigger* y los datos de prueba (5 usuarios, 4 categorías, 20 temas, 60 mensajes y 3 reportes).

Se ha probado en MariaDB 10.4.32 (la que trae XAMPP) y en MySQL 8.4: se carga sin errores, se puede ejecutar varias veces, el *trigger* rechaza un segundo mensaje inicial y las claves foráneas se comportan como se explica más abajo.

## Cómo ejecutarlo

Con XAMPP: arranca **MySQL** en el panel de control y, desde la consola (botón **Shell** del panel o `C:\xampp\mysql\bin\mysql.exe`):

```
mysql -u root -p < sql/foro.sql
```

Si `root` no tiene contraseña, como en una instalación nueva de XAMPP, pulsa Intro cuando la pida.

O desde phpMyAdmin: pestaña **Importar** y elegir `foro.sql`. Los 5 usuarios de prueba tienen la contraseña `Foro1234`, guardada como hash bcrypt (el formato de `password_hash()`).

| nombre_usuario | email | rol |
|---|---|---|
| admin | admin@foro.test | admin |
| ana | ana@foro.test | usuario |
| carlos | carlos@foro.test | usuario |
| lucia | lucia@foro.test | usuario |
| pablo | pablo@foro.test | usuario |

Los usuarios, las categorías (Tecnología, Programación, Ocio y Off-topic) y los temas principales son los que aparecen en los wireframes de la Fase I.

## Modelo relacional

```mermaid
erDiagram
    usuarios   ||--o{ temas      : "crea"
    usuarios   ||--o{ mensajes   : "escribe"
    categorias ||--o{ temas      : "clasifica"
    temas      ||--|{ mensajes   : "contiene"
    usuarios   ||--o{ reportes   : "envía (ampliación)"
    mensajes   ||--o{ reportes   : "recibe (ampliación)"
```

## Ampliaciones sobre el modelo de la Fase I

En el script van marcadas con `AMPLIACIÓN`. El modelo entregado no cambia: solo se le añade.

| Añadido | Para qué | Fase que lo pide |
|---|---|---|
| `usuarios.bloqueado` | Bloquear cuentas. | III |
| `temas.cerrado` | Cerrar hilos. | III |
| `mensajes.oculto` | Ocultar mensajes. | III |
| tabla `reportes` | Reportar mensajes y gestionar los reportes. | III |
| `usuarios.ultimo_acceso` | Guardar la última conexión. | IV |

## Decisiones de diseño

**El mensaje inicial de un tema** se guarda en `mensajes` con `es_inicial = TRUE`; las respuestas llevan `FALSE`. Así hay un solo sitio donde guardar texto, y editar, borrar, ocultar y reportar se programan una vez. El *trigger* `trg_un_solo_inicial` impide insertar un segundo mensaje inicial en un tema. Crear un tema son dos `INSERT` (tema y mensaje inicial) que PHP debe hacer dentro de una transacción, como indica la Fase I.

**Lo que se calcula y no se guarda.** El número de respuestas es `SUM(es_inicial = FALSE)` de los mensajes del tema. La última actividad es `MAX(fecha_creacion)`. Hay un ejemplo completo comentado al final del script.

**Política `ON DELETE` de cada clave foránea**

| Clave foránea | Política | Justificación |
|---|---|---|
| `temas.id_categoria` → categorias | `RESTRICT` | No se puede borrar una categoría que aún tiene temas: habría que decidir antes dónde van. |
| `temas.id_usuario` → usuarios | `SET NULL` | Si se borra un usuario, sus temas se conservan, porque otros usuarios han respondido en ellos. El autor se muestra como «usuario eliminado». |
| `mensajes.id_tema` → temas | `CASCADE` | Un mensaje sin tema no tiene sentido: al borrar un tema se borran sus mensajes. |
| `mensajes.id_usuario` → usuarios | `SET NULL` | Igual que en los temas: se conserva la conversación. |
| `reportes.id_mensaje` → mensajes | `CASCADE` | Si el mensaje desaparece, su reporte ya no tiene objeto. |
| `reportes.id_usuario` → usuarios | `SET NULL` | El reporte sigue siendo útil para el administrador aunque quien lo envió se haya ido. |

Por eso `id_usuario` admite nulos en `temas`, `mensajes` y `reportes`. Para impedir que alguien escriba sin borrar su historial existe además `usuarios.bloqueado`.

**Búsqueda.** Hay índices `FULLTEXT` sobre `temas.titulo` y `mensajes.contenido`, para buscar con `MATCH ... AGAINST` en lugar de `LIKE '%…%'`. Los índices sobre `fecha_creacion` sirven para ordenar y filtrar por fecha, y los de las claves foráneas, para filtrar por autor y categoría.

**Unicidad.** `usuarios.nombre_usuario`, `usuarios.email` y `categorias.nombre` son `UNIQUE`. Con la colación `utf8mb4_unicode_ci` no distinguen mayúsculas.

**Normalización.** Está en 3FN: no hay datos repetidos entre tablas (el nombre de la categoría o del autor se obtienen por `JOIN`) y ningún campo depende de otro que no sea la clave.

## Diccionario de datos

### usuarios

| Campo | Tipo | Clave | ¿Nulos? | Descripción |
|---|---|---|---|---|
| id_usuario | INT UNSIGNED | PK | No | Identificador autoincremental. |
| nombre_usuario | VARCHAR(30) | UNIQUE | No | Nombre de usuario. |
| email | VARCHAR(100) | UNIQUE | No | Correo electrónico; con él se inicia sesión en el wireframe de la Fase I. |
| password_hash | VARCHAR(255) | | No | Resultado de `password_hash()`. |
| rol | ENUM('usuario','admin') | | No | Perfil del usuario. Por defecto `usuario`. |
| fecha_registro | DATETIME | | No | Fecha del registro. Por defecto, el momento actual. |
| bloqueado | BOOLEAN | | No | *Ampliación.* Cuenta bloqueada. Por defecto `FALSE`. |
| ultimo_acceso | DATETIME | | Sí | *Ampliación.* Última conexión; nulo si nunca se ha conectado. |

### categorias

| Campo | Tipo | Clave | ¿Nulos? | Descripción |
|---|---|---|---|---|
| id_categoria | INT UNSIGNED | PK | No | Identificador autoincremental. |
| nombre | VARCHAR(50) | UNIQUE | No | Nombre de la categoría. |
| descripcion | VARCHAR(255) | | No | Para qué sirve la categoría. |

### temas

| Campo | Tipo | Clave | ¿Nulos? | Descripción |
|---|---|---|---|---|
| id_tema | INT UNSIGNED | PK | No | Identificador autoincremental. |
| id_categoria | INT UNSIGNED | FK → categorias | No | Categoría del tema. |
| id_usuario | INT UNSIGNED | FK → usuarios | Sí | Autor; nulo si se borró su cuenta. |
| titulo | VARCHAR(150) | FULLTEXT | No | Título del tema. |
| fecha_creacion | DATETIME | índice | No | Fecha de creación. Por defecto, el momento actual. |
| cerrado | BOOLEAN | | No | *Ampliación.* Cerrado: no admite respuestas. |

### mensajes

| Campo | Tipo | Clave | ¿Nulos? | Descripción |
|---|---|---|---|---|
| id_mensaje | INT UNSIGNED | PK | No | Identificador autoincremental. |
| id_tema | INT UNSIGNED | FK → temas | No | Tema al que pertenece. |
| id_usuario | INT UNSIGNED | FK → usuarios | Sí | Autor; nulo si se borró su cuenta. |
| contenido | TEXT | FULLTEXT | No | Texto del mensaje. |
| es_inicial | BOOLEAN | | No | `TRUE` en el mensaje que abre el tema. Por defecto `FALSE`. |
| fecha_creacion | DATETIME | índice | No | Fecha de publicación. Por defecto, el momento actual. |
| fecha_edicion | DATETIME | | Sí | Fecha de la última edición; nulo si nunca se editó (así se indica «editado»). |
| oculto | BOOLEAN | | No | *Ampliación.* Ocultado por soporte o por un administrador. |

### reportes (ampliación)

| Campo | Tipo | Clave | ¿Nulos? | Descripción |
|---|---|---|---|---|
| id_reporte | INT UNSIGNED | PK | No | Identificador autoincremental. |
| id_mensaje | INT UNSIGNED | FK → mensajes | No | Mensaje reportado. |
| id_usuario | INT UNSIGNED | FK → usuarios | Sí | Quién lo reportó; nulo si se borró su cuenta. |
| motivo | VARCHAR(255) | | No | Razón del reporte. |
| estado | ENUM('pendiente','revisado','descartado') | | No | Gestión del reporte. Por defecto `pendiente`. |
| fecha_creacion | DATETIME | | No | Fecha del reporte. Por defecto, el momento actual. |

## Relación con la Fase IV

La Fase IV guarda todavía los usuarios en un archivo de texto y sigue su propio enunciado, con un nombre de usuario de 3 a 20 caracteres. La columna `nombre_usuario` admite 30, el máximo del registro de la Fase I, así que cualquier nombre válido en la Fase IV cabe al pasar los datos a la base de datos.
