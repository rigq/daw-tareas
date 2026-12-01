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
-- Correspondencia con el enunciado: «hilo» = tabla `temas`.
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
GRANT SELECT (id, nick, email, rol, bloqueado, fecha_alta, ultimo_acceso)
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
-- (rol, bloqueado, fecha_alta...) toma su valor por defecto, así que nadie puede
-- registrarse como administrador. Para mostrar el autor de los mensajes necesita
-- leer el nick (y poco más), nunca el email ni el hash.
GRANT INSERT (nick, email, password_hash) ON foro.usuarios TO 'rol_usuario';
GRANT SELECT (id, nick, rol, bloqueado)   ON foro.usuarios TO 'rol_usuario';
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
   WHERE id = p_mensaje_id AND usuario_id = p_usuario_id AND oculto = 0;
  SELECT ROW_COUNT() AS filas_modificadas;   -- 0 = no es suyo, está oculto o no existe
END//
DELIMITER ;
GRANT EXECUTE ON PROCEDURE foro.editar_mensaje TO 'rol_usuario';

-- ---------------------------------------------------------------------------
-- 6. (OPCIONAL) CUENTA DE ACCESO: para iniciar sesión la aplicación necesita
--    leer password_hash, y el usuario convencional no debe poder hacerlo. Se
--    separa en una cuenta que solo se usa en login.php.
-- ---------------------------------------------------------------------------
GRANT SELECT (id, nick, email, password_hash, rol, bloqueado) ON foro.usuarios TO 'rol_acceso';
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
SET DEFAULT ROLE 'rol_admin'   TO 'foro_admin'@'localhost';
SET DEFAULT ROLE 'rol_soporte' TO 'foro_soporte'@'localhost';
SET DEFAULT ROLE 'rol_usuario' TO 'foro_app'@'localhost';
SET DEFAULT ROLE 'rol_acceso'  TO 'foro_acceso'@'localhost';

-- ---------------------------------------------------------------------------
-- 8. Comprobación: privilegios efectivos de cada rol
-- ---------------------------------------------------------------------------
-- SHOW GRANTS FOR 'foro_soporte'@'localhost' USING 'rol_soporte';
-- SHOW GRANTS FOR 'foro_app'@'localhost'     USING 'rol_usuario';
