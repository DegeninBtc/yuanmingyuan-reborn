import {build} from 'esbuild'
import fs from 'node:fs'
fs.rmSync('docs',{recursive:true,force:true})
fs.mkdirSync('docs/assets',{recursive:true})
for(const [variant,file,label,other] of [['realistic','index.html','查看原版','classic.html'],['classic','classic.html','查看写实版','index.html']]){
 const script=variant+'.js'
 await build({entryPoints:['src/'+variant+'/main.js'],outfile:'docs/assets/'+script,bundle:true,minify:true,format:'iife',target:'es2021',loader:{'.jpg':'file','.hdr':'file'},assetNames:'[name]-[hash]',publicPath:'./assets'})
 let html=fs.readFileSync('src/'+variant+'/index.html','utf8')
 html=html.replace('<script>/*CODE*/</script>','<script src="assets/'+script+'" defer></script>')
 html=html.replace('data:audio/mpeg;base64,AUDIO','assets/soundtrack.m4a')
 html=html.replace('<nav><button id="compare">','<nav><a class="variant" href="'+other+'">'+label+'</a><button id="compare">')
 html=html.replace('<style>','<meta name="description" content="在三维世界重建圆明园远瀛观与大水法，拖动时间轴、自由漫游，见证水法再鸣。"><meta property="og:title" content="圆明园 · 重生"><meta property="og:description" content="拖动时间，让圆明园从遗址中重生。"><meta property="og:image" content="https://degeninbtc.github.io/yuanmingyuan-reborn/preview.jpg"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="icon.svg"><style>.variant{pointer-events:auto;text-decoration:none;border:1px solid #fff6da63;border-radius:24px;padding:9px 13px;font:12px system-ui;background:#101c254a;color:#fff6df;white-space:nowrap}@media(max-width:650px){header nav{flex-wrap:wrap;gap:6px}.variant{padding:8px 10px}header{padding-top:15px}aside{top:170px!important}}')
 fs.writeFileSync('docs/'+file,html)
}
fs.copyFileSync('src/soundtrack.m4a','docs/assets/soundtrack.m4a')
fs.copyFileSync('src/preview.jpg','docs/preview.jpg')
fs.copyFileSync('THREE-LICENSE.txt','docs/THREE-LICENSE.txt')
fs.writeFileSync('docs/.nojekyll','')
fs.writeFileSync('docs/icon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#9b382a"/><text x="32" y="43" text-anchor="middle" font-family="serif" font-size="39" fill="#f5e5c1">園</text></svg>')
console.log('Built Pages website in docs/')
