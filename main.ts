// Lantern Tide — hand-in program.
//
// Running this file delivers the entry. It mirrors the game/ and
// screenshots/ folders sitting beside it into the output directory
// ($MAKEFUN_OUTPUT_DIR, or /output in the grader's container), then
// has the vendored make.fun library summarise the mirrored entry
// into dossier.json — the summary the judge reads, produced from
// the copies so the two can never drift apart.
//
// Nothing here needs the network or a build step: Node's standard
// library and vendor/makefun-game.ts cover everything. The game
// itself is game/index.html, one static file that plays offline
// in a desktop browser.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

// The limits this bounty judges by, travelling with the dossier
// call so an entry that breaks one fails loudly at hand-in time
// instead of quietly at scoring time.
const LIMITS: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1000,
};

const entryDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Mirror one payload folder across. The destination is wiped
// first: cpSync merges into whatever is already there, so without
// the wipe a re-run would leave behind files the entry no longer
// ships, and the dossier would describe them. The destination is
// then recreated, so the mirror also works when the source folder
// is absent (buildDossier then refuses on its own terms).
function mirrorFolder(name: 'game' | 'screenshots'): void {
  const from = join(entryDir, name);
  const to = join(outputDir, name);
  rmSync(to, { recursive: true, force: true });
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
mirrorFolder('game');
mirrorFolder('screenshots');

try {
  const dossier = buildDossier(outputDir, LIMITS);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // A refusal means no dossier was written; say why and fail the
  // run so a refused hand-in is never mistaken for a delivered one.
  console.error(`hand-in refused: ${err.message}`);
  process.exitCode = 1;
}
