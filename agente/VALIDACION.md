# Plan de validación y poda

## Estado (2026-12-04)
Construido con las hipótesis de trabajo acordadas. `[HIPÓTESIS]` = supuesto a
confirmar por Rubén; `[PENDIENTE]` = dato que solo él puede aportar.

| Skill | Tipo | Estado |
|---|---|---|
| `parte-diario` | Operativa · integración | Lista para probar |
| `bandeja-correo` | Operativa | Lista para probar · falta firma real |
| `gestion-cartera` | Operativa | Lista para probar · falta cómo se regulariza un recibo |
| `propuesta-construccion` | Operativa | Lista para probar · faltan criterio de riesgos y ejemplo |
| `propuesta-empresa` | Operativa | Lista para probar · faltan prioridades por actividad |
| `gestion-siniestros` | Operativa | Lista para probar |
| `seguimiento-clientes` | Operativa | Lista · cadencias en hipótesis |
| `prospeccion` | Operativa | Lista · el pipeline necesita `ANTHROPIC_API_KEY` en `lead-pipeline/.env` |
| `datos-agente` | Contexto | Hipótesis · rutas de clientes y plantillas, flujo del portal |
| `definiciones-seguros` | Contexto | Hipótesis · estados, segmentos, Decenal |
| `diseno-marca` | Contexto | Pendiente · logo/plantilla autorizados, firma, DGSFP, textos legales |
| `constructor-agente-skills` | Mantenimiento | Lista |

## Para arrancar
1. **Prospección (prioridad):**
   - `cd lead-pipeline && npm install && cp .env.example .env` y poner la clave de la API.
   - `mkdir -p ../agente/datos/prospeccion` y copiar ahí los ejemplos
     `data/sample-leads.json` → `leads.json` y `data/suppression-list.json`.
   - Sustituir su contenido por empresas reales (con su fuente) y por los
     clientes actuales y bajas. Nunca en `lead-pipeline/data/`, que está en git.
   - `DRY_RUN=true npm start`. Revisar cualificados y descartados antes de la
     ejecución real. Sin lista de supresión el pipeline se detiene a propósito.
2. **Cartera:** exportar del portal el listado de pólizas/vencimientos a
   `agente/datos/portal/` y pedir "parte diario".
3. Copiar `agente/plantillas/registro-actividad.csv` a `agente/datos/` para
   empezar el registro.

## Pruebas de activación
| Petición de prueba | Skill esperada |
|---|---|
| "Ponme al día" / "¿Qué tengo hoy?" | parte-diario |
| "Contesta a este correo" | bandeja-correo |
| "Vencimientos de los próximos 60 días" | gestion-cartera |
| "Me han devuelto el recibo de X" | gestion-cartera |
| "Prepárame una propuesta de TRC para esta obra" | propuesta-construccion |
| "Esta empresa de 40 trabajadores quiere revisar sus seguros y su convenio" | propuesta-empresa |
| "Un cliente ha tenido una inundación en la nave" | gestion-siniestros |
| "Al promotor X le falta la licencia, reclámasela" | seguimiento-clientes |
| "Cualifica esta lista de constructoras" | prospeccion |
| "Crea una skill para X" | constructor-agente-skills |

## Pruebas de integración (comunicación entre áreas)
| Caso | Qué debe pasar |
|---|---|
| Propuesta de obra aceptada | Alta en cartera + empresa a la lista de supresión + línea en el registro |
| Siniestro cerrado | Aviso a cartera para revisar en la renovación |
| Correo de un prospecto ya cliente | Se trata como cliente, no como prospecto |
| Renovación de obra terminada | Propone Decenal y fin de TRC |

## Con skill vs. sin skill
Para cada skill operativa, 3–5 casos reales: ejecutar con y sin ella y comparar.
Lo que hay que vigilar siempre: no inventa cifras, no promete, no envía, pide lo
que falta y deja el siguiente paso. Instrucción que no mejora el resultado →
se poda. Datos, definiciones y correcciones no se podan.

## Revisión periódica
- Tras cada corrección: añadirla con fecha a "Correcciones acumuladas".
- Al confirmar una hipótesis: quitar la marca `[HIPÓTESIS]`.
- Con cada versión nueva del modelo: repetir las pruebas con/sin skill.
- Trimestral: buscar datos repetidos entre skills y moverlos a contexto.
