# Práctica Select buscador II

- **Módulo:** 0613. Desarrollo web en entorno servidor
- **Sección:** 1ª Evaluación
- **Apertura:** 27/10/2026 08:44
- **Cierre:** 29/10/2026 11:15
- **Estado de la entrega:** Todavía no se han realizado envíos
- **Calificación:** Sin calificar
- **En el campus:** https://campus.digitechfp.com/mod/assign/view.php?id=67289

## Enunciado

- Practica Buscador Select II.pdf 
27 de octubre de 2026, 10:48

## Archivos adjuntos

- [Practica Buscador Select II.pdf](2026-10-29%20-%20Pr%C3%A1ctica%20Select%20buscador%20II/Practica%20Buscador%20Select%20II.pdf)

## Mi solución

Tabla `curso` (codigocurso, nombre, horas, codigoprofesor) con 5 cursos, relacionada 1:1 con `profesores`: `codigoprofesor` es clave ajena y `UNIQUE` (un curso → un profesor y un profesor → un curso). `buscarcurso.php` reproduce el formulario del enunciado: búsqueda por curso y profesor y las tres opciones (todos los cursos, cursos con profesores con `INNER JOIN`, buscar un curso y su profesor).

| Archivo | Qué es |
|---|---|
| [cursos.sql](2026-10-29%20-%20Pr%C3%A1ctica%20Select%20buscador%20II/cursos.sql) | crea profesores si no existe y la tabla curso |
| [conexion.php](2026-10-29%20-%20Pr%C3%A1ctica%20Select%20buscador%20II/conexion.php) | cadena de conexión |
| [buscarcurso.php](2026-10-29%20-%20Pr%C3%A1ctica%20Select%20buscador%20II/buscarcurso.php) | buscador |
| [estilos.css](2026-10-29%20-%20Pr%C3%A1ctica%20Select%20buscador%20II/estilos.css) | estilos |

**Cómo probarlo:** Arranca también MySQL y carga el script SQL en phpMyAdmin (pestaña *Importar*) antes de probar. Después abre `http://localhost/<carpeta>/buscarcurso.php`.
