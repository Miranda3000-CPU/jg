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
