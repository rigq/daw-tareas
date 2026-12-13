-- Práctica Insert · tabla de contactos en la base de datos lunes26
-- Importar en phpMyAdmin (pestaña Importar) o con: mysql -u root < contactos.sql
CREATE DATABASE IF NOT EXISTS lunes26 CHARACTER SET utf8mb4 COLLATE utf8mb4_spanish_ci;
USE lunes26;

CREATE TABLE IF NOT EXISTS contactos (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    nombre   VARCHAR(80)  NOT NULL,
    email    VARCHAR(120) NOT NULL,
    telefono VARCHAR(20)  NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;
