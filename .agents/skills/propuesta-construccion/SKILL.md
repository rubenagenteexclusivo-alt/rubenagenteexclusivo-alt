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
   aceptación. Separa lo que dice el documento de lo que es inferencia.
   - **Filtro previo de rechazo (antes de preparar la ficha):**
     - **Cercanía a la costa:** CASER ha rechazado TRC y Decenal por este
       motivo. Pide la distancia al mar y avisa a Rubén del riesgo de rechazo
       antes de invertir tiempo. La distancia a partir de la cual rechaza:
       [HIPÓTESIS: desconocida; anotar en cuanto CASER la indique].
     - **Obra sobre edificio existente** (rehabilitación, reforma, adaptación
       al CTE, terminación de una obra parada): lo es aunque el título diga
       «proyecto básico y de ejecución». Pistas: presupuesto sin capítulo de
       estructura, partidas de «reparación», «picado», «desmontado», o un
       edificio que se tapió. Para la Decenal, el manual de CASER lo trata como
       riesgo agravado y exige al OCT el informe D4 de lo preexistente (con
       análisis de patologías) 2 meses antes de empezar. El TRC excluye los
       defectos ya existentes y el deterioro por la atmósfera o la corrosión.
       Pide el estado de la estructura (informe de patologías) y si la obra la
       toca.
     - Si concurren las dos (costa + estructura existente expuesta), el rechazo
       es muy probable: dilo a Rubén antes de tarificar.
   - Otros riesgos a señalar: [PENDIENTE tu criterio; p. ej. excavaciones y
     sótanos, colindantes, zona inundable, demolición, estructuras singulares].
   - Aceptación condicionada del TRC: ver la ficha de producto (más de 2
     sótanos, más de 10 plantas, más de 48 meses, más de 4 M€, pilotes, luces de
     más de 10 m, pendiente del 20 % o más, más de 7 meses iniciada, entre
     otros). Coteja la obra con esa lista y nombra los puntos que cumple.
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
- 2026-12-04 · Antes de pedir precio, comprobar la cercanía a la costa y si la
  obra se hace sobre un edificio existente. CASER rechazó TRC y Decenal por
  «cercanía a costa» en la terminación y adaptación al CTE de un edificio de
  viviendas parado. El rechazo del TRC entra en «riesgo especialmente agravado
  a criterio del Departamento Técnico», no en una exclusión literal de la
  ficha · (caso promotora, Gran Canaria, cerrado sin póliza).
- 2026-12-04 · Si un documento de CASER solo contiene un enlace al portal del
  mediador, decirlo y pedir a Rubén que lo descargue; no suponer su contenido.
