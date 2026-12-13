-- Práctica Buscador II · profesores (si no existe) y cursos relacionados (base de datos lunes26)
-- Importar en phpMyAdmin (pestaña Importar) o con: mysql -u root < cursos.sql
CREATE DATABASE IF NOT EXISTS lunes26 CHARACTER SET utf8mb4 COLLATE utf8mb4_spanish_ci;
USE lunes26;

CREATE TABLE IF NOT EXISTS profesores (
    codprofesor INT PRIMARY KEY,
    nombre      VARCHAR(40) NOT NULL,
    apellidos   VARCHAR(80) NOT NULL,
    dni         CHAR(9)     NOT NULL UNIQUE,
    telefono    VARCHAR(15)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

INSERT IGNORE INTO profesores (codprofesor, nombre, apellidos, dni, telefono) VALUES
(1,  'María',   'López Sánchez',    '12345678A', '600111222'),
(2,  'Javier',  'Martín Gómez',     '23456789B', '600222333'),
(3,  'Lucía',   'Fernández Ruiz',   '34567890C', '600333444'),
(4,  'Carlos',  'García Pérez',     '45678901D', '600444555'),
(5,  'Elena',   'Romero Díaz',      '56789012E', '600555666'),
(6,  'Andrés',  'Navarro Gil',      '67890123F', '600666777'),
(7,  'Paula',   'Torres Molina',    '78901234G', '600777888'),
(8,  'Sergio',  'Ramírez Castro',   '89012345H', '600888999'),
(9,  'Marta',   'García Ortega',    '90123456J', '600999000'),
(10, 'David',   'Jiménez Herrera',  '01234567K', '611000111');

-- Tabla de cursos relacionada con profesores.
--  * Cada curso lo imparte UN profesor  -> codigoprofesor es clave ajena (FOREIGN KEY).
--  * Cada profesor imparte UN curso     -> codigoprofesor es UNIQUE (no se puede repetir).
--  Resultado: relación 1:1 entre profesores y cursos.
CREATE TABLE IF NOT EXISTS curso (
    codigocurso    INT PRIMARY KEY,
    nombre         VARCHAR(80) NOT NULL,
    horas          INT NOT NULL,
    codigoprofesor INT NOT NULL UNIQUE,
    CONSTRAINT fk_curso_profesor FOREIGN KEY (codigoprofesor)
        REFERENCES profesores (codprofesor)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

INSERT IGNORE INTO curso (codigocurso, nombre, horas, codigoprofesor) VALUES
(101, 'Desarrollo web en entorno servidor', 160, 1),
(102, 'Desarrollo web en entorno cliente',  140, 2),
(103, 'Diseño de interfaces web',           120, 3),
(104, 'Despliegue de aplicaciones web',      80, 4),
(105, 'Bases de datos',                     170, 5);
