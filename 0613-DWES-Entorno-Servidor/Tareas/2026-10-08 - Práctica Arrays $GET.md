# Práctica Arrays $GET

- **Módulo:** 0613. Desarrollo web en entorno servidor
- **Sección:** 1ª Evaluación
- **Apertura:** 06/10/2026 09:30
- **Cierre:** 08/10/2026 14:30
- **Estado de la entrega:** Todavía no se han realizado envíos
- **Calificación:** Sin calificar
- **En el campus:** https://campus.digitechfp.com/mod/assign/view.php?id=63400

## Enunciado

- figura1.jpg 
6 de octubre de 2026, 11:14

- figura2.jpg 
6 de octubre de 2026, 11:14

- figura3.jpg 
6 de octubre de 2026, 11:14

- figura4.jpg 
6 de octubre de 2026, 11:14

- figura5.jpg 
6 de octubre de 2026, 11:14

## Archivos adjuntos

- [figura1.jpg](2026-10-08%20-%20Pr%C3%A1ctica%20Arrays%20%24GET/figura1.jpg)
- [figura2.jpg](2026-10-08%20-%20Pr%C3%A1ctica%20Arrays%20%24GET/figura2.jpg)
- [figura3.jpg](2026-10-08%20-%20Pr%C3%A1ctica%20Arrays%20%24GET/figura3.jpg)
- [figura4.jpg](2026-10-08%20-%20Pr%C3%A1ctica%20Arrays%20%24GET/figura4.jpg)
- [figura5.jpg](2026-10-08%20-%20Pr%C3%A1ctica%20Arrays%20%24GET/figura5.jpg)

## Mi solución

Galería de las cinco figuras: cada miniatura es un enlace `figura.php?figura=N` y también hay un formulario con `method="get"` (figura y tamaño). `figura.php` lee `$_GET`, valida los valores y permite ir a la anterior/siguiente.

| Archivo | Qué es |
|---|---|
| [index.php](2026-10-08%20-%20Pr%C3%A1ctica%20Arrays%20%24GET/index.php) | galería y formulario GET |
| [figura.php](2026-10-08%20-%20Pr%C3%A1ctica%20Arrays%20%24GET/figura.php) | muestra la figura elegida |

**Cómo probarlo:** Copia la carpeta en `C:\xampp\htdocs\`, arranca Apache desde el panel de XAMPP y abre `http://localhost/<carpeta>/index.php`.
