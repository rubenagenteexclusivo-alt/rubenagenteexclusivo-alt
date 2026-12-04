---
name: bandeja-correo
description: >
  Lee y clasifica el correo entrante y redacta respuestas: consultas de
  clientes, peticiones de precio, avisos de siniestro, recibos, renovaciones y
  comunicaciones de la compañía. Úsala para revisar la bandeja, contestar un
  correo o decidir qué hacer con un mensaje.
---

# Bandeja de correo

## Clasificar
Cada correo va a una de estas salidas y, si procede, a su skill:
| Tipo | Skill |
|---|---|
| Petición de precio de obra / de empresa | `propuesta-construccion` / `propuesta-empresa` |
| Daño, accidente, reclamación | `gestion-siniestros` |
| Recibo, renovación, alta, baja, cambio de datos | `gestion-cartera` |
| Envía o pregunta por documentación | `seguimiento-clientes` |
| Contacto comercial nuevo | `prospeccion` (supresión primero) |
| Comunicación de CASER | Resumen para Rubén y qué cambia en cartera |
| Sin acción | Se indica y no se contesta |

## Responder
- Correos convencionales: responder al concepto, breve y sin adornos.
- Decir solo lo que es verdad y está confirmado. Si falta el dato: "lo
  consulto y le respondo [plazo]", y se anota como siguiente paso.
- Tono y firma: `diseno-marca`.
- Siempre borrador. Rubén revisa y envía.
- Con la respuesta, la línea del registro de actividad (cliente · área ·
  estado · siguiente paso · fecha).

## Correcciones acumuladas
<!-- Formato: AAAA-MM-DD · regla · (caso que la originó) -->
- (sin correcciones todavía)
