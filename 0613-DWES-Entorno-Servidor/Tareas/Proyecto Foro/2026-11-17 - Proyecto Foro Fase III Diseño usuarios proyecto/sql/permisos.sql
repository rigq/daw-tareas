-- ============================================================================
-- permisos.sql - Proyecto Foro, Fase III: usuarios, roles y permisos de MySQL
-- Módulo 0613. Desarrollo web en entorno servidor
--
-- Requisitos: MySQL 8.0 o superior (usa CREATE ROLE) y haber ejecutado antes
-- foro.sql (Fase II). Ejecutar con una cuenta con privilegio CREATE USER y
-- ROLE_ADMIN, normalmente root:   mysql -u root -p < sql/permisos.sql
--
-- IMPORTANTE: las contraseñas de este script son de ejemplo. Cámbialas antes de
-- usarlo en un servidor real.
--
-- Correspondencia con el enunciado: «hilo» = tabla `temas`; «nick» = columna
-- `usuarios.nombre_usuario` (nombre del modelo entregado en la Fase I).
--
--   Perfil                 Rol MySQL     Cuenta
--   ---------------------  ------------  -------------
--   Administrador          rol_admin     foro_admin
--   Soporte                rol_soporte   foro_soporte
--   Usuario convencional   rol_usuario   foro_app
--   (opcional) login       rol_acceso    foro_acceso
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 0. Limpieza, para poder repetir la ejecución
-- ---------------------------------------------------------------------------
DROP USER IF EXISTS 'foro_admin'@'localhost';
DROP USER IF EXISTS 'foro_soporte'@'localhost';
DROP USER IF EXISTS 'foro_app'@'localhost';
DROP USER IF EXISTS 'foro_acceso'@'localhost';
DROP ROLE IF EXISTS 'rol_admin', 'rol_soporte', 'rol_usuario', 'rol_acceso';
DROP PROCEDURE IF EXISTS foro.editar_mensaje;
DROP PROCEDURE IF EXISTS foro.editar_tema;
DROP PROCEDURE IF EXISTS foro.editar_perfil;
DROP PROCEDURE IF EXISTS foro.cambiar_password;
DROP PROCEDURE IF EXISTS foro.borrar_mensaje;

-- ---------------------------------------------------------------------------
-- 1. Roles: conjuntos de privilegios que se asignan a las cuentas
-- ---------------------------------------------------------------------------
CREATE ROLE 'rol_admin', 'rol_soporte', 'rol_usuario', 'rol_acceso';

-- ---------------------------------------------------------------------------
-- 2. ADMINISTRADOR: gestiona toda la base de datos foro (estructura, contenido
--    y datos). ALL PRIVILEGES solo sobre foro.*, nunca global (*.*).
-- ---------------------------------------------------------------------------
GRANT ALL PRIVILEGES ON foro.* TO 'rol_admin';

-- ---------------------------------------------------------------------------
-- 3. SOPORTE: consulta todo el contenido (sin credenciales), oculta mensajes,
--    cierra hilos, gestiona reportes y bloquea cuentas. No puede insertar ni
--    borrar nada, ni cambiar el texto de los mensajes.
-- ---------------------------------------------------------------------------
-- Usuarios: puede leer todas las columnas MENOS password_hash (credencial), y
-- solo modificar `bloqueado`.
GRANT SELECT (id_usuario, nombre_usuario, email, rol, bloqueado, fecha_registro, ultimo_acceso)
  ON foro.usuarios   TO 'rol_soporte';
GRANT UPDATE (bloqueado) ON foro.usuarios   TO 'rol_soporte';
-- Contenido: lectura completa; solo puede cambiar el interruptor correspondiente.
GRANT SELECT ON foro.categorias TO 'rol_soporte';
GRANT SELECT ON foro.temas      TO 'rol_soporte';
GRANT UPDATE (cerrado) ON foro.temas      TO 'rol_soporte';   -- cerrar hilos
GRANT SELECT ON foro.mensajes   TO 'rol_soporte';
GRANT UPDATE (oculto)  ON foro.mensajes   TO 'rol_soporte';   -- ocultar mensajes
GRANT SELECT ON foro.reportes   TO 'rol_soporte';
GRANT UPDATE (estado)  ON foro.reportes   TO 'rol_soporte';   -- gestionar reportes

-- ---------------------------------------------------------------------------
-- 4. USUARIO CONVENCIONAL: lee categorías, hilos y mensajes; crea hilos,
--    mensajes y reportes; y se registra.
-- ---------------------------------------------------------------------------
-- Registro: INSERT solo en las tres columnas imprescindibles. El resto
-- (rol, bloqueado, fecha_registro...) toma su valor por defecto, así que nadie puede
-- registrarse como administrador. Para mostrar el autor de los mensajes necesita
-- leer el nombre de usuario (y poco más), nunca el email ni el hash.
GRANT INSERT (nombre_usuario, email, password_hash)   ON foro.usuarios TO 'rol_usuario';
GRANT SELECT (id_usuario, nombre_usuario, rol, bloqueado) ON foro.usuarios TO 'rol_usuario';
GRANT SELECT ON foro.categorias TO 'rol_usuario';
GRANT SELECT, INSERT ON foro.temas    TO 'rol_usuario';       -- leer y crear hilos
GRANT SELECT, INSERT ON foro.mensajes TO 'rol_usuario';       -- leer y crear mensajes
GRANT INSERT ON foro.reportes TO 'rol_usuario';               -- crear reportes

-- ---------------------------------------------------------------------------
-- 5. EDITAR SOLO LOS PROPIOS MENSAJES: no se puede resolver con permisos MySQL
--    (los privilegios no saben quién es el autor de cada fila). Se hace con un
--    procedimiento almacenado: el rol de usuario NO tiene UPDATE sobre
--    mensajes, solo EXECUTE sobre este procedimiento, que comprueba el autor.
--    Se ejecuta con los privilegios de quien lo crea (SQL SECURITY DEFINER).
-- ---------------------------------------------------------------------------
DELIMITER //
CREATE PROCEDURE foro.editar_mensaje(
  IN p_mensaje_id INT UNSIGNED,
  IN p_usuario_id INT UNSIGNED,
  IN p_contenido  TEXT)
  SQL SECURITY DEFINER
BEGIN
  UPDATE foro.mensajes
     SET contenido = p_contenido, fecha_edicion = NOW()
   WHERE id_mensaje = p_mensaje_id AND id_usuario = p_usuario_id AND oculto = FALSE;
  SELECT ROW_COUNT() AS filas_modificadas;   -- 0 = no es suyo, está oculto o no existe
END//
DELIMITER ;
GRANT EXECUTE ON PROCEDURE foro.editar_mensaje TO 'rol_usuario';

-- Editar el mensaje inicial de un tema propio, con su título y categoría
-- (pantalla «Editar una publicación» de la Fase I).
-- Resultados: ok | datos_no_validos | categoria_no_valida | no_permitido
DELIMITER //
CREATE PROCEDURE foro.editar_tema(
  IN p_tema_id      INT UNSIGNED,
  IN p_usuario_id   INT UNSIGNED,
  IN p_titulo       VARCHAR(150),
  IN p_categoria_id INT UNSIGNED,
  IN p_contenido    TEXT)
  SQL SECURITY DEFINER
BEGIN
  DECLARE EXIT HANDLER FOR 1452      -- la categoría no existe
  BEGIN
    ROLLBACK;
    SELECT 'categoria_no_valida' AS resultado;
  END;
  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    ROLLBACK;
    RESIGNAL;
  END;

  IF TRIM(p_titulo) = '' OR TRIM(p_contenido) = '' THEN
    SELECT 'datos_no_validos' AS resultado;
  ELSEIF NOT EXISTS (
      SELECT 1
        FROM foro.temas t
        JOIN foro.usuarios u ON u.id_usuario = t.id_usuario AND u.bloqueado = FALSE
        JOIN foro.mensajes m ON m.id_tema = t.id_tema AND m.es_inicial
                            AND m.id_usuario = t.id_usuario AND m.oculto = FALSE
       WHERE t.id_tema = p_tema_id AND t.id_usuario = p_usuario_id) THEN
    SELECT 'no_permitido' AS resultado;
  ELSE
    START TRANSACTION;
    UPDATE foro.temas SET titulo = p_titulo, id_categoria = p_categoria_id WHERE id_tema = p_tema_id;
    UPDATE foro.mensajes SET contenido = p_contenido, fecha_edicion = NOW()
     WHERE id_tema = p_tema_id AND es_inicial;
    COMMIT;
    SELECT 'ok' AS resultado;
  END IF;
END//
DELIMITER ;
GRANT EXECUTE ON PROCEDURE foro.editar_tema TO 'rol_usuario';

-- ---------------------------------------------------------------------------
-- 5 bis. PERFIL DE USUARIO (Fase V): editar el perfil, cambiar la contraseña y
--    borrar publicaciones propias. Mismo patrón que editar_mensaje: el rol de
--    usuario no recibe UPDATE sobre `usuarios` ni DELETE sobre `mensajes` o
--    `temas`, solo EXECUTE sobre estos procedimientos. Cada uno devuelve una
--    fila con la columna `resultado` para que PHP sepa qué mostrar.
--    Como en editar_mensaje, el id del usuario lo pasa PHP desde $_SESSION.
-- ---------------------------------------------------------------------------
DELIMITER //

-- Cambia el nombre de usuario y el correo. Resultados: ok | duplicado | no_permitido
CREATE PROCEDURE foro.editar_perfil(
  IN p_usuario_id INT UNSIGNED,
  IN p_nombre     VARCHAR(30),
  IN p_email      VARCHAR(100))
  SQL SECURITY DEFINER
BEGIN
  DECLARE EXIT HANDLER FOR 1062 SELECT 'duplicado' AS resultado;  -- nombre o email ya usados
  IF NOT EXISTS (SELECT 1 FROM foro.usuarios WHERE id_usuario = p_usuario_id AND bloqueado = FALSE) THEN
    SELECT 'no_permitido' AS resultado;
  ELSE
    UPDATE foro.usuarios SET nombre_usuario = p_nombre, email = p_email WHERE id_usuario = p_usuario_id;
    SELECT 'ok' AS resultado;
  END IF;
END//

-- Guarda el hash de la nueva contraseña. Resultados: ok | no_permitido
-- La contraseña ACTUAL no se puede verificar aquí (password_verify es de PHP): PHP la
-- comprueba antes, con la cuenta de acceso (rol_acceso), y solo entonces llama a este
-- procedimiento con el hash nuevo calculado con password_hash().
CREATE PROCEDURE foro.cambiar_password(
  IN p_usuario_id INT UNSIGNED,
  IN p_hash       VARCHAR(255))
  SQL SECURITY DEFINER
BEGIN
  IF p_hash = '' OR NOT EXISTS (SELECT 1 FROM foro.usuarios WHERE id_usuario = p_usuario_id AND bloqueado = FALSE) THEN
    SELECT 'no_permitido' AS resultado;
  ELSE
    UPDATE foro.usuarios SET password_hash = p_hash WHERE id_usuario = p_usuario_id;
    SELECT 'ok' AS resultado;
  END IF;
END//

-- Borra una publicación propia. Resultados: mensaje_borrado | tema_borrado | no_permitido
-- Si es el mensaje inicial (es_inicial) de un tema del propio usuario se borra el tema
-- completo y, por ON DELETE CASCADE, también sus respuestas y sus reportes.
CREATE PROCEDURE foro.borrar_mensaje(
  IN p_mensaje_id INT UNSIGNED,
  IN p_usuario_id INT UNSIGNED)
  SQL SECURITY DEFINER
BEGIN
  DECLARE v_tema INT UNSIGNED;
  DECLARE v_inicial BOOLEAN;
  DECLARE v_autor_tema INT UNSIGNED;

  SELECT m.id_tema, m.es_inicial, t.id_usuario INTO v_tema, v_inicial, v_autor_tema
    FROM foro.mensajes m
    JOIN foro.temas t    ON t.id_tema = m.id_tema
    JOIN foro.usuarios u ON u.id_usuario = m.id_usuario AND u.bloqueado = FALSE
   WHERE m.id_mensaje = p_mensaje_id AND m.id_usuario = p_usuario_id;

  IF v_tema IS NULL THEN
    SELECT 'no_permitido' AS resultado;      -- no existe, no es suyo o la cuenta está bloqueada
  ELSEIF v_inicial AND v_autor_tema <=> p_usuario_id THEN
    DELETE FROM foro.temas WHERE id_tema = v_tema;
    SELECT 'tema_borrado' AS resultado;
  ELSE
    DELETE FROM foro.mensajes WHERE id_mensaje = p_mensaje_id;
    SELECT 'mensaje_borrado' AS resultado;
  END IF;
END//
DELIMITER ;
GRANT EXECUTE ON PROCEDURE foro.editar_perfil    TO 'rol_usuario';
GRANT EXECUTE ON PROCEDURE foro.cambiar_password TO 'rol_usuario';
GRANT EXECUTE ON PROCEDURE foro.borrar_mensaje   TO 'rol_usuario';

-- ---------------------------------------------------------------------------
-- 6. (OPCIONAL) CUENTA DE ACCESO: para iniciar sesión la aplicación necesita
--    leer password_hash, y el usuario convencional no debe poder hacerlo. Se
--    separa en una cuenta que solo se usa en login.php.
-- ---------------------------------------------------------------------------
GRANT SELECT (id_usuario, nombre_usuario, email, password_hash, rol, bloqueado) ON foro.usuarios TO 'rol_acceso';
GRANT UPDATE (ultimo_acceso) ON foro.usuarios TO 'rol_acceso';

-- ---------------------------------------------------------------------------
-- 7. Cuentas y asignación de roles
-- ---------------------------------------------------------------------------
CREATE USER 'foro_admin'@'localhost'   IDENTIFIED BY 'Admin_Foro_2026!';
CREATE USER 'foro_soporte'@'localhost' IDENTIFIED BY 'Soporte_Foro_2026!';
CREATE USER 'foro_app'@'localhost'     IDENTIFIED BY 'App_Foro_2026!';
CREATE USER 'foro_acceso'@'localhost'  IDENTIFIED BY 'Acceso_Foro_2026!';

GRANT 'rol_admin'   TO 'foro_admin'@'localhost';
GRANT 'rol_soporte' TO 'foro_soporte'@'localhost';
GRANT 'rol_usuario' TO 'foro_app'@'localhost';
GRANT 'rol_acceso'  TO 'foro_acceso'@'localhost';

-- Sin esto los roles no se activan al conectar y la cuenta no tendría permisos.
SET DEFAULT ROLE 'rol_admin'   FOR 'foro_admin'@'localhost';
SET DEFAULT ROLE 'rol_soporte' FOR 'foro_soporte'@'localhost';
SET DEFAULT ROLE 'rol_usuario' FOR 'foro_app'@'localhost';
SET DEFAULT ROLE 'rol_acceso'  FOR 'foro_acceso'@'localhost';

-- ---------------------------------------------------------------------------
-- 8. Comprobación: privilegios efectivos de cada rol
-- ---------------------------------------------------------------------------
-- SHOW GRANTS FOR 'foro_soporte'@'localhost' USING 'rol_soporte';
-- SHOW GRANTS FOR 'foro_app'@'localhost'     USING 'rol_usuario';
