# Infraestructura de inferencia IA — NVIDIA AI (compatible con OpenAI)

> **Naturaleza:** Actualización de infraestructura.
> **Impacto funcional:** Nulo sobre la lógica existente; positivo sobre la
> disponibilidad y flexibilidad de modelos IA.

Este documento estandariza cómo cualquier automatización, script o agente de
este ecosistema accede a modelos de Inteligencia Artificial, utilizando la
plataforma **NVIDIA AI Build** a través de su API **compatible con OpenAI**.

La integración es una **capa de inferencia**: no altera la arquitectura, la
lógica de negocio, los prompts, las estructuras de datos ni los flujos de
automatización existentes. Su única función es proporcionar un acceso común y
reutilizable a modelos IA.

---

## Parámetros de infraestructura

| Parámetro     | Valor                                      |
|---------------|--------------------------------------------|
| Portal        | https://build.nvidia.com                   |
| Base URL      | `https://integrate.api.nvidia.com/v1`      |
| Compatibilidad| API compatible con OpenAI                  |
| Autenticación | Bearer token (API Key `nvapi-...`)         |

Al ser compatible con OpenAI, cualquier herramienta o SDK que acepte una
`base_url` y una `api_key` personalizadas puede utilizar NVIDIA sin cambios de
código: basta con apuntar la Base URL y la clave a los valores de NVIDIA.

Herramientas compatibles (lista orientativa, no exhaustiva): Cursor, OpenCode,
Cline, Continue, Open WebUI, LibreChat, LiteLLM, entornos MCP compatibles,
SDK oficiales de OpenAI y aplicaciones personalizadas.

---

## 1. Generación de credenciales

1. Inicia sesión en https://build.nvidia.com
2. Genera una **API Key** (formato `nvapi-...`).
3. Guárdala en un gestor de secretos o en una variable de entorno.
   **Nunca** la escribas directamente en el código ni la subas al repositorio.

---

## 2. Configuración mediante variables de entorno

Este repositorio incluye un archivo [`.env.example`](../.env.example) como
plantilla. Cópialo y rellénalo:

```bash
cp .env.example .env
# edita .env y coloca tu NVIDIA_API_KEY real
```

Variables definidas:

| Variable          | Descripción                                             |
|-------------------|---------------------------------------------------------|
| `NVIDIA_API_KEY`  | Clave generada en NVIDIA AI Build.                      |
| `NVIDIA_BASE_URL` | `https://integrate.api.nvidia.com/v1`                  |
| `NVIDIA_MODEL`    | Modelo por defecto para la tarea.                       |
| `OPENAI_API_KEY`  | Alias para herramientas que solo leen variables OpenAI. |
| `OPENAI_BASE_URL` | Alias para herramientas que solo leen variables OpenAI. |

El archivo `.env` está excluido por [`.gitignore`](../.gitignore) para evitar
filtrar credenciales.

---

## 3. Selección del modelo

La elección del modelo queda **delegada al agente responsable de la tarea**,
considerando: capacidad de razonamiento, generación de código, velocidad,
coste, contexto disponible y especialización.

Consulta el catálogo actualizado y los identificadores exactos en
https://build.nvidia.com. Ejemplos de familias habitualmente disponibles:

- `meta/llama-3.1-70b-instruct` — propósito general, buen equilibrio.
- `meta/llama-3.1-405b-instruct` — máxima capacidad de razonamiento.
- `nvidia/llama-3.1-nemotron-70b-instruct` — ajustado por NVIDIA.
- `qwen/qwen2.5-coder-32b-instruct` — especializado en código.

> Verifica periódicamente la disponibilidad de nuevos modelos en el portal;
> los identificadores pueden cambiar con el tiempo.

---

## 4. Validación

Antes de continuar cualquier trabajo, verifica que la infraestructura responde.
Puedes usar los ejemplos de [`examples/`](../examples/) o una comprobación
rápida con `curl`:

```bash
set -a && source .env && set +a
curl -sS "$NVIDIA_BASE_URL/chat/completions" \
  -H "Authorization: Bearer $NVIDIA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
        "model": "'"$NVIDIA_MODEL"'",
        "messages": [{"role": "user", "content": "Responde solo: OK"}],
        "max_tokens": 5
      }'
```

Lista de verificación:

- [ ] La autenticación no devuelve `401`.
- [ ] El modelo responde con contenido coherente.
- [ ] La respuesta sigue el formato OpenAI (`choices[].message.content`).
- [ ] No hay regresiones respecto al flujo anterior.

---

## Buenas prácticas

- Usa **siempre** variables de entorno para las credenciales.
- **Nunca** almacenes claves en el repositorio (`.env` está en `.gitignore`).
- Mantén separada la **configuración** (Base URL, clave, modelo) de la
  **lógica de negocio**.
- **Documenta** cualquier cambio de proveedor de modelos en este archivo.
- Revisa periódicamente los nuevos modelos ofrecidos por NVIDIA.

---

## Alcance

Esta configuración tiene carácter transversal: puede incorporarse a cualquier
proyecto, framework o conjunto de agentes de este ecosistema sin modificar su
finalidad, metodología o arquitectura. Su función exclusiva es proporcionar una
infraestructura común de acceso a modelos IA compatibles, garantizando
interoperabilidad, continuidad operativa y capacidad de evolución tecnológica.
