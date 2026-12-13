# Práctica Select buscador

- **Módulo:** 0613. Desarrollo web en entorno servidor
- **Sección:** 1ª Evaluación
- **Apertura:** 27/10/2026 08:44
- **Cierre:** 27/10/2026 11:15
- **Estado de la entrega:** Todavía no se han realizado envíos
- **Calificación:** Sin calificar
- **En el campus:** https://campus.digitechfp.com/mod/assign/view.php?id=67265

## Enunciado

- Práctica Buscador php.pdf 
27 de octubre de 2026, 08:51

## Archivos adjuntos

- [Práctica Buscador php.pdf](2026-10-27%20-%20Pr%C3%A1ctica%20Select%20buscador/Pr%C3%A1ctica%20Buscador%20php.pdf)

## Mi solución

Tabla `profesores` (nombre, apellidos, DNI, teléfono, codprofesor) con 10 registros y buscador: eliges el campo, escribes parte del texto y al pulsar **Buscar** aparece la tabla con los registros que cumplen la condición (`LIKE`).

| Archivo | Qué es |
|---|---|
| [profesores.sql](2026-10-27%20-%20Pr%C3%A1ctica%20Select%20buscador/profesores.sql) | tabla y 10 registros en `lunes26` |
| [conexion.php](2026-10-27%20-%20Pr%C3%A1ctica%20Select%20buscador/conexion.php) | cadena de conexión |
| [buscador.php](2026-10-27%20-%20Pr%C3%A1ctica%20Select%20buscador/buscador.php) | buscador |
| [estilos.css](2026-10-27%20-%20Pr%C3%A1ctica%20Select%20buscador/estilos.css) | estilos |

**Cómo probarlo:** Arranca también MySQL y carga el script SQL en phpMyAdmin (pestaña *Importar*) antes de probar. Después abre `http://localhost/<carpeta>/buscador.php`.
