'use strict';

const fs = require('fs');
const { CONFIG, validateConfig } = require('./src/config');
const { processLeadsPipeline } = require('./src/pipeline');
const { loadSuppression } = require('./src/suppression');

/**
 * Punto de entrada del pipeline conforme de leads de construccion.
 *
 * Uso:
 *   node index.js                 # ejecucion normal (segun EXPORT_TARGET)
 *   DRY_RUN=true node index.js    # prueba sin exportacion externa
 *
 * Lee los leads de INPUT_FILE y la supresion de SUPPRESSION_FILE (ver .env.example).
 */
async function main() {
  const errors = validateConfig();
  if (errors.length > 0) {
    console.error('Configuracion invalida:');
    for (const e of errors) console.error(`  - ${e}`);
    console.error('\nRevisa tu fichero .env (copia .env.example).');
    process.exit(1);
  }

  // La lista de supresion se carga antes de tocar ningun lead: si falta o no
  // se puede leer, el pipeline se detiene aqui con un unico aviso.
  try {
    loadSuppression();
  } catch (err) {
    console.error(err.message);
    console.error('Sin lista de supresion no se procesa ningun lead. Revisa SUPPRESSION_FILE.');
    process.exit(1);
  }

  const inputFile = CONFIG.paths.input;
  if (!fs.existsSync(inputFile)) {
    console.error(`No se encontro el fichero de leads: ${inputFile}`);
    process.exit(1);
  }

  let leads;
  try {
    leads = JSON.parse(fs.readFileSync(inputFile, 'utf8'));
  } catch (err) {
    console.error(`No se pudo leer/parsear ${inputFile}: ${err.message}`);
    process.exit(1);
  }

  if (!Array.isArray(leads)) {
    console.error('El fichero de leads debe contener un array JSON.');
    process.exit(1);
  }

  const { stats } = await processLeadsPipeline(leads);

  console.log('\n===== RESUMEN =====');
  console.log(`Total prospectos : ${stats.total}`);
  console.log(`Suprimidos       : ${stats.suppressed}`);
  console.log(`Descartados ICP  : ${stats.rejected}`);
  console.log(`Exportados       : ${stats.exported}`);
  console.log(`Errores          : ${stats.errors}`);
}

main().catch((err) => {
  console.error(`Error fatal: ${err.message}`);
  process.exit(1);
});
