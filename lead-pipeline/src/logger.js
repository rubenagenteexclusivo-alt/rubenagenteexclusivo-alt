'use strict';

const fs = require('fs');
const path = require('path');
const { CONFIG } = require('./config');

/**
 * Sistema de trazabilidad y logs (principio de responsabilidad proactiva / RGPD).
 *
 * Registra en consola y en un fichero JSONL cada decision tomada sobre un lead:
 * por que se descarto en calificacion, por que se suprimio, o que se exporto.
 * El registro auditable es util tanto para depurar como para acreditar el
 * cumplimiento normativo ante la AEPD.
 */

const LOG_FILE = path.join(CONFIG.paths.outputDir, 'pipeline.log.jsonl');

function ensureDir() {
  fs.mkdirSync(CONFIG.paths.outputDir, { recursive: true });
}

/**
 * Registra un evento estructurado.
 * @param {string} level  'info' | 'warn' | 'error'
 * @param {string} stage  etapa del pipeline (qualify, suppression, export...)
 * @param {string} company  razon social del lead (o '-')
 * @param {string} message  descripcion legible
 * @param {object} [meta]  datos adicionales (score, motivo, etc.)
 */
function log(level, stage, company, message, meta = {}) {
  const entry = {
    ts: new Date().toISOString(),
    level,
    stage,
    company,
    message,
    ...meta,
  };

  const tag = `[${entry.ts}] [${stage.toUpperCase()}] ${company} -> ${message}`;
  if (level === 'error') console.error(tag);
  else if (level === 'warn') console.warn(tag);
  else console.log(tag);

  try {
    ensureDir();
    fs.appendFileSync(LOG_FILE, JSON.stringify(entry) + '\n', 'utf8');
  } catch (err) {
    // No dejamos que un fallo de log rompa el pipeline; lo avisamos por consola.
    console.error(`[LOGGER] No se pudo escribir el log: ${err.message}`);
  }
}

module.exports = {
  info: (stage, company, message, meta) => log('info', stage, company, message, meta),
  warn: (stage, company, message, meta) => log('warn', stage, company, message, meta),
  error: (stage, company, message, meta) => log('error', stage, company, message, meta),
  LOG_FILE,
};
