// Copies public/space-demo/cadet-pixels.json (the Space Cadet's one source, shared with the app and MEOW BOY)
// into cadet-model.js, which loads synchronously everywhere it is used. `--check` exits 1 when they differ.
import {readFileSync, writeFileSync} from 'node:fs';

const jsonURL = new URL('../public/space-demo/cadet-pixels.json', import.meta.url);
const modelURL = new URL('../public/space-demo/cadet-model.js', import.meta.url);
const pattern = /\/\*cadet-pixels:begin\*\/[\s\S]*?\/\*cadet-pixels:end\*\//;

export function embedded(model, json) {
  return model.replace(pattern, () => `/*cadet-pixels:begin*/${JSON.stringify(JSON.parse(json))}/*cadet-pixels:end*/`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const model = readFileSync(modelURL, 'utf8');
  if (!pattern.test(model)) throw new Error('cadet-model.js has no cadet-pixels markers');
  const next = embedded(model, readFileSync(jsonURL, 'utf8'));
  if (process.argv.includes('--check')) {
    if (next !== model) {
      console.error('cadet-model.js is out of date: run node scripts/sync-cadet-pixels.mjs');
      process.exit(1);
    }
  } else if (next !== model) {
    writeFileSync(modelURL, next);
    console.log('cadet-model.js now carries cadet-pixels.json');
  }
}
