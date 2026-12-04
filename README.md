# moitara.social

Site da Moitará (estático, estilo "Cultivo Coletivo"). Editado pela **Gaia** (agente da Moitará) e pela NAIIAN.

## Como funciona
- **Fonte**: `src/pages/**.html` (uma página por arquivo) + `src/partials/` (head, header, footer, doodles) + `css/site.css` + `js/site.js` + `assets/`.
- `node scripts/build.mjs` gera as páginas finais (`index.html`, `catalogo/index.html`…) e o `sitemap.xml`. Página nova = arquivo novo em `src/pages/` (ex.: `src/pages/blog/novo-artigo.html` → `/blog/novo-artigo/`), começando pelo comentário `<!--meta title: … | description: … | nav: … | image: … -->`, com `<!-- @header -->` e `<!-- @footer -->`.
- **Publicar**: commit na `main` do GitHub. O robô da VPS confere a `main` a cada minuto, compila num ambiente isolado e publica (status em `workspace/.publicacao/site.json` da Gaia). Ele recusa se a compilação falhar, se sumir o `index.html`, se sumir mais da metade das páginas ou se o selo do rodapé for removido.
- Conferir no ar: `curl -s -H "Accept: text/html" https://moitara.social/<página>/`.

## Regras
- O rodapé termina com `Site gerenciado por NAIIAN ONE` (link https://naiian.one). Obrigatório.
- Formulário de contato: `data-endpoint` aponta para o painel (`painel.moitara.social/api/forms/moitara-site-contato/submit`). Não trocar.
