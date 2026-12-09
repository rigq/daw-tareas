// Ciberseguridad: test, tarjetas y laboratorios (pilares, atacantes, tratamientos, calculadora de riesgo, tildes y cifras de Unit42).
(window.MATERIAS ??= {}).ciber = (() => {
  const Q = (q, ok, no, e = '') => ({ q, ok, no, e });
  const test = [
    Q('¿Cuáles son los cuatro pilares de la ciberseguridad?', 'Confidencialidad, integridad, disponibilidad y no repudio', ['Confidencialidad, integridad, disponibilidad y cifrado', 'Prevención, detección, respuesta y recuperación', 'Hardware, software, red y personas'], 'Los tres primeros forman la tríada CIA.'),
    Q('Alguien lee tus correos sin permiso. ¿Qué pilar falla?', 'Confidencialidad', ['Integridad', 'Disponibilidad', 'No repudio']),
    Q('Alguien cambia la nota de un examen en la base de datos. ¿Qué pilar falla?', 'Integridad', ['Confidencialidad', 'Disponibilidad', 'No repudio']),
    Q('La web del banco se cae por un DDoS. ¿Qué pilar falla?', 'Disponibilidad', ['Integridad', 'Confidencialidad', 'No repudio']),
    Q('¿Qué pilar impide que niegues haber firmado un contrato digital?', 'No repudio', ['Confidencialidad', 'Integridad', 'Disponibilidad'], 'Se basa en identificación + autenticación: certificados y firma digital.'),
    Q('SLA, RAID, clústeres y balanceo de carga protegen sobre todo…', 'La disponibilidad', ['La confidencialidad', 'El no repudio', 'La integridad']),
    Q('Los logs, las auditorías y el control de cambios protegen sobre todo…', 'La integridad', ['La disponibilidad', 'El no repudio', 'Ninguno']),
    Q('¿Qué es un activo?', 'Un recurso TIC de la empresa que hay que proteger', ['Un ataque que ya ha ocurrido', 'Un fallo del sistema', 'El dinero que tiene la empresa en el banco']),
    Q('¿Cuál NO es uno de los cinco tipos de activos?', 'Amenazas', ['Información', 'Personal', 'Servicios'], 'Los cinco: información, software, físicos, personal y servicios.'),
    Q('El suministro eléctrico y el proveedor de Internet son activos de tipo…', 'Servicios', ['Físicos', 'Software', 'Información']),
    Q('Una vulnerabilidad es…', 'Un fallo o debilidad en el diseño, implementación, configuración o gestión de un sistema', ['Cualquier persona que ataca un sistema', 'La probabilidad de sufrir un ataque', 'El daño que causa un incidente']),
    Q('Una amenaza es…', 'Una circunstancia, evento o acción que puede causar daño aprovechando una vulnerabilidad', ['Un fallo de configuración', 'Un riesgo con probabilidad del 100 %', 'Un catálogo de vulnerabilidades']),
    Q('¿Quién mantiene el catálogo CVE?', 'MITRE', ['El CCN-CERT', 'Microsoft', 'La ISO']),
    Q('¿Qué formato tiene un código CVE?', 'CVE-AAAA-NNNNN (año y número)', ['CVE-NNNN', 'CCE-AAAA', 'Un número de 3 cifras']),
    Q('El catálogo CCE recoge…', 'Fallos de configuración', ['Ataques de día cero', 'Contraseñas filtradas', 'Empresas certificadas en el ENS']),
    Q('¿Por qué las amenazas internas suelen ser más peligrosas?', 'Porque quien ataca ya tiene acceso y conoce el sistema', ['Porque son más frecuentes que las externas en Internet', 'Porque siempre son intencionadas', 'Porque no se pueden detectar nunca']),
    Q('Un incendio en la sala de servidores es una amenaza…', 'Físico-ambiental', ['Intencionada', 'Accidental de software', 'Externa de ingeniería social']),
    Q('¿Qué es el riesgo?', 'La probabilidad de que una amenaza se materialice aprovechando una vulnerabilidad', ['El daño causado por un ataque', 'Un ataque ya realizado', 'Un fallo de diseño']),
    Q('Un ataque es…', 'Un riesgo materializado (probabilidad del 100 %)', ['Una vulnerabilidad sin parche', 'Un riesgo bajo', 'Un activo sin propietario']),
    Q('¿Cuál es la fórmula del riesgo?', 'Riesgo = Amenaza × Vulnerabilidad × Impacto', ['Riesgo = Amenaza + Vulnerabilidad', 'Riesgo = Impacto ÷ Probabilidad', 'Riesgo = Activos × Ataques']),
    Q('Si la vulnerabilidad vale 0 en la fórmula, el riesgo…', 'Es 0', ['Es máximo', 'Depende solo del impacto', 'No cambia'], 'Es una multiplicación. Aun así, en la práctica el 100 % seguro no existe.'),
    Q('Contratar un ciberseguro es una forma de…', 'Transferir el riesgo', ['Mitigar el riesgo', 'Aceptar el riesgo', 'Evitar el riesgo']),
    Q('Instalar un antivirus y hacer copias de seguridad es…', 'Mitigar el riesgo', ['Transferir el riesgo', 'Aceptar el riesgo', 'Evitar el riesgo']),
    Q('Dejar de guardar datos de tarjetas en tu servidor es…', 'Evitar el riesgo', ['Mitigar el riesgo', 'Transferir el riesgo', 'Aceptar el riesgo']),
    Q('¿Qué diferencia hay entre un IDS y un IPS?', 'El IDS detecta intrusiones; el IPS las detecta y además las bloquea', ['El IDS bloquea y el IPS solo avisa', 'Son lo mismo', 'El IPS centraliza los logs']),
    Q('¿Qué herramienta centraliza y analiza los registros (logs)?', 'SIEM', ['IPS', 'DRP', 'RAID']),
    Q('El plan para seguir funcionando durante un incidente es el…', 'BCP (plan de continuidad del negocio)', ['DRP', 'SLA', 'ENS']),
    Q('El plan para restaurar los sistemas tras un desastre es el…', 'DRP (plan de recuperación ante desastres)', ['BCP', 'SIEM', 'CVE']),
    Q('Un ataque de día cero…', 'Aprovecha una vulnerabilidad desconocida que aún no tiene parche', ['Ocurre el primer día del mes', 'Se arregla actualizando el antivirus', 'Solo afecta a la disponibilidad']),
    Q('¿Cómo se defiende una empresa de un día cero?', 'Con seguridad proactiva: detección por comportamiento, actualizaciones automáticas y vigilancia', ['Aplicando el parche oficial', 'Cambiando las contraseñas', 'No se puede hacer nada']),
    Q('El tiempo de reacción es…', 'El tiempo entre que se detecta una amenaza y se pone en marcha la respuesta', ['Lo que tarda el atacante en entrar', 'Lo que dura una copia de seguridad', 'El tiempo que tarda en cargar una web']),
    Q('Un SMS falso de Correos para que pinches un enlace es…', 'Smishing (ingeniería social)', ['Vishing', 'Ransomware', 'Inyección SQL']),
    Q('Una llamada falsa de "tu banco" pidiendo tu PIN es…', 'Vishing', ['Phishing', 'Smishing', 'Sniffing']),
    Q('Un programa que cifra tus archivos y pide un rescate es…', 'Ransomware', ['Spyware', 'Adware', 'Un DDoS']),
    Q('Una inyección SQL en un formulario es un ataque de tipo…', 'Vulnerabilidad técnica', ['Ingeniería social', 'DoS', 'Físico-ambiental']),
    Q('Un ataque desde miles de equipos infectados (botnet) es, por metodología…', 'Indirecto', ['Directo', 'Interno', 'Combinado']),
    Q('¿Qué pilar ataca un crasher?', 'Disponibilidad', ['Integridad', 'Confidencialidad', 'Ninguno: es ético']),
    Q('¿Qué pilar ataca un cracker?', 'Integridad', ['Disponibilidad', 'Confidencialidad', 'No repudio']),
    Q('¿Qué pilar ataca un phreaker (keyloggers, sniffing, MitM)?', 'Confidencialidad', ['Disponibilidad', 'Integridad', 'No repudio']),
    Q('El hacker, según el tema…', 'Se salta la seguridad para acceder, de forma ética, para mejorar los sistemas', ['Rompe la seguridad para hacer daño', 'Tira los sistemas', 'Espía de forma silenciosa']),
    Q('Según el tema, ¿cada cuánto hay que cambiar la contraseña?', 'Al menos una vez al mes', ['Una vez al año', 'Nunca, si es larga', 'Cada día']),
    Q('Longitud mínima de una contraseña según el tema', '10 caracteres con mayúsculas, minúsculas, números y símbolos', ['6 caracteres', '8 caracteres solo letras', '4 números']),
    Q('Una contraseña larga y compleja NO sirve si…', 'Apareció en una filtración, usa palabras de diccionario o la reutilizas', ['Tiene símbolos', 'Tiene más de 10 caracteres', 'La escribes con mayúsculas']),
    Q('¿Qué norma regula el ENS?', 'El Real Decreto 311/2022, de 3 de mayo', ['El RGPD', 'La ISO 27001', 'La Ley 34/2002']),
    Q('¿A quién obliga el ENS?', 'Al sector público y a las empresas privadas que le prestan servicios tecnológicos', ['Solo a los bancos', 'A todas las empresas de España', 'Solo a los particulares']),
    Q('¿Qué es CLARA?', 'Una herramienta del CCN-CERT que audita si un Windows cumple el ENS', ['Un antivirus de Microsoft', 'Un catálogo de vulnerabilidades', 'Un tipo de ransomware']),
    Q('Unit42: tiempo hasta robar datos en el 25 % de ataques más rápidos en 2025', '72 minutos (285 en 2024)', ['285 minutos', '24 horas', '5 días']),
    Q('Unit42: porcentaje de accesos iniciales con técnicas de identidad', '65 %', ['22 %', '99 %', '41 %']),
    Q('Unit42: identidades en la nube con permisos excesivos', '99 %', ['65 %', '48 %', '26 %']),
    Q('Unit42: vector de acceso inicial más frecuente', 'Empate: phishing 22 % y vulnerabilidades 22 %', ['Malware por USB', 'Fuerza bruta 60 %', 'DDoS']),
    Q('Unit42: extorsiones que cifran datos', '78 % (antes, 90 % o más)', ['22 %', '41 %', '100 %'], 'El cifrado ya es opcional: lo que importa es robar y extorsionar.'),
    Q('Unit42: víctimas que recuperaron sus copias sin pagar', '41 %', ['26 %', '87 %', '99 %']),
    Q('¿Cuánto resta cada tilde que falte en el examen?', '0,1 puntos (hasta −1 en total)', ['0,2 puntos', '0,5 puntos', 'Nada']),
  ];

  const T = (t, a, b) => ({ t, a, b });
  const tarjetas = [
    T('Pilares', 'Confidencialidad', 'Solo accede quien tiene autorización y necesita conocer. Privilegios, control de acceso, cifrado, RGPD.'),
    T('Pilares', 'Integridad', 'Datos exactos y fiables; solo los modifica el autorizado. Monitorizar tráfico, auditorías, logs, copias, cifrado.'),
    T('Pilares', 'Disponibilidad', 'Accesible cuando se necesita. SLA, alta disponibilidad, clústeres, RAID, balanceo, copias.'),
    T('Pilares', 'No repudio', 'Nadie puede negar haber participado. Identificación + autenticación → certificados y firma digital.'),
    T('Terminología', 'Activo y sus 5 tipos', 'Recurso TIC a proteger: información, software, físicos, personal y servicios.'),
    T('Terminología', 'Directrices sobre activos', 'Inventario · propietario · uso aceptable · clasificación (valor, criticidad, sensibilidad) · etiquetado · devolución · eliminación segura de soportes.'),
    T('Terminología', 'Vulnerabilidad', 'Fallo o debilidad en diseño, implementación, configuración o gestión que se puede aprovechar.'),
    T('Terminología', 'CVE y CCE', 'CVE: catálogo de vulnerabilidades de MITRE (CVE-AAAA-NNNNN). CCE: catálogo de fallos de configuración.'),
    T('Terminología', 'Amenaza', 'Circunstancia, evento o acción que puede causar daño aprovechando una vulnerabilidad. Intencionada, accidental o físico-ambiental; interna o externa.'),
    T('Terminología', 'Defensa en profundidad (ISO 27001)', 'Varias capas de protección, mínimo privilegio, acciones supervisadas y acuerdos de confidencialidad.'),
    T('Terminología', 'Riesgo, ataque e impacto', 'Riesgo: probabilidad. Ataque: riesgo al 100 % (incidente). Impacto: consecuencia o daño.'),
    T('Terminología', 'Fórmula del riesgo', 'Riesgo = Amenaza × Vulnerabilidad × Impacto. Si uno es 0, no hay riesgo. El 100 % seguro no existe.'),
    T('Terminología', 'Ejemplo de la casa', 'Ventana que no cierra = vulnerabilidad · ladrón = amenaza · que pueda entrar = riesgo · entra = ataque · lo que roba = impacto.'),
    T('Terminología', 'Tipos de impacto', 'Confidencialidad, integridad, disponibilidad, económico, reputacional, operativo, corporativo-normativo (RGPD) y acumulado.'),
    T('Gestión', 'Las 4 formas de tratar un riesgo', 'Mitigar (antivirus) · transferir (ciberseguro) · aceptar (asumirlo) · evitar (dejar la actividad).'),
    T('Gestión', 'Fases de la gestión de ataques', 'Detección (SIEM, IDS, IPS) → contención y respuesta → recuperación (BCP, DRP) → mejora continua.'),
    T('Gestión', 'SIEM, IDS e IPS', 'SIEM centraliza y analiza logs · IDS detecta intrusiones · IPS las detecta y bloquea.'),
    T('Gestión', 'BCP y DRP', 'BCP: seguir funcionando durante el incidente. DRP: recuperar los sistemas tras el desastre.'),
    T('Gestión', 'Ataque de día cero', 'Vulnerabilidad desconocida, sin parche. Defensa proactiva: comportamiento, actualizaciones automáticas, vigilancia.'),
    T('Gestión', 'Tiempo de reacción', 'De la detección a la respuesta. Lo mejoran la automatización de alertas, la formación y los planes definidos.'),
    T('Ataques', 'Según su naturaleza', 'Ingeniería social (phishing, smishing, vishing) · malware · DoS/DDoS · vulnerabilidades técnicas (exploits, SQL, XSS).'),
    T('Ataques', 'Phishing, smishing y vishing', 'Engaño por correo · por SMS · por llamada de voz.'),
    T('Ataques', 'Hacker, cracker, crasher, phreaker', 'Hacker: ético · cracker: integridad (romper) · crasher: disponibilidad (tirar) · phreaker: confidencialidad (silencioso).'),
    T('Ataques', 'Según el origen', 'Internos (personal, exempleados: potencialmente devastadores) · externos (curiosos, mercenarios).'),
    T('Ataques', 'Según la metodología', 'Directos (fuerza bruta, MitM) · indirectos (botnets) · combinados (phishing + malware).'),
    T('Contraseñas', 'Buenas prácticas', 'No a la vista ni compartidas · cambio mensual · ≥ 10 caracteres mixtos · sin secuencias ni repetir anteriores.'),
    T('Normativa', 'ENS', 'Esquema Nacional de Seguridad. RD 311/2022, de 3 de mayo. Obligatorio para el sector público y sus proveedores tecnológicos.'),
    T('Normativa', 'CLARA', 'Herramienta del CCN-CERT que audita si un Windows cumple el ENS. En clase, categoría ALTA.'),
    T('Unit42', 'Las 4 tendencias', 'La IA acelera los ataques · la identidad es la vía más fiable · cadena de suministro de software · actores estatales.'),
    T('Unit42', 'Cifras de velocidad', '72 min en 2025 frente a 285 min en 2024 · robos en menos de una hora: del 19 % al 22 %.'),
    T('Unit42', 'Cifras de identidad', '65 % de accesos iniciales por identidad · 99 % de identidades en la nube con permisos excesivos · casi 90 % de investigaciones.'),
    T('Unit42', 'Cifras de acceso inicial', 'Phishing 22 % y vulnerabilidades 22 % · en grandes empresas: vulnerabilidades 26 %, phishing 17 %.'),
    T('Unit42', 'Cifras de extorsión y copias', '78 % cifran datos · 41 % recuperó sus copias sin pagar · 26 % copias dañadas.'),
    T('Unit42', 'Otras cifras', '> 60 % dependencias transitivas · 87 % varias superficies · 48 % por el navegador · > 90 % fallos evitables.'),
    T('Unit42', 'Defensas recomendadas', 'Confianza cero (zero trust) · reforzar la IAM · SOC con respuesta automatizada.'),
  ];

  const TILDES = ['información', 'protección', 'autorización', 'autenticación', 'identificación', 'contraseña', 'política', 'auditoría', 'ingeniería', 'categoría', 'técnica', 'físico', 'lógico', 'electrónico', 'público', 'útil', 'días', 'también', 'además', 'según', 'través', 'más', 'código', 'análisis', 'número', 'crítico', 'tráfico', 'líneas', 'acción', 'práctica'];
  const SIN = ['vulnerabilidad', 'amenaza', 'disponibilidad', 'confidencialidad', 'integridad', 'riesgo', 'impacto', 'ataque', 'activo', 'cifrado', 'servidor', 'usuario', 'repudio', 'privilegio', 'red'];
  const quita = s => s.replace(/ñ/g, '\u0001').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\u0001/g, 'ñ');

  function lab(el, E) {
    el.innerHTML = ['pilares', 'atacantes', 'naturaleza', 'tratar', 'riesgo', 'fases', 'tildes', 'cifras'].map(k => `<section class="hoja lab" id="lab-${k}"></section>`).join('');
    const titulo = (id, t) => el.querySelector(id).insertAdjacentHTML('afterbegin', `<h2>${t}</h2>`);

    E.clasificador(el.querySelector('#lab-pilares'), {
      pregunta: '**¿Qué pilar se ve afectado (o protege la medida)?**',
      opciones: ['Confidencialidad', 'Integridad', 'Disponibilidad', 'No repudio'],
      items: [
        ['Un empleado lee las nóminas de sus compañeros sin permiso', 'Confidencialidad', 'Accede quien no debe.'],
        ['Un atacante cambia el IBAN de una factura antes de pagarla', 'Integridad', 'Los datos ya no son exactos.'],
        ['Un DDoS deja la tienda online sin servicio el Black Friday', 'Disponibilidad', ''],
        ['Un cliente niega haber hecho un pedido firmado con certificado digital', 'No repudio', 'La firma digital demuestra quién fue.'],
        ['Se cifra el portátil del director', 'Confidencialidad', 'Si lo roban, no pueden leer los datos.'],
        ['Se configura un RAID 1 en el servidor', 'Disponibilidad', 'Si un disco falla, el otro sigue.'],
        ['Se guardan logs de cada cambio en la base de datos', 'Integridad', 'Control de cambios y auditoría.'],
        ['Se contrata un SLA del 99,9 % con el proveedor', 'Disponibilidad', ''],
        ['Un ransomware cifra los archivos del servidor', 'Disponibilidad', 'No puedes usar tus datos (y si además los roba, también la confidencialidad).'],
        ['Se roba una base de datos de clientes y se publica', 'Confidencialidad', ''],
        ['Se exige identificación y autenticación para firmar un documento', 'No repudio', ''],
        ['Un balanceador de carga reparte las visitas entre tres servidores', 'Disponibilidad', ''],
      ],
    });
    titulo('#lab-pilares', 'Pilares de la ciberseguridad');

    E.clasificador(el.querySelector('#lab-atacantes'), {
      pregunta: '**¿Quién es?** Según el objetivo de quien ataca.',
      opciones: ['Hacker', 'Cracker', 'Crasher', 'Phreaker'],
      items: [
        ['Hace una auditoría de seguridad contratada para mejorar el sistema', 'Hacker', 'Hacking ético.'],
        ['Rompe la protección anticopia de un programa', 'Cracker', 'Ataca la integridad.'],
        ['Tira el servidor con una denegación de servicio', 'Crasher', 'Ataca la disponibilidad.'],
        ['Instala un keylogger para capturar contraseñas en silencio', 'Phreaker', 'Ataca la confidencialidad.'],
        ['Intercepta el tráfico de una wifi pública (sniffing, MitM)', 'Phreaker', ''],
        ['Destruye físicamente los discos de la empresa', 'Crasher', ''],
        ['Rompe la seguridad para modificar datos y hacer daño', 'Cracker', ''],
      ],
    });
    titulo('#lab-atacantes', 'Hacker, cracker, crasher o phreaker');

    E.clasificador(el.querySelector('#lab-naturaleza'), {
      pregunta: '**Clasifica el ataque según su naturaleza.**',
      opciones: ['Ingeniería social', 'Malware', 'DoS / DDoS', 'Vulnerabilidad técnica'],
      items: [
        ['Un SMS falso de Correos con un enlace', 'Ingeniería social', 'Smishing.'],
        ['Un correo que imita a tu banco y pide tu contraseña', 'Ingeniería social', 'Phishing.'],
        ['Una llamada de "soporte técnico" que pide que instales un programa', 'Ingeniería social', 'Vishing.'],
        ['Un ransomware que cifra los archivos', 'Malware', ''],
        ['Un troyano escondido en un juego pirata', 'Malware', ''],
        ['10.000 equipos infectados saturan una web', 'DoS / DDoS', 'Además es indirecto (botnet).'],
        ['Una inyección SQL en el formulario de login', 'Vulnerabilidad técnica', ''],
        ['Un XSS que inyecta JavaScript en los comentarios', 'Vulnerabilidad técnica', ''],
        ['Un exploit para un fallo del sistema operativo sin parchear', 'Vulnerabilidad técnica', ''],
      ],
    });
    titulo('#lab-naturaleza', 'Tipos de ataque');

    E.clasificador(el.querySelector('#lab-tratar'), {
      pregunta: '**¿Cómo se está tratando el riesgo?**',
      opciones: ['Mitigar', 'Transferir', 'Aceptar', 'Evitar'],
      items: [
        ['Se instala un antivirus en todos los equipos', 'Mitigar', 'Un control que reduce el riesgo.'],
        ['Se contrata un ciberseguro', 'Transferir', ''],
        ['Se decide no proteger un PC de pruebas sin datos', 'Aceptar', 'Es pequeño o caro de evitar.'],
        ['Se deja de guardar los datos de tarjetas en el servidor propio', 'Evitar', 'Se elimina la actividad.'],
        ['Se hacen copias de seguridad diarias', 'Mitigar', ''],
        ['Se externaliza el correo a un proveedor que asume la seguridad por contrato', 'Transferir', ''],
        ['Se cierra el servicio FTP que nadie usa', 'Evitar', ''],
      ],
    });
    titulo('#lab-tratar', 'Tratar el riesgo');

    // Calculadora de riesgo
    const lr = el.querySelector('#lab-riesgo');
    lr.innerHTML = `<h2>Calculadora de riesgo</h2><p><strong>Riesgo = Amenaza × Vulnerabilidad × Impacto.</strong> Valora cada factor de 0 a 5 y mira qué pasa si uno vale 0.</p>
      <div class="dos"><div class="ctrl">
        <label>Amenaza <input type="range" min="0" max="5" value="3" data-f="a"> <output data-o="a">3</output></label>
        <label>Vulnerabilidad <input type="range" min="0" max="5" value="4" data-f="v"> <output data-o="v">4</output></label>
        <label>Impacto <input type="range" min="0" max="5" value="5" data-f="i"> <output data-o="i">5</output></label>
        <label>Escenario <select id="esc"><option value="">Elige uno…</option>
          <option value="4,5,4">Fotos del móvil sin copia de seguridad</option>
          <option value="3,4,3">Portátil sin contraseña en clase</option>
          <option value="5,4,5">Servidor de clientes sin parches expuesto a Internet</option>
          <option value="4,0,5">Lo mismo, pero ya parcheado y sin fallos conocidos</option>
          <option value="1,2,1">PC de pruebas sin datos</option></select></label>
      </div><div><p style="font-size:30px;margin:0" id="r-num"></p><p id="r-txt"></p></div></div>`;
    const calc = () => {
      const v = k => +lr.querySelector(`[data-f="${k}"]`).value;
      ['a', 'v', 'i'].forEach(k => { lr.querySelector(`[data-o="${k}"]`).textContent = v(k); });
      const r = v('a') * v('v') * v('i');
      const nivel = r === 0 ? ['Sin riesgo', 'Un factor vale 0, así que el producto es 0. En la vida real nunca es 0: el sistema 100 % seguro no existe.'] : r <= 20 ? ['Bajo', 'Se puede aceptar o mitigar con poco.'] : r <= 60 ? ['Medio', 'Conviene mitigarlo: copias, contraseñas, parches.'] : ['Alto', 'Hay que actuar ya: mitigar, transferir o evitar.'];
      lr.querySelector('#r-num').innerHTML = `<strong>${r}</strong> / 125`;
      lr.querySelector('#r-txt').innerHTML = `<strong>${nivel[0]}</strong>. ${nivel[1]}`;
    };
    lr.addEventListener('input', e => { if (e.target.dataset.f) calc(); });
    lr.querySelector('#esc').addEventListener('change', e => {
      if (!e.target.value) return;
      e.target.value.split(',').forEach((n, k) => { lr.querySelector(`[data-f="${'avi'[k]}"]`).value = n; });
      calc();
    });
    calc();

    E.ordenar(el.querySelector('#lab-fases'), {
      pregunta: '**Ordena la gestión de un ataque.**',
      pasos: ['Detección con SIEM, IDS e IPS', 'Contención y respuesta con procedimientos documentados', 'Recuperación con el BCP y el DRP', 'Mejora continua: aprender del incidente'],
    });
    titulo('#lab-fases', 'Fases de la gestión de un ataque');

    // Tildes
    const lt = el.querySelector('#lab-tildes');
    lt.innerHTML = '<h2>Entrenador de tildes</h2><p>Cada tilde que falte en el examen resta 0,1. Escribe cada palabra bien: aquí sí cuentan las tildes. Algunas no llevan.</p><div></div>';
    const pintaTildes = () => {
      const lista = E.mezclar([...E.mezclar(TILDES).slice(0, 14), ...E.mezclar(SIN).slice(0, 4)]);
      E.rellena(lt.querySelector('div'), lista.map(p => `${quita(p).padEnd(18, ' ')} → [[${p}]]`).join('\n'), { titulo: 'A la izquierda, la palabra sin tildes. Pulsa Comprobar al terminar. Recarga la página para otra tanda.' });
    };
    pintaTildes();

    // Cifras Unit42
    const lu = el.querySelector('#lab-cifras');
    lu.innerHTML = '<h2>Cifras del informe Unit42</h2><div></div>';
    E.rellena(lu.querySelector('div'), `Tiempo hasta robar datos (25 % más rápidos): [[72]] min en 2025 frente a [[285]] min en 2024
Robos de datos en menos de una hora: del 19 % al [[22]] %
Accesos iniciales con técnicas de identidad: [[65]] %
Identidades en la nube con permisos excesivos: [[99]] %
Vector inicial: phishing [[22]] % y vulnerabilidades [[22]] %
En grandes empresas: vulnerabilidades [[26]] %, phishing [[17]] %
Extorsiones que cifran datos: [[78]] %
Víctimas que recuperaron sus copias sin pagar: [[41]] %
Casos en que dañaron las copias: [[26]] %
Vulnerabilidades en dependencias transitivas: más del [[60]] %
Intrusiones con varias superficies de ataque: [[87]] %
Intrusiones que pasaron por el navegador: [[48]] %
Brechas con fallos evitables: más del [[90]] %
Defensas: confianza [[cero]] (zero trust), reforzar la [[IAM]] y un [[SOC]]`, { titulo: 'Solo el número (sin %).' });
  }

  return { nombre: 'Ciberseguridad', test, tarjetas, lab };
})();
