# Práctica Arrays $COOKIE

- **Módulo:** 0613. Desarrollo web en entorno servidor
- **Sección:** 1ª Evaluación
- **Apertura:** 19/10/2026 09:30
- **Cierre:** 19/10/2026 14:30
- **Estado de la entrega:** Todavía no se han realizado envíos
- **Calificación:** Sin calificar
- **En el campus:** https://campus.digitechfp.com/mod/assign/view.php?id=65879

## Enunciado

El objetivo del ejercicio, es que cuando la cookie se ha creado, aparece directamente el email en la caja, cuando se recarga la página, ya que se lee la cookie y el valor especificado.

## Mi solución

Al pulsar el botón se crea la cookie `email` (7 días) y se recarga la página; al volver, el email aparece directamente en la caja porque se lee `$_COOKIE['email']`. Incluye botón para borrar la cookie.

| Archivo | Qué es |
|---|---|
| [cookie.php](2026-10-19%20-%20Pr%C3%A1ctica%20Arrays%20%24COOKIE/cookie.php) | formulario, creación y lectura de la cookie |

**Cómo probarlo:** Copia la carpeta en `C:\xampp\htdocs\`, arranca Apache desde el panel de XAMPP y abre `http://localhost/<carpeta>/cookie.php`.
