// Explain a modern job to grandma in one sentence of at most 25 words.
// Cloud engineering, translated into filing cabinets in the sky.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Grandma, I'm a cloud engineer: I repair the invisible filing cabinets companies rent in the sky, mostly by turning them off and on.";

const words = line.replace(/[:.,!?]/g, ' ').split(/\s+/).filter(Boolean);
if (line.includes('\n')) throw new Error('the explanation must be one line');
if (words.length > 25) throw new Error(`the explanation rambled: ${words.length} words, gate is 25`);
if (line.length > 200) throw new Error(`the explanation is ${line.length} characters, gate is 200`);
if (!/Grandma|cloud engineer|filing/i.test(line)) throw new Error('grandma got lost');
if (line !== line.trim()) throw new Error('the explanation left stray spaces at the edges');
if (line.includes('  ')) throw new Error('the explanation stumbled over a double space');
if (!line.endsWith('.')) throw new Error('the explanation never finished its sentence');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`grandma explanation handed in (${words.length}/25 words, ${line.length}/200 characters):`);
console.log(line);
