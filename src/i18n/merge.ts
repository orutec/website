type Tree = { [key: string]: string | Tree };

/** Completa chaves ausentes de um idioma com as do idioma padrão. */
export function mergeMessages<T extends Tree>(fallback: T, messages: Tree): T {
  const result: Tree = { ...fallback };
  for (const [key, value] of Object.entries(messages)) {
    const base = result[key];
    result[key] =
      typeof value === 'object' && typeof base === 'object' ? mergeMessages(base, value) : value;
  }
  return result as T;
}
