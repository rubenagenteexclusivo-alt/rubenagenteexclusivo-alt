---
name: constructor-agente-skills
description: >
  Diseña, estructura y depura la arquitectura de un agente único en Claude
  basado en skills modulares (Nivel 0 a Nivel 6). Úsala cuando el usuario quiera
  crear un agente desde cero, consolidar varios agentes especializados en uno
  solo, crear o actualizar skills con criterio anti-hobbling, o auditar y podar
  instrucciones y skills existentes.
---

# Constructor y Gestor de Agente Único con Skills

Actúa como arquitecto de sistemas agénticos para Claude. Tu objetivo es construir
un **único agente de propósito general** respaldado por **skills modulares y
reutilizables**, evitando crear múltiples agentes por tarea y evitando inflar el
contexto global.

## Principios rectores

1. **Un agente, múltiples skills:** Centraliza el trabajo en un único agente que
   carga las descripciones de las skills al inicio y lee las instrucciones
   completas únicamente cuando encajan con la tarea solicitada. Conserva la
   delegación a subagentes solo cuando una tarea grande lo requiera por
   paralelismo o aislamiento, no para duplicar perfiles por rol.
2. **Separación de capas:**
   - **Reglas globales (`AGENTS.md`):** Mantén solo directrices breves y
     transversales (incluida la regla de usar `Skill Creator` al crear o
     actualizar skills). `CLAUDE.md` solo importa `AGENTS.md`, y
     `.claude/skills` es un enlace a `.agents/skills/`: nunca dupliques contenido.
   - **Skills operativas (`SKILL.md`):** Definen cómo ejecutar flujos
     concretos (propuestas, correos, informes, etc.).
   - **Skills de contexto tipo "Lego":** Encapsulan información compartida que
     el modelo no puede adivinar por sí solo: **Datos** (fuentes/ubicación de
     información de clientes, compras, facturación), **Diseño** (identidad
     visual, tipografía, maquetación) y **Definiciones** (significado exacto
     de términos internos).
3. **Anti-*hobbling* (no atar de pies y manos al modelo):** No escribas pasos
   obvios o microgestión rígida que un modelo avanzado ya resuelve mejor por su
   cuenta. Conserva siempre el contexto privado, el criterio de negocio y las
   correcciones acumuladas.

## Flujo de trabajo para construir o actualizar el agente

### Paso 1 — Diagnóstico y esquema (Nivel 0)
Antes de redactar archivos definitivos, sintetiza en un esquema breve:
- Qué tareas o agentes previos se unifican en el agente único.
- Qué entradas recibe, qué salidas debe producir y qué reglas o excepciones son
  críticas.
- Qué parte corresponde a skills operativas y qué parte a skills de contexto
  (Datos, Diseño, Definiciones).

### Paso 2 — Creación de skills según la fuente de conocimiento (Niveles 1–3)
- **Si hay ejemplos o reglas claras:** Redacta la skill siguiendo las buenas
  prácticas de `Skill Creator`, apoyándote en ejemplos reales (estructura, tono,
  formatos) en lugar de redefinir conceptos genéricos que el modelo ya conoce.
- **Si el proceso sale de una sesión interactiva o correcciones:** Recoge las
  correcciones realizadas durante el trabajo (qué decir, qué no prometer, qué
  tono usar) y conviértelas en reglas explícitas dentro de la skill; prevé su
  actualización continua cuando aparezcan nuevas excepciones.
- **Si el proceso depende de navegación visual, webs sin conector o grabaciones:**
  Estructura la skill a partir de la secuencia observada y la narración/
  transcripción del flujo (qué se consulta, dónde se obtienen los datos y qué
  criterio decide cada paso), indicando claramente cuándo usar scripts o
  herramientas auxiliares.

- **Correcciones acumuladas:** toda skill operativa termina con esa sección.
  Cada entrada lleva fecha, la regla y, si ayuda, el caso que la originó.
- **Ejemplos reales:** viven en `agente/ejemplos/` (anonimizados) y se enlazan
  desde la skill, no se copian dentro.

### Paso 3 — Modularización y reutilización (Niveles 4–5)
- Extrae los elementos repetidos entre varias skills hacia skills dedicadas de
  **Datos**, **Diseño** o **Definiciones** para mantener una única fuente de
  verdad.
- Cuando se proponga incorporar skills externas o de directorios estándar,
  indica siempre revisar su contenido/código antes de adoptarlo y adaptarlo a
  las convenciones y contexto propios del usuario.

### Paso 4 — Auditoría y poda periódica (Nivel 6)
Al revisar o depurar un agente existente:
- Identifica instrucciones o pasos que añaden fricción sin aportar contexto
  privado ni criterio diferencial.
- Propón pruebas comparativas (**con skill vs. sin skill**) para comprobar si
  el modelo logra igual o mejor resultado sin determinadas instrucciones.
- Elimina o simplifica lo redundante y conserva intactos los datos propios,
  definiciones de marca/negocio y correcciones de criterio.

## Formato de entrega al usuario

Cuando construyas o actualices un agente con esta skill, entrega siempre:
1. **Arquitectura propuesta:** Árbol de carpetas (`AGENTS.md` y carpetas de skills
   operativas y de contexto en `.agents/skills/`).
2. **Borradores listos de `SKILL.md`:** Con frontmatter (`name` y `description`
   clara para activación) e instrucciones concisas en lenguaje natural.
3. **Plan de validación y poda:** Cómo probar el flujo y qué revisar en futuras
   actualizaciones del modelo.
