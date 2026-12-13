# Práctica Aplicación Logging_Fase II

- **Módulo:** 0613. Desarrollo web en entorno servidor
- **Sección:** 1ª Evaluación
- **Apertura:** 19/10/2026 09:30
- **Cierre:** 29/10/2026 14:30
- **Estado de la entrega:** Todavía no se han realizado envíos
- **Calificación:** Sin calificar
- **En el campus:** https://campus.digitechfp.com/mod/assign/view.php?id=66433

## Enunciado

Entregar el resto del proyecto.

- Práctica wireframe aplicación con arrays del sistema.pdf 
22 de octubre de 2026, 09:58

## Archivos adjuntos

- [Práctica wireframe aplicación con arrays del sistema.pdf](2026-10-29%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20II/Pr%C3%A1ctica%20wireframe%20aplicaci%C3%B3n%20con%20arrays%20del%20sistema.pdf)

## Mi solución

Proyecto completo: login con cookie «Recordar mi nombre» (7 días), sesión para proteger las páginas, bienvenida con contador de visitas, subida de prácticas con cookie del último archivo entregado (7 días; si no existe: «No has realizado entregas todavía») y `consultar.php`, que lista los archivos de `practicas/<usuario>/` con buscador por `$_GET`. Usuarios: `ana`/`1234`, `luis`/`abcd`, `sara`/`sara`.

| Archivo | Qué es |
|---|---|
| [login.php](2026-10-29%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20II/login.php) | 1. acceso |
| [validar.php](2026-10-29%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20II/validar.php) | 2. validación |
| [bienvenida.php](2026-10-29%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20II/bienvenida.php) | 3. menú + contador |
| [subirPractica.php](2026-10-29%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20II/subirPractica.php) | 4. formulario de entrega |
| [guardarPractica.php](2026-10-29%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20II/guardarPractica.php) | 5. procesa la subida |
| [consultar.php](2026-10-29%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20II/consultar.php) | 6. listado y buscador |
| [perfil.php](2026-10-29%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20II/perfil.php) | datos de la sesión |
| [logout.php](2026-10-29%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20II/logout.php) | cerrar sesión |
| usuarios.php / seguridad.php / cabecera.php | comunes |
| [practicas/](2026-10-29%20-%20Pr%C3%A1ctica%20Aplicaci%C3%B3n%20Logging_Fase%20II/practicas/) | carpeta de entregas |

**Cómo probarlo:** Copia la carpeta en `C:\xampp\htdocs\`, arranca Apache desde el panel de XAMPP y abre `http://localhost/<carpeta>/login.php`.
