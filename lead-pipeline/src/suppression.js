'use strict';

const fs = require('fs');
const { CONFIG } = require('./config');

/**
 * Modulo de Exclusion (Supresion).
 *
 * Antes de exportar cualquier lead se comprueba contra una lista local de
 * exclusion. Se suprime si:
 *   - la empresa ya es cliente de CASER,
 *   - solicito no ser contactada (baja / unsubscribe),
 *   - su dominio o CIF esta en la lista negra.
 *
 * Esto garantiza el cumplimiento normativo continuo (respeto de bajas,
 * evitar doble contacto) y es un requisito de responsabilidad proactiva.
 */

let suppressionSet = null;

/**
 * Carga (una vez) la lista de supresion desde disco y la indexa.
 * @returns {{ companies:Set<string>, domains:Set<string>, cifs:Set<string> }}
 */
function loadSuppression() {
  if (suppressionSet) return suppressionSet;

  // Falla en cerrado: sin lista de supresion no se procesa ningun lead, para
  // no contactar nunca a un cliente o a una baja por una ruta mal configurada.
  if (!fs.existsSync(CONFIG.paths.suppression)) {
    throw new Error(`No se encontro la lista de supresion: ${CONFIG.paths.suppression}`);
  }
  let raw;
  try {
    raw = JSON.parse(fs.readFileSync(CONFIG.paths.suppression, 'utf8'));
  } catch (err) {
    throw new Error(`No se pudo leer la lista de supresion: ${err.message}`);
  }

  suppressionSet = {
    companies: new Set((raw.companies || []).map(normalize)),
    domains: new Set((raw.domains || []).map(normalizeDomain)),
    cifs: new Set((raw.cifs || []).map((c) => String(c).trim().toUpperCase())),
  };
  return suppressionSet;
}

function normalize(value) {
  return String(value || '').trim().toLowerCase();
}

function normalizeDomain(value) {
  return normalize(value)
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/.*$/, '');
}

/**
 * Comprueba si un lead debe suprimirse.
 * @param {object} lead
 * @returns {{ suppressed:boolean, reason:(string|null) }}
 */
function checkSuppression(lead) {
  const list = loadSuppression();

  if (lead.company && list.companies.has(normalize(lead.company))) {
    return { suppressed: true, reason: 'Empresa en lista de exclusion (cliente actual o baja).' };
  }
  if (lead.website && list.domains.has(normalizeDomain(lead.website))) {
    return { suppressed: true, reason: 'Dominio en lista de exclusion (baja / unsubscribe).' };
  }
  if (lead.cif && list.cifs.has(String(lead.cif).trim().toUpperCase())) {
    return { suppressed: true, reason: 'CIF en lista de exclusion.' };
  }
  return { suppressed: false, reason: null };
}

module.exports = { checkSuppression, loadSuppression };
