---
numero: "2026-0004"
titulo: ZonaCódigo
tipo: "Bot de Discord · comunidad de desarrolladores"
estado: en-servicio
destacado: false
slug: zonacodigo
linea: "El bot que mantiene en orden una comunidad de gente que programa"
stack_corto: "Node.js · Discord API"
resumen:
  que_es: "El bot propio de ZonaCódigo, una comunidad de Discord de gente que programa."
  mi_papel: "Diseño y desarrollo en solitario: comandos, formularios, paneles y la seguridad del servidor."
  stack: "JavaScript · Node.js · Discord API · webhooks · HTML"
  resultado: "Tickets, candidaturas, ofertas de empleo, sugerencias y niveles funcionando dentro del servidor."
apertura: 2026-12-02
cliente: "Comunidad ZonaCódigo"
rol: "Diseño y desarrollo en solitario"
enlaces: []
material:
  - { pieza: "Node.js", para: "el proceso del bot, siempre encendido" }
  - { pieza: "Discord API", para: "comandos, formularios, botones, roles y permisos" }
  - { pieza: "Webhooks", para: "publicar las tarjetas de bienvenida y las normas sin duplicarlas" }
  - { pieza: "HTML", para: "guardar el historial de cada ticket antes de cerrarlo" }
---

## Problema

Una comunidad de Discord que crece necesita orden: alguien a quien pedir ayuda, un sitio para publicar ofertas sin spam, una forma de presentarse para el equipo de moderación y una manera de premiar a quien participa. Hacerlo a mano no escala.

## Solución

Un bot propio que solo responde en ese servidor y que convierte cada tarea repetida en un formulario o un botón.

## Lo que hace

- **Tickets con responsable.** Cada caso tiene una persona asignada. Al cerrarlo, el bot guarda el historial en HTML en un canal privado y solo borra el hilo cuando Discord confirma que el archivo ha llegado.
- **Ofertas de empleo con filtro.** Los miembros publican desde un formulario. El bot comprueba que el enlace sea HTTPS, quita las menciones y limita a una oferta por persona y hora.
- **Candidaturas al equipo.** Moderación puede tomar una candidatura, devolverla, aceptarla o descartarla, y todo queda registrado.
- **Niveles por participación.** Junior, Mid y Senior según los puntos, con el rol actualizado al momento.
- **Sugerencias** con votos, una por persona cada diez minutos.
- **Seguridad.** Alertas de spam y de entradas masivas, aislamientos registrados y roles que respetan la jerarquía del servidor.

## Por qué está aquí

Es el proyecto más cercano a la gente: lo usan cada día personas que están empezando a programar. Me obliga a pensar en lo mismo que aprendí en soporte: que pedir ayuda sea fácil y que nada se pierda por el camino.
