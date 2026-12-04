'use strict';

const Anthropic = require('@anthropic-ai/sdk');
const { CONFIG } = require('./config');

/**
 * Cliente unico de Claude, reutilizado por qualify.js y personalize.js.
 * La clave se resuelve del entorno; nunca se codifica en el fuente.
 */
const client = new Anthropic({ apiKey: CONFIG.anthropicKey });

/**
 * Llama a Claude pidiendo una salida JSON validada contra un esquema
 * (structured outputs). Devuelve el objeto ya parseado.
 *
 * Usa pensamiento adaptativo y esfuerzo alto: el analisis ICP y la
 * redaccion comercial son tareas que se benefician de razonamiento.
 *
 * @param {object} opts
 * @param {string} opts.system  prompt de sistema (rol/contexto)
 * @param {string} opts.user    contenido del turno de usuario
 * @param {object} opts.schema  JSON Schema de la respuesta esperada
 * @param {number} [opts.maxTokens=16000]  incluye el razonamiento previo
 * @returns {Promise<object>} respuesta parseada
 */
async function completeJson({ system, user, schema, maxTokens = 16000 }) {
  const response = await client.messages.create({
    model: CONFIG.model,
    max_tokens: maxTokens,
    thinking: { type: 'adaptive' },
    output_config: {
      effort: 'high',
      format: { type: 'json_schema', schema },
    },
    system,
    messages: [{ role: 'user', content: user }],
  });

  if (response.stop_reason === 'refusal') {
    throw new Error('La solicitud fue rechazada por los clasificadores de seguridad.');
  }

  // El razonamiento consume parte de max_tokens: si se agota, el JSON llega
  // cortado. Se detecta aqui con un mensaje claro en vez de fallar al parsear.
  if (response.stop_reason === 'max_tokens') {
    throw new Error(`Respuesta cortada por max_tokens (${maxTokens}); sube el limite.`);
  }

  // Con output_config.format el primer bloque de texto contiene JSON valido.
  const textBlock = response.content.find((b) => b.type === 'text');
  if (!textBlock) {
    throw new Error('Respuesta sin bloque de texto; no se pudo extraer JSON.');
  }
  return JSON.parse(textBlock.text);
}

module.exports = { client, completeJson };
