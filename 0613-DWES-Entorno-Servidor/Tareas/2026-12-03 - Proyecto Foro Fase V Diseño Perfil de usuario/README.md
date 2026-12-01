# Proyecto Foro · Fase V: diseño del perfil de usuario

- **Cierre en el campus:** 10/12/2026, 14:30.
- **Enunciado:** [Proyecto-Foro-Fase-V.pdf](Proyecto-Foro-Fase-V.pdf) (copia local del adjunto del campus).
- **Entrega:** [Wireframe-Perfil-de-usuario.pdf](Wireframe-Perfil-de-usuario.pdf), de 11 páginas. Su fuente editable es [wireframes.html](wireframes.html).

## Qué pide el enunciado

Diseñar el perfil de usuario con un wireframe como el del ejemplo («Mi perfil» con una lista de opciones) que incluya estas ocho funcionalidades:

| Funcionalidad | Descripción |
|---|---|
| Ver perfil | El usuario puede ver su información personal. |
| Editar perfil | Permite modificar nombre, email, etc. |
| Cambiar contraseña | Permite cambiar la contraseña verificando la actual. |
| Mis temas | El usuario puede ver los temas creados. |
| Mis publicaciones | El usuario puede ver sus publicaciones. |
| Crea una publicación | Acceso a crear una publicación nueva. |
| Editar una publicación | Modificar sus publicaciones. |
| Borrar una publicación | Eliminar sus publicaciones. |

Es una fase de **diseño**: no se programa nada, igual que la Fase I.

## Qué contiene el PDF

| Pág. | Contenido |
|---|---|
| 1 | Resumen: tabla de funcionalidades, pantalla de cada una y operación que haría sobre la base de datos de la Fase II. Decisiones de diseño. |
| 2 | **Mi perfil**: pantalla principal, con la estructura del wireframe del enunciado (cabecera con «Cerrar sesión», menú lateral y lista de ocho opciones). |
| 3–5 | Ver perfil · Editar perfil · Cambiar contraseña. |
| 6–7 | Mis temas · Mis publicaciones. |
| 8–10 | Crear una publicación · Editar una publicación · Borrar una publicación (diálogo de confirmación). |
| 11 | Mapa de navegación entre todas las pantallas. |

Cada pantalla lleva **anotaciones numeradas** que explican qué hace cada botón, enlace y formulario, como se pedía en los wireframes de la Fase I. Incluyen los casos de error (campos inválidos, contraseña actual incorrecta) y los estados vacíos.

## Decisiones de diseño

- **«Publicación» = un mensaje del foro**: el mensaje inicial de un tema o una respuesta. «Crear una publicación» abre un tema nuevo con su mensaje inicial; las respuestas se escriben dentro de cada tema, que no forma parte del perfil.
- **Mis temas / Mis publicaciones.** Mis temas lista un registro por tema creado. Mis publicaciones lista cada mensaje escrito por el usuario, también en temas ajenos. Ambas, paginadas de 10 en 10.
- **Borrar.** Siempre con confirmación previa, por `POST`. Si se borra el mensaje inicial de un tema se borra el tema entero con sus respuestas (`ON DELETE CASCADE` de la Fase II), y el diálogo lo avisa.
- **Editar el perfil** modifica el nombre de usuario y el correo, con las mismas reglas que el registro de la Fase IV. El rol y las fechas se muestran pero no se pueden cambiar.
- **Avatar.** Es un marcador fijo, como en el ejemplo del enunciado. El modelo de datos no guarda imágenes; subir un avatar queda como ampliación opcional del PDF de la Fase II.
- **Seguridad.** Todas las pantallas exigen sesión. El id del usuario sale siempre de la sesión y nunca de un campo del formulario, y editar o borrar comprueba en el servidor que el mensaje es del usuario.

## Para cuando se programe (relación con las fases anteriores)

Los permisos del usuario convencional de la **Fase III** no bastaban para todo el perfil: `rol_usuario` no tiene `UPDATE` sobre `usuarios` ni `DELETE` sobre `mensajes` y `temas`. El enunciado de la Fase III ya advierte de que limitar al usuario a sus propios datos no se resuelve con permisos de MySQL, sino con lógica de aplicación o procedimientos almacenados, como el `editar_mensaje` que ya existía. Por eso se han añadido tres procedimientos más a [`permisos.sql`](../2026-11-17%20-%20Proyecto%20Foro%20Fase%20III%20Dise%C3%B1o%20usuarios%20proyecto/sql/permisos.sql), con `EXECUTE` en lugar de privilegios directos, y se han probado en MySQL:

| Funcionalidad | Procedimiento | Qué comprueba |
|---|---|---|
| Editar perfil | `editar_perfil(id, nick, email)` | Que nick y email no estén usados por otra cuenta. |
| Cambiar contraseña | `cambiar_password(id, hash_nuevo)` | La contraseña actual se verifica antes en PHP con la cuenta de acceso (`rol_acceso`). |
| Borrar una publicación | `borrar_mensaje(id_mensaje, id_usuario)` | Que el mensaje es del usuario; si es el inicial, borra el tema. |

Mientras los datos sigan en `usuarios.txt` (Fase IV), estas operaciones se harían reescribiendo el archivo con las funciones de `funciones.php`, como ya hace `actualizarUltimoAcceso`.

## Cómo se ha hecho

Los wireframes están dibujados en HTML y CSS y exportados a PDF desde el navegador. Para modificarlos, se edita `wireframes.html` y se vuelve a imprimir a PDF (A4 apaisado, sin márgenes ni cabeceras). Si el profesor exige que sea una herramienta concreta como Figma, el contenido de las anotaciones se puede trasladar tal cual.

## Checklist

- [x] Leer el enunciado
- [x] Diseñar las 11 pantallas con anotaciones y mapa de navegación
- [x] Exportar a PDF
- [ ] Revisar el PDF y ajustar lo que quieras antes de entregarlo
- [ ] Subir la entrega al campus
