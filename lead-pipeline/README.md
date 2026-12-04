# Pipeline de Leads B2B — Seguros de Construcción (Agente Exclusivo CASER)

Ecosistema **conforme a la ley** (RGPD / LSSI-CE) para cualificar, personalizar y
exportar leads corporativos del sector de la construcción. Claude actúa como el
cerebro que **filtra, cualifica y redacta**, sobre datos obtenidos de forma
legítima — nunca scraping intrusivo ni correo en frío no consentido.

## Fuente de leads (obligatoria)

Este pipeline está diseñado para trabajar **solo** con:

1. **Datos corporativos públicos B2B** — razón social, CIF y web corporativa de
   constructoras/promotoras, obtenidos de licitaciones oficiales y directorios
   públicos. **No** se tratan correos personales no consentidos.
2. **Entradas con consentimiento (inbound)** — leads de formularios web de
   presupuesto (TRC / Decenal) que han aceptado expresamente la política de
   privacidad.

> El sistema **no** incluye extracción de correos de terceros ni envío masivo en
> frío. La responsabilidad del tratamiento (RGPD) recae en el agente: mantén la
> base de consentimiento documentada.

## Arquitectura

```
[ Entrada B2B lícita ]
        │
        ▼
[ Supresión ]  ── bajas / clientes CASER / lista negra ──► descartado (log)
        │
        ▼
[ Calificación ICP (Claude) ]  ── no encaja ──► descartado (log con motivo)
        │
        ▼
[ Personalización (Claude) ]  ── icebreaker + propuesta de valor por tipo de obra
        │
        ▼
[ Exportación ]  ── CSV/JSON · Webhook (Make/Zapier) · CRM (HubSpot)
```

### Módulos

| Fichero | Responsabilidad |
|---|---|
| `src/config.js` | Configuración central desde variables de entorno. |
| `src/anthropic.js` | Cliente de Claude (`claude-opus-5-5`) con salida JSON validada. |
| `src/suppression.js` | Módulo de exclusión: comprueba la lista local antes de actuar. |
| `src/qualify.js` | Calificación ICP: rol, tipo de obra, necesidad de TRC/Decenal, ICP Score. |
| `src/personalize.js` | Icebreaker y propuesta de valor adaptados al tipo de obra. |
| `src/export.js` | Salida a CSV/JSON, Webhook o HubSpot. |
| `src/logger.js` | Trazabilidad auditable (accountability RGPD) en consola y JSONL. |
| `src/pipeline.js` | Orquestador del flujo completo. |
| `index.js` | Punto de entrada. |

## Puesta en marcha

```bash
cd lead-pipeline
npm install
cp .env.example .env      # y rellena ANTHROPIC_API_KEY
```

### Ejecución

```bash
# Prueba sin exportación externa (recomendado la primera vez):
DRY_RUN=true npm start

# Ejecución real (según EXPORT_TARGET del .env):
npm start
```

Los leads de entrada se leen de `INPUT_FILE` y la supresión de `SUPPRESSION_FILE`.
Con los datos reales apuntan a `agente/datos/prospeccion/`, fuera de git (ver
`.env.example`); los ficheros de `data/` son solo ejemplos. Si falta la lista de
supresión, el pipeline se detiene.
La salida a fichero se escribe en `data/output/` (JSON + CSV) junto con el
log auditable `pipeline.log.jsonl`.

## Configuración (`.env`)

| Variable | Descripción |
|---|---|
| `ANTHROPIC_API_KEY` | Clave de la API de Claude. |
| `EXPORT_TARGET` | `file` · `webhook` · `hubspot`. |
| `MAKE_WEBHOOK_URL` | Webhook de Make/Zapier (si `webhook`). |
| `HUBSPOT_TOKEN` | Token privado de HubSpot (si `hubspot`). |
| `ICP_MIN_SCORE` | Umbral mínimo de ICP Score (0-100). |
| `DRY_RUN` | `true` para no realizar exportación externa. |
| `RATE_LIMIT_MS` | Pausa entre leads (buena práctica de API). |
| `INPUT_FILE` / `SUPPRESSION_FILE` / `OUTPUT_DIR` | Rutas de datos reales, fuera de git. |

## Cumplimiento normativo

- **Base de licitud**: interés legítimo B2B sobre datos públicos de empresa y/o
  consentimiento expreso (inbound). Documenta la base de cada lead.
- **Supresión**: `data/suppression-list.json` centraliza bajas/unsubscribe y
  clientes existentes; se consulta antes de cualquier acción.
- **Accountability**: `pipeline.log.jsonl` deja constancia auditable de cada
  decisión (por qué se descartó o exportó cada lead).
- **Rate limiting**: pausa configurable para respetar límites de API — es una
  buena práctica de cortesía, no un mecanismo de evasión de bloqueos.
- **Sin datos personales innecesarios**: la cualificación opera sobre información
  pública de empresa; no requiere correos personales de terceros.

Este software es una herramienta de gestión; no sustituye el asesoramiento
jurídico. Revisa tu tratamiento de datos con tu DPD/asesor antes de operar.
