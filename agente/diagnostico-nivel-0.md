# Diagnóstico Nivel 0 — Agente único para Agente Exclusivo CASER

> Estado: **cerrado el 2026-12-04**; se ha consolidado en `AGENTS.md` y
> `.agents/skills/` (ver `agente/VALIDACION.md`). Se conserva como histórico.
>
> Original: **borrador basado en supuestos**. Se ha hecho a partir del README del
> repositorio y de las herramientas conectadas a la cuenta. Las secciones marcadas
> con ❓ hay que confirmarlas antes de redactar los `SKILL.md` definitivos (Nivel 1).

## 1. Qué se unifica en el agente único

No hay agentes previos en el repositorio. Se reúnen en un solo agente las tareas
que hoy se hacen a mano o con herramientas sueltas:

| Área | Tareas que absorbe el agente |
|---|---|
| Captación | Detectar promociones/obras, preparar prospección a promotores, constructoras y empresas |
| Tarificación y propuesta | Recoger datos de riesgo, preparar solicitud a CASER, redactar propuesta comparada (TRC, Decenal, RC, Multirriesgo) |
| Seguimiento comercial | Correos de seguimiento, recordatorios, próximos pasos por cliente |
| Cartera | Renovaciones, vencimientos, revisión de coberturas, venta cruzada (empresa → personales) |
| Siniestros | Primer aviso, lista de documentación, seguimiento con el cliente |
| Contenido | Explicaciones divulgativas de coberturas para clientes y redes |

## 2. Entradas, salidas y reglas críticas

**Entradas**
- Datos del proyecto de obra: presupuesto de ejecución material, duración, tipo de obra, ubicación, licencia, OCT (organismo de control técnico).
- Datos de empresa: actividad, facturación, plantilla, siniestralidad.
- Correos y llamadas de clientes (Gmail), agenda (Google Calendar), documentos (Google Drive). ❓ ¿Usas también una herramienta de CASER (portal del agente) sin conector?
- ❓ ¿Dónde está hoy tu cartera de clientes y pólizas (Excel, Drive, Notion, portal CASER)?

**Salidas**
- Propuesta/presupuesto para el cliente (documento con tu marca + la de CASER).
- Correos de seguimiento y de renovación.
- Resumen de cartera: vencimientos de los próximos 30/60/90 días.
- Checklist de documentación por producto (TRC, Decenal, siniestro).

**Reglas y excepciones críticas** (las de negocio que el modelo no puede adivinar)
- No prometer coberturas, primas ni plazos de aceptación que no haya confirmado CASER: toda cifra es "orientativa, sujeta a suscripción".
- Decenal: depende de la OCT y de la recepción de obra; no se emite sin informe favorable. ❓ confirmar tus condiciones exactas.
- Como **agente exclusivo** solo se ofrecen productos CASER (no comparar con otras aseguradoras como si fuera corredor).
- Protección de datos (RGPD) y normativa de distribución de seguros: no exponer datos de clientes fuera de las herramientas aprobadas; incluir la información precontractual obligatoria. ❓ ¿Tienes textos legales fijos que deban ir siempre?
- ❓ Correcciones de criterio que ya aplicas (tono, qué no decir, descuentos que nunca ofreces…).

## 3. Reparto: skills operativas vs. skills de contexto

### Skills operativas (cómo se hace)
| Skill | Qué hace |
|---|---|
| `propuesta-construccion` | De datos de obra → solicitud a CASER + propuesta TRC/Decenal/RC para el cliente |
| `propuesta-empresa` | Multirriesgo, RC Profesional, Flotas, Convenios |
| `seguimiento-clientes` | Correos de seguimiento, próximos pasos, recordatorios en agenda |
| `renovaciones-cartera` | Vencimientos, revisión de coberturas, venta cruzada |
| `gestion-siniestros` | Primer aviso, documentación necesaria, seguimiento |
| `prospeccion` | Identificar promotores/constructoras y redactar el primer contacto |

### Skills de contexto "Lego" (lo que el modelo no sabe)
| Skill | Contenido |
|---|---|
| `datos-agente` | Dónde están cartera, pólizas, plantillas y documentación (rutas en Drive/Notion/portal) |
| `diseno-marca` | Identidad visual, logos, plantilla de propuesta, firma de correo, tono |
| `definiciones-seguros` | Significado exacto de términos propios: PEM, OCT, recepción de obra, franquicias habituales, garantías por producto tal como las usas tú |

Todas las skills operativas leen de estas tres en lugar de repetir la información.

## 4. Lo que **no** hará falta escribir (anti-hobbling)
- Explicaciones genéricas de qué es un seguro TRC o una RC: el modelo ya lo sabe; solo se escribe **tu** versión y tus matices.
- Pasos obvios de redacción de correos o de formato de documentos.

## 5. Preguntas para cerrar el Nivel 0
1. ¿Qué 2–3 tareas te quitan más tiempo hoy? (Empezaremos por ellas.)
2. ¿Dónde guardas cartera, pólizas y plantillas?
3. ¿Tienes una propuesta o correo real que te guste para usarlo como ejemplo?
4. ¿Qué cosas no debes decir o prometer nunca a un cliente?
5. ¿Usas el portal de CASER para tarificar? ¿Qué datos te pide?

## Estado (2026-12-04)
Nivel 0 cerrado con respuestas de Rubén y supuestos de trabajo:
- Objetivo: automatizar la gestión administrativa y el control de toda la
  cartera (construcción, multirriesgo, convenios colectivos y resto de ramos),
  con todas las áreas integradas, y empezar a prospectar.
- Portal del mediador: sin acceso para el agente; Rubén trabaja en él y el
  agente prepara fichas e interpreta lo que él exporta.
- Correos: convencionales, responder al concepto y sin faltar a la verdad.
- Gobierno: Rubén supervisa todo; nada sale sin su aprobación.
- Ejemplos reales: pendientes de anonimizar; se añadirán a `agente/ejemplos/`.
Lo no confirmado está marcado `[HIPÓTESIS]` en las skills.
