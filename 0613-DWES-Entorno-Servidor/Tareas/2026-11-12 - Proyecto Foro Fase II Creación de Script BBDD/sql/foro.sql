-- ============================================================================
-- foro.sql - Proyecto Foro, Fase II: creación de la base de datos
-- Módulo 0613. Desarrollo web en entorno servidor
--
-- Crea la base de datos `foro`, sus 5 tablas (usuarios, categorias, temas,
-- mensajes y reportes), las claves, un índice de búsqueda FULLTEXT y los datos de
-- prueba: 5 usuarios (1 administrador), 4 categorías, 20 temas y 60 mensajes.
--
-- Todos los usuarios de prueba tienen la contraseña «Foro1234» (guardada como
-- hash bcrypt, el mismo formato que genera password_hash() de PHP).
--
-- El script se puede ejecutar varias veces: borra las tablas y las vuelve a crear.
-- Uso:  mysql -u root -p < sql/foro.sql
-- ============================================================================

CREATE DATABASE IF NOT EXISTS foro
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE foro;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS reportes;
DROP TABLE IF EXISTS mensajes;
DROP TABLE IF EXISTS temas;
DROP TABLE IF EXISTS categorias;
DROP TABLE IF EXISTS usuarios;
SET FOREIGN_KEY_CHECKS = 1;

-- ---------------------------------------------------------------------------
-- TABLAS
-- ---------------------------------------------------------------------------

CREATE TABLE usuarios (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nick          VARCHAR(20)  NOT NULL,
  email         VARCHAR(100) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  rol           ENUM('usuario','admin') NOT NULL DEFAULT 'usuario',
  bloqueado     TINYINT(1)   NOT NULL DEFAULT 0,
  fecha_alta    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ultimo_acceso DATETIME     NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_usuarios_nick  (nick),
  UNIQUE KEY uq_usuarios_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE categorias (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre      VARCHAR(50)  NOT NULL,
  descripcion VARCHAR(255) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_categorias_nombre (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- El mensaje inicial de un tema NO se guarda aquí: es el primer registro de
-- `mensajes` de ese tema (el de menor id). Así el tema y sus respuestas comparten
-- tabla y no hay que duplicar la lógica de editar, borrar, ocultar o reportar.
CREATE TABLE temas (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  categoria_id   INT UNSIGNED NOT NULL,
  usuario_id     INT UNSIGNED NULL,
  titulo         VARCHAR(150) NOT NULL,
  cerrado        TINYINT(1)   NOT NULL DEFAULT 0,
  fecha_creacion DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_temas_categoria (categoria_id),
  KEY idx_temas_usuario   (usuario_id),
  KEY idx_temas_fecha     (fecha_creacion),
  FULLTEXT KEY ft_temas_titulo (titulo),
  CONSTRAINT fk_temas_categoria FOREIGN KEY (categoria_id)
    REFERENCES categorias (id) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_temas_usuario FOREIGN KEY (usuario_id)
    REFERENCES usuarios (id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE mensajes (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  tema_id        INT UNSIGNED NOT NULL,
  usuario_id     INT UNSIGNED NULL,
  contenido      TEXT         NOT NULL,
  oculto         TINYINT(1)   NOT NULL DEFAULT 0,
  fecha_creacion DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_edicion  DATETIME     NULL,
  PRIMARY KEY (id),
  KEY idx_mensajes_tema_fecha (tema_id, fecha_creacion),
  KEY idx_mensajes_usuario    (usuario_id),
  FULLTEXT KEY ft_mensajes_contenido (contenido),
  CONSTRAINT fk_mensajes_tema FOREIGN KEY (tema_id)
    REFERENCES temas (id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_mensajes_usuario FOREIGN KEY (usuario_id)
    REFERENCES usuarios (id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE reportes (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  mensaje_id     INT UNSIGNED NOT NULL,
  usuario_id     INT UNSIGNED NULL,
  motivo         VARCHAR(255) NOT NULL,
  estado         ENUM('pendiente','revisado','descartado') NOT NULL DEFAULT 'pendiente',
  fecha_creacion DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_reportes_mensaje (mensaje_id),
  KEY idx_reportes_usuario (usuario_id),
  CONSTRAINT fk_reportes_mensaje FOREIGN KEY (mensaje_id)
    REFERENCES mensajes (id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_reportes_usuario FOREIGN KEY (usuario_id)
    REFERENCES usuarios (id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- DATOS DE PRUEBA
-- ---------------------------------------------------------------------------

-- Usuarios (contraseña de todos: Foro1234)
INSERT INTO usuarios (id, nick, email, password_hash, rol, bloqueado, fecha_alta, ultimo_acceso) VALUES
  (1, 'admin', 'admin@foro.test', '$2y$10$kLpGgd3mrc84VLZVw2rBsOoxIVK/6cCYjQHD85NgI1tAD8.MRKsr2', 'admin', 0, '2026-09-14 09:00:00', '2026-11-07 20:03:00'),
  (2, 'laura_dev', 'laura@foro.test', '$2y$10$IYgdHG9lfXlyehnTSzUvY.VJS21g0gsQSJkZT/bGVQX/cpKNuDNLe', 'usuario', 0, '2026-09-20 18:30:00', '2026-11-05 19:58:00'),
  (3, 'carlos88', 'carlos@foro.test', '$2y$10$5PpgQIk/Sy4mzqWpsbp80OQv88o6hx2hdBzvM7WPQ3KNJ./p4NzMu', 'usuario', 0, '2026-09-25 11:15:00', '2026-11-07 21:38:00'),
  (4, 'marta_sql', 'marta@foro.test', '$2y$10$gJakC0qXyRsiQ.fXiAlLFeobuePGwgyzTLQZqdayNFxjQHKMTDwoO', 'usuario', 0, '2026-10-02 16:45:00', '2026-11-06 07:59:00'),
  (5, 'invitado_x', 'invitado@foro.test', '$2y$10$Y3fpJwrFZ80/zEKJSG3eNunQM.ty0hHVLqx3D1Bj5KZwqDDpVGdXC', 'usuario', 1, '2026-10-05 20:05:00', '2026-10-15 11:37:00');

-- Categorías
INSERT INTO categorias (id, nombre, descripcion) VALUES
  (1, 'Novedades y normas', 'Anuncios del foro y normas de convivencia.'),
  (2, 'PHP y servidor', 'Dudas sobre PHP, Apache, sesiones, cookies y formularios.'),
  (3, 'Bases de datos', 'MySQL, modelado, consultas, permisos y copias de seguridad.'),
  (4, 'Zona libre', 'Todo lo que no encaja en las demás categorías.');

-- Temas (20)
INSERT INTO temas (id, categoria_id, usuario_id, titulo, cerrado, fecha_creacion) VALUES
  (1, 1, 1, 'Bienvenida y normas del foro', 0, '2026-10-06 19:54:00'),
  (2, 1, 1, 'Cómo formular bien una duda', 0, '2026-10-08 10:18:00'),
  (3, 1, 1, 'Mantenimiento previsto este fin de semana', 1, '2026-10-09 20:55:00'),
  (4, 1, 2, 'Propuesta: una categoría para proyectos', 0, '2026-10-11 08:40:00'),
  (5, 1, 3, 'Cómo avisar de un mensaje inapropiado', 0, '2026-10-13 04:21:00'),
  (6, 2, 2, 'Diferencia entre include y require', 0, '2026-10-14 16:09:00'),
  (7, 2, 3, 'Mi sesión se pierde al cambiar de página', 0, '2026-10-16 00:42:00'),
  (8, 2, 2, 'Cookie «Recordar usuario» no se borra', 0, '2026-10-17 15:24:00'),
  (9, 2, 4, 'Validar formularios en el servidor', 0, '2026-10-19 05:31:00'),
  (10, 2, 3, 'Error «headers already sent»', 0, '2026-10-21 02:59:00'),
  (11, 3, 4, 'Elegir entre CASCADE y SET NULL', 0, '2026-10-22 17:45:00'),
  (12, 3, 2, 'Índices FULLTEXT para el buscador', 0, '2026-10-24 00:27:00'),
  (13, 3, 4, 'Contar respuestas sin guardar el número', 0, '2026-10-25 18:08:00'),
  (14, 3, 3, 'Permisos mínimos para el usuario de la aplicación', 0, '2026-10-27 14:06:00'),
  (15, 3, 2, 'Consultas preparadas con mysqli', 0, '2026-10-28 22:29:00'),
  (16, 4, 3, '¿Qué editor usáis?', 0, '2026-10-30 19:08:00'),
  (17, 4, 2, 'Recursos para aprender PHP', 0, '2026-11-01 03:47:00'),
  (18, 4, 4, 'Organizar el tiempo de estudio', 0, '2026-11-02 16:04:00'),
  (19, 4, 3, 'Atajos de teclado imprescindibles', 0, '2026-11-04 06:42:00'),
  (20, 4, 2, 'Anécdotas de errores tontos', 0, '2026-11-05 19:58:00');

-- Mensajes (60). El primero de cada tema es su mensaje inicial.
INSERT INTO mensajes (id, tema_id, usuario_id, contenido, oculto, fecha_creacion, fecha_edicion) VALUES
  (1, 1, 1, 'Bienvenidos al foro. Antes de publicar, leed las normas: respeto, un tema por hilo y título descriptivo.', 0, '2026-10-06 19:54:00', NULL),
  (2, 1, 1, 'Lo tendré en cuenta en mis próximas publicaciones.', 0, '2026-10-08 12:28:00', NULL),
  (3, 1, 3, 'Gracias por el aviso, queda claro.', 0, '2026-10-09 17:05:00', NULL),
  (4, 1, 4, 'Me parece bien, ¡gracias por organizarlo!', 0, '2026-10-11 06:48:00', NULL),
  (5, 2, 1, 'Para que os ayudemos antes: explicad qué queréis conseguir, qué habéis probado y qué error os sale exactamente.', 0, '2026-10-08 10:18:00', NULL),
  (6, 3, 1, 'El sábado por la noche haremos una copia de seguridad y puede que el foro no esté disponible unos minutos.', 0, '2026-10-09 20:55:00', NULL),
  (7, 3, 2, 'Perfecto, así será más fácil encontrar las cosas.', 0, '2026-10-11 03:26:00', NULL),
  (8, 3, 2, 'Gracias por el aviso, queda claro.', 0, '2026-10-11 23:42:00', NULL),
  (9, 3, 2, 'Gracias por el aviso, queda claro.', 0, '2026-10-12 15:02:00', '2026-10-12 16:14:00'),
  (10, 4, 2, '¿Os parecería bien una categoría donde compartir vuestros proyectos de clase y pedir revisión?', 0, '2026-10-11 08:40:00', NULL),
  (11, 4, 3, 'Me parece bien, ¡gracias por organizarlo!', 0, '2026-10-12 12:32:00', NULL),
  (12, 4, 3, 'Gracias por el aviso, queda claro.', 0, '2026-10-13 04:51:00', NULL),
  (13, 5, 3, '¿Qué botón uso para reportar un mensaje y qué le llega al administrador?', 0, '2026-10-13 04:21:00', NULL),
  (14, 5, 3, 'Perfecto, así será más fácil encontrar las cosas.', 0, '2026-10-14 10:05:00', NULL),
  (15, 5, 1, 'Perfecto, así será más fácil encontrar las cosas.', 0, '2026-10-15 21:15:00', NULL),
  (16, 6, 2, 'Siempre se me olvida cuál detiene el script si el archivo no existe. ¿Alguien me lo resume?', 0, '2026-10-14 16:09:00', NULL),
  (17, 6, 5, 'Activa display_errors en desarrollo y revisa el mensaje completo.', 1, '2026-10-15 11:37:00', NULL),
  (18, 7, 3, 'Hago session_start() en el login pero en index.php $_SESSION sale vacío. ¿Qué se me puede estar escapando?', 0, '2026-10-16 00:42:00', '2026-10-16 01:07:00'),
  (19, 7, 2, 'A mí me pasó lo mismo y era un espacio antes de la etiqueta de apertura.', 0, '2026-10-16 12:46:00', NULL),
  (20, 7, 2, 'Recuerda que setcookie() y header() deben ir antes de cualquier HTML.', 0, '2026-10-16 14:58:00', NULL),
  (21, 8, 2, 'Uso setcookie con tiempo negativo pero la cookie sigue apareciendo en el navegador.', 0, '2026-10-17 15:24:00', NULL),
  (22, 8, 2, 'Con var_dump($_SESSION) en cada página ves en qué punto se pierde.', 0, '2026-10-18 23:55:00', NULL),
  (23, 8, 4, 'Activa display_errors en desarrollo y revisa el mensaje completo.', 0, '2026-10-19 10:39:00', NULL),
  (24, 8, 3, 'Mira el manual de PHP, la sección de ese tema lo explica con ejemplos.', 0, '2026-10-20 22:42:00', NULL),
  (25, 8, 3, 'Mira el manual de PHP, la sección de ese tema lo explica con ejemplos.', 0, '2026-10-21 21:42:00', NULL),
  (26, 9, 4, '¿Es suficiente validar con JavaScript o hay que repetir todo en PHP? ¿Qué filtros usáis?', 0, '2026-10-19 05:31:00', NULL),
  (27, 9, 2, 'Mira el manual de PHP, la sección de ese tema lo explica con ejemplos.', 0, '2026-10-19 23:52:00', NULL),
  (28, 9, 1, 'Mira el manual de PHP, la sección de ese tema lo explica con ejemplos.', 0, '2026-10-21 10:01:00', NULL),
  (29, 10, 3, 'Al hacer header(''Location: index.php'') tras el login me da este error. Tengo un echo antes, ¿es eso?', 0, '2026-10-21 02:59:00', NULL),
  (30, 10, 2, 'Mira el manual de PHP, la sección de ese tema lo explica con ejemplos.', 0, '2026-10-21 19:55:00', NULL),
  (31, 11, 4, 'Estoy diseñando las claves foráneas del foro. ¿Qué política ON DELETE usaríais para los mensajes de un usuario?', 0, '2026-10-22 17:45:00', NULL),
  (32, 11, 4, 'Si el campo es de búsqueda de texto, FULLTEXT rinde mucho mejor que LIKE.', 0, '2026-10-23 02:48:00', NULL),
  (33, 11, 2, 'Con una consulta COUNT agrupada por tema lo resuelves sin guardar nada.', 0, '2026-10-23 05:53:00', NULL),
  (34, 11, 4, 'Prueba con una consulta preparada: evitas la inyección SQL de paso.', 0, '2026-10-23 20:20:00', NULL),
  (35, 11, 3, 'Yo usaría SET NULL para conservar el historial de mensajes.', 0, '2026-10-24 20:33:00', NULL),
  (36, 11, 1, 'Prueba con una consulta preparada: evitas la inyección SQL de paso.', 0, '2026-10-26 06:55:00', NULL),
  (37, 12, 2, 'Quiero buscar por título y mensaje. ¿Compensa un índice FULLTEXT o me quedo con LIKE?', 0, '2026-10-24 00:27:00', NULL),
  (38, 12, 4, 'Dale solo SELECT, INSERT, UPDATE y DELETE sobre las tablas del foro.', 0, '2026-10-25 17:12:00', NULL),
  (39, 13, 4, 'El enunciado dice que el número de respuestas se calcula. ¿Cuál es la consulta más limpia?', 0, '2026-10-25 18:08:00', NULL),
  (40, 13, 3, 'Prueba con una consulta preparada: evitas la inyección SQL de paso.', 0, '2026-10-25 21:13:00', NULL),
  (41, 14, 3, '¿Qué GRANT le doy a la cuenta que usa PHP para que no pueda borrar tablas?', 0, '2026-10-27 14:06:00', NULL),
  (42, 14, 3, 'Dale solo SELECT, INSERT, UPDATE y DELETE sobre las tablas del foro.', 0, '2026-10-29 02:33:00', NULL),
  (43, 15, 2, 'No termino de ver cómo se combinan bind_param y los tipos. ¿Algún ejemplo con SELECT?', 0, '2026-10-28 22:29:00', NULL),
  (44, 15, 3, 'Revisa también el motor de la tabla: las claves foráneas necesitan InnoDB.', 0, '2026-10-30 13:31:00', NULL),
  (45, 16, 3, 'Yo cambié a VS Code hace poco. ¿Cuál es vuestro editor y qué extensiones no pueden faltar?', 0, '2026-10-30 19:08:00', NULL),
  (46, 16, 2, 'Buena idea, la probaré esta semana.', 0, '2026-10-31 02:14:00', NULL),
  (47, 17, 2, '¿Webs o libros que os hayan servido para entender PHP más allá de los apuntes?', 0, '2026-11-01 03:47:00', NULL),
  (48, 17, 2, 'Lo mejor es descansar un rato y volver con la cabeza fría.', 0, '2026-11-02 12:25:00', NULL),
  (49, 17, 1, 'Totalmente de acuerdo, es lo que más me ha servido.', 0, '2026-11-03 01:24:00', NULL),
  (50, 17, 3, 'Yo uso una lista de tareas y voy tachando; ayuda bastante.', 0, '2026-11-04 06:38:00', NULL),
  (51, 18, 4, 'Con tantas prácticas a la vez me cuesta priorizar. ¿Cómo os organizáis?', 0, '2026-11-02 16:04:00', NULL),
  (52, 18, 2, '¡Ja, me suena demasiado! A todos nos ha pasado.', 0, '2026-11-03 06:10:00', NULL),
  (53, 19, 3, 'Compartid vuestros atajos favoritos, los que más tiempo os ahorran al programar.', 0, '2026-11-04 06:42:00', NULL),
  (54, 19, 3, 'Lo mejor es descansar un rato y volver con la cabeza fría.', 0, '2026-11-05 21:31:00', NULL),
  (55, 19, 4, '¡Ja, me suena demasiado! A todos nos ha pasado.', 0, '2026-11-06 07:59:00', NULL),
  (56, 19, 3, 'Totalmente de acuerdo, es lo que más me ha servido.', 0, '2026-11-07 12:48:00', NULL),
  (57, 19, 1, 'Lo mejor es descansar un rato y volver con la cabeza fría.', 0, '2026-11-07 20:03:00', NULL),
  (58, 20, 2, 'Yo estuve una hora buscando un fallo que era un punto y coma. ¿Cuál fue el vuestro?', 0, '2026-11-05 19:58:00', NULL),
  (59, 20, 1, 'Lo mejor es descansar un rato y volver con la cabeza fría.', 0, '2026-11-06 05:02:00', NULL),
  (60, 20, 3, 'Yo uso una lista de tareas y voy tachando; ayuda bastante.', 0, '2026-11-07 21:38:00', NULL);

-- Reportes
INSERT INTO reportes (id, mensaje_id, usuario_id, motivo, estado, fecha_creacion) VALUES
  (1, 12, 2, 'Respuesta fuera de lugar para el tema.', 'pendiente', '2026-11-12 09:30:00'),
  (2, 30, 3, 'Contenido repetido de otro hilo.', 'revisado', '2026-11-14 17:05:00'),
  (3, 45, 4, 'Lenguaje inadecuado.', 'descartado', '2026-11-18 21:40:00');

-- ---------------------------------------------------------------------------
-- COMPROBACIÓN RÁPIDA (opcional): listado de temas como lo pide el RF3.
-- Las respuestas y la última actividad se calculan, no se almacenan.
-- ---------------------------------------------------------------------------
-- SELECT t.id, t.titulo, c.nombre AS categoria, u.nick AS autor, t.fecha_creacion,
--        COUNT(m.id) - 1 AS respuestas, MAX(m.fecha_creacion) AS ultima_actividad
-- FROM temas t
-- JOIN categorias c ON c.id = t.categoria_id
-- LEFT JOIN usuarios u ON u.id = t.usuario_id
-- LEFT JOIN mensajes m ON m.tema_id = t.id AND m.oculto = 0
-- GROUP BY t.id
-- ORDER BY ultima_actividad DESC
-- LIMIT 10 OFFSET 0;
