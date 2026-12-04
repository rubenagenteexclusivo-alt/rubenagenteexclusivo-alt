# Plan de validación y poda

## Antes de usarlo en real
1. Rellenar los `[PENDIENTE]` de `datos-negocio`, `definiciones-internas` y
   `diseno-documentos` (son lo único que el modelo no puede adivinar).
2. Añadir 2–3 ejemplos reales anonimizados en `ejemplos/`.

## Pruebas de activación
Comprobar que cada petición carga la skill esperada:
| Petición de prueba | Skill esperada |
|---|---|
| "Prepárame una propuesta de TRC para esta obra" | propuesta-seguro (+ contexto) |
| "Contesta a este cliente que pide la renovación" | correo-cliente |
| "Revisa este proyecto y dime qué riesgos ves" | analisis-riesgo-obra |
| "Crea una skill para gestionar siniestros" | constructor-agente |

## Con skill vs. sin skill
Para cada skill operativa, 3–5 casos reales: ejecutar con y sin la skill y
comparar. Instrucción que no mejora el resultado → se poda. Datos, definiciones
y correcciones no se podan.

## Revisión periódica
- Tras cada corrección: añadirla a "Correcciones acumuladas" con fecha.
- Con cada versión nueva del modelo: repetir la prueba con/sin skill.
- Trimestral: buscar datos duplicados entre skills y moverlos a contexto.
