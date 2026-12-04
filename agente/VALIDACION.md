# Plan de validación y poda

## Estado (2026-12-04)
| Skill | Tipo | Estado |
|---|---|---|
| `propuesta-construccion` | Operativa | Borrador · faltan criterio de riesgos y ejemplo real |
| `seguimiento-clientes` | Operativa | Borrador · faltan cadencias de recordatorio |
| `prospeccion` | Operativa | Lista · depende de `lead-pipeline/` (aún en la rama `claude/lead-pipeline-architecture-4aijzg`) |
| `datos-agente` | Contexto | Pendiente · rutas de cartera, plantillas y tarificación |
| `diseno-marca` | Contexto | Pendiente · logo/plantilla autorizados, firma, registro DGSFP, textos legales |
| `definiciones-seguros` | Contexto | Pendiente · condiciones Decenal y estados |
| `constructor-agente-skills` | Mantenimiento | Lista |

Siguientes skills (Nivel 1, en este orden): `renovaciones-cartera`,
`gestion-siniestros`, `propuesta-empresa`.

## Antes de usarlo en real
1. Sustituir los `[PENDIENTE]` de las skills de contexto: es lo único que el
   modelo no puede adivinar. Las respuestas del Nivel 0 llegaron como plantilla;
   lo que aparece como "p. ej." está sin confirmar.
2. Subir a `agente/ejemplos/` 1 propuesta y 2–3 correos anonimizados.
3. Fusionar la rama del `lead-pipeline` para que `prospeccion` lo encuentre.

## Pruebas de activación
| Petición de prueba | Skill esperada |
|---|---|
| "Prepárame una propuesta de TRC para esta obra" | propuesta-construccion (+ contexto) |
| "Revisa este proyecto y dime qué riesgos ves" | propuesta-construccion |
| "Al promotor X le falta la licencia y el informe de la OCT, reclámaselo" | seguimiento-clientes |
| "¿Qué tengo pendiente con Construcciones Y?" | seguimiento-clientes (+ datos-agente) |
| "Cualifica esta lista de constructoras de Valladolid" | prospeccion |
| "Crea una skill para gestionar siniestros" | constructor-agente-skills |

## Casos de prueba con skill vs. sin skill
Para cada skill operativa, 3–5 casos reales: ejecutar con y sin la skill y comparar.
| Skill | Casos | Qué mirar |
|---|---|---|
| `propuesta-construccion` | 1 obra completa, 1 con datos incompletos, 1 Decenal sin informe OCT | No inventa primas; pide lo que falta; avisa de la Decenal |
| `seguimiento-clientes` | 1ª petición, 2º recordatorio, propuesta sin respuesta | Un solo correo con todo; tono; siguiente paso con fecha |
| `prospeccion` | Lista de 10 empresas del `sample-leads.json` | Usa el pipeline, no lo duplica; respeta la supresión |

Instrucción que no mejora el resultado → se poda. Datos, definiciones y
correcciones acumuladas no se podan.

## Revisión periódica
- Tras cada corrección: añadirla con fecha a "Correcciones acumuladas".
- Con cada versión nueva del modelo: repetir las pruebas con/sin skill.
- Trimestral: buscar datos repetidos entre skills y moverlos a contexto.
