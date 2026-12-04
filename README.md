# moitara.social

Site da Moitará (estático, estilo "Cultivo Coletivo"). Editado pela **Gaia** (agente da Moitará) e pela NAIIAN.

## Como funciona
- **Fonte**: `src/pages/**.html` (uma página por arquivo) + `src/partials/` (head, header, footer, doodles) + `css/site.css` + `js/site.js` + `assets/`.
- `node scripts/build.mjs` gera as páginas finais (`index.html`, `catalogo/index.html`…) e o `sitemap.xml`. Página nova = arquivo novo em `src/pages/` (ex.: `src/pages/blog/novo-artigo.html` → `/blog/novo-artigo/`), começando pelo comentário `<!--meta title: … | description: … | nav: … | image: … -->`, com `<!-- @header -->` e `<!-- @footer -->`.
- **Publicar**: commit na `main` do GitHub. O robô único da NAIIAN (`site-publicar`, vps-ibiete-infra/sites) confere a `main` a cada minuto, compila num ambiente isolado e publica. Status: https://moitara.social/publicacao.json. Recusa se a compilação falhar, se sumir o `index.html` ou mais da metade das páginas, se o selo do rodapé for removido ou se houver senha/token no código.
- **Prévia**: branch `previa` → https://moitara-previa.srv1556497.hstgr.cloud (fora dos buscadores).
- Conferir no ar: `curl -s -H "Accept: text/html" https://moitara.social/<página>/`.

## Regras
- O rodapé termina com `Site gerenciado por NAIIAN ONE` (link https://naiian.one). Obrigatório.
- Formulário de contato: `data-endpoint` aponta para o painel (`painel.moitara.social/api/forms/moitara-site-contato/submit`). Não trocar.
