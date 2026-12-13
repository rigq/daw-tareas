# Diseño formulario conexión

- **Módulo:** 0613. Desarrollo web en entorno servidor
- **Sección:** 1ª Evaluación
- **Apertura:** 26/10/2026 13:00
- **Cierre:** 26/10/2026 14:30
- **Estado de la entrega:** Todavía no se han realizado envíos
- **Calificación:** Sin calificar
- **En el campus:** https://campus.digitechfp.com/mod/assign/view.php?id=67168

## Enunciado

Diseñar un formulario para loggearnos (root), y cuando se pulse el botón de logear, aparezca otro php, con el texto:

Bienvenido root, y si la conexión se ha establecido o no

## Mi solución

Formulario de login a MySQL (servidor, usuario `root`, contraseña y base de datos). `conectar.php` muestra «Bienvenido root» y si la conexión se ha establecido o no (con el motivo del error).

| Archivo | Qué es |
|---|---|
| [login.php](2026-10-26%20-%20Dise%C3%B1o%20formulario%20conexi%C3%B3n/login.php) | formulario |
| [conectar.php](2026-10-26%20-%20Dise%C3%B1o%20formulario%20conexi%C3%B3n/conectar.php) | conexión y resultado |
| [estilos.css](2026-10-26%20-%20Dise%C3%B1o%20formulario%20conexi%C3%B3n/estilos.css) | estilos |

**Cómo probarlo:** Copia la carpeta en `C:\xampp\htdocs\`, arranca Apache desde el panel de XAMPP y abre `http://localhost/<carpeta>/login.php` (con MySQL arrancado).
