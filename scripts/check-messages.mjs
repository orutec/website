// Falha se algum idioma tiver chaves a mais, a menos ou argumentos diferentes do pt-BR.
import { readFileSync } from 'node:fs';

const directory = new URL('../messages/', import.meta.url);
const load = (locale) => JSON.parse(readFileSync(new URL(`${locale}.json`, directory), 'utf8'));

const flatten = (tree, prefix = '') =>
  Object.entries(tree).flatMap(([key, value]) =>
    typeof value === 'object'
      ? flatten(value, `${prefix}${key}.`)
      : [`${prefix}${key} ${(value.match(/\{\w+\}/g) ?? []).sort().join('')}`.trim()],
  );

const reference = flatten(load('pt-BR'));
let failed = false;

for (const locale of ['en', 'es', 'fr']) {
  const keys = flatten(load(locale));
  const missing = reference.filter((key) => !keys.includes(key));
  const extra = keys.filter((key) => !reference.includes(key));
  if (missing.length || extra.length) {
    failed = true;
    console.error(locale, { missing, extra });
  }
}

if (failed) process.exit(1);
console.warn(`Traduções consistentes (${reference.length} chaves, 4 idiomas).`);
