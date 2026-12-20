// Funniest One-Line Out-of-Office Auto-Reply — make.fun entry.
// Hand-in program: writes the one-liner to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "I'm currently out of office and will respond to your email with the same enthusiasm I had for leaving — eventually.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
