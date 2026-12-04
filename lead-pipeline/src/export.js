'use strict';

const fs = require('fs');
const path = require('path');
const axios = require('axios');
const { CONFIG } = require('./config');
const logger = require('./logger');

/**
 * Conexion de Salida y Cumplimiento.
 *
 * Inyecta UNICAMENTE los leads cualificados positivamente hacia el ecosistema
 * comercial. Destinos soportados (EXPORT_TARGET):
 *   - file    : vuelca a data/output/ (JSON + CSV), sin llamadas externas.
 *   - webhook : POST a un webhook de Make.com / Zapier.
 *   - hubspot : POST a la API de contactos de HubSpot.
 *
 * En modo DRY_RUN no se realiza ninguna llamada externa: solo se registra.
 * La supresion (bajas/clientes) se aplica ANTES de llegar aqui, en el pipeline.
 */

// Acumulador en memoria para el volcado a fichero.
const fileBuffer = [];

/**
 * Exporta un lead cualificado al destino configurado.
 * @param {object} payload  lead + resultado ICP + copy comercial
 * @returns {Promise<{ ok:boolean, target:string, detail?:string }>}
 */
async function exportLead(payload) {
  const company = payload.company || '-';

  if (CONFIG.dryRun) {
    logger.info('export', company, 'DRY_RUN: exportacion simulada (sin llamada externa).');
    fileBuffer.push(payload);
    return { ok: true, target: 'dry-run' };
  }

  switch (CONFIG.exportTarget) {
    case 'webhook':
      return exportToWebhook(payload, company);
    case 'hubspot':
      return exportToHubspot(payload, company);
    case 'file':
    default:
      fileBuffer.push(payload);
      logger.info('export', company, 'Lead almacenado para volcado a fichero.');
      return { ok: true, target: 'file' };
  }
}

async function exportToWebhook(payload, company) {
  try {
    await axios.post(CONFIG.webhookUrl, payload, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 15000,
    });
    logger.info('export', company, 'Enviado al webhook (Make/Zapier) correctamente.');
    return { ok: true, target: 'webhook' };
  } catch (err) {
    logger.error('export', company, `Fallo al enviar al webhook: ${err.message}`);
    return { ok: false, target: 'webhook', detail: err.message };
  }
}

async function exportToHubspot(payload, company) {
  // Mapeo minimo a propiedades estandar de contacto/empresa de HubSpot.
  const body = {
    properties: {
      name: payload.company,
      domain: normalizeDomain(payload.website),
      icp_score: payload.icp && payload.icp.icp_score,
      lifecyclestage: 'lead',
      hs_lead_status: 'NEW',
      notes: buildNote(payload),
    },
  };
  try {
    await axios.post('https://api.hubapi.com/crm/v3/objects/companies', body, {
      headers: {
        Authorization: `Bearer ${CONFIG.hubspotToken}`,
        'Content-Type': 'application/json',
      },
      timeout: 15000,
    });
    logger.info('export', company, 'Creado en HubSpot correctamente.');
    return { ok: true, target: 'hubspot' };
  } catch (err) {
    const detail = err.response ? JSON.stringify(err.response.data) : err.message;
    logger.error('export', company, `Fallo al crear en HubSpot: ${detail}`);
    return { ok: false, target: 'hubspot', detail };
  }
}

function buildNote(payload) {
  const copy = payload.copy || {};
  const icp = payload.icp || {};
  return [
    `ICP Score: ${icp.icp_score}`,
    `Rol: ${icp.actor_role}`,
    `Productos: ${(copy.recommended_products || []).join(', ')}`,
    `Icebreaker: ${copy.icebreaker || ''}`,
  ].join(' | ');
}

function normalizeDomain(url) {
  return String(url || '')
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/.*$/, '');
}

/**
 * Vuelca a disco los leads acumulados (JSON estructurado + CSV) cuando el
 * destino es 'file' o en modo DRY_RUN. Idempotente por ejecucion.
 * @returns {{ json:(string|null), csv:(string|null), count:number }}
 */
function flushToFiles() {
  if (fileBuffer.length === 0) return { json: null, csv: null, count: 0 };

  fs.mkdirSync(CONFIG.paths.outputDir, { recursive: true });
  const jsonPath = path.join(CONFIG.paths.outputDir, 'leads_qualified.json');
  const csvPath = path.join(CONFIG.paths.outputDir, 'leads_qualified.csv');

  fs.writeFileSync(jsonPath, JSON.stringify(fileBuffer, null, 2), 'utf8');
  fs.writeFileSync(csvPath, toCsv(fileBuffer), 'utf8');

  return { json: jsonPath, csv: csvPath, count: fileBuffer.length };
}

function toCsv(rows) {
  const header = [
    'company', 'website', 'cif', 'icp_score', 'actor_role',
    'needs_trc', 'needs_decenal', 'recommended_products', 'icebreaker',
  ];
  const lines = [header.join(',')];
  for (const r of rows) {
    const icp = r.icp || {};
    const copy = r.copy || {};
    lines.push([
      csvCell(r.company),
      csvCell(r.website),
      csvCell(r.cif),
      csvCell(icp.icp_score),
      csvCell(icp.actor_role),
      csvCell(icp.needs_trc),
      csvCell(icp.needs_decenal),
      csvCell((copy.recommended_products || []).join('; ')),
      csvCell(copy.icebreaker),
    ].join(','));
  }
  return lines.join('\n');
}

function csvCell(value) {
  const s = value === undefined || value === null ? '' : String(value);
  // Escapado CSV: comillas dobles y envoltura si hay comas/saltos.
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

module.exports = { exportLead, flushToFiles };
