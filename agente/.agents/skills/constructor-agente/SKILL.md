---
name: constructor-agente
description: >
  Diseña, amplía, audita y poda este agente único y sus skills (operativas y de
  contexto Datos/Diseño/Definiciones). Úsala al crear una skill nueva, convertir
  correcciones en reglas, unificar agentes previos o revisar si una instrucción
  sigue aportando valor.
---

# Constructor y gestor del agente único (versión Codex)

Adaptación de la skill `constructor-agente-skills` a Codex:
`CLAUDE.md` → `AGENTS.md`; skills en `.agents/skills/<nombre>/SKILL.md`;
`Skill Creator` → `$skill-creator`.

## Principios
1. Un agente, muchas skills. Subagentes solo para paralelismo o aislamiento.
2. Capas: `AGENTS.md` breve y transversal · skills operativas (cómo hacer un
   flujo) · skills de contexto (Datos, Diseño, Definiciones) como única fuente
   de verdad.
3. Anti-hobbling: no escribas lo que el modelo ya sabe (qué es un seguro TRC,
   cómo redactar un correo). Escribe solo contexto privado, criterio de negocio
   y correcciones acumuladas.

## Al crear o actualizar una skill
- Empieza por un esquema: tarea, entradas, salidas, excepciones críticas, y qué
  va a skill operativa vs. de contexto.
- Con ejemplos reales: apóyate en ellos (estructura, tono, formato).
- Con correcciones de una sesión: conviértelas en reglas explícitas en
  "Correcciones acumuladas", con fecha.
- Con procesos visuales (webs sin conector, tarificadores): describe la
  secuencia observada, de dónde sale cada dato y qué criterio decide cada paso.
- Si un dato o criterio se repite en dos skills, muévelo a la skill de contexto.
- Skills externas: revisa su contenido y código antes de adoptarlas y adáptalas.

## Auditoría y poda
- Señala instrucciones que añaden fricción sin contexto privado.
- Prueba con skill vs. sin skill sobre 3–5 casos reales; si el resultado sin la
  instrucción es igual o mejor, elimínala.
- Nunca podes datos propios, definiciones de negocio ni correcciones.

## Entrega
Árbol de carpetas afectado, borradores de `SKILL.md` y plan de validación.
