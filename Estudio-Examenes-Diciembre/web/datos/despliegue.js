// Despliegue: test, tarjetas y laboratorios (puertos, códigos HTTP, flujo de una petición, httpd.conf, php.ini y docker-compose).
(window.MATERIAS ??= {}).despliegue = (() => {
  const Q = (q, ok, no, e = '') => ({ q, ok, no, e });
  const test = [
    Q('¿Qué puerto usa HTTPS?', '443', ['80', '8080', '22']),
    Q('¿Qué puerto usa HTTP?', '80', ['443', '21', '8080']),
    Q('¿Qué puerto usan SSH y SFTP?', '22', ['21', '23', '443']),
    Q('¿Qué puertos usa FTP?', '21 (control) y 20 (datos)', ['22 y 23', '80 y 443', '25 y 110']),
    Q('¿Qué puerto usa DNS?', '53', ['25', '67', '389']),
    Q('¿Qué puerto usa MySQL / MariaDB?', '3306', ['5432', '1433', '8081']),
    Q('¿Qué puerto usa Tomcat por defecto?', '8080', ['80', '8443', '3000']),
    Q('Un código 401 significa…', 'No autenticado: falta iniciar sesión', ['Prohibido: sabe quién eres pero no tienes permiso', 'Recurso no encontrado', 'Error interno del servidor'], 'Es un 4xx: error del cliente.'),
    Q('Un código 403 significa…', 'Prohibido: el servidor sabe quién eres, pero no tienes permiso', ['Falta iniciar sesión', 'El recurso se ha movido', 'El servidor está caído']),
    Q('Un código 404 significa…', 'El recurso no existe (no encontrado)', ['Error del servidor', 'Redirección permanente', 'Petición creada con éxito']),
    Q('La familia 5xx indica…', 'Un error del servidor', ['Un error del cliente', 'Una redirección', 'Éxito']),
    Q('¿Qué significa 502 Bad Gateway?', 'El proxy no obtiene una respuesta válida del servidor de detrás (backend)', ['La URL está mal escrita', 'El usuario no tiene permiso', 'La página se ha movido para siempre']),
    Q('Un 301 es…', 'Una redirección permanente', ['Un error del cliente', 'Una redirección temporal', 'Un recurso creado']),
    Q('Un 304 Not Modified indica que…', 'El recurso no ha cambiado y el navegador puede usar su caché', ['El servidor no admite el método', 'Hay que iniciar sesión', 'La petición fue mal hecha']),
    Q('¿Qué método HTTP usarías para enviar un formulario de registro?', 'POST', ['GET', 'DELETE', 'HEAD']),
    Q('¿Qué método HTTP usarías para cambiar solo el email de un perfil?', 'PATCH', ['PUT', 'GET', 'POST']),
    Q('En una arquitectura de 3 capas, ¿cuáles son?', 'Presentación, lógica y datos', ['Cliente, red y servidor', 'HTML, CSS y JavaScript', 'Desarrollo, pruebas y producción']),
    Q('¿Qué hace el DNS en una petición web?', 'Traduce el nombre del dominio a una dirección IP', ['Cifra la conexión', 'Guarda las cookies', 'Ejecuta el código PHP']),
    Q('Diferencia entre servidor web y servidor de aplicaciones', 'El web sirve archivos y hace de proxy (Apache, Nginx); el de aplicaciones ejecuta la lógica, por ejemplo Java (Tomcat)', ['Son lo mismo con otro nombre', 'El web guarda la base de datos y el de aplicaciones el HTML', 'El de aplicaciones solo funciona en Windows']),
    Q('¿Qué se despliega en un servidor de aplicaciones como Tomcat?', 'Un archivo WAR en un contexto (`/miapp`)', ['Un archivo ZIP de imágenes', 'Un `docker-compose.yml`', 'Un `httpd.conf`']),
    Q('¿Qué es `DocumentRoot` en Apache?', 'La carpeta que Apache publica en la web', ['El usuario administrador de Apache', 'El archivo de registro de errores', 'El puerto por el que escucha']),
    Q('¿De dónde se descarga Apache para Windows según los apuntes?', 'De Apache Lounge (binario `httpd-2.4.xx-win64-VS17.zip`)', ['De httpd.apache.org, con instalador .exe', 'De la Microsoft Store', 'De php.net']),
    Q('¿Qué comando instala Apache como servicio de Windows?', '`httpd.exe -k install`', ['`apache install`', '`net install apache2.4`', '`httpd -k restart`']),
    Q('¿Qué carpeta de `C:\\Apache24` contiene `httpd.conf`?', '`conf`', ['`htdocs`', '`bin`', '`logs`']),
    Q('¿Qué línea de `httpd.conf` hace que Apache trate los `.php` como PHP?', '`AddType application/x-httpd-php .php`', ['`DocumentRoot "C:/php"`', '`Listen 8080`', '`extension=mysqli`']),
    Q('¿Qué versión de PHP hay que descargar para usarla como módulo de Apache en Windows?', 'Thread Safe (x64)', ['Non Thread Safe', 'La de 32 bits', 'El código fuente']),
    Q('En `php.ini`, ¿qué significa un `;` al principio de una línea?', 'Que la línea está comentada (desactivada)', ['Que es obligatoria', 'Que termina una instrucción', 'Que es un error']),
    Q('PHP da error "función mysqli_connect no definida". ¿Qué haces?', 'Quitar el `;` de `extension=mysqli` en `php.ini` y reiniciar Apache', ['Reinstalar MySQL', 'Cambiar el puerto a 8080', 'Borrar `httpd.conf`']),
    Q('XAMPP: Apache no arranca porque el puerto 80 está ocupado. ¿Qué cambias?', '`Listen 8080` y `ServerName localhost:8080` en `httpd.conf`', ['El puerto 3306 en `my.ini`', 'El usuario en `config.inc.php`', 'Nada: hay que reinstalar Windows']),
    Q('XAMPP: MySQL no arranca porque el 3306 está ocupado. ¿Qué haces?', 'Cambiar el puerto en `my.ini` (por ejemplo a 3308) y conectar a `localhost:3308`', ['Cambiar `Listen` en `httpd.conf`', 'Borrar `htdocs`', 'Usar el puerto 80']),
    Q('phpMyAdmin no deja entrar por usuario o contraseña. ¿Qué archivo tocas?', '`phpMyAdmin\\config.inc.php`', ['`httpd-ssl.conf`', '`php.ini`', '`docker-compose.yml`']),
    Q('Diferencia entre imagen y contenedor en Docker', 'La imagen es la plantilla; el contenedor es una imagen en ejecución', ['El contenedor es la plantilla y la imagen el proceso', 'Son lo mismo', 'La imagen es una foto del escritorio']),
    Q('Diferencia entre máquina virtual y contenedor', 'La máquina virtual lleva su propio sistema operativo; el contenedor comparte el núcleo del anfitrión y es más ligero', ['El contenedor lleva su propio sistema operativo completo', 'La máquina virtual arranca en segundos', 'No hay diferencia']),
    Q('En `ports: - "8081:80"`, ¿qué es el 8081?', 'El puerto de tu ordenador (anfitrión)', ['El puerto del contenedor', 'La versión de la imagen', 'El número de contenedores']),
    Q('¿Para qué sirve un volumen como `"./html:/var/www/html"`?', 'Para conectar una carpeta de tu ordenador con una del contenedor: los datos persisten', ['Para abrir un puerto', 'Para subir el volumen del sonido', 'Para limitar la memoria']),
    Q('¿Qué comando apaga y borra los contenedores de un `docker-compose.yml`?', '`docker-compose down`', ['`docker-compose stop`', '`docker ps`', '`docker-compose up -d`']),
    Q('¿Qué hace la opción `-d` en `docker-compose up -d`?', 'Ejecuta los contenedores en segundo plano', ['Borra los contenedores', 'Descarga la última versión', 'Activa el modo depuración']),
    Q('¿Qué comando muestra los contenedores en marcha?', '`docker ps`', ['`docker images`', '`docker logs`', '`docker run`']),
    Q('¿Por qué phpMyAdmin puede usar `PMA_HOST: base-de-datos`?', 'Porque Compose crea una red interna y los servicios se encuentran por su nombre', ['Porque base-de-datos es un dominio de Internet', 'Porque es una variable de PHP', 'Porque el nombre se traduce en el archivo hosts de Windows']),
    Q('SFTP es…', 'Transferencia de archivos sobre SSH (puerto 22)', ['FTP con TLS', 'FTP sin contraseña', 'Un registro DNS']),
    Q('¿Qué registro DNS traduce un nombre a una IPv4?', 'A', ['MX', 'CNAME', 'AAAA']),
    Q('Gmail o Google Docs son ejemplos de…', 'SaaS', ['IaaS', 'PaaS', 'Un hipervisor']),
  ];

  const T = (t, a, b) => ({ t, a, b });
  const tarjetas = [
    T('Arquitectura', 'Arquitectura de 3 capas', 'Presentación (navegador: HTML, CSS, JS) · lógica (servidor: PHP, Java) · datos (base de datos).'),
    T('Arquitectura', 'Entornos de una aplicación', 'Desarrollo → pruebas → preproducción → producción.'),
    T('Arquitectura', 'Qué pasa al escribir una URL', 'DNS traduce el nombre a IP → conexión TCP (+TLS si es HTTPS) → petición HTTP → servidor (y base de datos) → respuesta con código y HTML.'),
    T('HTTP', 'Métodos HTTP', 'GET pedir · POST crear · PUT reemplazar · PATCH modificar una parte · DELETE borrar.'),
    T('HTTP', 'Familias de códigos de estado', '2xx éxito · 3xx redirección · 4xx error del cliente · 5xx error del servidor.'),
    T('HTTP', '401 frente a 403', '401: no te has identificado. 403: sabe quién eres pero no tienes permiso.'),
    T('HTTP', '200, 201, 301, 302, 304', '200 OK · 201 creado · 301 movido para siempre · 302 movido temporalmente · 304 sin cambios (usa la caché).'),
    T('HTTP', '500, 502, 503', '500 error interno · 502 el proxy no obtiene respuesta del backend · 503 servicio no disponible.'),
    T('Puertos', 'Puertos de la web', 'HTTP 80 · HTTPS 443 · Tomcat 8080.'),
    T('Puertos', 'Puertos de transferencia y acceso remoto', 'FTP 21 (control) y 20 (datos) · SSH y SFTP 22.'),
    T('Puertos', 'Puertos de DNS, MySQL y LDAP', 'DNS 53 · MySQL 3306 · LDAP 389 (LDAPS 636).'),
    T('Servidores', 'Servidor web frente a servidor de aplicaciones', 'Web (Apache, Nginx): archivos estáticos y proxy. Aplicaciones (Tomcat, WildFly, Payara): ejecuta la lógica Java (WAR).'),
    T('Servidores', '¿Qué es un proxy inverso?', 'Un servidor web delante que reenvía al backend: Internet → Nginx → Tomcat → base de datos.'),
    T('Apache', 'Carpetas de `C:\\Apache24`', '`bin` programas · `conf` configuración (`httpd.conf`) · `htdocs` la web · `logs` registros · `modules`.'),
    T('Apache', 'Comandos de Apache en Windows', '`httpd.exe -k install` · `net start apache2.4` · `net stop apache2.4` · `httpd -k restart`.'),
    T('Apache', '¿Qué es `DocumentRoot`?', 'La carpeta que Apache publica. Va en `httpd.conf` junto a su bloque `<Directory "...">`.'),
    T('Apache', 'Las 3 líneas para PHP en `httpd.conf`', '`LoadModule php_module "C:/php/php8apache2_4.dll"`\n`AddType application/x-httpd-php .php`\n`PHPIniDir "C:/php"`'),
    T('Apache', 'Conectar PHP con MySQL', 'En `php.ini`, quitar el `;` de `extension_dir = "C:/php/ext"` y de `extension=mysqli` (y `pdo_mysql`). Reiniciar Apache.'),
    T('Apache', '¿Para qué sirve un Virtual Host?', 'Para servir varias webs en un mismo servidor según el nombre (`ServerName`), cada una con su `DocumentRoot`.'),
    T('Apache', '`access.log` y `error.log`', '`access.log` guarda cada petición; `error.log`, los errores. Es lo primero que se mira si algo falla.'),
    T('XAMPP', 'Apache no arranca (puerto ocupado)', '`httpd.conf`: `Listen 8080` y `ServerName localhost:8080`; `httpd-ssl.conf`: `Listen 4430`. Entrar por `http://localhost:8080/`.'),
    T('XAMPP', 'MySQL no arranca (puerto ocupado)', 'En `my.ini` cambiar 3306 por 3308 y conectar a `localhost:3308`.'),
    T('XAMPP', 'phpMyAdmin no entra', 'Corregir `user` y `password` en `config.inc.php`; si no sabes la contraseña, `ALTER USER` + `FLUSH PRIVILEGES`.'),
    T('Docker', 'Imagen frente a contenedor', 'Imagen: plantilla (receta). Contenedor: imagen en ejecución (el plato cocinado).'),
    T('Docker', 'Máquina virtual frente a contenedor', 'La VM lleva su propio sistema operativo. El contenedor comparte el núcleo del anfitrión: ligero y rápido.'),
    T('Docker', '`ports: - "8081:80"`', 'anfitrión:contenedor. Lo que entra por el 8081 de tu ordenador va al 80 del contenedor.'),
    T('Docker', '`volumes: - "./html:/var/www/html"`', 'carpeta de tu ordenador : carpeta del contenedor. Los datos persisten y puedes editarlos desde fuera.'),
    T('Docker', 'Comandos de Docker Compose', '`up -d` levantar en segundo plano · `stop` parar · `start` arrancar · `down` apagar y borrar.'),
    T('Docker', 'Comandos de Docker', '`docker ps` · `docker images` · `docker logs nombre` · `docker exec -it nombre bash`.'),
    T('Docker', 'Las 3 líneas de un Dockerfile sencillo', '`FROM php:8.3-apache` · `COPY . /var/www/html/` · `EXPOSE 80`'),
    T('Por si acaso', 'IaaS, PaaS y SaaS', 'IaaS te alquilan servidores · PaaS una plataforma para desplegar tu código · SaaS el programa ya hecho (Gmail).'),
    T('Por si acaso', 'FTP activo y pasivo', 'Activo: el servidor abre la conexión de datos (choca con cortafuegos). Pasivo: la abre el cliente (el habitual).'),
    T('Por si acaso', 'Registros DNS', 'A (IPv4) · AAAA (IPv6) · CNAME (alias) · MX (correo) · NS · TXT · SOA. TTL: tiempo en caché.'),
  ];

  const PUERTOS = [['HTTP', '80'], ['HTTPS', '443'], ['FTP (control)', '21'], ['FTP (datos)', '20'], ['SSH / SFTP', '22'], ['DNS', '53'], ['MySQL', '3306'], ['Tomcat', '8080'], ['LDAP', '389']];
  const CODIGOS = {
    200: ['Éxito', 'OK: todo ha ido bien'], 201: ['Éxito', 'Created: se ha creado un recurso'], 204: ['Éxito', 'No Content: bien, pero sin contenido'],
    301: ['Redirección', 'Movido para siempre'], 302: ['Redirección', 'Movido temporalmente'], 304: ['Redirección', 'No ha cambiado: usa la caché'],
    400: ['Error del cliente', 'Petición mal hecha'], 401: ['Error del cliente', 'No autenticado: falta iniciar sesión'], 403: ['Error del cliente', 'Prohibido: no tienes permiso'], 404: ['Error del cliente', 'No encontrado'], 405: ['Error del cliente', 'Método no permitido'],
    500: ['Error del servidor', 'Error interno'], 502: ['Error del servidor', 'Bad Gateway: el proxy no obtiene respuesta del backend'], 503: ['Error del servidor', 'Servicio no disponible'], 504: ['Error del servidor', 'Gateway Timeout: el backend tarda demasiado'],
  };
  const familia = c => ({ 1: 'Información', 2: 'Éxito', 3: 'Redirección', 4: 'Error del cliente', 5: 'Error del servidor' })[String(c)[0]];

  function lab(el, E) {
    el.innerHTML = ['puertos', 'codigos', 'flujo', 'httpd', 'php', 'compose', 'comandos'].map(k => `<section class="hoja lab" id="lab-${k}"></section>`).join('');

    // Puertos
    const lp = el.querySelector('#lab-puertos');
    lp.innerHTML = `<h2>Tabla de puertos</h2><p>Escribe el puerto de cada servicio y pulsa Comprobar.</p><div class="ctrl" id="pt"></div>
      <div class="barra"><button class="prim" id="pt-ok">Comprobar</button><button id="pt-mezcla">Mezclar y borrar</button><span class="crece"></span><span class="nota" id="pt-r"></span></div>`;
    const pintaPuertos = () => { lp.querySelector('#pt').innerHTML = E.mezclar(PUERTOS).map(([s, p]) => `<label>${s} <input class="hueco" inputmode="numeric" data-p="${p}" size="6"></label>`).join(''); lp.querySelector('#pt-r').textContent = ''; };
    lp.querySelector('#pt-ok').addEventListener('click', () => {
      let ok = 0; const ins = lp.querySelectorAll('[data-p]');
      ins.forEach(i => { const b = i.value.trim() === i.dataset.p; i.classList.toggle('bien', b); i.classList.toggle('mal', !b); if (b) ok++; });
      lp.querySelector('#pt-r').textContent = `${ok} de ${ins.length} bien`;
    });
    lp.querySelector('#pt-mezcla').addEventListener('click', pintaPuertos);
    pintaPuertos();

    // Códigos HTTP
    const lc = el.querySelector('#lab-codigos');
    lc.innerHTML = `<h2>Códigos de estado HTTP</h2><div class="dos"><div><label for="cod">Escribe un código</label> <input id="cod" class="hueco" inputmode="numeric" size="5" value="403"><p id="cod-r" style="font-size:19px"></p></div><div id="cod-quiz"></div></div>`;
    const explica = () => {
      const c = lc.querySelector('#cod').value.trim(), info = CODIGOS[c];
      lc.querySelector('#cod-r').innerHTML = /^[1-5]\d\d$/.test(c) ? `<strong>${E.esc(familia(c))}</strong>${info ? `: ${E.esc(info[1])}` : ' (no es de los que hay que saberse)'}` : '<span class="nota">Un número de 3 cifras entre 100 y 599.</span>';
    };
    lc.querySelector('#cod').addEventListener('input', explica); explica();
    E.clasificador(lc.querySelector('#cod-quiz'), {
      pregunta: '¿A qué familia pertenece este código?',
      opciones: ['Éxito', 'Redirección', 'Error del cliente', 'Error del servidor'],
      items: Object.entries(CODIGOS).map(([c, [f, d]]) => [`**${c}**`, f, d]),
    });

    // Flujo
    E.ordenar(el.querySelector('#lab-flujo'), {
      pregunta: '**Ordena el flujo de una petición** a `https://tienda.com/productos`. Pulsa los pasos en orden.',
      pasos: ['Escribes la URL en el navegador', 'El DNS traduce `tienda.com` a una IP', 'El navegador abre una conexión TCP al puerto 443 y la cifra con TLS', 'Envía la petición HTTP `GET /productos`', 'El servidor web la recibe y PHP consulta la base de datos', 'Vuelve la respuesta `200 OK` con el HTML', 'El navegador pinta la página'],
    });
    el.querySelector('#lab-flujo').insertAdjacentHTML('afterbegin', '<h2>Flujo de una petición</h2>');

    // httpd.conf
    const lh = el.querySelector('#lab-httpd');
    lh.innerHTML = '<h2>Completa el httpd.conf</h2><div></div>';
    E.rellena(lh.querySelector('div'), `# Carpeta que se publica
[[DocumentRoot]] "C:/webs/tienda"
<Directory "C:/webs/tienda">

# PHP como módulo de Apache
[[LoadModule]] php_module "C:/php/php8apache2_4.dll"
[[AddType]] application/x-httpd-php [[.php]]
[[PHPIniDir]] "C:/php"

# Puerto ocupado: escuchar en el 8080
[[Listen]] [[8080]]
ServerName localhost:8080

# Virtual Host
<VirtualHost *:[[80]]>
  [[ServerName]] tienda.local
  DocumentRoot "C:/webs/tienda"
</VirtualHost>`, { titulo: 'Escribe la palabra que falta en cada hueco. No distingue mayúsculas.' });

    // php.ini
    const li = el.querySelector('#lab-php');
    li.innerHTML = '<h2>Activa MySQL en php.ini</h2><div></div>';
    E.rellena(li.querySelector('div'), `; Antes (desactivado):
;extension_dir = "ext"
;extension=mysqli

; Después (activado): quita el símbolo y completa
extension_dir = "[[C:/php/ext]]"
extension=[[mysqli]]
extension=[[pdo_mysql]]

; ¿Qué símbolo comenta una línea en un .ini?  [[;]]
; ¿Qué hay que hacer después de guardar?       reiniciar [[Apache]]`, { titulo: 'Rellena los huecos.' });

    // docker-compose
    const ld = el.querySelector('#lab-compose');
    ld.innerHTML = '<h2>Completa el docker-compose.yml de clase</h2><div></div>';
    E.rellena(ld.querySelector('div'), `[[services]]:
  servidor:
    [[image]]: php:8.2-apache
    ports:
      - "[[80]]:80"
    [[volumes]]:
      - "./html:[[/var/www/html]]"
    command: sh -c "docker-php-ext-install [[mysqli]] && apache2-foreground"

  base-de-datos:
    image: [[mysql:8.0|mysql]]
    [[environment]]:
      [[MYSQL_ROOT_PASSWORD]]: root
      MYSQL_DATABASE: bd1
    ports:
      - "[[3306]]:3306"

  phpmyadmin:
    image: phpmyadmin:latest
    ports:
      - "[[8081]]:80"
    environment:
      [[PMA_HOST]]: [[base-de-datos]]
      MYSQL_ROOT_PASSWORD: root`, { titulo: 'La web en http://localhost, phpMyAdmin en http://localhost:8081. Rellena los huecos de memoria.' });

    // Comandos
    E.clasificador(el.querySelector('#lab-comandos'), {
      pregunta: '**¿Qué comando usarías?**',
      opciones: ['docker-compose up -d', 'docker-compose stop', 'docker-compose start', 'docker-compose down', 'docker ps', 'docker exec -it mi-mysql mysql -u root -p'],
      items: [
        ['Levantar todos los servicios en segundo plano', 'docker-compose up -d', '`-d` = en segundo plano.'],
        ['Parar los contenedores sin borrar nada', 'docker-compose stop', ''],
        ['Volver a arrancar contenedores parados', 'docker-compose start', ''],
        ['Apagar y borrar los contenedores', 'docker-compose down', '`down` borra los contenedores (los volúmenes de tu carpeta se quedan).'],
        ['Ver qué contenedores están en marcha', 'docker ps', ''],
        ['Entrar a MySQL dentro del contenedor', 'docker exec -it mi-mysql mysql -u root -p', '`exec -it` ejecuta un comando interactivo dentro del contenedor.'],
      ],
    });
    el.querySelector('#lab-comandos').insertAdjacentHTML('afterbegin', '<h2>Comandos de Docker</h2>');
  }

  return { nombre: 'Despliegue', test, tarjetas, lab };
})();
