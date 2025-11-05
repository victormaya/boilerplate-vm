# Boilerplate Next.js (com Turbopack) - Explicação

Este repositório é um boilerplate Next.js (versão 15) com TypeScript, experimentalmente configurado para usar o Turbopack. Ele já vem com configurações básicas para desenvolvimento, linting, formatação e algumas dependências úteis para projetos React/Next modernos.

## Visão geral

- Framework: `Next.js` (App Router, diretório `app/`)
- Linguagem: `TypeScript`
- Bundler experimental em scripts de desenvolvimento: `--turbopack`
- Lint: `ESLint` (configuração em `eslint.config.mjs`)
- Formatação: `Prettier`

## Como executar

- Desenvolver (modo dev com Turbopack):
  npm run dev

- Build de produção (usa Turbopack na CLI):
  npm run build

- Iniciar servidor em produção:
  npm start

- Lint:
  npm run lint

- Formatar com Prettier:
  npm run format

- Verificar formatação:
  npm run format:check

Se você quiser executar sem Turbopack, remova a flag `--turbopack` do script `dev` ou `build` no `package.json`.

## Estrutura importante do projeto

- `src/app/` — rota principal do App Router do Next.js. Ex.: a página inicial está em `src/app/(Home)/page.tsx`.
- `src/app/globals.css` — CSS global aplicável a todo o app.
- `public/` — ativos estáticos (imagens, favicon, etc.).
- `src/components/` — componentes reutilizáveis (Button, Card, ThemeSwitcher, ContactForm...).
- `src/context/SettingsContext.tsx` — exemplo de Context API para configurações/tema.
- `src/lib/schemas/` — validações de formulários (ex.: `contactSchema.ts`).
- `next.config.ts` — configurações do Next (aqui com opção experimental `turbo.root`).
- `tsconfig.json` — configuração do TypeScript, com alias `@/*` -> `src/*`.
- `eslint.config.mjs` — configuração do ESLint (estende `next/core-web-vitals` e integra Prettier).

## Dependências e utilitários incluídos

Algumas dependências já instaladas e prontas para uso:

- `react`, `react-dom` (React 19)
- `next` (Next.js 15)
- `typescript`, `@types/*`
- `eslint`, `@eslint/eslintrc`, `eslint-config-next`
- `prettier`
- Forms/validações: `react-hook-form`, `@hookform/resolvers`, `yup`, `zod`
- UI helpers: `react-select`, `react-datepicker`, `react-feather`
- HTTP: `axios`
- Autenticação: `next-auth`
- Cookies: `cookies-next`
- Utilitários: `date-fns`, `react-toastify`

Essas bibliotecas são exemplos comuns; remova ou adicione conforme suas necessidades.

## Observações importantes

- O flag `--turbopack` usado nos scripts é experimental. Caso encontre problemas, rode os scripts sem ele (`next dev` / `next build`).
- A configuração de paths no `tsconfig.json` permite importar com `@/` (ex.: `import Button from '@/components/Button'`).
- O arquivo `next-env.d.ts` é gerado pelo Next e não deve ser editado manualmente.
- Arquivos de build e caches do Next ficam em `.next/` — não commite esse diretório.

## Como estender este boilerplate

- Adicione rotas no diretório `src/app/` seguindo o App Router do Next.
- Crie componentes em `src/components/` e estilize com módulos CSS (`*.module.css`) ou com sua solução preferida.
- Configure providers (ex.: Theme, Auth) em `src/app/layout.tsx` ou no contexto apropriado.

---

Se precisar de um README com mais detalhes (ex.: exemplos de código, CI/CD, deploy no Vercel), informe quais tópicos quer que eu adicione.
