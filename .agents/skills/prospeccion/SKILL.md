---
name: prospeccion
description: >
  Busca y cualifica promotoras y constructoras como prospectos de TRC/Decenal y
  prepara el primer contacto, apoyándose en el pipeline `lead-pipeline/`.
  Úsala cuando Rubén quiera nuevos prospectos, cualificar una lista de empresas
  o preparar el primer contacto con una constructora o promotora.
---

# Prospección

La cualificación, supresión, personalización y exportación las hace
`lead-pipeline/` (ver su `README.md`). Esta skill **no** redefine su ICP, sus
reglas ni su copy: decide cuándo usarlo y qué hacer con su salida.

## Dónde van los datos
Empresas reales, lista de supresión y resultados viven en
`agente/datos/prospeccion/` (fuera de git), configurados en `lead-pipeline/.env`
(`INPUT_FILE`, `SUPPRESSION_FILE`, `OUTPUT_DIR`). Los ficheros de
`lead-pipeline/data/` son solo ejemplos: nunca escribas datos reales en ellos.

## Cuándo y cómo
- Lista de empresas → convertirla al formato de `lead-pipeline/data/sample-leads.json` y guardarla en `agente/datos/prospeccion/leads.json`
  e indicar siempre la fuente y la base de licitud de cada una.
- Ejecutar primero en prueba (`DRY_RUN=true npm start` en `lead-pipeline/`) y
  enseñar a Rubén cualificados y descartados con su motivo antes de exportar.
- Una sola empresa con información pública → se puede cualificar aquí mismo
  con el mismo criterio de `lead-pipeline/src/qualify.js`.
- Clientes actuales y bajas van en `agente/datos/prospeccion/suppression-list.json`;
  no se contacta a nadie de esa lista. Antes de cada ejecución, contrástala con
  la última exportación de cartera (`datos-agente`) y propone las altas que falten.
- Fuentes lícitas habituales: licitaciones públicas de obra, licencias de obra
  publicadas, registros y directorios de empresas, y formularios web propios.
- Los cualificados pasan al registro de actividad como "cualificado" y el
  seguimiento lo lleva `seguimiento-clientes`.

## Límites (heredados del pipeline)
- Solo datos públicos de empresa o leads inbound con consentimiento. Sin
  extracción de correos de terceros ni envío masivo en frío.
- El primer contacto es borrador; Rubén decide el envío.

## Correcciones acumuladas
<!-- Formato: AAAA-MM-DD · regla · (caso que la originó) -->
- (sin correcciones todavía)
