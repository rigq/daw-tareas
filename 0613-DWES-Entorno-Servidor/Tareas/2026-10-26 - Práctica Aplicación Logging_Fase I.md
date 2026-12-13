# Práctica Aplicación Logging_Fase I

- **Módulo:** 0613. Desarrollo web en entorno servidor
- **Sección:** 1ª Evaluación
- **Apertura:** 19/10/2026 09:30
- **Cierre:** 26/10/2026 14:30
- **Estado de la entrega:** Todavía no se han realizado envíos
- **Calificación:** Sin calificar
- **En el campus:** https://campus.digitechfp.com/mod/assign/view.php?id=65987

## Enunciado

Se debe crear la cookie al pulsar el botón, y cuando se recarga la página que contiene el formulario debe aparecer el valor de la cookie. Para esta entrega, realizar los tres primeros archivos.

- Práctica wireframe aplicación con arrays del sistema.pdf 
20 de octubre de 2026, 09:51

## Archivos adjuntos

- [Práctica wireframe aplicación con arrays del sistema.pdf](2026-10-26%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20I/Pr%C3%A1ctica%20wireframe%20aplicaci%C3%B3n%20con%20arrays%20del%20sistema.pdf)

## Mi solución

Los tres primeros archivos: `login.php` (formulario; rellena el usuario si existe la cookie), `validar.php` (comprueba credenciales, crea la cookie «Recordar mi nombre» de 7 días y la sesión, y redirige) y `bienvenida.php` (menú principal con contador de visitas en cookie). Usuarios de prueba: `ana`/`1234`, `luis`/`abcd`, `sara`/`sara`.

| Archivo | Qué es |
|---|---|
| [login.php](2026-10-26%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20I/login.php) | 1. acceso |
| [validar.php](2026-10-26%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20I/validar.php) | 2. validación y redirección |
| [bienvenida.php](2026-10-26%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20I/bienvenida.php) | 3. menú + contador |
| [usuarios.php](2026-10-26%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20I/usuarios.php) | array de usuarios |
| [seguridad.php](2026-10-26%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20I/seguridad.php) | protege las páginas privadas |
| [cabecera.php](2026-10-26%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20I/cabecera.php) | barra superior |
| [logout.php](2026-10-26%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20I/logout.php) | cerrar sesión |
| [estilos.css](2026-10-26%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20I/estilos.css) | estilos |

**Cómo probarlo:** Copia la carpeta en `C:\xampp\htdocs\`, arranca Apache desde el panel de XAMPP y abre `http://localhost/<carpeta>/login.php`.
