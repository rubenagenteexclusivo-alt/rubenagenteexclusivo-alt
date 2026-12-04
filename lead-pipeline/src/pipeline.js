'use strict';

const { CONFIG } = require('./config');
const logger = require('./logger');
const { checkSuppression } = require('./suppression');
const { qualifyLead } = require('./qualify');
const { personalizeLead } = require('./personalize');
const { exportLead, flushToFiles } = require('./export');

/**
 * Orquestador del pipeline conforme.
 *
 * Flujo por lead:
 *   [Supresion] -> [Calificacion ICP] -> [Personalizacion] -> [Exportacion]
 *
 * Cada bifurcacion (descarte por supresion, descarte por ICP, error) queda
 * registrada de forma auditable por logger.js.
 */

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Procesa una lista de leads corporativos.
 * @param {object[]} leads
 * @returns {Promise<object>} resumen de la ejecucion
 */
async function processLeadsPipeline(leads) {
  const stats = { total: leads.length, suppressed: 0, rejected: 0, exported: 0, errors: 0 };
  logger.info('pipeline', '-', `Inicio de procesamiento de ${leads.length} prospectos.`, {
    dryRun: CONFIG.dryRun,
    exportTarget: CONFIG.exportTarget,
    icpMinScore: CONFIG.icpMinScore,
  });

  for (const lead of leads) {
    const company = lead.company || '-';
    try {
      // 1. Supresion (bajas / clientes actuales / lista negra).
      const sup = checkSuppression(lead);
      if (sup.suppressed) {
        stats.suppressed += 1;
        logger.warn('suppression', company, `Descartado: ${sup.reason}`);
        continue;
      }

      // 2. Calificacion ICP con Claude.
      const icp = await qualifyLead(lead);
      const passesThreshold = icp.qualified && icp.icp_score >= CONFIG.icpMinScore;
      if (!passesThreshold) {
        stats.rejected += 1;
        logger.warn('qualify', company,
          `Descartado (ICP ${icp.icp_score}/${CONFIG.icpMinScore}): ${icp.rejection_reason || 'no cumple umbral'}`,
          { icp_score: icp.icp_score, actor_role: icp.actor_role });
        continue;
      }
      logger.info('qualify', company, `Cualificado (ICP ${icp.icp_score}).`, {
        actor_role: icp.actor_role,
        needs_trc: icp.needs_trc,
        needs_decenal: icp.needs_decenal,
      });

      // 3. Personalizacion comercial.
      const copy = await personalizeLead(lead, icp);
      logger.info('personalize', company, 'Copy comercial generado.');

      // 4. Exportacion al ecosistema comercial.
      const payload = { ...lead, icp, copy, processedAt: new Date().toISOString() };
      const result = await exportLead(payload);
      if (result.ok) {
        stats.exported += 1;
        logger.info('export', company, `Exportado (${result.target}).`);
      } else {
        stats.errors += 1;
        logger.error('export', company, `Error de exportacion: ${result.detail}`);
      }
    } catch (err) {
      stats.errors += 1;
      logger.error('pipeline', company, `Error procesando el lead: ${err.message}`);
    }

    // Rate limiting: buena practica de API (respetar limites, no evadir bloqueos).
    if (CONFIG.rateLimitMs > 0) await sleep(CONFIG.rateLimitMs);
  }

  // Volcado final a fichero si aplica (destino file o DRY_RUN).
  const flush = flushToFiles();
  if (flush.count > 0) {
    logger.info('pipeline', '-', `Volcados ${flush.count} leads a ${flush.json} y ${flush.csv}.`);
  }

  logger.info('pipeline', '-', 'Fin de procesamiento.', stats);
  return { stats, output: flush };
}

module.exports = { processLeadsPipeline };
