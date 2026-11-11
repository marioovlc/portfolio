---
numero: "2026-0003"
titulo: JobsGold
tipo: "Portal de empleo"
estado: en-servicio          # en-servicio | resuelto | en-curso | archivado
destacado: true
slug: jobsgold
cifras:
  - { valor: "111", es: "decisiones técnicas documentadas", en: "documented technical decisions" }
  - { valor: "30", es: "módulos en la API, de candidaturas a moderación", en: "API modules, from applications to moderation" }
  - { valor: "23·10", es: "de 2026, el día que salió en abierto", en: "2026, the day it went public" }
capturas:
  - { src: img/jobsgold-ofertas.jpg, alt: "Lista de ofertas de JobsGold, cada una con su salario a la vista", pie: "Las ofertas: todas con salario y empresa verificada." }
  - { src: img/jobsgold-portada.jpg, alt: "Portada de JobsGold con el buscador", pie: "La portada, con el buscador." }
  - { src: img/jobsgold-que-es.jpg, alt: "Página Qué es JobsGold", pie: "«Qué es JobsGold», escrita para personas y para buscadores." }
linea: "Portal de empleo · proyecto actual · Grupo Intertorrent"
stack_corto: "Next.js · NestJS · PostgreSQL · Docker"
resumen:
  que_es: "Portal de empleo con el salario siempre visible, empresas verificadas y el estado de cada candidatura a la vista."
  mi_papel: "Todo el desarrollo, en solitario: producto, API, web, base de datos, despliegue y seguridad."
  stack: "TypeScript · Next.js 16 · NestJS · Prisma · PostgreSQL 18 · Docker · AWS Lightsail"
  resultado: "En producción desde el 23/10/2026. 111 decisiones técnicas documentadas."
apertura: 2026-10-15          # primer commit [REVISAR: ¿empezó antes el diseño?]
en_produccion: 2026-10-23
cliente: "Grupo Intertorrent S.L."
rol: "Diseño, desarrollo y despliegue en solitario"
enlaces:
  - { texto: jobsgold.com, url: "https://jobsgold.com" }
  - { texto: Qué es JobsGold, url: "https://jobsgold.com/que-es-jobsgold" }
material:
  - { pieza: "Next.js 16", para: "la web: lo que ve quien busca trabajo y las empresas" }
  - { pieza: "NestJS + Prisma", para: "la API, la única que toca la base de datos" }
  - { pieza: "PostgreSQL 18", para: "datos, con migraciones y catálogos reales (INE, sectores)" }
  - { pieza: "Docker Compose + Caddy", para: "una máquina en AWS Lightsail con HTTPS automático" }
  - { pieza: "GitHub Actions + GHCR", para: "compilar las imágenes y desplegar por versión" }
  - { pieza: "Groq", para: "leer CV difíciles y resumir perfiles, solo cuando hace falta" }
  - { pieza: "rrweb", para: "ver cómo se usa la web sin mandar datos a terceros" }
---

<!-- Borrador. Las cifras salen del repositorio a 11/11/2026. -->

## Problema

Buscar el primer trabajo tiene tres problemas que se repiten: ofertas sin salario («a convenir»), candidaturas que nadie contesta y ofertas falsas que van a por la gente joven.

## Solución

Un portal de empleo con tres reglas que no se pueden saltar. Ninguna oferta sin salario. El estado de cada candidatura, siempre visible: enviada, vista, en proceso. Y solo empresas verificadas por su CIF o NIF. Pensado para el móvil, porque es donde se busca trabajo.

## Mi trabajo

Lo he construido entero: producto, base de datos, API, web, despliegue y seguridad. Unos 30 módulos en la API: candidaturas, mensajes con notas de audio, moderación, alertas de empleo, centros educativos, planes, pedidos y un panel de administración aparte. En producción desde el 23 de octubre de 2026, antes de lo previsto y sin beta cerrada.

## Arquitectura

<div class="sch-wrap">
<svg class="sch" viewBox="0 0 830 300" role="img" aria-label="Esquema: el navegador llega a Caddy, que pasa a la web en Next.js, que llama a la API en NestJS, la única que habla con PostgreSQL. La API usa un bucket de archivos y Groq de reserva. El panel solo entra con certificado de dispositivo.">
<rect class="zone" x="150" y="86" width="616" height="102"/>
<text class="t-lbl" x="160" y="102">Servidor en AWS Lightsail, con Docker Compose</text>
<rect class="box" x="14" y="114" width="112" height="50"/><text x="30" y="143">Navegador</text>
<rect class="box" x="170" y="114" width="112" height="50"/><text x="184" y="136">Caddy</text><text class="t-lbl" x="184" y="152">HTTPS</text>
<rect class="box" x="322" y="114" width="118" height="50"/><text x="336" y="136">Web</text><text class="t-lbl" x="336" y="152">Next.js 16</text>
<rect class="box" x="480" y="114" width="118" height="50"/><text x="494" y="136">API</text><text class="t-lbl" x="494" y="152">NestJS · Prisma</text>
<path class="box" d="M644 116 V160 A52 9 0 0 0 748 160 V116"/><ellipse cx="696" cy="116" rx="52" ry="9" class="box"/><text x="652" y="146">PostgreSQL</text>
<rect class="ext" x="480" y="18" width="118" height="44"/><text class="t-ext" x="494" y="38">Groq</text><text class="t-lbl" x="494" y="53">solo de reserva</text>
<rect class="ext" x="480" y="236" width="118" height="44"/><text class="t-ext" x="494" y="256">Archivos</text><text class="t-lbl" x="494" y="271">bucket S3 aparte</text>
<rect class="box" x="170" y="236" width="134" height="44"/><text x="184" y="256">Panel admin</text><text class="t-lbl" x="184" y="271">con certificado</text>
<path class="wire" d="M126 139 H170 M282 139 H322 M440 139 H480 M598 139 H644 M539 114 V62 M539 164 V236 M226 236 V164"/>
<g class="dot"><circle cx="126" cy="139" r="3.5"/><circle cx="170" cy="139" r="3.5"/><circle cx="282" cy="139" r="3.5"/><circle cx="322" cy="139" r="3.5"/><circle cx="440" cy="139" r="3.5"/><circle cx="480" cy="139" r="3.5"/><circle cx="598" cy="139" r="3.5"/><circle cx="644" cy="139" r="3.5"/><circle cx="539" cy="114" r="3.5"/><circle cx="539" cy="164" r="3.5"/><circle cx="226" cy="164" r="3.5"/></g>
<text class="t-lbl" x="620" y="210">Solo la API toca la base de datos</text>
<text class="t-lbl" x="620" y="224">Solo Caddy publica puertos</text>
</svg>
</div>

Solo Caddy publica puertos. La base de datos no se ve desde fuera, y cada contenedor recibe solo sus variables: la web no conoce ni la base de datos ni las claves de almacenamiento.

## Decisiones

Cada decisión técnica tiene su página con el contexto, lo que se decidió, lo que se descartó y por qué. Estas cinco son las que mejor explican cómo trabajo:

**0008 · Leer el CV: reglas primero, IA de reserva.**
Al subir el CV, el perfil se rellena solo. Nombre, teléfono, municipio, idiomas y habilidades se leen siempre con reglas en el servidor. La IA entra solo cuando el CV tiene un formato que las reglas no entienden, y recibe el texto sin nombre, email ni teléfono. La mayoría de CV se leen gratis, al instante y sin salir del servidor. *Descartado:* mandarlo todo a la IA, más simple pero más caro y peor para la privacidad.

**0016 · Un resumen con IA que describe, no valora.**
La empresa ve una frase de unas 20 palabras sobre cada perfil. La IA tiene prohibido decir si alguien encaja o recomendarlo, porque el Reglamento europeo de IA trata eso como alto riesgo. Al modelo nunca le llegan el nombre, la edad ni la foto, y el resumen va marcado como «hecho con IA».

**0050 · Una máquina, todo en Docker.**
Lo mantiene una sola persona, así que elegí una máquina de precio fijo en AWS Lightsail en lugar de cinco proveedores distintos. Las imágenes se compilan en GitHub Actions porque compilar en la máquina se comería su CPU. Cada versión se puede desplegar y deshacer con un comando.

**0093 · Panel de administración zero-trust, sin Cloudflare.**
Cinco roles comprobados en la API en cada ruta. Una ruta nueva queda cerrada hasta que se decide quién la usa. El panel solo responde a dispositivos con un certificado firmado por una autoridad propia: sin él, la conexión se cierra como si no existiera nada. Cada entrada y cada consulta de datos delicados queda registrada.

**0111 · Ver cómo se usa la web sin terceros.**
Grabación de sesiones con rrweb en nuestro servidor, solo para quien acepta las cookies de análisis. No se guarda quién es: lo que se escribe sale oculto y cada grabación se borra a los 30 días. *Descartados:* Microsoft Clarity, Hotjar y PostHog.

<!-- [PENDIENTE] Portada · ficha de oferta con salario · estado de una candidatura · panel de empresa por etapas. Escritorio y móvil. -->

## Pendiente y mejorable

- **La CSP lleva `'unsafe-inline'`.** Next.js prepara la parte fija de cada página al compilar, y una CSP con *nonce* obligaría a generar todas las páginas en cada visita. Elegí rendimiento y lo compensé con el resto de cabeceras, pero no es la configuración ideal.
- **Groq sigue siendo provisional.** Falta cerrar el contrato de encargado del tratamiento y valorar un proveedor con los datos en la UE. El código permite cambiarlo sin reescribir nada.
- **Lancé antes de lo previsto.** Parte de lo planeado para antes del lanzamiento se terminó ya en producción. [REVISAR: ¿quieres contarlo así?]

