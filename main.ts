// The World Today — Friday 27 November 2026 (make.fun news-image-20261127)
// Copies the poster beside this file to the output directory, byte for byte.
// Local test: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// Make sure the output directory exists before copying (no-op if it already does).
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
