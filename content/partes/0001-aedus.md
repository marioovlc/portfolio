---
numero: "2026-0001"
titulo: Aedus
tipo: "Gestor de incidencias con IA · escritorio + web"
estado: resuelto
destacado: false
slug: aedus
capturas:
  - { src: img/aedus-dashboard.jpg, alt: "Panel de Aedus con incidencias, pendientes y logros", pie: "El panel de la versión web, en modo demo." }
  - { src: img/aedus-login.jpg, alt: "Pantalla de acceso de Aedus", pie: "Acceso, con modo demo para probarlo sin cuenta." }
linea: "Gestor de incidencias con IA, hecho dos veces: escritorio y web"
stack_corto: "Java 21 · JavaFX · Flutter · Groq"
resumen:
  que_es: "Gestor de incidencias con clasificación por IA, chat en tiempo real y gamificación."
  mi_papel: "Diseño y desarrollo en solitario, dos veces: app de escritorio en Java y plataforma Flutter para web y móvil."
  stack: "Java 21 · JavaFX · HikariCP · Flutter · Dart · PostgreSQL · Groq"
  resultado: "Dos clientes completos con la misma funcionalidad. Repos públicos y demo web."
apertura: 2026-01-21          # primer repo, AedusApp
cierre: 2026-07-20            # último cambio en AedusWeb
cliente: "Proyecto del ciclo DAM [REVISAR: ¿fue el proyecto final?]"
rol: "Diseño y desarrollo en solitario"
enlaces:
  - { texto: Demo web, url: "https://aedus-web.vercel.app" }   # [REVISAR] ¿se mantiene o pasa a vídeo?
  - { texto: Repo escritorio, url: "https://github.com/marioovlc/AedusApp" }
  - { texto: Repo web, url: "https://github.com/marioovlc/AedusWeb" }
material:
  - { pieza: "Java 21 + JavaFX + AtlantaFX", para: "el cliente de escritorio" }
  - { pieza: "HikariCP", para: "el pool de conexiones a PostgreSQL" }
  - { pieza: "Spring Security Crypto", para: "guardar las contraseñas con hash" }
  - { pieza: "Flutter + Provider", para: "el cliente web, Android, iOS, Windows, Linux y macOS" }
  - { pieza: "Groq · LLaMA 3.3 70B", para: "clasificar cada incidencia al crearla" }
  - { pieza: "PostgreSQL", para: "incidencias, usuarios, mensajes y puntos" }
---

## Problema

En un equipo, las incidencias, el chat y los avisos viven en herramientas distintas que no se hablan. Nadie sabe bien qué está abierto ni quién se encarga.

## Solución

Un único sitio donde la incidencia entra, se clasifica sola, se comenta en un chat en tiempo real y queda guardada con su estado. Con un panel de métricas para ver el conjunto y puntos y logros para que el equipo lo use.

## Mi trabajo

Lo construí dos veces. Primero, una aplicación de escritorio en Java 21 con JavaFX, empaquetada como un único JAR. Después, la misma funcionalidad en Flutter, para web y móvil, desplegada en Vercel, con clasificación por IA, chat, tickets con adjuntos y gamificación.

## Arquitectura

```
Antes (como está publicado)
  JavaFX  ──┐
            ├──→ PostgreSQL
  Flutter ──┘──→ Groq

Lo correcto
  JavaFX  ──┐
            ├──→ API ──→ PostgreSQL
  Flutter ──┘       └──→ Groq
```

## Un producto, dos implementaciones

| | Escritorio | Web y móvil |
|---|---|---|
| Lenguaje | Java 21 | Dart |
| Interfaz | JavaFX + AtlantaFX | Flutter |
| Estado | [REVISAR] | Provider |
| Datos | HikariCP → PostgreSQL | paquete `postgres` → PostgreSQL |
| Se distribuye como | JAR único (Maven Shade) | web en Vercel + binarios por plataforma |
| IA | [REVISAR: ¿también Groq?] | Groq · LLaMA 3.3 70B |

<!-- Añade 2 o 3 frases: qué fue más fácil en cada stack y qué harías distinto. Es lo que más interesa a quien lee. -->

<!-- [PENDIENTE] La misma pantalla (lista de incidencias) en escritorio, web y móvil, una al lado de otra. -->

## Qué haría distinto

Los dos clientes se conectaban directamente a la base de datos, y en la versión web las credenciales viajaban con la aplicación: un cliente web no puede guardar secretos. Esas claves ya no existen. La forma correcta es la que usé después en JobsGold: solo la API toca la base de datos.

