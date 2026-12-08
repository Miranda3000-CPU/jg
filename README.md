# jg — jeielmiranda.com.br

Site pessoal de Jeiel Miranda: portfólio, blog, formação e consulta de concursos públicos abertos no Brasil.

- **Site:** https://jeielmiranda.com.br
- **Stack:** Astro 7, TypeScript, MDX, Vercel (adapter + PWA)
- **Repositório:** https://github.com/Miranda3000-CPU/jg
- **Wiki:** https://github.com/Miranda3000-CPU/jg/wiki — explica como o sistema funciona, passo a passo

## Como o site funciona

O raciocínio é sempre do geral para o específico:

1. **Escolher o assunto** na página inicial (`/`) ou no cabeçalho: Sobre, Projetos, Formação, Blog, Concursos ou Contato.
2. **Refinar dentro do assunto** — por ano em Formação, por UF/órgão em Concursos, por data no Blog.
3. **Abrir o item** — artigo, certificado ou edital — e voltar pelo mesmo caminho.

A única barra de progresso do site está em **Formação** (`/portfolio/`): uma linha vertical ao lado da linha do tempo que se preenche conforme a rolagem da página (GSAP + ScrollTrigger, carregados via CDN; sem o CDN, o conteúdo continua acessível e a animação só não acontece). O blog **não** tem barra de leitura nem filtro por assunto — os posts são listados por data de publicação. Detalhes na wiki, em [Como funciona o sistema](https://github.com/Miranda3000-CPU/jg/wiki/Como-funciona-o-sistema).

## Rotas

| Rota                                             | O que é                                                                             |
| ------------------------------------------------ | ----------------------------------------------------------------------------------- |
| `/`                                              | Início: apresentação + cartões de navegação por assunto                             |
| `/about/`                                        | Sobre Jeiel Miranda                                                                 |
| `/projetos/`                                     | Lista curada de projetos e repositórios                                             |
| `/portfolio/`                                    | Formação e certificações: linha do tempo por ano, com barra de progresso de rolagem |
| `/blog/`                                         | Artigos, do mais recente ao mais antigo                                             |
| `/blog/:slug/`                                   | Artigo individual                                                                   |
| `/concursos/`                                    | Concursos abertos, por UF ou nacional                                               |
| `/curriculo/`                                    | Redireciona (301) para `/portfolio/`                                                |
| `/pix/`                                          | Doação via PIX                                                                      |
| `/admin/`                                        | Painel de publicação (restrito, ver abaixo)                                         |
| `/rss.xml`                                       | Feed RSS do blog                                                                    |
| `/api/concursos/:uf`                             | API de concursos (cache de 1 h)                                                     |
| `/api/login`, `/api/logout`, `/api/session`      | Sessão do painel                                                                    |
| `/api/posts`, `/api/posts/:slug`, `/api/publish` | Leitura e publicação de posts via GitHub                                            |

## Desenvolvimento

Pré-requisitos: Node.js 24 e npm.

```bash
npm install
npm run dev      # servidor local em http://localhost:4321
npm run build    # build de produção em ./dist/
npm run preview  # pré-visualiza o build localmente
```

| Comando                | Ação                                           |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento                    |
| `npm run build`        | Build de produção                              |
| `npm run preview`      | Pré-visualiza o build                          |
| `npm test`             | Testes com Vitest (`src/lib/*.test.ts`)        |
| `npm run test:watch`   | Testes em modo watch                           |
| `npm run lint`         | ESLint em todo o projeto                       |
| `npm run lint:fix`     | ESLint com correção automática                 |
| `npm run format`       | Prettier em todo o projeto                     |
| `npm run format:check` | Verifica a formatação sem alterar arquivos     |
| `npm run typecheck`    | `astro check` (tipos)                          |
| `npm run check`        | `format:check` + `lint` + `test`               |
| `npm run astro ...`    | CLI do Astro (`astro add`, `astro check`, ...) |

## Estrutura

```text
src/
  components/   # Header, Cards, Hero, Footer, BaseHead, ...
  content/
    blog/       # artigos em Markdown/MDX (frontmatter validado por schema)
  layouts/      # Layout.astro, BlogPost.astro
  lib/          # auth.ts, concursos.ts, github.ts, posts.ts, env.ts
  pages/
    api/        # rotas de API (concursos, login, posts, publish, session)
    blog/       # lista e página de artigo
    admin.astro # painel de publicação
    concursos.astro
    portfolio.astro  # linha do tempo + barra de progresso
    projetos.astro
  styles/       # global.css
public/
  llms.txt, llms-full.txt, ai.md  # índices para buscadores e IAs
  images/, fonts/, downloads/
```

- **Conteúdo do blog:** `src/content/blog/*.md` com frontmatter `title`, `description`, `pubDate`, `updatedDate` (opcional), `heroImage` (opcional) e `author` (`Jeiel Miranda`, `Giovanna Miranda` ou `Jeiel Miranda & Giovanna Miranda`). O schema está em `src/content.config.ts`.
- **Concursos:** `src/lib/concursos.ts` busca a página de cada UF em `concursosnobrasil.com`, extrai órgão/título/vagas da tabela e guarda em cache por 1 hora. A página `/concursos/` filtra por órgão no navegador e ordena por vagas ou por órgão; a UF inicial vem de `?uf=` (padrão: `pa`).
- **Formação:** `src/pages/portfolio.astro` mantém o catálogo de 24 certificados em código, agrupados por ano, com filtro por ano e visualização do documento em diálogo.

## Painel administrativo (`/admin`)

O painel publica posts criando/atualizando arquivos em `src/content/blog/` através da API de Conteúdo do GitHub. Configure as variáveis no ambiente de hospedagem (por exemplo, Vercel). **Nunca coloque senhas no repositório.**

| Variável         | Uso                                                                        |
| ---------------- | -------------------------------------------------------------------------- |
| `CMS_SECRET`     | Segredo aleatório forte para assinar as sessões (HMAC, validade de 7 dias) |
| `CMS_USERS_JSON` | Lista JSON com as contas individuais                                       |
| `GITHUB_TOKEN`   | Token com acesso de escrita ao repositório                                 |
| `GITHUB_OWNER`   | Dono do repositório (padrão: `Miranda3000-CPU`)                            |
| `GITHUB_REPO`    | Repositório (padrão: `jg`)                                                 |
| `GITHUB_BRANCH`  | Branch (padrão: `master`)                                                  |

Exemplo de `CMS_USERS_JSON` (substitua por senhas fortes e exclusivas, com pelo menos 12 caracteres):

```json
[
	{ "username": "jeiel", "name": "Jeiel Miranda", "password": "SENHA_FORTE_EXCLUSIVA_DE_JEIEL" },
	{ "username": "giovanna", "name": "Giovanna Miranda", "password": "SENHA_FORTE_EXCLUSIVA_DE_GIOVANNA" }
]
```

O autor do artigo é o usuário autenticado no servidor, não um campo editável do formulário. O editor tem formatação visual (negrito, itálico, títulos, listas e citações), pré-visualização e rascunhos salvos localmente no navegador — o rascunho só vai ao GitHub na publicação.

## Aviso de instabilidade da infraestrutura PRODEPA

O site possui um aviso institucional em formato de janela modal para comunicar períodos de instabilidade em serviços hospedados na infraestrutura da PRODEPA. O aviso é exibido globalmente quando habilitado e pode ser dispensado pelo visitante; a dispensa permanece válida durante a sessão da aba.

A exibição é controlada pela variável de ambiente de build `PUBLIC_PRODEPA_NOTICE_ACTIVE`:

- `true`: habilita o aviso.
- `false` ou variável ausente: mantém o aviso desabilitado.

Configure a variável no ambiente de produção (por exemplo, na Vercel) e gere uma nova implantação para publicar a alteração. Após a normalização dos serviços, defina o valor como `false` e faça nova implantação. A sinalização é operacional/manual: o site não consulta automaticamente a disponibilidade da infraestrutura da PRODEPA.

## Qualidade e CI

- **Prettier 3** (`prettier.config.mjs`, plugin Astro) — `npm run format:check`
- **ESLint 9 flat config** (`eslint.config.mjs`, com `eslint-plugin-astro` e `typescript-eslint`) — `npm run lint`
- **Vitest** (`vitest.config.ts`, testes em `src/lib/*.test.ts`) — `npm test`
- **Husky + lint-staged** — a cada commit, só os arquivos staged passam por ESLint e Prettier
- **Commitlint (Conventional Commits)** — a mensagem de commit é validada pelo hook `commit-msg`; tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, etc. Ex.: `feat(concursos): filtrar por órgão`
- **CI** (`.github/workflows/ci.yml`) — a cada push/PR para `master`: `npm ci`, Prettier, ESLint, verificação do Husky (hooks instalados + validação do commitlint), Vitest e `npm run build`

O `npm install` executa o `prepare` e instala os hooks do Husky automaticamente.

## Créditos

O tema original é baseado no [Bear Blog](https://github.com/HermanMartinus/bearblog/).
