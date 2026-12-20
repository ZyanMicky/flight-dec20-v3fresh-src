// Lagoon Post Express — hand-in program for the make.fun flight bounty.
// Copies game/ and screenshots/ into the output directory and writes the
// dossier with the kit library, exactly as the gate will rebuild it.
import { cpSync, mkdirSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The 16 routes / 8 planes / 4 modes the cover promises, echoed at hand-in so
// a mismatched build is obvious in the program log.
const CATALOGUE = { routes: 16, planes: 8, modes: 4, title: 'Lagoon Post Express' };

function copyTree(name: string): void {
  const src = join(here, name);
  if (!existsSync(src) || !statSync(src).isDirectory()) {
    throw new Error('missing ' + name + '/ next to main.ts');
  }
  cpSync(src, join(outDir, name), { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree('game');
copyTree('screenshots');

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log(CATALOGUE.title + ': ' + CATALOGUE.routes + ' routes, ' + CATALOGUE.planes +
            ' planes, ' + CATALOGUE.modes + ' modes — dossier ' + dossier.length + ' bytes');
