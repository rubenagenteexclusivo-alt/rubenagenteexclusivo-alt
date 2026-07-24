'use strict';

const { completeJson } = require('./anthropic');

/**
 * Modulo de Analisis y Calificacion ICP.
 *
 * Entrada : datos corporativos PUBLICOS de una constructora/promotora
 *           (razon social, web, descripcion de negocio, sector, ubicacion).
 * Logica  : Claude analiza el perfil para responder preguntas de negocio
 *           criticas para un Agente Exclusivo CASER de seguros de construccion.
 * Salida  : ICP Score (0-100) + perfil de riesgo tecnico + veredicto.
 *
 * IMPORTANTE: aqui solo se tratan datos publicos de EMPRESA (razon social,
 * CIF, web corporativa). No se procesan correos personales no consentidos.
 */

const ICP_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    icp_score: {
      type: 'integer',
      description: 'Encaje con el cliente ideal, 0 (nulo) a 100 (perfecto).',
    },
    actor_role: {
      type: 'string',
      enum: ['promotora', 'constructora_principal', 'subcontratista', 'otro'],
      description: 'Rol de la empresa en la cadena de valor de la construccion.',
    },
    obra_types: {
      type: 'array',
      items: {
        type: 'string',
        enum: ['residencial', 'obra_civil', 'industrial', 'rehabilitacion', 'desconocido'],
      },
      description: 'Tipos de obra que realiza segun la informacion publica.',
    },
    needs_trc: {
      type: 'boolean',
      description: 'Encaja con un seguro Todo Riesgo Construccion (TRC).',
    },
    needs_decenal: {
      type: 'boolean',
      description: 'Encaja con un Seguro Decenal de Danos (edificacion nueva).',
    },
    risk_profile_summary: {
      type: 'string',
      description: 'Resumen breve del perfil de riesgo tecnico de la empresa.',
    },
    qualified: {
      type: 'boolean',
      description: 'Veredicto: encaja como prospecto para seguros de construccion.',
    },
    rejection_reason: {
      type: ['string', 'null'],
      description: 'Si no cualifica, motivo conciso y auditable. Null si cualifica.',
    },
  },
  required: [
    'icp_score',
    'actor_role',
    'obra_types',
    'needs_trc',
    'needs_decenal',
    'risk_profile_summary',
    'qualified',
    'rejection_reason',
  ],
};

const SYSTEM_PROMPT = [
  'Eres un analista de suscripcion de riesgos de una correduria de seguros de construccion,',
  'trabajando para un Agente Exclusivo de CASER Seguros en Espana.',
  'Tu cliente ideal (ICP) son promotoras, constructoras principales, cooperativas de',
  'viviendas y estudios de arquitectura con obra activa que necesitan Todo Riesgo',
  'Construccion (TRC) o Seguro Decenal de Danos.',
  'Analiza UNICAMENTE la informacion publica de empresa que se te facilita.',
  'Se riguroso y conservador: si la empresa no es un actor de la edificacion',
  '(p. ej. instaladora electrica, inmobiliaria de compraventa, reforma menor de',
  'particulares), su encaje es bajo. Justifica siempre el veredicto de forma auditable.',
].join(' ');

/**
 * Califica un lead corporativo contra el ICP de seguros de construccion.
 * @param {object} lead  { company, website, description, sector, location }
 * @returns {Promise<object>} objeto conforme a ICP_SCHEMA
 */
async function qualifyLead(lead) {
  const user = [
    'Evalua el encaje de esta empresa como prospecto de seguros de construccion.',
    '',
    `Razon social: ${lead.company || 'N/D'}`,
    `Web corporativa: ${lead.website || 'N/D'}`,
    `Sector declarado: ${lead.sector || 'N/D'}`,
    `Ubicacion: ${lead.location || 'N/D'}`,
    `Descripcion de negocio (publica): ${lead.description || 'N/D'}`,
    '',
    'Responde SOLO con el JSON del esquema. Preguntas clave a resolver:',
    '- Actua como promotora, constructora principal o subcontratista?',
    '- Que tipo de obras realiza (residencial, obra civil, industrial)?',
    '- Tiene proyectos que requieran TRC o Decenal?',
  ].join('\n');

  return completeJson({
    system: SYSTEM_PROMPT,
    user,
    schema: ICP_SCHEMA,
    maxTokens: 1500,
  });
}

module.exports = { qualifyLead, ICP_SCHEMA };
