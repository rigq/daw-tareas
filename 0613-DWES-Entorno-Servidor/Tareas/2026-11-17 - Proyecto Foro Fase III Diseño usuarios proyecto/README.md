# Proyecto Foro · Fase III: diseño de usuarios y permisos

Entrega: este documento y el script [`sql/permisos.sql`](sql/permisos.sql), que crea los roles, las cuentas y los permisos sobre la base de datos `foro` de la Fase II.

Se ha probado en MySQL 8.4: tras cargar `foro.sql` y `permisos.sql`, se han ejecutado 31 operaciones con las distintas cuentas y todas dan el resultado esperado (las permitidas funcionan y las prohibidas fallan). Además se han probado los cuatro procedimientos almacenados (apartado 3), con casos permitidos y denegados. El script se puede ejecutar varias veces.

> **Terminología:** el enunciado habla de «hilos». En nuestro modelo son los **temas** (tabla `temas`).

## 1. Perfiles y cuentas

Se usan **roles de MySQL**: cada perfil es un rol con sus privilegios y las cuentas reciben el rol. Si mañana cambian los permisos de un perfil, se modifica el rol una sola vez.

| Perfil | Rol MySQL | Cuenta | Qué necesita |
|---|---|---|---|
| Administrador | `rol_admin` | `foro_admin` | Gestionar toda la base de datos `foro`: estructura, contenido y datos. |
| Soporte | `rol_soporte` | `foro_soporte` | Consultar todo el contenido (sin credenciales), ocultar mensajes, cerrar hilos, gestionar reportes y bloquear cuentas. |
| Usuario convencional | `rol_usuario` | `foro_app` | Leer categorías, hilos y mensajes; crear hilos, mensajes y reportes; registrarse. |
| *(opcional)* Acceso | `rol_acceso` | `foro_acceso` | Solo para iniciar sesión: leer el hash de la contraseña y anotar el último acceso. |

El administrador tiene `ALL PRIVILEGES` **solo sobre `foro.*`**, nunca global (`*.*`): al comprobarlo con `SHOW GRANTS` solo aparece `USAGE` en `*.*`, que no concede nada.

### Por qué hay un cuarto rol (`rol_acceso`)

Para comprobar la contraseña en `login.php`, la aplicación tiene que leer `password_hash`. Pero el usuario convencional **no debe poder** leer los hashes: si alguien consiguiera inyectar una consulta SQL, podría llevárselos todos. Por eso el login se hace con una cuenta aparte que solo se usa en esa página y solo puede leer las columnas necesarias, sin acceso a mensajes ni a temas.

## 2. Qué rol puede hacer qué en cada tabla

`S` = SELECT, `I` = INSERT, `U` = UPDATE, `D` = DELETE. Si hay columnas entre paréntesis, el privilegio solo vale para esas columnas. `Todo` = todos los privilegios.

| Tabla | Administrador | Soporte | Usuario convencional | Acceso (opcional) |
|---|---|---|---|---|
| **usuarios** | Todo | S (id, nick, email, rol, bloqueado, fecha_alta, ultimo_acceso)<br>U (bloqueado) | S (id, nick, rol, bloqueado)<br>I (nick, email, password_hash)<br>+ editar su perfil y su contraseña (procedimientos) | S (id, nick, email, password_hash, rol, bloqueado)<br>U (ultimo_acceso) |
| **categorias** | Todo | S | S | — |
| **temas** | Todo | S<br>U (cerrado) | S, I | — |
| **mensajes** | Todo | S<br>U (oculto) | S, I<br>+ editar y borrar sus propios mensajes (procedimientos) | — |
| **reportes** | Todo | S<br>U (estado) | I | — |

Cada celda responde a una acción concreta del enunciado:

| Acción | Rol | Cómo se consigue |
|---|---|---|
| Consultar todo el contenido sin credenciales | Soporte | `SELECT` sobre las columnas de `usuarios` menos `password_hash`. Un `SELECT *` sobre `usuarios` le da error. |
| Ocultar mensajes | Soporte | `UPDATE (oculto)` en `mensajes`. No puede cambiar el texto. |
| Cerrar hilos | Soporte | `UPDATE (cerrado)` en `temas`. |
| Gestionar reportes | Soporte | `SELECT` y `UPDATE (estado)` en `reportes`. |
| Bloquear cuentas | Soporte | `UPDATE (bloqueado)` en `usuarios`. No puede cambiar el rol. |
| Registrarse | Usuario | `INSERT` solo en `nick`, `email` y `password_hash`. El resto de columnas toman su valor por defecto, así que nadie puede registrarse como administrador. |
| Leer categorías, hilos y mensajes | Usuario | `SELECT`. |
| Crear hilos, mensajes y reportes | Usuario | `INSERT` en `temas`, `mensajes` y `reportes`. Los reportes no puede leerlos: solo los ve el soporte. |

Notas de diseño:

- **Mínimo privilegio.** Ningún rol, salvo el administrador, tiene `DELETE`, `DROP` ni `ALTER`. El soporte puede ocultar un mensaje, pero no borrarlo.
- **Permisos por columna.** El mismo mecanismo que impide al soporte leer el hash impide al usuario leer el email de los demás.
- **Mensajes ocultos.** MySQL no puede impedir que el usuario convencional lea un mensaje con `oculto = 1`, porque el permiso es por columnas y no por filas. La aplicación debe filtrar con `WHERE oculto = 0`, como hace el ejemplo del final de `foro.sql`.

## 3. Editar solo los propios mensajes

El enunciado avisa de que esto **no se puede resolver con permisos de MySQL**: los privilegios no saben quién es el autor de cada fila. Hay dos soluciones posibles:

1. **Lógica de aplicación:** darle `UPDATE (contenido, fecha_edicion)` al usuario y comprobar en PHP que el mensaje es suyo. Es sencillo, pero un fallo en el PHP permitiría editar mensajes ajenos.
2. **Procedimiento almacenado (la elegida):** el usuario **no** tiene `UPDATE` sobre `mensajes`; solo `EXECUTE` sobre `editar_mensaje`, que comprueba el autor dentro de la propia base de datos.

```sql
CALL foro.editar_mensaje(9, 2, 'texto corregido');
-- Devuelve filas_modificadas = 1 si el mensaje 9 es del usuario 2 y no está oculto,
-- y 0 si no es suyo, está oculto o no existe.
```

Comprobado: el propietario lo edita y se registra `fecha_edicion`; otro usuario recibe 0 filas y el mensaje no cambia, y un `UPDATE` directo sobre `mensajes` da error.

**Limitación:** la aplicación entra con una única cuenta (`foro_app`), así que MySQL no sabe qué usuario del foro está conectado. El `p_usuario_id` lo pasa PHP desde `$_SESSION`. El procedimiento protege contra errores y consultas manipuladas con el rol de usuario, pero no sustituye a que PHP use siempre el id de la sesión.

### Procedimientos del perfil de usuario (Fase V)

El perfil de la Fase V necesita tres operaciones más que el usuario convencional no puede hacer con sus privilegios directos (no tiene `UPDATE` sobre `usuarios` ni `DELETE` sobre `mensajes` o `temas`). Siguen el mismo patrón: solo `EXECUTE`, comprobación del propietario dentro del procedimiento, y una fila de respuesta con la columna `resultado`.

| Procedimiento | Qué hace | Resultados |
|---|---|---|
| `editar_perfil(id, nick, email)` | Cambia el nick y el correo del usuario. Las restricciones `UNIQUE` impiden duplicados. | `ok`, `duplicado`, `no_permitido` |
| `cambiar_password(id, hash)` | Guarda el hash de la nueva contraseña. | `ok`, `no_permitido` |
| `borrar_mensaje(id_mensaje, id_usuario)` | Borra una publicación propia. Si es el mensaje inicial del tema, borra el tema completo con sus respuestas (`ON DELETE CASCADE`). | `mensaje_borrado`, `tema_borrado`, `no_permitido` |

Todos devuelven `no_permitido` si el usuario está bloqueado. `cambiar_password` no puede verificar la contraseña actual, porque `password_verify()` es de PHP: PHP la comprueba antes con la cuenta de acceso (`rol_acceso`) y solo entonces llama al procedimiento con el hash nuevo.

Comprobado: el propietario edita y borra lo suyo; otro usuario recibe `no_permitido` y no cambia nada; un nick o correo ya usado devuelve `duplicado`; y un `UPDATE` o `DELETE` directo con la cuenta de usuario sigue dando error.

## 4. Relación con el rol de la tabla `usuarios`

Ojo, hay dos cosas distintas con nombre parecido:

- **`usuarios.rol`** (`usuario` o `admin`): el perfil de cada persona dentro del foro. Lo lee la aplicación para decidir qué botones mostrar.
- **Roles de MySQL** (`rol_usuario`, `rol_soporte`…): lo que puede hacer **cada conexión** a la base de datos.

Un visitante o usuario registrado se conecta siempre con `foro_app`; la aplicación elige la cuenta con la que conecta según la pantalla. El administrador del foro y el soporte usarían sus cuentas solo en el panel de administración.

## 5. Cómo ejecutarlo

```
mysql -u root -p < sql/foro.sql        # Fase II: tablas y datos
mysql -u root -p < sql/permisos.sql    # Fase III: roles, cuentas y permisos
```

(El `foro.sql` está en la carpeta de la Fase II.) Las contraseñas del script son de ejemplo: cámbialas antes de usarlo en un servidor real.

Para ver los permisos efectivos de una cuenta:

```sql
SHOW GRANTS FOR 'foro_soporte'@'localhost' USING 'rol_soporte';
```
