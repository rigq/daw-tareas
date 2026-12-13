# Práctica $_SESION

- **Módulo:** 0613. Desarrollo web en entorno servidor
- **Sección:** 1ª Evaluación
- **Apertura:** 22/10/2026 09:30
- **Cierre:** 26/10/2026 14:30
- **Estado de la entrega:** Todavía no se han realizado envíos
- **Calificación:** Sin calificar
- **En el campus:** https://campus.digitechfp.com/mod/assign/view.php?id=66445

## Enunciado

Diseñar un documento php, donde se crea la sesiçon:

Para posteriormente mostrar los datos en el php de su perfil de usuario:

- Práctica wireframe aplicación con arrays del sistema.pdf 
22 de octubre de 2026, 10:51

## Archivos adjuntos

- [Práctica wireframe aplicación con arrays del sistema.pdf](2026-10-26%20-%20Pr%C3%A1ctica%20%24_SESION/Pr%C3%A1ctica%20wireframe%20aplicaci%C3%B3n%20con%20arrays%20del%20sistema.pdf)

## Mi solución

`sesion.php` crea la sesión con `session_start()` y guarda los datos del formulario en `$_SESSION`; `perfil.php` recupera la sesión y muestra los datos del usuario (y un contador de visitas guardado en la propia sesión); `cerrar.php` la destruye.

| Archivo | Qué es |
|---|---|
| [sesion.php](2026-10-26%20-%20Pr%C3%A1ctica%20%24_SESION/sesion.php) | crea la sesión |
| [perfil.php](2026-10-26%20-%20Pr%C3%A1ctica%20%24_SESION/perfil.php) | perfil de usuario |
| [cerrar.php](2026-10-26%20-%20Pr%C3%A1ctica%20%24_SESION/cerrar.php) | cierra la sesión |
| [estilos.css](2026-10-26%20-%20Pr%C3%A1ctica%20%24_SESION/estilos.css) | estilos |

**Cómo probarlo:** Copia la carpeta en `C:\xampp\htdocs\`, arranca Apache desde el panel de XAMPP y abre `http://localhost/<carpeta>/sesion.php`.
