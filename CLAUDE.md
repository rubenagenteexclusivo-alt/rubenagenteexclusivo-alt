# Reglas globales del agente

- Este repositorio usa un **único agente** respaldado por skills en `.claude/skills/`.
- Para diseñar, consolidar, auditar o podar el agente y sus skills, usa la skill
  `constructor-agente-skills`.
- Al crear o actualizar cualquier skill, sigue las buenas prácticas de `Skill Creator`.
- Mantén este archivo breve: solo reglas transversales. Los flujos van en skills
  operativas y el contexto compartido (Datos, Diseño, Definiciones) en skills de contexto.
