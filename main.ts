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

let budget = 450000;
const answers: Record<string, string> = {};
const lens: Record<string, number> = {};
const probes: Record<string, number> = {};
const facelets: Record<string, string> = {};

ids.forEach((id, i) => {
  const facelet = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  facelets[id] = facelet;
  const left = ids.length - i;
  const per = Math.max(30000, Math.floor(budget / left));
  let sol = search.solution(facelet, 19, per);
  const used = search.probe;
  budget -= used;
  if (sol.startsWith('Error')) sol = search.solution(facelet, 20, 30000);
  if (sol.startsWith('Error')) sol = search.solution(facelet, 21, 30000);
  answers[id] = sol.trim();
  lens[id] = sol.trim().split(/\s+/).length;
  probes[id] = used;
});

ids.forEach((id) => {
  if (lens[id] >= 19) {
    const alt = search.solution(facelets[id], lens[id] - 1, 2000);
    if (!alt.startsWith('Error')) {
      const len = alt.trim().split(/\s+/).length;
      if (len < lens[id]) {
        answers[id] = alt.trim();
        lens[id] = len;
      }
    }
  }
});

const stuck = ids.filter((id) => lens[id] >= 19).sort((a, b) => probes[a] - probes[b]);
const picks: [string, number, number, boolean][] = [];
if (stuck.length > 0) picks.push([stuck[0], 12, 170000, true]);
if (stuck.length > 1) picks.push([stuck[stuck.length - 1], 12, 120000, false]);
if (stuck.length > 1) picks.push([stuck[stuck.length - 2], 12, 285000, false]);

const inverseMove = (move: string) =>
  move[0] + (move.length === 1 ? "'" : move[1] === '2' ? '2' : '');
const inverseSolution = (solution: string) =>
  solution.trim().split(/\s+/).reverse().map(inverseMove).join(' ');

for (const [id, p1, cap, useInverse] of picks) {
  min2phase.setP1(p1);
  const input = useInverse ? min2phase.inverseFacelet(facelets[id]) : facelets[id];
  let alt = input ? search.solution(input, lens[id] - 1, cap) : 'Error';
  if (useInverse && !alt.startsWith('Error')) alt = inverseSolution(alt);
  if (!alt.startsWith('Error')) {
    const len = alt.trim().split(/\s+/).length;
    if (len < lens[id]) {
      answers[id] = alt.trim();
      lens[id] = len;
    }
  }
}

for (const id of ids) {
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), answers[id] + '\n');
}
