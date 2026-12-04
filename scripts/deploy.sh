#!/bin/bash
# Publica o site na VPS compartilhada: gera as páginas, envia e remonta a imagem lá.
set -euo pipefail
cd "$(dirname "$0")/.."
node scripts/build.mjs >/dev/null
rsync -a --delete --exclude .git --exclude node_modules ./ hostinger-vps:/docker/moitara-site/src/
ssh hostinger-vps "cd /docker/moitara-site && docker compose up -d --build 2>&1 | tail -2"
