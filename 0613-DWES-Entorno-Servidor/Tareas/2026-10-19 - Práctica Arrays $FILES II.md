# Práctica Arrays $FILES II

- **Módulo:** 0613. Desarrollo web en entorno servidor
- **Sección:** 1ª Evaluación
- **Apertura:** 15/10/2026 09:30
- **Cierre:** 19/10/2026 14:30
- **Estado de la entrega:** Todavía no se han realizado envíos
- **Calificación:** Sin calificar
- **En el campus:** https://campus.digitechfp.com/mod/assign/view.php?id=65415

## Enunciado

- Práctica II SFILES,include y required.pdf 
15 de octubre de 2026, 11:15

## Archivos adjuntos

- [Práctica II SFILES,include y required.pdf](2026-10-19%20-%20Pr%C3%A1ctica%20Arrays%20%24FILES%20II/Pr%C3%A1ctica%20II%20SFILES%2Cinclude%20y%20required.pdf)

## Mi solución

La imagen se copia con `copy()` en la carpeta `img` de la raíz del servidor (`C:\xampp\htdocs\img`, se crea si no existe). Dos plantillas distintas que montan la página con `include`/`require` de `cabecera.html`, `menu.html` y `cuerpo.html`, y que se adaptan a móvil y a PC con media queries.

| Archivo | Qué es |
|---|---|
| [index.php](2026-10-19%20-%20Pr%C3%A1ctica%20Arrays%20%24FILES%20II/index.php) | formulario y copia a img |
| [plantilla1.php](2026-10-19%20-%20Pr%C3%A1ctica%20Arrays%20%24FILES%20II/plantilla1.php) | plantilla clásica (gris) |
| [plantilla2.php](2026-10-19%20-%20Pr%C3%A1ctica%20Arrays%20%24FILES%20II/plantilla2.php) | plantilla oscura con menú lateral |
| [cabecera.html](2026-10-19%20-%20Pr%C3%A1ctica%20Arrays%20%24FILES%20II/cabecera.html) | bloque de cabecera |
| [menu.html](2026-10-19%20-%20Pr%C3%A1ctica%20Arrays%20%24FILES%20II/menu.html) | bloque de menú |
| [cuerpo.html](2026-10-19%20-%20Pr%C3%A1ctica%20Arrays%20%24FILES%20II/cuerpo.html) | bloque de contenido |

**Cómo probarlo:** Copia la carpeta en `C:\xampp\htdocs\`, arranca Apache desde el panel de XAMPP y abre `http://localhost/<carpeta>/index.php`. Para ver la versión móvil, estrecha la ventana o usa F12 → modo dispositivo.
