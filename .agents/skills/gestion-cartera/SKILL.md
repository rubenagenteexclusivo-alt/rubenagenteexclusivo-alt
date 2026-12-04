---
name: gestion-cartera
description: >
  Control administrativo de la cartera: vencimientos y renovaciones, recibos
  devueltos o impagados, altas, bajas y suplementos, revisión de coberturas y
  venta cruzada. Úsala para listados de vencimientos, preparar una renovación,
  revisar a un cliente, ordenar la cartera o detectar oportunidades en clientes
  actuales.
---

# Gestión de cartera

Fuentes: `datos-agente` (exportación del portal y registro de actividad).
Estados y segmentos: `definiciones-seguros`.

## Vencimientos y renovaciones
- Listado a 30/60/90 días por cliente y ramo, ordenado por fecha y, a igualdad,
  por prima [HIPÓTESIS: primero las de mayor prima].
- 60 días antes: revisar si el riesgo ha cambiado (obra terminada → Decenal y
  fin de TRC; más plantilla → convenio y accidentes; nuevos vehículos → flota).
- 30 días antes: borrador de correo de renovación sin anticipar precio; si
  Rubén ya tiene el dato del portal, se incluye tal cual.

## Recibos
- Recibo devuelto o impagado: aviso al cliente el mismo día, en tono neutro, con
  la forma de pago [PENDIENTE: cómo se regulariza en CASER] y la consecuencia
  real solo si Rubén la confirma.

## Altas, bajas y suplementos
- Prepara la ficha con los datos que pedirá el portal (`datos-agente`) y la
  lista de lo que falta; Rubén lo tramita.
- Cliente nuevo → añadirlo a la lista de supresión de `prospeccion`.
- Baja → registrar el motivo; si es por precio o servicio, avisar a Rubén.

## Venta cruzada
- Por cliente, qué tiene y qué le encaja por su perfil: empresa con obra →
  TRC/Decenal/RC; empresa con plantilla → convenio/accidentes, salud; socios y
  directivos → vida, hogar, ahorro. Solo productos CASER.
- Se propone a Rubén como oportunidad; nunca se escribe al cliente sin su visto
  bueno.

## Correcciones acumuladas
<!-- Formato: AAAA-MM-DD · regla · (caso que la originó) -->
- (sin correcciones todavía)
