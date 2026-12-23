#!/bin/sh
# Junta as partes e gera ../index.html
cd "$(dirname "$0")" && python3 - <<'P'
h=open('head.html',encoding='utf-8').read()
a=open('app.js',encoding='utf-8').read().replace("v[1]()?v[0]:v[0]+' 🔒'.replace('🔒','•')","v[0]").replace("const W='#';",'')
f="<script>if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})</script>"
open('../index.html','w',encoding='utf-8').write(h+open('dados.js',encoding='utf-8').read()+a+'}</script>'+f+'</body></html>\n')
P
