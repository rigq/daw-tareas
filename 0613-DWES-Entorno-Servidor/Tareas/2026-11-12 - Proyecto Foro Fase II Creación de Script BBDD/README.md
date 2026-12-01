# Proyecto Foro · Fase II: script de la base de datos

Entrega: [`sql/foro.sql`](sql/foro.sql). Crea la base de datos `foro`, sus 5 tablas, las claves, el índice de búsqueda y los datos de prueba (5 usuarios, 4 categorías, 20 temas y 60 mensajes).

Se ha probado en MySQL 8.4: se carga sin errores, se puede ejecutar varias veces y las claves foráneas se comportan como se explica más abajo.

## Cómo ejecutarlo

```
mysql -u root -p < sql/foro.sql
```

O desde phpMyAdmin: pestaña **Importar** y elegir `foro.sql`. Los 5 usuarios de prueba tienen la contraseña `Foro1234`, guardada como hash bcrypt (el formato de `password_hash()`).

| nick | rol | estado |
|---|---|---|
| admin | admin | activo |
| laura_dev, carlos88, marta_sql | usuario | activos |
| invitado_x | usuario | **bloqueado** |

## Modelo relacional

```mermaid
erDiagram
    usuarios   ||--o{ temas      : "crea"
    usuarios   ||--o{ mensajes   : "escribe"
    usuarios   ||--o{ reportes   : "envía"
    categorias ||--o{ temas      : "agrupa"
    temas      ||--|{ mensajes   : "contiene"
    mensajes   ||--o{ reportes   : "recibe"
```

## Decisiones de diseño

**El mensaje inicial de un tema** es el primer registro de `mensajes` de ese tema (el de menor `id`). La alternativa era una columna `mensaje` en `temas`, pero entonces habría dos sitios donde guardar texto y habría que programar dos veces editar, borrar, ocultar y reportar. Con una sola tabla, el RF4 (tema con sus respuestas en orden) es una única consulta.

**Lo que se calcula y no se guarda.** El número de respuestas es `COUNT(*) - 1` de los mensajes del tema. La última actividad es `MAX(fecha_creacion)`. Hay un ejemplo completo comentado al final del script.

**Política `ON DELETE` de cada clave foránea**

| Clave foránea | Política | Justificación |
|---|---|---|
| `temas.categoria_id` → categorias | `RESTRICT` | No se puede borrar una categoría que aún tiene temas: habría que decidir antes dónde van. |
| `temas.usuario_id` → usuarios | `SET NULL` | Si se borra un usuario, sus temas se conservan, porque otros usuarios han respondido en ellos. El autor se muestra como «usuario eliminado». |
| `mensajes.tema_id` → temas | `CASCADE` | Un mensaje sin tema no tiene sentido: al borrar un tema se borran sus respuestas. |
| `mensajes.usuario_id` → usuarios | `SET NULL` | Igual que en los temas: se conserva la conversación. |
| `reportes.mensaje_id` → mensajes | `CASCADE` | Si el mensaje desaparece, su reporte ya no tiene objeto. |
| `reportes.usuario_id` → usuarios | `SET NULL` | El reporte sigue siendo útil para el administrador aunque quien lo envió se haya ido. |

Por eso `usuario_id` admite nulos en `temas`, `mensajes` y `reportes`. Para impedir que alguien escriba sin borrar su historial existe además `usuarios.bloqueado`.

**Búsqueda (RF9).** Hay índices `FULLTEXT` sobre `temas.titulo` y `mensajes.contenido`, para buscar con `MATCH ... AGAINST` en lugar de `LIKE '%…%'`. Los índices sobre `fecha_creacion` sirven para filtrar por rango de fechas, y los de las claves foráneas, para autor y categoría.

**Unicidad.** `usuarios.nick` y `usuarios.email` son `UNIQUE`. Con la colación `utf8mb4_unicode_ci` no distinguen mayúsculas, igual que en la Fase IV.

**Normalización.** Está en 3FN: no hay datos repetidos entre tablas (el nombre de la categoría o el nick del autor se obtienen por `JOIN`) y ningún campo depende de otro que no sea la clave.

## Diccionario de datos

### usuarios

| Campo | Tipo | Clave | ¿Nulos? | Descripción |
|---|---|---|---|---|
| id | INT UNSIGNED | PK | No | Identificador autoincremental. |
| nick | VARCHAR(20) | UNIQUE | No | Nombre de usuario. |
| email | VARCHAR(100) | UNIQUE | No | Correo electrónico. |
| password_hash | VARCHAR(255) | | No | Resultado de `password_hash()`. |
| rol | ENUM('usuario','admin') | | No | Perfil del usuario. Por defecto `usuario`. |
| bloqueado | TINYINT(1) | | No | 1 si la cuenta está bloqueada. Por defecto 0. |
| fecha_alta | DATETIME | | No | Fecha del registro. Por defecto, el momento actual. |
| ultimo_acceso | DATETIME | | Sí | Última conexión; nulo si nunca se ha conectado. |

### categorias

| Campo | Tipo | Clave | ¿Nulos? | Descripción |
|---|---|---|---|---|
| id | INT UNSIGNED | PK | No | Identificador autoincremental. |
| nombre | VARCHAR(50) | UNIQUE | No | Nombre de la categoría. |
| descripcion | VARCHAR(255) | | No | Para qué sirve la categoría. |

### temas

| Campo | Tipo | Clave | ¿Nulos? | Descripción |
|---|---|---|---|---|
| id | INT UNSIGNED | PK | No | Identificador autoincremental. |
| categoria_id | INT UNSIGNED | FK → categorias.id | No | Categoría del tema. |
| usuario_id | INT UNSIGNED | FK → usuarios.id | Sí | Autor; nulo si se borró su cuenta. |
| titulo | VARCHAR(150) | FULLTEXT | No | Título del tema. |
| cerrado | TINYINT(1) | | No | 1 si el administrador lo ha cerrado (no admite respuestas). |
| fecha_creacion | DATETIME | índice | No | Fecha de creación. Por defecto, el momento actual. |

### mensajes

| Campo | Tipo | Clave | ¿Nulos? | Descripción |
|---|---|---|---|---|
| id | INT UNSIGNED | PK | No | Identificador autoincremental. |
| tema_id | INT UNSIGNED | FK → temas.id | No | Tema al que pertenece. El de menor `id` de cada tema es el mensaje inicial. |
| usuario_id | INT UNSIGNED | FK → usuarios.id | Sí | Autor; nulo si se borró su cuenta. |
| contenido | TEXT | FULLTEXT | No | Texto del mensaje. |
| oculto | TINYINT(1) | | No | 1 si un administrador lo ha ocultado. |
| fecha_creacion | DATETIME | índice | No | Fecha de publicación. Por defecto, el momento actual. |
| fecha_edicion | DATETIME | | Sí | Fecha de la última edición; nulo si nunca se editó (así se indica «editado»). |

### reportes

| Campo | Tipo | Clave | ¿Nulos? | Descripción |
|---|---|---|---|---|
| id | INT UNSIGNED | PK | No | Identificador autoincremental. |
| mensaje_id | INT UNSIGNED | FK → mensajes.id | No | Mensaje reportado. |
| usuario_id | INT UNSIGNED | FK → usuarios.id | Sí | Quién lo reportó; nulo si se borró su cuenta. |
| motivo | VARCHAR(255) | | No | Razón del reporte. |
| estado | ENUM('pendiente','revisado','descartado') | | No | Gestión del administrador. Por defecto `pendiente`. |
| fecha_creacion | DATETIME | | No | Fecha del reporte. Por defecto, el momento actual. |

## Nota sobre la Fase III

La tabla `reportes` y las columnas `oculto`, `cerrado` y `bloqueado` existen para los permisos de la Fase III: ocultar mensajes, cerrar hilos, gestionar reportes y bloquear cuentas. El usuario convencional podrá registrarse porque `usuarios` tiene justo las tres columnas que pide esa fase (`nick`, `email`, `password_hash`) sin valor obligatorio adicional.
