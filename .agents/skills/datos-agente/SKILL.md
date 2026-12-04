---
name: datos-agente
description: >
  Contexto de DATOS: dónde están y cómo se consultan clientes, cartera, pólizas,
  vencimientos, plantillas, tarificación CASER y documentación pendiente. Cárgala
  siempre que otra skill necesite información de un cliente, una póliza o una obra.
---

# Fuentes de datos (única fuente de verdad)

| Información | Dónde está | Cómo se consulta |
|---|---|---|
| Clientes y contactos | [PENDIENTE: Excel en Drive / Notion / portal CASER] | [PENDIENTE] |
| Cartera, pólizas y vencimientos | [PENDIENTE] | [PENDIENTE] |
| Plantillas (propuesta, correos) | [PENDIENTE: ruta] | Lectura directa |
| Tarificación | [PENDIENTE: portal CASER / solicitud a suscripción] | Ver flujo abajo |
| Documentación pendiente por cliente | [PENDIENTE] | [PENDIENTE] |
| Prospectos | `lead-pipeline/` (salida en `lead-pipeline/data/output/`) | Ver `prospeccion` |
| Ejemplos reales anonimizados | `agente/ejemplos/` | Lectura directa |

## Datos que pide CASER para tarificar obra
[PENDIENTE confirmar]: PEM, duración, tipo de obra, ubicación, OCT, licencia,
promotor y constructor.

## Flujo de tarificación (proceso visual, sin conector)
[PENDIENTE: narrar o grabar una tarificación real: qué pantalla, qué campos, de
dónde sale cada dato y qué criterio decide cada elección.]

## Privacidad
Los datos personales no salen de estas fuentes salvo para el documento en curso.
