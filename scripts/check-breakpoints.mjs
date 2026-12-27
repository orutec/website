// Media queries não aceitam var(): garante que o CSS use apenas os breakpoints de @orutec/ui.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { tokens } from '@orutec/ui/tokens';

const source = fileURLToPath(new URL('../src/', import.meta.url));
const allowed = new Set(Object.values(tokens.breakpoint));
const invalid = [];

for (const file of readdirSync(source, { recursive: true })) {
  if (!file.endsWith('.css')) continue;
  const css = readFileSync(join(source, file), 'utf8');
  for (const [, width] of css.matchAll(/@media[^{]*?(?:min|max)-width:\s*([^)]+)\)/g)) {
    if (!allowed.has(width)) invalid.push(`${file}: ${width}`);
  }
}

if (invalid.length) {
  console.error('Breakpoints fora dos tokens:', invalid);
  process.exit(1);
}
console.warn('Breakpoints consistentes com os tokens.');
