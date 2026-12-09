# Proyecto Foro: guía para explicarlo y preparar el examen

Cómo ejecutar cada fase está en los README de sus carpetas. Aquí está lo que hay que **entender y saber contar**.

**Versión interactiva:** abre [GUIA-INTERACTIVA.html](GUIA-INTERACTIVA.html) en el navegador: paso a paso, con simuladores y autoexamen.

## 0. ¿Está hecho a partir de los apuntes?

**No como base.** Cada fase se hizo a partir del **PDF de su enunciado** y las fases II, III y V se adaptaron después a la entrega de la Fase I. Los [apuntes](../../Apuntes/) cubren una parte de lo que usa el proyecto.

| Concepto del proyecto | ¿En los apuntes? |
|---|---|
| `$_POST`, `$_GET`, `header()` | Sí (UD2) |
| `$_SESSION`: `session_start`, `session_destroy` | Sí (UD2) |
| `$_COOKIE`: `setcookie` | Sí (UD2) |
| `include`, `require`, `require_once` | Sí (UD2) |
| Arrays asociativos y `foreach` | Sí (UD2) |
| `fopen`, `fgets`, `fwrite` y modos de apertura | Sí (UD4, archivos) |
| Elementos de un wireframe, migas de pan | Sí (Diseño wireframe) |
| `password_hash`, `password_verify` | No. Lo pide el enunciado |
| `filter_var`, `session_regenerate_id` | No. Los pide el enunciado |
| `htmlspecialchars`, `preg_match`, `flock`, opciones `HttpOnly` y `SameSite` | No. Añadidos de seguridad |
| Claves foráneas, `ON DELETE`, 3FN | No están en los apuntes de este módulo. Los pide el enunciado |
| Roles, `GRANT`, *triggers*, procedimientos, `FULLTEXT` | No están en los apuntes de este módulo |
| **`mysqli`** (conectar y consultar desde PHP) | **Sí (UD3-UD4), pero el proyecto aún no lo usa** |

Si el profesor pide ceñirse a los apuntes, lo de las filas «No» tienes que saber justificarlo o simplificarlo.

---

## 1. El proyecto en un minuto

> «Es un foro hecho por fases. Primero lo diseñé: pantallas y modelo de datos. Después creé la base de datos en MySQL y definí qué puede hacer cada tipo de usuario. Luego programé en PHP el registro y el login, guardando de momento los usuarios en un archivo de texto. Por último diseñé el perfil de usuario.»

```
Fase I (diseño) ──> Fase II (tablas) ──> Fase III (permisos)
       │
       └──> Fase IV (PHP + usuarios.txt) ──> Fase V (diseño del perfil)
```

La web (IV) y la base de datos (II y III) **todavía no están conectadas**.

---

## 2. Fase I · Diseño

**Qué pedía:** requisitos y casos de uso, wireframes de 8 pantallas con anotaciones y mapa de navegación, modelo entidad-relación y relacional, diccionario de datos y `foro.sql`.

**Qué entregaste:** el diagrama y los wireframes de 8 pantallas: inicio, ver tema, crear tema, editar publicación, búsqueda, registro, login y panel de administración. En esos dos archivos no vi los requisitos, el mapa de navegación ni el diccionario.

**El modelo:**

| Tabla | Campos |
|---|---|
| usuarios | **id_usuario**, nombre_usuario (único), email (único), password_hash, rol, fecha_registro |
| categorias | **id_categoria**, nombre (único), descripcion |
| temas | **id_tema**, *id_categoria*, *id_usuario*, titulo, fecha_creacion |
| mensajes | **id_mensaje**, *id_tema*, *id_usuario*, contenido, es_inicial, fecha_creacion, fecha_edicion |

En **negrita** la clave primaria; en *cursiva* las claves foráneas.

**Relaciones (todas 1:N):** un usuario crea muchos temas y escribe muchos mensajes; una categoría clasifica muchos temas; un tema contiene muchos mensajes.

### Teoría que tienes que saber
- **Wireframe:** boceto de una pantalla: qué elementos hay y dónde, sin diseño final.
- **Elementos (apuntes):** cabecera, menú de navegación, área de contenido, imágenes, formularios, pie; además iconos, tablas, migas de pan e indicadores de carga.
- **Requisito funcional:** algo que el sistema hace («el usuario puede crear un tema»). **No funcional:** cómo debe ser («las contraseñas se guardan cifradas»).
- **Casos de uso:** visitante (lee y busca), usuario registrado (además publica y edita lo suyo), administrador (además modera y borra lo de cualquiera).
- **Clave primaria:** identifica cada fila. **Clave foránea:** apunta a la clave primaria de otra tabla. **UNIQUE:** no admite repetidos.
- **Normalización:** 1FN, cada campo tiene un solo valor; 2FN, ningún campo depende solo de una parte de la clave; 3FN, ningún campo depende de otro que no sea clave. Ejemplo: no se guarda el nombre de la categoría en `temas`, solo su `id_categoria`.

---

## 3. Fase II · Base de datos

**Qué hicimos:** `foro.sql`, que crea la base `foro` con tu modelo y datos de prueba: 5 usuarios, 4 categorías, 20 temas y 60 mensajes.

**Ampliaciones sobre tu modelo:** `bloqueado`, `cerrado`, `oculto`, la tabla `reportes` (para la Fase III) y `ultimo_acceso` (Fase IV).

### Cómo funciona

```sql
CREATE TABLE temas (
  id_tema        INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_categoria   INT UNSIGNED NOT NULL,
  id_usuario     INT UNSIGNED NULL,          -- NULL: puede quedarse sin autor
  titulo         VARCHAR(150) NOT NULL,
  fecha_creacion DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_tema),
  FOREIGN KEY (id_categoria) REFERENCES categorias (id_categoria) ON DELETE RESTRICT,
  FOREIGN KEY (id_usuario)   REFERENCES usuarios (id_usuario)     ON DELETE SET NULL
) ENGINE=InnoDB;
```

(Versión resumida de la tabla real.)

| `ON DELETE` | Qué hace | Dónde y por qué |
|---|---|---|
| `CASCADE` | Borra también los hijos | tema → mensajes: un mensaje sin tema no tiene sentido |
| `SET NULL` | Deja la referencia vacía | usuario → temas y mensajes: la conversación se conserva |
| `RESTRICT` | Impide borrar | categoría con temas |

- **Mensaje inicial:** está en `mensajes` con `es_inicial = TRUE`. Así el texto se guarda en un solo sitio.
- ***Trigger*:** código que se ejecuta solo ante un cambio. `trg_un_solo_inicial` se lanza antes de cada `INSERT` en `mensajes` y da error si el tema ya tiene mensaje inicial.
- **Número de respuestas:** no se guarda, se calcula, para que nunca quede desfasado.

```sql
SELECT t.titulo, SUM(m.es_inicial = FALSE) AS respuestas
FROM temas t
JOIN mensajes m ON m.id_tema = t.id_tema
GROUP BY t.id_tema;
```

- **InnoDB:** motor con claves foráneas y transacciones. **utf8mb4:** Unicode completo (tildes, eñes, emojis).
- **Índice `FULLTEXT`:** para buscar palabras en un texto con `MATCH ... AGAINST`, mejor que `LIKE '%…%'`.
- **Transacción:** varias operaciones que se hacen todas o ninguna (`START TRANSACTION`, `COMMIT`, `ROLLBACK`). Crear un tema son dos `INSERT`: el tema y su mensaje inicial.

---

## 4. Fase III · Usuarios y permisos

**Qué hicimos:** `permisos.sql`, con roles, cuentas, permisos y procedimientos almacenados.

| Cuenta | Rol | Puede |
|---|---|---|
| foro_admin | rol_admin | Todo sobre `foro.*` |
| foro_soporte | rol_soporte | Leer (sin contraseñas), ocultar mensajes, cerrar temas, gestionar reportes, bloquear cuentas |
| foro_app | rol_usuario | Leer, crear temas, mensajes y reportes, registrar |
| foro_acceso | rol_acceso | Solo lo necesario para el login |

### Cómo funciona

```sql
CREATE ROLE 'rol_soporte';
GRANT UPDATE (oculto) ON foro.mensajes TO 'rol_soporte';   -- permiso sobre una columna
GRANT 'rol_soporte' TO 'foro_soporte'@'localhost';
SET DEFAULT ROLE 'rol_soporte' FOR 'foro_soporte'@'localhost';   -- MariaDB (XAMPP); en MySQL 8: TO
```

- **Rol:** grupo de permisos que se asigna a cuentas.
- **Mínimo privilegio:** cada cuenta tiene solo lo que necesita.
- **Problema:** MySQL da permisos por tabla o columna, no sabe de quién es cada fila.
- **Solución:** **procedimientos almacenados**. El usuario no tiene `UPDATE` ni `DELETE`, solo `EXECUTE`; el procedimiento comprueba el autor y actúa con los permisos de quien lo creó (`SQL SECURITY DEFINER`).

| Procedimiento | Hace |
|---|---|
| `editar_mensaje` | Edita un mensaje propio |
| `editar_tema` | Edita título, categoría y mensaje inicial de un tema propio |
| `editar_perfil` | Cambia nombre y email |
| `cambiar_password` | Guarda el nuevo *hash* |
| `borrar_mensaje` | Borra lo propio; si es el mensaje inicial de un tema propio, borra el tema |

**Limitación que conviene saber decir:** la aplicación entra siempre con `foro_app`, así que el id del usuario lo pasa PHP desde `$_SESSION`.

**Dos «roles» distintos:** `usuarios.rol` es lo que es una persona en el foro; `rol_usuario` es lo que puede hacer una conexión a MySQL.

---

## 5. Fase IV · Registro y login en PHP

**Qué pedía:** registro, login, inicio, sesión y cookies, con los usuarios en `usuarios.txt`.

| Archivo | Función |
|---|---|
| `includes/auth.php` | Sesión, cookies y control de acceso. Lo cargan todas las páginas |
| `includes/funciones.php` | El único que toca los archivos de datos |
| `usuarios/registro.php` | Alta |
| `usuarios/login.php` | Acceso |
| `usuarios/logout.php` | Salida |
| `index.php` | Inicio (cambia si hay sesión) |
| `admin.php` | Página solo para administradores |
| `datos/usuarios.txt` | `id\|usuario\|email\|hash\|rol\|fecha_alta\|ultimo_acceso` |

**Idea clave:** el acceso a datos está aislado. Para pasar a MySQL solo hay que reescribir `funciones.php`.

### Registro, paso a paso
1. Si ya hay sesión, redirige a `index.php`.
2. Si llega un `POST`, recoge los campos y quita espacios con `trim`.
3. **Valida en el servidor:** usuario de 3 a 20 caracteres y no repetido; email válido y no repetido; contraseña de 8 o más con letras y números; las dos iguales; sin el carácter `|`.
4. Si hay errores, vuelve a mostrar el formulario con lo escrito, menos las contraseñas.
5. Si todo va bien: `password_hash`, guarda la línea y redirige al login.

```php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $usuario = trim((string) ($_POST['usuario'] ?? ''));
    // ... validar ...
    'hash' => password_hash($pass, PASSWORD_DEFAULT),
```

(Fragmentos del código real, abreviados.)

### Login, paso a paso
1. Mira si la IP está bloqueada.
2. Busca al usuario por nombre o email.
3. Comprueba con `password_verify($password, $usuario['hash'])`.
4. Si falla: mensaje genérico y se anota el fallo. Al quinto, 60 segundos de bloqueo.
5. Si acierta: crea la sesión, las cookies, actualiza `ultimo_acceso` y redirige.

### Sesión y cookies

```php
session_start();                    // en auth.php
session_regenerate_id(true);        // al entrar: nuevo identificador
$_SESSION = ['id' => ..., 'usuario' => ..., 'rol' => ..., 'ultima_actividad' => time()];
```

| | Sesión | Cookie |
|---|---|---|
| Dónde se guarda | Servidor | Navegador |
| ¿La puede modificar el usuario? | No | Sí |
| Qué guardamos | id, usuario, rol, última actividad | nombre recordado (30 días) y última visita (90 días) |

El navegador solo guarda el identificador de la sesión, en la cookie `PHPSESSID`.

- **Cerrar sesión:** vaciar `$_SESSION`, caducar la cookie de sesión y `session_destroy()`.
- **Caducidad:** más de 30 minutos sin actividad.
- **Borrar una cookie:** volver a crearla con una fecha pasada.
- `setcookie` y `header` van **antes** de cualquier salida HTML.

### Archivos

```php
$f = fopen(ARCHIVO_USUARIOS, 'r');
flock($f, LOCK_SH);
while (($linea = fgets($f)) !== false) {
    $partes = explode('|', $linea);
}
flock($f, LOCK_UN);
fclose($f);
```

(Simplificado.) Modos usados: `r` leer; `r+` leer y escribir; `a+` leer y añadir al final; `c+` leer y escribir creando el archivo sin vaciarlo. `flock` evita que dos peticiones escriban a la vez.

### Seguridad: qué ataque evita cada cosa

| Medida | Evita |
|---|---|
| `password_hash` | Que quien lea el archivo vea las contraseñas |
| Mensaje de login genérico | Averiguar qué usuarios existen |
| Bloqueo tras 5 fallos | Fuerza bruta |
| `session_regenerate_id(true)` | Fijación de sesión |
| `htmlspecialchars` (función `e()`) | XSS: inyectar HTML o JavaScript |
| Cookie `HttpOnly` | Que JavaScript la lea |
| Cookie `SameSite=Lax` | Que se envíe en formularios de otras webs |
| `.htaccess` en `datos/` | Descargar `usuarios.txt` desde el navegador |
| Validar en el servidor | Saltarse la validación del navegador |

---

## 6. Fase V · Perfil de usuario (diseño)

**Qué hicimos:** 11 páginas de wireframes con anotaciones y mapa de navegación. No se programa.

**Ocho funcionalidades:** ver perfil, editar perfil, cambiar contraseña, mis temas, mis publicaciones, crear, editar y borrar una publicación.

**Decisiones que te pueden preguntar:**
- Se llega pulsando el nombre de usuario en la cabecera.
- Cambiar la contraseña pide la actual y la nueva dos veces.
- Borrar pide confirmación y se envía por `POST`, nunca con un enlace.
- Editar el mensaje inicial permite cambiar título y categoría; una respuesta, solo el texto.
- El id del usuario sale de la sesión, nunca del formulario.

---

## 7. De los apuntes, y el proyecto no lo toca

Repásalo aparte en el [resumen de apuntes](../../Apuntes/RESUMEN.md): servidores (UD1), bucles y operadores, funciones de arrays, `$_FILES` y **`mysqli`**.

```php
$conexion  = mysqli_connect("localhost", "root", "", "foro");
$resultado = mysqli_query($conexion, "SELECT titulo FROM temas");
while ($fila = mysqli_fetch_row($resultado)) {
    echo $fila[0] . "<br>";
}
mysqli_close($conexion);
```

Es el estilo de los apuntes aplicado a la base del foro. Si la consulta lleva datos del usuario, usa consultas preparadas para evitar la **inyección SQL**:

```php
$consulta = mysqli_prepare($conexion, "SELECT titulo FROM temas WHERE id_categoria = ?");
mysqli_stmt_bind_param($consulta, "i", $_GET['categoria']);
mysqli_stmt_execute($consulta);
```

---

## 8. Autoexamen

Contesta sin mirar. Las respuestas están debajo.

1. ¿Diferencia entre clave primaria y foránea?
2. ¿Qué pasa con los mensajes si se borra su tema? ¿Y con los temas si se borra su autor?
3. ¿Por qué no se guarda el número de respuestas?
4. ¿Para qué sirve `es_inicial`?
5. ¿Qué es un rol de MySQL?
6. ¿Por qué hacen falta procedimientos para editar los mensajes propios?
7. ¿Diferencia entre sesión y cookie?
8. ¿Por qué nunca se guarda la contraseña en claro? ¿Cómo se comprueba?
9. ¿Por qué se valida en el servidor si el navegador ya valida?
10. ¿`include` o `require` para `auth.php`? ¿Por qué?
11. ¿Diferencia entre `GET` y `POST`? ¿Cuál usa el login?
12. ¿Qué hace `while (($linea = fgets($f)) !== false)`?
13. ¿Por qué el login no dice si falló el usuario o la contraseña?
14. ¿Qué cambiaría para usar MySQL en vez de `usuarios.txt`?
15. ¿Diferencia entre modo `w` y modo `a` en `fopen`?

### Respuestas
1. La primaria identifica cada fila de su tabla; la foránea apunta a la primaria de otra.
2. Los mensajes se borran (`CASCADE`); los temas se quedan con el autor a `NULL` (`SET NULL`).
3. Es un dato calculable; guardarlo puede dejarlo desfasado.
4. Marca el mensaje que abre el tema.
5. Un conjunto de permisos que se asigna a cuentas.
6. Porque los permisos de MySQL no distinguen de quién es cada fila.
7. La sesión está en el servidor y el usuario no la modifica; la cookie está en el navegador y sí.
8. Por si roban los datos. Se guarda el *hash* y se comprueba con `password_verify`.
9. La validación del navegador se puede saltar.
10. `require`: si falta, la página no debe seguir, porque quedaría sin control de acceso.
11. `GET` envía los datos en la URL; `POST`, en el cuerpo de la petición. El login usa `POST`.
12. Lee el archivo línea a línea hasta el final.
13. Para no revelar qué cuentas existen.
14. Reescribir las funciones de `funciones.php`; las páginas no cambian.
15. `w` vacía el archivo antes de escribir; `a` añade al final.
