# moitara-site

Site institucional da Moitará (moitara.social) — estático, nginx, publicado na VPS compartilhada da NAIIAN.

- Editar: `src/pages/*.html` (+ `src/partials/`), CSS em `css/site.css`, JS em `js/site.js`.
- Gerar: `npm run build` (páginas versionadas; o Dockerfile só copia). Página nova = arquivo em `src/pages/` + `COPY` no Dockerfile.
- Deploy (repo privado, imagem montada na própria VPS): `bash scripts/deploy.sh` → rsync pra `/docker/moitara-site/src` e `docker compose up -d --build`.
- Formulário de contato → NAIIAN ONE, tenant `moitara`, fonte `moitara-site-contato` (`https://painel.moitara.social/api/forms/moitara-site-contato/submit`).
- Fontes de conteúdo: pasta do Drive da Moitará (escopo, manifesto, portfólio, brandbook, `SITE/respostas_site.pdf`).
