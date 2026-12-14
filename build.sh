#!/bin/sh
# Gera public/index.html a partir dos arquivos de src/
cd "$(dirname "$0")"
{ cat src/head.html; echo "<script>"; cat src/0*.js src/1*.js src/2*.js src/3*.js src/4*.js src/90-app.js; echo "</script>"; echo "</body></html>"; } > public/index.html
echo "public/index.html gerado"
