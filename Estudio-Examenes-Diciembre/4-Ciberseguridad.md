# Ciberseguridad desde cero

[← Volver al plan](README.md)

## Qué entra y cómo es el examen

Material del campus (profesor: Gustavo):

- **Tema 0**: por qué hace falta la ciberseguridad (presentación de la asignatura).
- **Tema 1** (53 diapositivas): pilares de la ciberseguridad, terminología (activos, vulnerabilidad, amenaza, riesgo, ataque, impacto), ataque de día cero, tiempo de reacción, tipos de ataques, el ENS con la herramienta CLARA y la gestión de contraseñas.
- **Práctica 0**: el informe **Unit42** de respuesta a incidentes.
- **Práctica 1**: tratarte a ti mismo como una empresa (activos, vulnerabilidades, amenazas, riesgo e impacto).

Reglas que importan para el examen:

- **Prueba escrita: mínimo un 5** para hacer media con las prácticas.
- **Ortografía**: resta **0,1 por cada tilde** y **0,2 por cualquier otra falta**, hasta −1 punto. En un examen de definiciones eso es mucho: repasa la lista de palabras del apartado 10.
- Con un **20 % de faltas sin justificar** pierdes el examen de esa evaluación.

---

## Explicado desde cero

### 1. Los pilares de la ciberseguridad

La ciberseguridad protege la información de una organización. Se apoya en **cuatro pilares**; los tres primeros forman la **tríada CIA** (*Confidentiality, Integrity, Availability*).

| Pilar | Qué garantiza | Cómo se consigue |
|---|---|---|
| **Confidencialidad** | Que solo acceda a la información **quien tiene autorización**, según lo que **necesita conocer** para su trabajo | Gestión de **privilegios** y control de acceso físico (tarjetas, huella, armarios con llave) o lógico (login, permisos); **cifrado**. Los datos personales son los más sensibles (**RGPD**) |
| **Integridad** | Que los datos sean **exactos y fiables**: solo el personal autorizado puede **modificarlos** | **Monitorizar el tráfico** (detectar intrusiones), **auditorías**, control de cambios (**logs**), **copias de seguridad**, cifrado |
| **Disponibilidad** | Que la información y los recursos estén **accesibles cuando se necesitan** para quien está autorizado | **SLA** (acuerdos de nivel de servicio), **redundancia y alta disponibilidad (HA)**, **clústeres**, **RAID** de discos, **balanceo de carga**, copias de seguridad |
| **No repudio** | Que **nadie pueda negar** haber participado en una operación (irrenunciabilidad) | **Identificación** (decir quién eres) + **autenticación** (demostrarlo). Se materializa con **certificados electrónicos y firma digital** |

Ejemplos para no confundirlos:
- Alguien lee tus correos sin permiso → falla la **confidencialidad**.
- Alguien cambia la nota de un examen en la base de datos → falla la **integridad**.
- La web del banco se cae por un ataque DDoS → falla la **disponibilidad**.
- Firmas un contrato con certificado digital y luego dices que no fuiste tú → lo impide el **no repudio**.

### 2. Activos

Los **activos** son los **recursos TIC de la empresa** que se usan para gestionar la información y que **hay que proteger**. Hay cinco tipos:

| Tipo | Ejemplos |
|---|---|
| **De información** | Datos de las bases de datos, código fuente, registros de clientes, contratos, manuales |
| **De software** | Aplicaciones comerciales, sistemas operativos, programas a medida, herramientas de desarrollo |
| **Físicos** | Servidores, portátiles, ordenadores, móviles, dispositivos de red, almacenamiento, instalaciones |
| **Personal** | Directivos, proveedores, contratistas |
| **Servicios** | Nube, proveedores de Internet (ISP), suministro eléctrico, climatización |

**Directrices sobre activos** (qué debe hacer una empresa con ellos):
1. **Inventario** de lo tangible y lo intangible.
2. **Propietario** asignado a cada activo.
3. **Uso aceptable** (normas de uso).
4. **Clasificación** de la información según su **valor, criticidad y sensibilidad**.
5. **Etiquetado y manipulación** con procedimientos definidos.
6. **Devolución** de los activos (por ejemplo, cuando alguien deja la empresa).
7. **Gestión de los dispositivos de almacenamiento**: control, transporte y **eliminación segura**.

### 3. Vulnerabilidad y amenaza

- **Vulnerabilidad**: cualquier **fallo, error o debilidad** en el **diseño, la implementación, la configuración o la gestión** de un sistema que un atacante puede aprovechar. Pone en peligro la confidencialidad, la integridad o la disponibilidad.
  - **CVE** (*Common Vulnerabilities and Exposures*): catálogo público de vulnerabilidades que mantiene **MITRE**. Cada una tiene un código **CVE-AAAA-NNNNN** (año y número).
  - **CCE** (*Common Configuration Enumeration*): catálogo de fallos **de configuración**.
- **Amenaza**: cualquier **circunstancia, evento o acción** que puede **causar daño** a los sistemas **aprovechando una vulnerabilidad**.
  - Por su causa: **intencionadas** (un atacante), **accidentales** (un empleado borra algo sin querer) o **físico-ambientales** (incendio, inundación).
  - Por su origen: **externas** o **internas**. Las internas suelen ser **más peligrosas**, porque quien ataca ya tiene acceso y conoce el sistema.
  - La **ISO 27001** recomienda la **defensa en profundidad**: varias capas de protección, **mínimo privilegio** (cada uno con los permisos justos), acciones supervisadas y acuerdos de confidencialidad.

**Para no liarte**: la **vulnerabilidad** es el punto débil (una ventana que no cierra); la **amenaza** es lo que puede aprovecharlo (un ladrón que pasa por la calle).

### 4. Riesgo, ataque e impacto

- **Riesgo**: la **probabilidad** de que una amenaza se materialice aprovechando una vulnerabilidad. Según la **ISO/IEC 27001**, el riesgo es el **eje central** de toda la estrategia de seguridad.
- **Ataque**: un riesgo con probabilidad del **100 %**, es decir, un **riesgo materializado**. Todo ataque es un **incidente de seguridad**.
- **Impacto**: la **consecuencia, el coste o el daño** que sufre la organización cuando el incidente ocurre (impacto alto, bajo…).
- **Fórmula clave**: **Riesgo = Amenaza × Vulnerabilidad × Impacto**. Si cualquiera de los tres es cero, no hay riesgo.
- **El sistema 100 % seguro no existe.**

Siguiendo el ejemplo de la casa: la ventana que no cierra es la **vulnerabilidad**; el ladrón, la **amenaza**; la posibilidad de que entre, el **riesgo**; que entre de verdad, el **ataque**; lo que te roba y el susto, el **impacto**.

**Tipos de impacto**:

| Impacto | Qué ocurre |
|---|---|
| En la **confidencialidad** | Acceso no autorizado a datos: filtraciones, robo de información |
| En la **integridad** | Datos alterados o manipulados |
| En la **disponibilidad** | Servicios caídos, por ejemplo por un DDoS |
| **Económico** | Costes de recuperación, demandas, multas |
| **Reputacional** | Pérdida de confianza de clientes y socios |
| **Operativo** | Recursos técnicos y humanos gastados en gestionar el incidente |
| **Corporativo-normativo** | Sanciones legales por incumplir normas como el **RGPD** (GDPR) |
| **Acumulado** | Efecto en cadena (un malware que se propaga) |

### 5. Gestionar riesgos y ataques

**Gestión de riesgos**: primero se **evalúan** (identificarlos, medir su probabilidad y estimar su impacto) y después se **tratan** de una de estas **cuatro formas**:

| Tratamiento | Qué es | Ejemplo |
|---|---|---|
| **Mitigar** | Poner controles que lo reduzcan | Instalar un antivirus, hacer copias de seguridad |
| **Transferir** | Pasárselo a otro | Contratar un ciberseguro |
| **Aceptar** | Asumirlo conscientemente (es pequeño o caro de evitar) | Aceptar que un PC de pruebas sin datos pueda fallar |
| **Evitar** | Eliminar la actividad que lo provoca | Dejar de guardar datos de tarjetas en tu servidor |

**Gestión de ataques** (las defensas a veces fallan; hay que estar preparado):
1. **Herramientas de detección**: **SIEM** (centraliza y analiza los registros), **IDS** (detecta intrusiones), **IPS** (las detecta **y las bloquea**).
2. **Contención y respuesta** con procedimientos documentados.
3. **Recuperación** con el **BCP** (plan de continuidad del negocio: seguir funcionando) y el **DRP** (plan de recuperación ante desastres: volver a la normalidad).
4. **Mejora continua**: aprender del incidente.

**Ataque de día cero (zero-day)**: aprovecha una vulnerabilidad **desconocida para el fabricante y para los usuarios**, así que **no tiene parche**. Su riesgo es alto porque se salta las defensas tradicionales. Se combate con seguridad **proactiva**: detección basada en el **comportamiento**, actualizaciones automáticas y vigilancia constante.

**Tiempo de reacción**: el tiempo entre que se **detecta** una amenaza y se ponen en marcha las medidas de **respuesta y mitigación**. Cuanto más corto, mejor se contiene el daño. Es un indicador de la **madurez** de la seguridad. Lo mejoran la **automatización de alertas**, la **formación continua** y tener **planes definidos** de antemano.

### 6. Tipos de ataques

**Según su naturaleza**:
- **Ingeniería social**: **manipular a las personas** para que revelen información o hagan algo peligroso, sin técnica avanzada. **Phishing** (por correo), **smishing** (por SMS), **vishing** (por llamada de voz).
- **Malware**: software malicioso hecho para dañar, interrumpir o entrar sin permiso: virus, gusanos, troyanos, **ransomware** (cifra tus datos y pide rescate), spyware, adware.
- **DoS / DDoS**: saturar un servicio con muchísimo **tráfico o peticiones** hasta tirarlo (DDoS = desde muchos equipos a la vez).
- **Vulnerabilidades técnicas**: aprovechar fallos del software, el hardware o la configuración: **exploits**, **inyección SQL**, **XSS**, fallos del sistema operativo.

**Según el objetivo de quien ataca**:

| Quién | Qué ataca | Objetivo | Ejemplos |
|---|---|---|---|
| **Hacker** | — | **Saltarse** la seguridad para acceder; **hacking ético**, ayuda a mejorar los sistemas | Auditorías de seguridad |
| **Cracker** ("hacker malo") | **Integridad** | **Romper** la seguridad para hacer daño | Romper protecciones de software o de copia |
| **Crasher** | **Disponibilidad** | Que los sistemas **dejen de funcionar** | Destrucción física, denegación de servicio |
| **Phreaker** | **Confidencialidad** | Usar ilegalmente servicios privados; ataques **silenciosos** | Keylogger, spoofing, sniffing, MitM |

**Según el origen**:
- **Internos**: desde dentro de la organización (personal, exempleados, colaboradores). **Potencialmente devastadores**.
- **Externos**: desde fuera (curiosos, mercenarios). Buscan usar servicios sin autorización, conseguir acceso para lanzar después un ataque interno u obtener información privilegiada.

**Según la metodología**:
- **Directos**: el atacante interactúa directamente con el objetivo (fuerza bruta, explotar una vulnerabilidad, MitM).
- **Indirectos**: usa **intermediarios** o equipos infectados (**botnets**).
- **Combinados**: mezcla técnicas (un phishing que descarga malware; un ransomware que usa ingeniería social).

### 7. Gestión de contraseñas

Es clave para la **identificación** y la **autenticación**. Buenas prácticas del tema:

- **Almacenamiento**: no se guardan a la vista ni se dan a terceros.
- **Cambio**: al menos **una vez al mes**.
- **Formato**: **10 caracteres como mínimo**, con **mayúsculas, minúsculas, números y símbolos**.
- **Secuencia**: no repetir contraseñas anteriores ni usar secuencias lógicas (fechas, teléfonos).
- Una contraseña larga y compleja **no sirve** si apareció en una **filtración**, si usa **palabras de diccionario** o si la **reutilizas** en varias webs: se rompe enseguida.

### 8. ENS y CLARA

- **ENS (Esquema Nacional de Seguridad)**: regulado por el **Real Decreto 311/2022, de 3 de mayo**. Fija las condiciones de seguridad para confiar en los medios electrónicos.
- **Obligatorio** para el **sector público** (Administración General del Estado, comunidades autónomas, entidades locales) y para las **empresas privadas que les prestan servicios** tecnológicos (la cadena de suministro).
- **CLARA**: herramienta del **CCN-CERT** que **audita** si un equipo Windows cumple las medidas técnicas del ENS. En clase se ejecutó con la categoría **ALTA** (la que usa por defecto).

### 9. Informe Unit42 2026 (Práctica 0)

**Las 4 tendencias**:
1. **La IA multiplica la fuerza de los atacantes**: acelera todo el ciclo del ataque.
2. **La identidad es la vía de ataque más fiable**: estuvo en casi el **90 %** de las investigaciones.
3. **La cadena de suministro de software**: abuso de integraciones SaaS, herramientas de proveedores y dependencias.
4. **Actores estatales**: sigilo y persistencia (empleos falsos, identidades sintéticas, ataques a la virtualización).

**Cifras clave** (apréndetelas como pares):

| Dato | Cifra |
|---|---|
| Tiempo hasta robar datos en el 25 % de ataques más rápidos | **72 min en 2025** frente a **285 min en 2024** (casi 4 veces más rápido) |
| Robos de datos en menos de una hora | del **19 %** al **22 %** |
| Accesos iniciales con técnicas de identidad | **65 %** |
| Identidades en la nube con permisos excesivos | **99 %** (de más de 680.000 analizadas) |
| Vector de acceso inicial más frecuente | **Phishing 22 %** y **vulnerabilidades 22 %** (empate) |
| En grandes empresas | vulnerabilidades **26 %**, phishing **17 %** |
| Extorsiones que cifran datos | **78 %** (antes, 90 % o más): el cifrado ya es opcional; lo que importa es **robar y extorsionar** |
| Víctimas que recuperaron sus copias sin pagar | **41 %** |
| Casos en que los atacantes dañaron las copias | **26 %** |
| Vulnerabilidades en dependencias transitivas (indirectas) | **más del 60 %** |
| Intrusiones con varias superficies de ataque | **87 %** |
| Intrusiones que pasaron por el navegador | **48 %** |
| Brechas con fallos evitables | **más del 90 %** |

**Defensas recomendadas**: **confianza cero** (*zero trust*: no fiarse de nada por defecto), reforzar la **IAM** (gestión de identidades y accesos) y un **SOC** (centro de operaciones de seguridad) con respuesta automatizada.

### 10. Ortografía: palabras que vas a escribir

Escríbelas bien (cada tilde que falte, −0,1):

**información · protección · autorización · autenticación · identificación · vulnerabilidad · amenaza · disponibilidad · confidencialidad · integridad · contraseña · política · auditoría · ingeniería · categoría · técnica · físico · lógico · electrónico · público · útil · días · están · también · además · según · través · está · más · cómo / como · qué / que**

Recuerda: **"más"** con tilde es cantidad (*más seguro*); **"mas"** sin tilde es "pero" (casi no se usa). **"Qué", "cómo", "cuándo"** llevan tilde solo en preguntas y exclamaciones.

---

## Chuleta (repaso del último día)

- **Pilares**: confidencialidad (solo autorizados, cifrado) · integridad (datos exactos, logs, auditorías) · disponibilidad (accesible: SLA, HA, RAID, clúster, balanceo) · **no repudio** (nadie puede negar: identificación + autenticación, firma digital)
- **Activo** = recurso TIC a proteger: información, software, físicos, personal, servicios
- **Vulnerabilidad** = debilidad (diseño, implementación, configuración, gestión). CVE (MITRE, CVE-AAAA-NNNNN) · CCE (configuración)
- **Amenaza** = lo que puede causar daño aprovechando una vulnerabilidad. Intencionada, accidental, físico-ambiental · externa / interna (más peligrosa)
- **Riesgo** = probabilidad · **Ataque** = riesgo al 100 % · **Impacto** = consecuencia
- **Riesgo = Amenaza × Vulnerabilidad × Impacto** · el 100 % seguro no existe
- Tratar el riesgo: **mitigar, transferir, aceptar, evitar**
- Ataques: SIEM/IDS/IPS → contención → recuperación (BCP, DRP) → mejora
- Día cero: sin parche; defensa proactiva por comportamiento
- Naturaleza: ingeniería social, malware, DoS/DDoS, vulnerabilidades técnicas
- Objetivo: hacker (ético) · cracker (integridad) · crasher (disponibilidad) · phreaker (confidencialidad)
- Origen: interno / externo · Metodología: directo / indirecto (botnets) / combinado
- Contraseñas: ≥ 10 caracteres mixtos, cambio mensual, sin secuencias, no reutilizar
- ENS = RD 311/2022, obligatorio en el sector público y sus proveedores · CLARA = auditoría ENS del CCN-CERT
- Unit42: 72/285 min · 65 % identidad · 99 % permisos excesivos · 22/22 phishing y vulnerabilidades · 78 % cifrado · 41 % / 26 % copias · >60 % transitivas

---

## Ejercicios en papel

Responde **con frases completas y sin faltas**, como en el examen.

1. Define los cuatro pilares de la ciberseguridad y pon un ejemplo de un ataque contra cada uno de los tres primeros.
2. ¿Qué es el no repudio y qué mecanismos lo hacen posible?
3. Enumera los cinco tipos de activos con dos ejemplos de cada uno para un instituto.
4. Enumera al menos cinco directrices sobre la gestión de activos.
5. Define vulnerabilidad y amenaza, y explica la diferencia con un ejemplo de la vida real.
6. ¿Qué son CVE y CCE? ¿Quién mantiene el catálogo CVE y qué formato tiene su código?
7. ¿Por qué se dice que las amenazas internas suelen ser más peligrosas que las externas?
8. Define riesgo, ataque e impacto. Escribe la fórmula del riesgo y explica qué pasa si la vulnerabilidad es cero.
9. Una empresa guarda los datos de sus clientes en un servidor sin copias de seguridad. Propón un ejemplo de cada una de las cuatro formas de tratar ese riesgo.
10. Explica las fases de la gestión de un ataque y qué son el BCP y el DRP.
11. ¿Qué es un ataque de día cero y por qué es tan peligroso? ¿Cómo se defiende una empresa?
12. ¿Qué es el tiempo de reacción y qué factores lo mejoran?
13. Clasifica estos ataques según su naturaleza: (a) un SMS falso de Correos; (b) un ransomware; (c) una inyección SQL en un formulario; (d) 10.000 equipos infectados saturando una web.
14. Diferencia entre hacker, cracker, crasher y phreaker, indicando qué pilar ataca cada uno.
15. Escribe cuatro buenas prácticas sobre contraseñas. ¿Por qué una contraseña larga puede no ser segura?
16. ¿Qué es el ENS, qué ley lo regula y a quién obliga? ¿Para qué sirve CLARA?
17. Resume las cuatro tendencias del informe Unit42 y explica qué significa "la identidad es el nuevo perímetro" con dos cifras del informe.
18. **Práctica 1 en papel**: tú eres una empresa. Elige tres activos tuyos (uno de información, uno físico y un servicio) y para cada uno escribe una vulnerabilidad, una amenaza, el nivel de riesgo y el impacto.

---

## Soluciones

1. **Confidencialidad**: solo accede a la información quien tiene autorización y necesita conocerla (ataque: robo de una base de datos de clientes). **Integridad**: los datos son exactos y solo los modifica quien está autorizado (ataque: alguien cambia el importe de una transferencia). **Disponibilidad**: la información está accesible cuando hace falta (ataque: un DDoS que tira la web). **No repudio**: nadie puede negar haber participado en una operación.
2. Es la irrenunciabilidad: ninguna de las partes puede negar su participación. Se apoya en la **identificación** (decir quién eres) y la **autenticación** (verificar que eres quien dices ser), y se materializa con **certificados electrónicos y firma digital**.
3. **Información**: expedientes de alumnos, notas. **Software**: la plataforma Moodle, el sistema operativo de los equipos. **Físicos**: servidores, ordenadores del aula. **Personal**: profesores, el proveedor de mantenimiento. **Servicios**: conexión a Internet, suministro eléctrico.
4. Inventario de activos; propietario de cada activo; uso aceptable; clasificación según valor, criticidad y sensibilidad; etiquetado y manipulación; devolución de activos; gestión y eliminación segura de los soportes de almacenamiento.
5. **Vulnerabilidad**: fallo o debilidad del sistema que se puede aprovechar. **Amenaza**: circunstancia o acción que puede causar daño aprovechando una vulnerabilidad. Ejemplo: una puerta sin cerradura (vulnerabilidad) y un ladrón (amenaza).
6. **CVE**: catálogo público de vulnerabilidades conocidas, mantenido por **MITRE**, con códigos **CVE-AAAA-NNNNN** (por ejemplo, CVE-2026-12345). **CCE**: catálogo de fallos de configuración.
7. Porque quien ataca desde dentro **ya tiene acceso** al sistema y **lo conoce**, así que se salta muchas defensas.
8. **Riesgo**: probabilidad de que una amenaza se materialice aprovechando una vulnerabilidad. **Ataque**: riesgo materializado (probabilidad del 100 %), es un incidente de seguridad. **Impacto**: consecuencia o daño que sufre la organización. **Riesgo = Amenaza × Vulnerabilidad × Impacto**: si la vulnerabilidad es cero, el riesgo es cero (aunque en la práctica ningún sistema es 100 % seguro).
9. **Mitigar**: hacer copias de seguridad diarias y cifrar el disco. **Transferir**: contratar un ciberseguro o un servicio en la nube con copias. **Aceptar**: asumir el riesgo de forma consciente si los datos fueran poco importantes. **Evitar**: dejar de guardar esos datos en el servidor propio.
10. **Detección** con herramientas (SIEM, IDS, IPS) → **contención y respuesta** con procedimientos documentados → **recuperación** → **mejora continua**. **BCP**: plan de continuidad del negocio (seguir funcionando durante el incidente). **DRP**: plan de recuperación ante desastres (restaurar los sistemas).
11. Ataque que aprovecha una vulnerabilidad desconocida para el fabricante y los usuarios, por lo que no tiene parche. Es peligroso porque esquiva las defensas tradicionales y causa mucho daño en poco tiempo. Defensa proactiva: detección basada en el comportamiento, actualizaciones automáticas y vigilancia constante.
12. Es el intervalo entre la detección de una amenaza y la puesta en marcha de la respuesta. Lo mejoran la automatización de las alertas, la formación continua del personal y tener planes y procedimientos definidos de antemano.
13. (a) Ingeniería social (smishing). (b) Malware. (c) Vulnerabilidad técnica. (d) DDoS (y metodología indirecta, con una botnet).
14. **Hacker**: se salta la seguridad para acceder, de forma ética, para mejorar los sistemas. **Cracker**: rompe la seguridad para hacer daño (integridad). **Crasher**: hace que los sistemas dejen de funcionar (disponibilidad). **Phreaker**: usa ilegalmente servicios privados de forma silenciosa, con keyloggers o sniffing (confidencialidad).
15. No guardarlas a la vista ni compartirlas; cambiarlas al menos una vez al mes; 10 caracteres como mínimo con mayúsculas, minúsculas, números y símbolos; no usar secuencias lógicas ni repetir contraseñas anteriores. Una contraseña larga no es segura si ya apareció en una filtración, si contiene palabras del diccionario o si se reutiliza en varias webs.
16. El **Esquema Nacional de Seguridad** fija las condiciones de seguridad de los medios electrónicos. Lo regula el **Real Decreto 311/2022, de 3 de mayo**. Obliga al **sector público** y a las **empresas privadas que le prestan servicios** tecnológicos. **CLARA**, del CCN-CERT, audita si un equipo Windows cumple las medidas técnicas del ENS.
17. La IA acelera los ataques; la identidad es la vía de ataque más fiable; la cadena de suministro de software (SaaS, proveedores, dependencias); los actores estatales con sigilo y persistencia. "La identidad es el nuevo perímetro" significa que, con la nube y el trabajo en remoto, ya no basta con proteger la red: los atacantes entran con credenciales. Cifras: el **65 %** de los accesos iniciales usó técnicas de identidad y el **99 %** de las identidades en la nube tenía permisos excesivos.
18. Ejemplo. **Información: las fotos del móvil**. Vulnerabilidad: sin copia de seguridad. Amenaza: que se rompa o te lo roben. Riesgo: medio. Impacto: pérdida de recuerdos (emocional) e incluso de documentos. **Físico: el portátil**. Vulnerabilidad: sin contraseña de inicio. Amenaza: que alguien lo use en clase cuando te levantas. Riesgo: bajo en casa, alto en lugares públicos. Impacto: acceso a tus cuentas (confidencialidad). **Servicio: la conexión wifi de casa**. Vulnerabilidad: la contraseña que trae el router por defecto. Amenaza: un vecino que entra en tu red. Riesgo: medio. Impacto: lentitud (disponibilidad) y espionaje del tráfico (confidencialidad).
