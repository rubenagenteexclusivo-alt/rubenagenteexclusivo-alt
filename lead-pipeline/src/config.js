'use strict';

require('dotenv').config();

/**
 * Configuracion central del pipeline. Toda la parametrizacion sensible
 * (claves, endpoints, umbrales) se lee de variables de entorno para no
 * dejar secretos en el repositorio.
 */
const CONFIG = {
  anthropicKey: process.env.ANTHROPIC_API_KEY,

  // Modelo de Claude. Opus 5.5 es el mas capaz para razonamiento de negocio.
  model: process.env.CLAUDE_MODEL || 'claude-opus-5-5',

  // Salida: 'file' | 'webhook' | 'hubspot'
  exportTarget: (process.env.EXPORT_TARGET || 'file').toLowerCase(),
  webhookUrl: process.env.MAKE_WEBHOOK_URL,
  hubspotToken: process.env.HUBSPOT_TOKEN,

  // Umbral de calificacion ICP (0-100).
  icpMinScore: Number.parseInt(process.env.ICP_MIN_SCORE || '60', 10),

  // Si true, no se realiza ninguna llamada de salida externa.
  dryRun: String(process.env.DRY_RUN || 'false').toLowerCase() === 'true',

  // Rate limiting: pausa entre leads para respetar limites de API (no evasion).
  rateLimitMs: Number.parseInt(process.env.RATE_LIMIT_MS || '1200', 10),

  // Rutas de datos.
  // Rutas de datos. Los datos reales (empresas y clientes) deben vivir fuera
  // de git: ver INPUT_FILE / SUPPRESSION_FILE / OUTPUT_DIR en .env.example.
  // Los valores por defecto son solo los ficheros de ejemplo del repositorio.
  paths: {
    input: process.env.INPUT_FILE || 'data/sample-leads.json',
    suppression: process.env.SUPPRESSION_FILE || 'data/suppression-list.json',
    outputDir: process.env.OUTPUT_DIR || 'data/output',
  },
};

/**
 * Valida la configuracion minima necesaria antes de arrancar.
 * @returns {string[]} lista de errores (vacia si todo correcto)
 */
function validateConfig() {
  const errors = [];
  if (!CONFIG.anthropicKey) {
    errors.push('Falta ANTHROPIC_API_KEY en el entorno (.env).');
  }
  if (CONFIG.exportTarget === 'webhook' && !CONFIG.webhookUrl && !CONFIG.dryRun) {
    errors.push('EXPORT_TARGET=webhook pero falta MAKE_WEBHOOK_URL.');
  }
  if (CONFIG.exportTarget === 'hubspot' && !CONFIG.hubspotToken && !CONFIG.dryRun) {
    errors.push('EXPORT_TARGET=hubspot pero falta HUBSPOT_TOKEN.');
  }
  if (Number.isNaN(CONFIG.icpMinScore) || CONFIG.icpMinScore < 0 || CONFIG.icpMinScore > 100) {
    errors.push('ICP_MIN_SCORE debe ser un numero entre 0 y 100.');
  }
  return errors;
}

module.exports = { CONFIG, validateConfig };
