---
name: parte-diario
description: >
  Visión integrada del día o la semana: cruza correo, agenda, vencimientos de
  cartera, documentación pendiente, siniestros abiertos, propuestas en curso y
  prospección, y devuelve una lista priorizada de lo que hay que hacer. Úsala
  cuando Rubén pregunte "qué tengo hoy", "qué hay pendiente", "ponme al día" o
  al empezar la jornada o la semana.
---

# Parte diario

Fuentes y estados: `datos-agente` y `definiciones-seguros`.

## Qué cruzar
1. Correo nuevo (clasificado como en `bandeja-correo`).
2. Agenda de hoy y de los próximos 7 días.
3. Cartera: vencimientos a 30/60/90 días y recibos devueltos (`gestion-cartera`).
4. Registro de actividad: siguientes pasos con fecha vencida o de hoy.
5. Siniestros abiertos sin movimiento en más de [HIPÓTESIS: 7] días.
6. Propuestas enviadas sin respuesta y documentación pendiente.
7. Prospección: cualificados pendientes de primer contacto.

## Entrega
- **Primero lo urgente:** máximo 5 acciones, cada una con cliente, motivo y
  la skill que la resuelve. Criterio de urgencia: dinero en riesgo (impago,
  vencimiento, siniestro) > cliente esperando respuesta > comercial.
- Después, el resto agrupado por área, en una línea por asunto.
- Ofrece preparar los borradores de las 5 primeras.
- Si una fuente no está disponible, dilo en una línea y sigue con el resto.

## Correcciones acumuladas
<!-- Formato: AAAA-MM-DD · regla · (caso que la originó) -->
- (sin correcciones todavía)
