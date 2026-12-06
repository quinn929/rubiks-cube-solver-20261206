import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const min2phase = require('./min2phase.js');

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const ids = readdirSync(I).sort();
min2phase.initFull();
const search = new min2phase.Search();

const answers: Record<string, string> = {};
const lens: Record<string, number> = {};
const probes: Record<string, number> = {};
const facelets: Record<string, string> = {};

ids.forEach((id) => {
  const facelet = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  facelets[id] = facelet;
  let sol = search.solution(facelet, 18, 150000);
  const used = search.probe;
  if (sol.startsWith('Error')) sol = search.solution(facelet, 19, 30000);
  if (sol.startsWith('Error')) sol = search.solution(facelet, 20, 30000);
  if (sol.startsWith('Error')) sol = search.solution(facelet, 21, 30000);
  if (sol.startsWith('Error')) sol = search.solution(facelet, 22, 30000);
  answers[id] = sol.trim();
  lens[id] = sol.trim().split(/\s+/).length;
  probes[id] = used;
});

const cands = ids.filter((id) => lens[id] === 18).sort((a, b) => probes[a] - probes[b]);
for (const id of cands) {
  const alt = search.solution(facelets[id], 17, 120000);
  if (!alt.startsWith('Error')) {
    const len = alt.trim().split(/\s+/).length;
    if (len < lens[id]) {
      answers[id] = alt.trim();
      lens[id] = len;
    }
  }
}

ids.forEach((id) => {
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), answers[id] + '\n');
});
