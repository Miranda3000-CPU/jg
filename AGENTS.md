# AGENTS.md — jg (jeielmiranda.com.br)

Site pessoal de Jeiel Miranda em Astro 7 + TypeScript, hospedado na Vercel. Leia este arquivo antes de alterar qualquer coisa; o README.md é a documentação para humanos e a wiki (`jg.wiki`, repositório separado) explica o funcionamento do sistema.

## Comandos

```bash
npm install        # instala dependências e os hooks do Husky (script prepare)
npm run dev        # http://localhost:4321
npm run build      # build de produção (valida o site inteiro)
npm run check      # format:check + lint + test — rode antes de concluir
npm run format     # Prettier --write (só rode com intenção, ele reformata o repo)
npm test           # Vitest, testes em src/lib/*.test.ts
npm run typecheck  # astro check
```

## Regras obrigatórias

- **Commits em Conventional Commits.** O hook `commit-msg` valida com commitlint (`feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, ...). Ex.: `feat(concursos): ordenar por vagas`. Sem isso o commit é recusado pelo hook.
- **Pre-commit roda lint-staged** (ESLint --fix + Prettier) só nos arquivos staged. Não faça `--no-verify` para contornar.
- **Não commite segredos.** `CMS_SECRET`, `CMS_USERS_JSON`, `GITHUB_TOKEN` e `.env` nunca entram no repositório. `localhost-key.pem` e `localhost.pem` já estão commitados, mas **não são usados por nenhum código** (nada em `src/` ou `astro.config.mjs` os referencia) — não os use como base para nada e não adicione novas chaves ao repo.
- **Não invente fatos sobre o site.** Afirme só o que o código comprova (ver `public/llms.txt`, regras de não-invenção). O blog não tem tags/categorias nem barra de leitura; a única barra de progresso é a da linha do tempo em `/portfolio/`.
- **Não quebre o build.** `npm run build` precisa passar; ele gera o sitemap e o PWA.

## Mapa do código

- `src/pages/` — rotas. `index.astro` (Hero + Cards), `portfolio.astro` (linha do tempo + barra de progresso GSAP), `concursos.astro` (filtros client-side), `admin.astro` (editor, 1000+ linhas, script inline grande — edite com cuidado), `projetos.astro` (lista curada em código), `curriculo.astro` (redirect 301 para `/portfolio/`).
- `src/components/` — `Header.astro` (nav principal: Início, Sobre, Projetos, Formação, Blog, Concursos, Contato), `Cards.astro` (cartões da home), `BaseHead.astro` (meta + tema claro/escuro), `Hero.astro`, `Footer.astro`.
- `src/content/blog/*.md` — artigos. Frontmatter validado por `src/content.config.ts`: `title`, `description`, `pubDate`, `updatedDate?`, `heroImage?`, `author` (só `Jeiel Miranda`, `Giovanna Miranda` ou os dois). **Prettier não formata esses arquivos** (ver `.prettierignore`) para não gerar diff de prosa.
- `src/lib/` — lógica testável, sempre com teste em `*.test.ts` ao mudar:
  - `posts.ts` — `slugify`, `buildMarkdown`/`parseMarkdown`, `toDateInputValue`.
  - `concursos.ts` — `fetchConcursos` faz scraping de `concursosnobrasil.com` (regex sobre o HTML) com cache em memória de 1 h. O formato da origem pode mudar sem aviso: se o scraping quebrar, o problema provável está no `ROW_RE`/seletores aqui, não na página.
  - `auth.ts` — sessão HMAC (`cms_auth`, 7 dias), comparação em tempo constante, senhas com mínimo de 12 caracteres.
  - `github.ts` — API de Conteúdo do GitHub (ler/listar/salvar posts). Branch padrão `master`.
  - `env.ts` — lê `process.env` ou `import.meta.env`.
- `src/pages/api/` — `concursos/[uf].ts` (valida UF, cache HTTP 1 h), `login/logout/session`, `posts`, `posts/[slug]`, `publish` (exige sessão; autor = usuário autenticado).
- `astro.config.mjs` — site `https://jeielmiranda.com.br`, adapter Vercel, MDX, sitemap, PWA (`@vite-pwa/astro`, `globIgnores` de `/admin/`).
- `public/llms.txt`, `public/llms-full.txt`, `public/ai.md` — índices para buscadores/IAs; ao mudar rotas ou escopo público, atualize-os.

## Convenções

- Formatação: Prettier (`prettier.config.mjs`: tabs, aspas simples, `printWidth: 120`, plugin Astro). Não discuta estilo no código — rode `npm run format`.
- Lint: ESLint flat (`eslint.config.mjs`): `js recommended` + `typescript-eslint recommended` + `eslint-plugin-astro recommended`. O único `any` anterior (GSAP carregado via CDN em `portfolio.astro`) foi tipado com interfaces mínimas — não reintroduza `any`.
- Testes: Vitest, ambiente `node`, arquivos `src/**/*.test.ts`. `fetchConcursos` é testado com `fetch` mockado (a origem real nunca é chamada nos testes).
- Estilo de escrita do site: pt-BR. Textos de interface e conteúdo seguem o tom do site; mensagens de commit e docs técnicas também em pt-BR.
- Branch principal: `master`. O histórico recente usa PRs por feature (`feat/...`, `fix/...`, `chore/...`).

## Ao atualizar a wiki

A wiki vive no repositório separado `jg.wiki` (clone `https://github.com/Miranda3000-CPU/jg.wiki.git`). Páginas em Markdown, `Home.md` é a entrada e `_Sidebar.md` é o menu. Se mudar o comportamento do sistema (rotas, filtros, barra de progresso, admin, concursos), atualize a wiki correspondente — ela é a fonte que explica o sistema ao leitor.
