# Despliegue de aplicaciones web desde cero

[← Volver al plan](README.md)

## Qué entra y cómo es el examen

En el campus hay cuatro documentos de Borja Alcaraz, además de la guía:

- **Guía de la asignatura** (RA1-RA6): arquitecturas web, servidores web, servidores de aplicaciones, FTP, DNS y LDAP, documentación y Git.
- **XAMPP: solución de errores** de Apache y MySQL.
- **Instalación de Apache + PHP + MySQL/MariaDB en Windows sin XAMPP**.
- **Docker: servidor Apache con PHP y MySQL** (`pro01-php-mysql.zip`).

No hay exámenes anteriores publicados. Lo más probable en papel: **preguntas cortas de concepto** (qué es, para qué sirve, diferencias), **puertos y códigos HTTP**, y **escribir o completar configuración** (líneas de `httpd.conf`, `php.ini` o un `docker-compose.yml`) y comandos. El examen vale el **60 %**.

---

## Explicado desde cero

### 1. Arquitectura web: quién habla con quién

- **Cliente-servidor**: el **cliente** (tu navegador) **pide** algo; el **servidor** (un ordenador siempre encendido) lo **sirve**.
- **Arquitectura de 2 capas**: cliente y servidor.
- **Arquitectura de 3 capas**: **presentación** (lo que ves: HTML, CSS, JS), **lógica** (el código del servidor: PHP, Java) y **datos** (la base de datos: MySQL).
- **Monolítica**: toda la aplicación en un solo bloque. **Distribuida o de servicios**: dividida en piezas que se comunican (microservicios).
- **Entornos**: **desarrollo** (tu ordenador) → **pruebas** → **preproducción** (copia de la real) → **producción** (la que usan los usuarios).

### 2. Qué pasa cuando escribes una URL

1. Escribes `https://tienda.com/productos`.
2. **DNS** traduce el nombre `tienda.com` a una **IP** (por ejemplo `93.184.216.34`).
3. El navegador se conecta a esa **IP y puerto** (443 para HTTPS) con **TCP**; si es HTTPS, además se cifra con **TLS**.
4. Envía una **petición HTTP** (`GET /productos`).
5. El **servidor web** la recibe; si hace falta lógica, la pasa al **servidor de aplicaciones** o a PHP, que consulta la **base de datos**.
6. Vuelve una **respuesta HTTP** con un **código de estado** y el contenido (HTML), y el navegador lo pinta.

### 3. HTTP y puertos

**Métodos HTTP** (qué quieres hacer):

| Método | Para qué | Ejemplo |
|---|---|---|
| GET | Pedir datos | Ver una página |
| POST | Enviar datos nuevos | Enviar un formulario de registro |
| PUT | Reemplazar un recurso entero | Actualizar un perfil completo |
| PATCH | Modificar una parte | Cambiar solo el email |
| DELETE | Borrar | Borrar un mensaje |

**Códigos de estado** (la primera cifra dice la familia):

| Familia | Significado | Los que hay que saber |
|---|---|---|
| **2xx** | Éxito | **200** OK · **201** Created (creado) |
| **3xx** | Redirección | **301** movido para siempre · **302** movido temporalmente · **304** no ha cambiado (usa la caché) |
| **4xx** | Error **del cliente** | **400** petición mal hecha · **401** no autenticado (no has iniciado sesión) · **403** prohibido (sabe quién eres pero no tienes permiso) · **404** no encontrado |
| **5xx** | Error **del servidor** | **500** error interno · **502** Bad Gateway (el proxy no obtiene respuesta del backend) · **503** servicio no disponible |

**Puertos** (la "puerta" del servidor por la que entra cada servicio). Apréndetelos:

| Servicio | Puerto |
|---|---|
| HTTP | **80** |
| HTTPS | **443** |
| FTP | **21** (control) y **20** (datos) |
| SSH y SFTP | **22** |
| DNS | **53** |
| MySQL / MariaDB | **3306** |
| Tomcat (y alternativo de HTTP) | **8080** |
| LDAP / LDAPS | **389** / **636** |

### 4. Servidor web y servidor de aplicaciones

- **Servidor web** (**Apache**, **Nginx**): sirve archivos (HTML, CSS, imágenes) y reenvía peticiones. Con un módulo, Apache también ejecuta **PHP**.
- **Servidor de aplicaciones** (**Tomcat**, **Payara**, **WildFly**): ejecuta la **lógica** de aplicaciones Java. Se le despliega un archivo **WAR** en un **contexto** (`/miapp`).
- **Proxy inverso**: un servidor web que se pone **delante** y reenvía al backend: Internet → Nginx → Tomcat → base de datos.

### 5. Apache instalado a mano (sin XAMPP)

**XAMPP** es un paquete que instala de golpe **A**pache, **M**ariaDB/MySQL, **P**HP y **P**erl (la X es "cualquier sistema"). El profesor os enseñó a hacerlo **a mano** para entender cada pieza.

**Apache en Windows**:
1. Descargar el binario de **Apache Lounge** (`httpd-2.4.xx-win64-VS17.zip`). En la web oficial `httpd.apache.org` solo está el código fuente, sin instalador para Windows.
2. Descomprimir en **`C:\Apache24`**. Carpetas: `bin` (programas), **`conf`** (configuración, con `httpd.conf`), **`htdocs`** (la web que se publica), `logs` (registros), `modules`.
3. Arrancar: `cd C:\Apache24\bin` y `httpd`. Comprobar en `http://localhost/`.
4. Como **servicio de Windows** (CMD como administrador):
   ```
   "C:\Apache24\bin\httpd.exe" -k install
   net start apache2.4
   net stop apache2.4
   httpd -k restart        (reiniciar tras cambiar la configuración)
   ```

**`DocumentRoot`** = la **carpeta que Apache publica**. Se cambia en `httpd.conf`:
```apache
DocumentRoot "C:/Apache24/htdocs"
<Directory "C:/Apache24/htdocs">
```

**PHP en Apache**:
1. Descargar PHP **Thread Safe** (x64) y descomprimir en `C:\php`.
2. Añadir al final de `httpd.conf`:
   ```apache
   LoadModule php_module "C:/php/php8apache2_4.dll"
   AddType application/x-httpd-php .php
   PHPIniDir "C:/php"
   ```
3. Reiniciar Apache y probar con un archivo `phpinfo.php` que contenga `<?php phpinfo(); ?>` → `http://localhost/phpinfo.php`.

**MySQL o MariaDB**: instalar como servicio en el puerto **3306** con contraseña de `root`; comprobar con `mysql -u root -p` y `SHOW DATABASES;`.

**Conectar PHP con MySQL**: en `C:\php\php.ini` (si no existe, renombrar `php.ini-development` a `php.ini`) **quitar el `;`** de delante para activar:
```ini
extension_dir = "C:/php/ext"
extension=mysqli
extension=pdo_mysql
```
En los `.ini`, el **`;` comenta** la línea (la desactiva). Después, reiniciar Apache.

**Virtual Hosts** (varias webs en un mismo servidor, según el nombre):
```apache
<VirtualHost *:80>
  ServerName tienda.local
  DocumentRoot "C:/webs/tienda"
  ErrorLog "logs/tienda_error.log"
  CustomLog "logs/tienda_access.log" combined
</VirtualHost>
```

**Logs**: `access.log` guarda **cada petición**; `error.log`, **los errores**. Es lo primero que se mira cuando algo falla.

### 6. XAMPP: errores frecuentes

| Problema | Por qué pasa | Solución |
|---|---|---|
| **Apache no arranca** | El puerto 80 o 443 está ocupado por otro programa | En `httpd.conf`: `Listen 8080` y `ServerName localhost:8080`; en `httpd-ssl.conf`: `Listen 4430`. Se entra por `http://localhost:8080/` |
| **MySQL no arranca** (puerto ocupado) | Otro MySQL usa el 3306 | En `my.ini`, cambiar `3306` por `3308` y en PHP conectar a `localhost:3308` |
| **MySQL no arranca** (motor Aria dañado) | Archivos de log corruptos | Copia de seguridad de `mysql\data`, borrar `aria_log.*`, ejecutar `aria_chk -r` como administrador; si sigue, restaurar desde `mysql\backup` |
| **phpMyAdmin no entra** | Usuario o contraseña mal puestos | Corregir `user` y `password` en `phpMyAdmin\config.inc.php`; si no sabes la contraseña, cambiarla con `ALTER USER 'root'@'localhost' IDENTIFIED BY '…'; FLUSH PRIVILEGES;` |

### 7. Docker

**La idea**: en vez de instalar Apache, PHP y MySQL en tu ordenador, los ejecutas en **contenedores**: cajas aisladas que llevan dentro todo lo que necesitan. Funciona igual en cualquier ordenador.

- **Imagen**: la **plantilla** (como una receta). Por ejemplo `php:8.2-apache` o `mysql:8.0`. Se descargan de Docker Hub.
- **Contenedor**: una imagen **en ejecución** (el plato cocinado). De una imagen puedes sacar muchos contenedores.
- **Máquina virtual frente a contenedor**: una máquina virtual lleva **su propio sistema operativo completo** (pesa mucho y tarda en arrancar). Un contenedor **comparte el núcleo del sistema anfitrión**: es más ligero y arranca en segundos.
- **Puertos `"8081:80"`**: **anfitrión:contenedor**. Lo que entra por el 8081 de tu ordenador va al 80 del contenedor.
- **Volumen `"./html:/var/www/html"`**: **carpeta de tu ordenador : carpeta del contenedor**. Lo que guardes en `html` aparece dentro, y los datos no se pierden al borrar el contenedor.
- **Variables de entorno** (`environment`): configuración, como la contraseña de root de MySQL.
- **Docker Compose**: un archivo `docker-compose.yml` que describe **varios contenedores juntos** y los levanta con un solo comando.

El `docker-compose.yml` de clase (`pro01-php-mysql`):

```yaml
services:
  servidor:                         # Apache + PHP
    image: php:8.2-apache
    container_name: mi-servidor-php
    ports:
      - "80:80"
    volumes:
      - "./html:/var/www/html"      # tu carpeta html es la web
    command: sh -c "docker-php-ext-install mysqli && apache2-foreground"

  base-de-datos:                    # MySQL
    image: mysql:8.0
    container_name: mi-mysql
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: bd1
    ports:
      - "3306:3306"

  phpmyadmin:                       # gestor web de la base de datos
    image: phpmyadmin:latest
    container_name: mi-phpmyadmin
    ports:
      - "8081:80"
    environment:
      PMA_HOST: base-de-datos       # se conecta al servicio por su nombre
      MYSQL_ROOT_PASSWORD: root
```

- La web en `http://localhost` (puerto 80), phpMyAdmin en `http://localhost:8081` y MySQL desde fuera por el 3306.
- `PMA_HOST: base-de-datos`: dentro de Compose, **los servicios se encuentran por su nombre**.
- `docker-php-ext-install mysqli` instala en PHP la extensión para hablar con MySQL.

**Comandos**:

```
docker-compose up -d       levantar todo en segundo plano (-d)
docker-compose stop        detener sin borrar
docker-compose start       volver a arrancar
docker-compose down        apagar y BORRAR los contenedores
docker ps                  ver los contenedores en marcha
docker images              ver las imágenes descargadas
docker logs mi-mysql       ver el registro de un contenedor
docker exec -it mi-mysql mysql -u root -p     entrar a MySQL dentro del contenedor
```

Un **Dockerfile** sirve para crear **tu propia imagen**:
```dockerfile
FROM php:8.3-apache        # imagen de partida
COPY . /var/www/html/      # copia tu web dentro
EXPOSE 80                  # puerto que usa
```

### 8. Por si acaso (resto de la guía, aún sin dar en profundidad)

- **Virtualización y nube**: hipervisor y máquinas virtuales; **IaaS** (te alquilan la infraestructura: servidores), **PaaS** (la plataforma para desplegar tu código), **SaaS** (el programa ya hecho, como Gmail).
- **HTTPS**: certificado firmado por una **CA** (de confianza) o **autofirmado** (el navegador avisa). Gratis con **Let's Encrypt / Certbot**.
- **FTP**: 21 control y 20 datos; modo **activo** (el servidor abre la conexión de datos, choca con cortafuegos) y **pasivo** (lo abre el cliente; el habitual). **SFTP** va **sobre SSH** (puerto 22); **FTPS** es FTP con TLS.
- **DNS**: registros **A** (nombre → IPv4), **AAAA** (IPv6), **CNAME** (alias), **MX** (correo), **NS**, **TXT**, **SOA**; TTL = tiempo en caché. Herramientas: `nslookup`, `dig`.
- **LDAP**: directorio jerárquico para la autenticación centralizada; cada entrada tiene un **DN** como `uid=ana,ou=alumnos,dc=daw,dc=local`.
- **Git y CI/CD**: `add` → `commit` → `push`; un pipeline hace **build → test → deploy** con cada push; **nunca subas contraseñas ni `.env`**.

---

## Chuleta (repaso del último día)

- 2 capas (cliente-servidor) · 3 capas (presentación, lógica, datos)
- URL → **DNS** → IP:puerto → TCP (+TLS) → petición HTTP → servidor → BD → respuesta
- GET pedir · POST crear · PUT reemplazar · PATCH modificar · DELETE borrar
- 2xx bien · 3xx redirección · **4xx culpa del cliente** (401 sin login, 403 sin permiso, 404 no existe) · **5xx culpa del servidor**
- **80** HTTP · **443** HTTPS · **21/20** FTP · **22** SSH/SFTP · **53** DNS · **3306** MySQL · **8080** Tomcat
- Servidor web (Apache, Nginx: estáticos y proxy) frente a servidor de aplicaciones (Tomcat: ejecuta Java, WAR)
- Apache Windows: Apache Lounge → `C:\Apache24` → `conf\httpd.conf` → `htdocs` → `httpd -k install` / `net start apache2.4` / `httpd -k restart`
- `DocumentRoot` = carpeta publicada
- PHP: `LoadModule php_module`, `AddType application/x-httpd-php .php`, `PHPIniDir`; en `php.ini` quitar `;` a `extension=mysqli`
- XAMPP: puerto ocupado → `Listen 8080`; MySQL → 3308 en `my.ini`; phpMyAdmin → `config.inc.php`
- **Imagen** = plantilla · **contenedor** = imagen en marcha · contenedor comparte núcleo, la VM lleva su SO
- `ports: "anfitrión:contenedor"` · `volumes: "./local:/contenedor"` · `environment` = configuración
- `docker-compose up -d / stop / start / down` · `docker ps` · `docker exec -it`

---

## Ejercicios en papel

1. Dibuja la arquitectura de 3 capas de una tienda online y di qué tecnología va en cada capa.
2. Explica paso a paso qué pasa desde que escribes `https://digitechfp.com` hasta que ves la página.
3. Completa: HTTP __ · HTTPS __ · SSH __ · FTP __ y __ · DNS __ · MySQL __ · Tomcat __.
4. ¿Qué método HTTP usarías para: (a) enviar un formulario de registro; (b) ver un producto; (c) borrar un comentario; (d) cambiar solo la contraseña?
5. Explica la diferencia entre 401 y 403, y entre 404 y 500. ¿De quién es la "culpa" en cada caso?
6. Diferencia entre servidor web y servidor de aplicaciones, con dos ejemplos de cada uno.
7. ¿Qué es `DocumentRoot`? Escribe las líneas de `httpd.conf` para publicar la carpeta `D:/miweb`.
8. Escribe las tres líneas que hay que añadir a `httpd.conf` para que Apache ejecute PHP instalado en `C:\php`. ¿Cómo compruebas que funciona?
9. Tienes Apache y PHP funcionando, pero `mysqli_connect` da error de "función no definida". ¿Qué archivo tocas y qué cambias?
10. XAMPP: Apache no arranca porque el puerto 80 lo usa otro programa. ¿Qué cambias y en qué archivo? ¿Con qué URL entras después?
11. Escribe un Virtual Host para `blog.local` que publique `C:/webs/blog`.
12. Diferencias entre una máquina virtual y un contenedor. ¿Y entre una imagen y un contenedor?
13. En `ports: - "8081:80"`, ¿qué es el 8081 y qué es el 80? ¿Para qué sirve un volumen?
14. **Escribe de memoria** un `docker-compose.yml` con tres servicios: Apache+PHP (puerto 80, carpeta `./html`), MySQL 8 (contraseña de root `root`, base de datos `tienda`) y phpMyAdmin (puerto 8081).
15. ¿Qué comando usarías para: (a) levantar todo en segundo plano; (b) pararlo sin borrar nada; (c) apagarlo y borrar los contenedores; (d) ver qué contenedores están en marcha; (e) entrar a MySQL dentro del contenedor `mi-mysql`?
16. ¿Por qué phpMyAdmin puede usar `PMA_HOST: base-de-datos` en vez de una IP?

---

## Soluciones

1. **Presentación**: navegador con HTML, CSS y JavaScript. **Lógica**: servidor web Apache con PHP (o Tomcat con Java). **Datos**: MySQL o MariaDB.
2. DNS traduce `digitechfp.com` a una IP → el navegador abre una conexión TCP con esa IP en el puerto 443 y la cifra con TLS → envía `GET /` → el servidor web procesa la petición (y si hace falta consulta la base de datos) → responde `200 OK` con el HTML → el navegador pide el CSS, el JS y las imágenes y pinta la página.
3. 80 · 443 · 22 · 21 y 20 · 53 · 3306 · 8080.
4. (a) POST; (b) GET; (c) DELETE; (d) PATCH.
5. **401**: no te has identificado (falta iniciar sesión). **403**: el servidor sabe quién eres, pero no tienes permiso. Ambos son errores del **cliente** (4xx). **404**: el recurso no existe (cliente: URL mal). **500**: falla el código o la configuración del **servidor**.
6. **Servidor web**: sirve archivos estáticos y hace de proxy (Apache, Nginx). **Servidor de aplicaciones**: ejecuta la lógica de la aplicación, por ejemplo Java desplegado como WAR (Tomcat, WildFly, Payara).
7. La carpeta que Apache publica en la web.
   ```apache
   DocumentRoot "D:/miweb"
   <Directory "D:/miweb">
   ```
   y reiniciar Apache (`httpd -k restart`).
8. ```apache
   LoadModule php_module "C:/php/php8apache2_4.dll"
   AddType application/x-httpd-php .php
   PHPIniDir "C:/php"
   ```
   Reiniciar Apache, crear `htdocs/phpinfo.php` con `<?php phpinfo(); ?>` y abrir `http://localhost/phpinfo.php`.
9. En `C:\php\php.ini`, quitar el `;` de `extension=mysqli` (y de `extension_dir = "C:/php/ext"`). Guardar y reiniciar Apache.
10. En `httpd.conf`, `Listen 8080` y `ServerName localhost:8080` (y en `httpd-ssl.conf`, `Listen 4430` si choca el 443). Se entra por `http://localhost:8080/`.
11. ```apache
    <VirtualHost *:80>
      ServerName blog.local
      DocumentRoot "C:/webs/blog"
      ErrorLog "logs/blog_error.log"
      CustomLog "logs/blog_access.log" combined
    </VirtualHost>
    ```
12. La **máquina virtual** lleva su propio sistema operativo completo: pesa más y tarda en arrancar. El **contenedor** comparte el núcleo del anfitrión: es ligero y arranca en segundos. La **imagen** es la plantilla de solo lectura; el **contenedor** es una imagen en ejecución (de una imagen salen muchos contenedores).
13. **8081** es el puerto de **tu ordenador** (anfitrión); **80**, el del **contenedor**. Un volumen conecta una carpeta de tu ordenador con una del contenedor: los datos **persisten** aunque borres el contenedor y puedes editar los archivos desde fuera.
14. ```yaml
    services:
      servidor:
        image: php:8.2-apache
        ports:
          - "80:80"
        volumes:
          - "./html:/var/www/html"
        command: sh -c "docker-php-ext-install mysqli && apache2-foreground"
      base-de-datos:
        image: mysql:8.0
        environment:
          MYSQL_ROOT_PASSWORD: root
          MYSQL_DATABASE: tienda
        ports:
          - "3306:3306"
      phpmyadmin:
        image: phpmyadmin:latest
        ports:
          - "8081:80"
        environment:
          PMA_HOST: base-de-datos
          MYSQL_ROOT_PASSWORD: root
    ```
    Ojo con la **sangría**: en YAML los espacios marcan qué va dentro de qué (nunca tabuladores).
15. (a) `docker-compose up -d`; (b) `docker-compose stop`; (c) `docker-compose down`; (d) `docker ps`; (e) `docker exec -it mi-mysql mysql -u root -p`.
16. Porque Docker Compose crea una red interna en la que **cada servicio se encuentra por su nombre**, así que no hace falta saber la IP.
