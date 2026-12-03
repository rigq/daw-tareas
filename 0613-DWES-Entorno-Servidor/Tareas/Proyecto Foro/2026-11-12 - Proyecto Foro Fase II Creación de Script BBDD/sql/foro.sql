-- ============================================================================
-- foro.sql - Proyecto Foro, Fase II: creación de la base de datos
-- Módulo 0613. Desarrollo web en entorno servidor
--
-- Implementa el modelo relacional entregado en la Fase I (usuarios, categorias,
-- temas y mensajes) y lo amplía con lo que piden los permisos de la Fase III:
-- las columnas bloqueado, cerrado y oculto, la tabla reportes y ultimo_acceso
-- (Fase IV). Las ampliaciones van marcadas con «AMPLIACIÓN».
--
-- Datos de prueba: 5 usuarios (1 administrador), 4 categorías, 20 temas y 60
-- mensajes (cada tema: mensaje inicial y 2 respuestas). Todos los usuarios tienen
-- la contraseña «Foro1234», guardada como hash bcrypt (password_hash de PHP).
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
  id_usuario     INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre_usuario VARCHAR(30)  NOT NULL,
  email          VARCHAR(100) NOT NULL,
  password_hash  VARCHAR(255) NOT NULL,
  rol            ENUM('usuario','admin') NOT NULL DEFAULT 'usuario',
  fecha_registro DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  bloqueado      BOOLEAN      NOT NULL DEFAULT FALSE,   -- AMPLIACIÓN (Fase III)
  ultimo_acceso  DATETIME     NULL,                     -- AMPLIACIÓN (Fase IV)
  PRIMARY KEY (id_usuario),
  UNIQUE KEY uq_usuarios_nombre (nombre_usuario),
  UNIQUE KEY uq_usuarios_email  (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE categorias (
  id_categoria INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre       VARCHAR(50)  NOT NULL,
  descripcion  VARCHAR(255) NOT NULL,
  PRIMARY KEY (id_categoria),
  UNIQUE KEY uq_categorias_nombre (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE temas (
  id_tema        INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_categoria   INT UNSIGNED NOT NULL,
  id_usuario     INT UNSIGNED NULL,
  titulo         VARCHAR(150) NOT NULL,
  fecha_creacion DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  cerrado        BOOLEAN      NOT NULL DEFAULT FALSE,   -- AMPLIACIÓN (Fase III)
  PRIMARY KEY (id_tema),
  KEY idx_temas_categoria (id_categoria),
  KEY idx_temas_usuario   (id_usuario),
  KEY idx_temas_fecha     (fecha_creacion),
  FULLTEXT KEY ft_temas_titulo (titulo),
  CONSTRAINT fk_temas_categoria FOREIGN KEY (id_categoria)
    REFERENCES categorias (id_categoria) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_temas_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios (id_usuario) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- El mensaje inicial de un tema se guarda aquí con es_inicial = TRUE.
CREATE TABLE mensajes (
  id_mensaje     INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_tema        INT UNSIGNED NOT NULL,
  id_usuario     INT UNSIGNED NULL,
  contenido      TEXT         NOT NULL,
  es_inicial     BOOLEAN      NOT NULL DEFAULT FALSE,
  fecha_creacion DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_edicion  DATETIME     NULL,
  oculto         BOOLEAN      NOT NULL DEFAULT FALSE,   -- AMPLIACIÓN (Fase III)
  PRIMARY KEY (id_mensaje),
  KEY idx_mensajes_tema_fecha (id_tema, fecha_creacion),
  KEY idx_mensajes_usuario    (id_usuario),
  FULLTEXT KEY ft_mensajes_contenido (contenido),
  CONSTRAINT fk_mensajes_tema FOREIGN KEY (id_tema)
    REFERENCES temas (id_tema) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_mensajes_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios (id_usuario) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- AMPLIACIÓN (Fase III): reportes de mensajes.
CREATE TABLE reportes (
  id_reporte     INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_mensaje     INT UNSIGNED NOT NULL,
  id_usuario     INT UNSIGNED NULL,
  motivo         VARCHAR(255) NOT NULL,
  estado         ENUM('pendiente','revisado','descartado') NOT NULL DEFAULT 'pendiente',
  fecha_creacion DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_reporte),
  KEY idx_reportes_mensaje (id_mensaje),
  KEY idx_reportes_usuario (id_usuario),
  CONSTRAINT fk_reportes_mensaje FOREIGN KEY (id_mensaje)
    REFERENCES mensajes (id_mensaje) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_reportes_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios (id_usuario) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Un tema solo puede tener un mensaje inicial.
DELIMITER //
CREATE TRIGGER trg_un_solo_inicial BEFORE INSERT ON mensajes
FOR EACH ROW
BEGIN
  IF NEW.es_inicial AND EXISTS (SELECT 1 FROM mensajes WHERE id_tema = NEW.id_tema AND es_inicial) THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El tema ya tiene un mensaje inicial';
  END IF;
END//
DELIMITER ;

-- ---------------------------------------------------------------------------
-- DATOS DE PRUEBA
-- ---------------------------------------------------------------------------

-- Usuarios (contraseña de todos: Foro1234)
INSERT INTO usuarios (id_usuario, nombre_usuario, email, password_hash, rol, fecha_registro, ultimo_acceso) VALUES
  (1, 'admin', 'admin@foro.test', '$2y$10$UN/j64kXzWmcsyY6GdwGzeHGtnDSm/zYjJFIHezXD3st0w0z27YXq', 'admin', '2026-09-25 09:00:00', '2026-10-05 09:30:00'),
  (2, 'ana', 'ana@foro.test', '$2y$10$j2ghCATs3Gn9Kv3v//4.k.oLwR66c9QmzmNlteIoEoODV37PscJ2O', 'usuario', '2026-09-28 10:15:00', '2026-10-22 19:25:00'),
  (3, 'carlos', 'carlos@foro.test', '$2y$10$jU43T6yeSnaqMAvyAoHT8.dDDFj28tSmhDiu/xohH2TzCizxaBQvy', 'usuario', '2026-09-29 17:40:00', '2026-10-14 21:10:00'),
  (4, 'lucia', 'lucia@foro.test', '$2y$10$DtZVhj9aPsxYkXlRSQHS3.RDkL0FTcDVzuoLFZ4JAJQ/RkbNfQRaK', 'usuario', '2026-09-30 12:05:00', '2026-10-21 13:00:00'),
  (5, 'pablo', 'pablo@foro.test', '$2y$10$tUSrh1rOFIPXy0jX3GwV6OZTVnMBrkeWQ8/VUWGL6AFQnCPOUCG22', 'usuario', '2026-10-01 08:30:00', '2026-10-20 08:45:00');

-- Categorías
INSERT INTO categorias (id_categoria, nombre, descripcion) VALUES
  (1, 'Tecnología', 'Ordenadores, herramientas, novedades y el propio foro.'),
  (2, 'Programación', 'Dudas y trucos de PHP, bases de datos y desarrollo web.'),
  (3, 'Ocio', 'Juegos, series, planes y aficiones.'),
  (4, 'Off-topic', 'Todo lo que no encaja en las demás categorías.');

-- Temas (20)
INSERT INTO temas (id_tema, id_categoria, id_usuario, titulo, fecha_creacion) VALUES
  (1, 1, 1, 'Bienvenida a la comunidad', '2026-10-01 09:00:00'),
  (2, 2, 2, 'Cómo configurar XAMPP en Windows', '2026-10-01 15:13:00'),
  (3, 4, 2, '¿Café o té para programar?', '2026-10-01 21:26:00'),
  (4, 1, 3, 'Portátil para estudiar DAW', '2026-10-02 03:39:00'),
  (5, 2, 3, 'Diferencia entre GET y POST', '2026-10-02 09:52:00'),
  (6, 3, 2, 'Series para desconectar', '2026-10-02 15:05:00'),
  (7, 1, 4, '¿Qué editor de código usáis?', '2026-10-02 21:18:00'),
  (8, 4, 3, 'Presentaos con una afición', '2026-10-03 03:31:00'),
  (9, 2, 4, 'Índices en MySQL', '2026-10-03 09:44:00'),
  (10, 3, 5, 'Juegos para el fin de semana', '2026-10-03 15:57:00'),
  (11, 1, 5, 'Copias de seguridad en casa', '2026-10-03 21:10:00'),
  (12, 2, 2, 'Validar formularios en el servidor', '2026-10-04 03:23:00'),
  (13, 3, 4, 'Planes baratos en la ciudad', '2026-10-04 09:36:00'),
  (14, 4, 5, 'Música para concentrarse', '2026-10-04 15:49:00'),
  (15, 1, 1, 'Normas del foro y novedades', '2026-10-05 09:30:00'),
  (16, 2, 2, 'Diferencia entre include y require en PHP', '2026-10-06 10:00:00'),
  (17, 2, 3, '¿PDO o mysqli para conectar con MySQL?', '2026-10-07 19:00:00'),
  (18, 2, 5, 'Error "headers already sent" en PHP', '2026-10-09 16:20:00'),
  (19, 3, 5, 'Torneo de juegos de lucha entre foreros', '2026-10-13 18:00:00'),
  (20, 4, 5, '¿Cómo organizáis vuestro día?', '2026-10-20 08:45:00');

-- Mensajes (60)
INSERT INTO mensajes (id_mensaje, id_tema, id_usuario, contenido, es_inicial, fecha_creacion, fecha_edicion, oculto) VALUES
  (1, 1, 1, 'Hola a todos. Presentaos en este hilo y contad qué estáis estudiando.', TRUE, '2026-10-01 09:00:00', NULL, FALSE),
  (2, 1, 1, 'Empiezo yo: soy quien administra el foro.', FALSE, '2026-10-01 11:00:00', NULL, FALSE),
  (3, 1, 1, 'Cualquier problema con la cuenta, escribidme.', FALSE, '2026-10-01 14:00:00', NULL, FALSE),
  (4, 2, 2, 'He instalado XAMPP y Apache no arranca. ¿Qué puerto está usando?', TRUE, '2026-10-01 15:13:00', NULL, FALSE),
  (5, 2, 1, 'Suele ser el 80. Cámbialo en httpd.conf o cierra el programa que lo ocupa.', FALSE, '2026-10-01 17:13:00', NULL, FALSE),
  (6, 2, 2, 'Era otro programa en el puerto 80. Solucionado.', FALSE, '2026-10-01 20:13:00', NULL, FALSE),
  (7, 3, 2, 'Pregunta seria: ¿qué bebéis mientras programáis?', TRUE, '2026-10-01 21:26:00', NULL, FALSE),
  (8, 3, 1, 'Café, sin discusión.', FALSE, '2026-10-01 23:26:00', NULL, FALSE),
  (9, 3, 2, 'Yo me paso al té por las tardes.', FALSE, '2026-10-02 02:26:00', NULL, FALSE),
  (10, 4, 3, '¿Con cuánta memoria vais para tener Docker y el editor abiertos?', TRUE, '2026-10-02 03:39:00', NULL, FALSE),
  (11, 4, 2, 'Con 16 GB voy bien.', FALSE, '2026-10-02 05:39:00', NULL, FALSE),
  (12, 4, 3, 'Gracias, buscaré uno con 16 GB.', FALSE, '2026-10-02 08:39:00', '2026-10-02 08:59:00', FALSE),
  (13, 5, 3, '¿Cuándo debo usar cada método en un formulario?', TRUE, '2026-10-02 09:52:00', NULL, FALSE),
  (14, 5, 2, 'GET para consultar, como un buscador; POST para modificar datos.', FALSE, '2026-10-02 11:52:00', NULL, FALSE),
  (15, 5, 1, 'Y nunca mandéis contraseñas por GET.', FALSE, '2026-10-02 14:52:00', NULL, FALSE),
  (16, 6, 2, 'Recomendadme una serie corta para el fin de semana.', TRUE, '2026-10-02 15:05:00', NULL, FALSE),
  (17, 6, 3, 'Alguna de pocos capítulos, para no engancharte en exámenes.', FALSE, '2026-10-02 17:05:00', NULL, FALSE),
  (18, 6, 2, 'Buena idea, apunto.', FALSE, '2026-10-02 20:05:00', NULL, FALSE),
  (19, 7, 4, 'Quiero cambiar de editor. ¿Cuál recomendáis para PHP?', TRUE, '2026-10-02 21:18:00', NULL, FALSE),
  (20, 7, 3, 'Visual Studio Code con la extensión de PHP.', FALSE, '2026-10-02 23:18:00', NULL, FALSE),
  (21, 7, 4, 'Lo pruebo esta semana.', FALSE, '2026-10-03 02:18:00', NULL, FALSE),
  (22, 8, 3, 'Además de programar, ¿qué os gusta hacer?', TRUE, '2026-10-03 03:31:00', NULL, FALSE),
  (23, 8, 4, 'Salir en bici.', FALSE, '2026-10-03 05:31:00', NULL, FALSE),
  (24, 8, 2, 'Yo dibujo.', FALSE, '2026-10-03 08:31:00', NULL, FALSE),
  (25, 9, 4, '¿Cuándo compensa crear un índice en una tabla?', TRUE, '2026-10-03 09:44:00', NULL, FALSE),
  (26, 9, 1, 'Cuando filtras u ordenas a menudo por esa columna.', FALSE, '2026-10-03 11:44:00', NULL, FALSE),
  (27, 9, 3, 'Para buscar texto mira los índices FULLTEXT.', FALSE, '2026-10-03 14:44:00', NULL, FALSE),
  (28, 10, 5, '¿A qué estáis jugando últimamente?', TRUE, '2026-10-03 15:57:00', NULL, FALSE),
  (29, 10, 4, 'A uno de puzles, muy relajante.', FALSE, '2026-10-03 17:57:00', NULL, FALSE),
  (30, 10, 5, 'Me lo apunto.', FALSE, '2026-10-03 20:57:00', NULL, TRUE),
  (31, 11, 5, '¿Cómo hacéis copia de vuestros proyectos?', TRUE, '2026-10-03 21:10:00', NULL, FALSE),
  (32, 11, 1, 'Repositorio remoto y además un disco externo.', FALSE, '2026-10-03 23:10:00', NULL, FALSE),
  (33, 11, 3, 'Yo subo todo a un repositorio privado.', FALSE, '2026-10-04 02:10:00', NULL, FALSE),
  (34, 12, 2, '¿Basta con validar en JavaScript?', TRUE, '2026-10-04 03:23:00', NULL, FALSE),
  (35, 12, 3, 'No: hay que repetirlo en PHP, porque el cliente se puede saltar.', FALSE, '2026-10-04 05:23:00', NULL, FALSE),
  (36, 12, 2, 'Entendido, valido en los dos sitios.', FALSE, '2026-10-04 08:23:00', NULL, FALSE),
  (37, 13, 4, '¿Alguna idea para salir sin gastar mucho?', TRUE, '2026-10-04 09:36:00', NULL, FALSE),
  (38, 13, 5, 'Rutas a pie y museos gratis los domingos.', FALSE, '2026-10-04 11:36:00', NULL, FALSE),
  (39, 13, 2, 'Y los mercadillos.', FALSE, '2026-10-04 14:36:00', NULL, FALSE),
  (40, 14, 5, '¿Estudiáis con música o en silencio?', TRUE, '2026-10-04 15:49:00', NULL, FALSE),
  (41, 14, 4, 'Instrumental, si no me distraigo.', FALSE, '2026-10-04 17:49:00', NULL, FALSE),
  (42, 14, 5, 'Probaré con instrumental.', FALSE, '2026-10-04 20:49:00', NULL, FALSE),
  (43, 15, 1, 'Antes de publicar, leed las normas: respeto, un tema por hilo y un título descriptivo.', TRUE, '2026-10-05 09:30:00', NULL, FALSE),
  (44, 15, 2, 'Entendido, gracias por el aviso.', FALSE, '2026-10-06 08:20:00', NULL, FALSE),
  (45, 15, 3, 'Me parece muy claro. ¡Gracias!', FALSE, '2026-10-07 09:10:00', NULL, FALSE),
  (46, 16, 2, 'No termino de entender cuándo usar include y cuándo require. ¿Cuál es la diferencia real?', TRUE, '2026-10-06 10:00:00', NULL, FALSE),
  (47, 16, 3, 'Si el archivo no existe, include da un aviso y sigue; require da un error fatal y para. Para la conexión a la BD usa require.', FALSE, '2026-10-07 18:30:00', '2026-10-08 08:05:00', FALSE),
  (48, 16, 2, 'Gracias, ahora lo entiendo. Usaré require_once para la conexión y para el archivo de funciones.', FALSE, '2026-10-08 09:15:00', NULL, FALSE),
  (49, 17, 3, 'Estoy empezando con bases de datos en PHP. ¿Me recomendáis PDO o mysqli?', TRUE, '2026-10-07 19:00:00', NULL, FALSE),
  (50, 17, 4, 'PDO sirve para varios gestores; mysqli solo para MySQL. Las dos admiten consultas preparadas.', FALSE, '2026-10-08 20:15:00', NULL, FALSE),
  (51, 17, 3, 'En clase usamos mysqli, así que empiezo por ahí.', FALSE, '2026-10-09 10:40:00', NULL, FALSE),
  (52, 18, 5, 'Al redirigir después del login me sale «headers already sent». ¿Qué significa?', TRUE, '2026-10-09 16:20:00', NULL, FALSE),
  (53, 18, 2, 'Que ya se ha enviado salida antes del header(). Revisa los echo y los espacios antes de <?php.', FALSE, '2026-10-10 11:05:00', NULL, FALSE),
  (54, 18, 5, 'Tenía una línea en blanco al principio. Arreglado.', FALSE, '2026-10-11 12:30:00', NULL, FALSE),
  (55, 19, 5, '¿Os apuntáis a un torneo de juegos de lucha un viernes por la tarde?', TRUE, '2026-10-13 18:00:00', NULL, FALSE),
  (56, 19, 3, 'Cuenta conmigo.', FALSE, '2026-10-14 21:10:00', NULL, FALSE),
  (57, 19, 4, 'Yo voy de público.', FALSE, '2026-10-15 17:45:00', NULL, FALSE),
  (58, 20, 5, 'Entre clases y prácticas no me da la vida. ¿Cómo os organizáis?', TRUE, '2026-10-20 08:45:00', NULL, FALSE),
  (59, 20, 4, 'Lista de tareas por la mañana y bloques de una hora.', FALSE, '2026-10-21 13:00:00', NULL, FALSE),
  (60, 20, 2, 'Yo reservo las tardes para las prácticas más largas.', FALSE, '2026-10-22 19:25:00', NULL, FALSE);

-- Reportes
INSERT INTO reportes (id_reporte, id_mensaje, id_usuario, motivo, estado, fecha_creacion) VALUES
  (1, 30, 2, 'Respuesta fuera de tono.', 'revisado', '2026-10-06 09:00:00'),
  (2, 35, 4, 'Parece un mensaje repetido.', 'pendiente', '2026-10-06 12:30:00'),
  (3, 53, 3, 'No tiene relación con el tema.', 'descartado', '2026-10-12 18:10:00');

-- ---------------------------------------------------------------------------
-- COMPROBACIÓN RÁPIDA (opcional): listado de inicio como en la pantalla 1.
-- Las respuestas y la última actividad se calculan, no se almacenan.
-- ---------------------------------------------------------------------------
-- SELECT t.id_tema, t.titulo, c.nombre AS categoria, u.nombre_usuario AS autor, t.fecha_creacion,
--        SUM(m.es_inicial = FALSE) AS respuestas, MAX(m.fecha_creacion) AS ultima_actividad
-- FROM temas t
-- JOIN categorias c ON c.id_categoria = t.id_categoria
-- LEFT JOIN usuarios u ON u.id_usuario = t.id_usuario
-- JOIN mensajes m ON m.id_tema = t.id_tema AND m.oculto = FALSE
-- GROUP BY t.id_tema
-- ORDER BY ultima_actividad DESC
-- LIMIT 10 OFFSET 0;
