# orutec-website

Site institucional da ORUTEC (Next.js App Router, next-intl). Os pacotes `@orutec/ui` e
`@orutec/config` vivem no repositório `packages`.

## Primeira execução

Requer Node ≥ 22.13 e pnpm 10. Enquanto os pacotes não estiverem publicados, o site os instala a
partir de `vendor/*.tgz`. Com os dois repositórios lado a lado:

```bash
cd packages && pnpm install && pnpm pack:website
cd ../website && pnpm install
cp .env.example .env.local
pnpm dev               # http://localhost:3000
```

Faça commit dos arquivos em `vendor/` e do `pnpm-lock.yaml`, para que o CI e a hospedagem consigam
instalar.

Ao alterar os pacotes, repita `pnpm pack:website` e rode
`pnpm update @orutec/ui @orutec/config`. Se a versão mudar, ajuste o nome do `.tgz` no
`package.json`.

## Depois de publicar os pacotes

```bash
pnpm add @orutec/ui@^0.1.0
pnpm add -D @orutec/config@^0.1.0
rm -rf vendor
```

Para registry privado, configure o token no `.npmrc` do usuário ou do CI, nunca no repositório.

## Comandos

`pnpm dev`, `pnpm build`, `pnpm start`, `pnpm check`, `pnpm typecheck`, `pnpm lint`,
`pnpm format` e `pnpm verify`.

## Conteúdo

- **Idiomas:** `pt-BR` (padrão), `en`, `es`, `fr`. Novo idioma: `src/i18n/routing.ts`,
  `messages/<código>.json`, `LanguageSwitcher.tsx`, `src/lib/metadata.ts` e
  `scripts/check-messages.mjs`.
- **Nova página:** crie em `src/app/[locale]/` e inclua o caminho em `src/lib/metadata.ts` e
  `src/app/sitemap.ts`.
- **Novo produto:** adicione em `src/content/solutions.ts` e inclua
  `Solutions.products.<id>.description` nos quatro idiomas.

## Pendências externas

- Criar a caixa `contato@orutec.com` ou definir `NEXT_PUBLIC_CONTACT_EMAIL`.
- Revisão jurídica da política de privacidade (LGPD) e dados da empresa responsável.
- Revisão das traduções por falantes nativos.
- Domínio, DNS e hospedagem.
