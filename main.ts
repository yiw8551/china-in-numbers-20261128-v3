// Hand-in program for the "China in Numbers" statistics atlas (Node 22, standard library only).
//
// The site itself is the plain static file tree in app/: no build step, no network
// requests, everything it shows is held in its own files. This program's only job is
// to deliver it — copy app/ and screenshots/ into the output directory and write the
// dossier the judge reads, using the kit's vendored library so the bytes match what
// the scorer rebuilds on its side.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR pointing at the target:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(fromName, toName) {
  const from = join(repoRoot, fromName);
  if (!existsSync(from)) return;
  mkdirSync(join(outputDir, toName), { recursive: true });
  cpSync(from, join(outputDir, toName), { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree('app', 'app');
copyTree('screenshots', 'screenshots');

// The caps below are the scorer's own (see the bounty rules): the dossier text is
// capped at 160 KiB, at most 4 screenshots of 256 KiB each ride along, and app/ may
// hold at most 993 entries totalling 16 MiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
