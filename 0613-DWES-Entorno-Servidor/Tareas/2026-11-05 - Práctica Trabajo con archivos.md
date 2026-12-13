# Práctica Trabajo con archivos

- **Módulo:** 0613. Desarrollo web en entorno servidor
- **Sección:** 1ª Evaluación
- **Apertura:** 03/11/2026 09:20
- **Cierre:** 05/11/2026 11:15
- **Estado de la entrega:** Todavía no se han realizado envíos
- **Calificación:** Sin calificar
- **En el campus:** https://campus.digitechfp.com/mod/assign/view.php?id=68050

## Enunciado

- Práctica Gestión de archivos con PHP.pdf 
3 de noviembre de 2026, 12:11

## Archivos adjuntos

- [Práctica Gestión de archivos con PHP.pdf](2026-11-05%20-%20Pr%C3%A1ctica%20Trabajo%20con%20archivos/Pr%C3%A1ctica%20Gesti%C3%B3n%20de%20archivos%20con%20PHP.pdf)

## Mi solución

Formulario con lista desplegable de `septiembre.txt`, `octubre.txt` y `noviembre.txt` (en `C:\balance`, se crean solos si no existen), caja para el usuario y textarea. **Guardar** abre `guardar.php`, que escribe en el archivo (añadir o sobrescribir) con `fopen`/`fwrite` y muestra el contenido ya modificado leyéndolo con `fgets`.

| Archivo | Qué es |
|---|---|
| [formulario.php](2026-11-05%20-%20Pr%C3%A1ctica%20Trabajo%20con%20archivos/formulario.php) | formulario |
| [guardar.php](2026-11-05%20-%20Pr%C3%A1ctica%20Trabajo%20con%20archivos/guardar.php) | escribe y muestra el archivo |
| [config.php](2026-11-05%20-%20Pr%C3%A1ctica%20Trabajo%20con%20archivos/config.php) | carpeta y archivos |
| [estilos.css](2026-11-05%20-%20Pr%C3%A1ctica%20Trabajo%20con%20archivos/estilos.css) | estilos |

**Cómo probarlo:** Copia la carpeta en `C:\xampp\htdocs\`, arranca Apache desde el panel de XAMPP y abre `http://localhost/<carpeta>/formulario.php`.
