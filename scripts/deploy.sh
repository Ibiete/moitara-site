#!/bin/bash
# Publicar = salvar na main do GitHub. O robô da VPS (moitara-site-publish.sh) compila e põe no ar em ~1 min.
# Conferir depois: curl -s -H "Accept: text/html" https://moitara.social/ | grep "<texto novo>"
set -euo pipefail
cd "$(dirname "$0")/.."
node scripts/build.mjs >/dev/null
git add -A && git commit -m "${1:-Atualiza o site}" || true
git pull --rebase -q origin main && git push -q origin HEAD:main
echo "Enviado. Publicação automática em ~1 min."
