'use strict';

const { completeJson } = require('./anthropic');

/**
 * Motor de Personalizacion y Contexto Comercial.
 *
 * Para cada lead ya cualificado, genera:
 *  - un icebreaker (linea de apertura) basado estrictamente en informacion
 *    publica de sus proyectos o web, evitando plantillas genericas;
 *  - una propuesta de valor adaptada al tipo de obra que realiza;
 *  - los productos CASER recomendados.
 *
 * No inventa datos: si no hay informacion suficiente, el icebreaker debe ser
 * sobrio y honesto en lugar de fabricar un gancho falso.
 */

const COPY_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    icebreaker: {
      type: 'string',
      description: 'Linea de apertura personalizada (1-2 frases), sin fabricar datos.',
    },
    value_proposition: {
      type: 'string',
      description: 'Propuesta de valor adaptada al tipo de obra (2-3 frases).',
    },
    recommended_products: {
      type: 'array',
      items: {
        type: 'string',
        enum: [
          'Todo Riesgo Construccion (TRC)',
          'Seguro Decenal de Danos',
          'RC Promotor/Constructor',
          'RC Profesional',
          'Multirriesgo Empresarial',
        ],
      },
      description: 'Productos CASER que mejor encajan con su perfil.',
    },
  },
  required: ['icebreaker', 'value_proposition', 'recommended_products'],
};

const SYSTEM_PROMPT = [
  'Eres un copywriter comercial B2B para un Agente Exclusivo de CASER Seguros',
  'especializado en seguros de construccion en Espana. Escribes en espanol, en',
  'tono profesional, cercano y directo, sin exageraciones ni promesas vacias.',
  'Adaptas el discurso al tipo de obra: no es lo mismo vivienda unifamiliar que',
  'edificacion en altura u obra civil. Prohibido usar plantillas genericas o',
  'inventar hechos sobre la empresa: si no hay dato publico concreto, se sobrio.',
].join(' ');

/**
 * Genera copy comercial hiper-personalizado para un lead aprobado.
 * @param {object} lead  datos publicos del lead
 * @param {object} icp   resultado de qualifyLead (perfil de riesgo, tipos de obra)
 * @returns {Promise<object>} objeto conforme a COPY_SCHEMA
 */
async function personalizeLead(lead, icp) {
  const user = [
    'Redacta el copy comercial para esta constructora/promotora ya cualificada.',
    '',
    `Razon social: ${lead.company || 'N/D'}`,
    `Web corporativa: ${lead.website || 'N/D'}`,
    `Descripcion publica: ${lead.description || 'N/D'}`,
    `Tipos de obra detectados: ${(icp.obra_types || []).join(', ') || 'N/D'}`,
    `Perfil de riesgo tecnico: ${icp.risk_profile_summary || 'N/D'}`,
    `Rol en la cadena: ${icp.actor_role || 'N/D'}`,
    '',
    'Responde SOLO con el JSON del esquema.',
  ].join('\n');

  return completeJson({
    system: SYSTEM_PROMPT,
    user,
    schema: COPY_SCHEMA,
    maxTokens: 1200,
  });
}

module.exports = { personalizeLead, COPY_SCHEMA };
