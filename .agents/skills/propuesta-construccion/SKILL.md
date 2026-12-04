---
name: propuesta-construccion
description: >
  De los datos o el proyecto de una obra a la solicitud de tarificación a CASER
  y la propuesta TRC, Decenal o RC Promotor/Constructor para el cliente,
  incluido el análisis de riesgos de la obra. Úsala cuando haya un proyecto,
  memoria, presupuesto, visita o petición de precio de una obra.
---

# Propuesta de seguros de construcción

Contexto: `datos-agente` (datos que pide CASER, plantillas), `diseno-marca`
(formato) y `definiciones-seguros` (condiciones de Decenal, estados).

## Flujo
1. **Datos mínimos.** Sin promotor, constructor, PEM, duración, tipo de obra y
   ubicación no se pide precio. Lo que falte se pide al cliente en un solo correo
   (`seguimiento-clientes`).
2. **Riesgos de la obra.** Señala solo lo que cambia la cotización o la
   aceptación: [PENDIENTE tu criterio; p. ej. excavaciones y sótanos, colindantes,
   zona inundable, demolición, estructuras singulares]. Separa lo que dice el
   documento de lo que es inferencia.
3. **Ficha para el portal** con los campos de `datos-agente` en el orden en que
   los pide, y la lista de lo que falta. Rubén tarifica; tú no.
4. **Propuesta al cliente** solo con primas y franquicias de la tarificación
   que Rubén traiga del portal; si aún no las hay, `[PENDIENTE tarificación]`.
5. **Decenal:** comprueba las condiciones de `definiciones-seguros` (OCT,
   recepción) y dilo expresamente si alguna no se cumple todavía.

6. **Al cerrar:** estado en el registro; si se acepta, alta en `gestion-cartera`
   y el promotor/constructor pasa a la lista de supresión de `prospeccion`.

## Criterio de negocio
- Qué producto priorizas por tipo de cliente y por qué: [PENDIENTE].
- Ejemplo de referencia: [PENDIENTE subir 1 propuesta anonimizada a `agente/ejemplos/`].

## Correcciones acumuladas
<!-- Formato: AAAA-MM-DD · regla · (caso que la originó) -->
- (sin correcciones todavía)
