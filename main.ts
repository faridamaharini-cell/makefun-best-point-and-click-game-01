// The Clockwork Lighthouse — hand-in program (Node 22, standard library only).
// The game is plain static files under game/ (game/index.html and its ES
// modules, no library, no network request). This program copies game/ and
// screenshots/ from beside this file to /output and writes /output/dossier.json,
// the summary the judge reads, with the vendored make.fun library.
//
// Play it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: game/ at most 993 files and 48 MiB, screenshots at most
// 4 files of 256 KiB, dossier text at most 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier written to ' + join(out, 'dossier.json'));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written: ' + reportRefusals(out, caps, err));
  process.exitCode = 1;
}

// Every refusal buildDossier would make, one line each: buildDossier stops at
// its first, so this re-checks the tree and the screenshots and lists them all.
function reportRefusals(dir: string, caps: DossierCaps, err: Error): string {
  const found: string[] = [];
  const n = (v: number): string => v.toLocaleString('en-US');
  const gameDir = join(dir, 'game');
  let entries = 0;
  let bytes = 0;
  const walk = (d: string): void => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      entries += 1;
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.isFile()) bytes += lstatSync(p).size;
      else found.push(`dossier: game/${p} is not a plain file`);
    }
  };
  try {
    walk(gameDir);
  } catch {
    found.push('dossier: game/ is missing or unreadable');
  }
  if (entries > 993) found.push(`dossier cap: game/ has ${n(entries)} entries (max 993)`);
  if (bytes > 50331648) found.push(`dossier cap: game/ is ${n(bytes)} bytes (max 48 MiB)`);
  if (!existsSync(join(gameDir, 'index.html'))) found.push('dossier: game/index.html is missing');
  const shotsDir = join(dir, 'screenshots');
  try {
    const shots = readdirSync(shotsDir).filter((f) => !f.startsWith('.')).sort();
    if (shots.length === 0) found.push('dossier: screenshots/ holds no image');
    if (shots.length > Math.min(caps.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES)) {
      found.push(`dossier cap: screenshots/ has ${n(shots.length)} files (max 4)`);
    }
    for (const name of shots) {
      const size = lstatSync(join(shotsDir, name)).size;
      if (size > Math.min(caps.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES, DOSSIER_MAX_BYTES)) {
        found.push(`dossier cap: screenshots/${name} is ${n(size)} bytes (max 256 KiB)`);
      }
    }
  } catch {
    found.push('dossier: screenshots/ is missing or unreadable');
  }
  const lines = found.length > 0 ? found : ['(no further detail found)'];
  return [
    `buildDossier refuses this entry (${lines.length === 1 ? '1 reason' : `${lines.length} reasons`}):`,
    ...lines.map((l) => `  ${l}`),
    `(buildDossier stopped at the first it met: ${err.message})`,
  ].join('\n');
}
