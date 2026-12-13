-- Práctica Buscador · tabla de profesores con 10 registros (base de datos lunes26)
-- Importar en phpMyAdmin (pestaña Importar) o con: mysql -u root < profesores.sql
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
