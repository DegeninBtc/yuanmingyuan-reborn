import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const types={'.html':'text/html','.js':'text/javascript','.jpg':'image/jpeg','.m4a':'audio/mp4','.svg':'image/svg+xml','.hdr':'application/octet-stream'}
const server=http.createServer((req,res)=>{
 const file=path.resolve('docs','.'+decodeURIComponent(req.url.split('?')[0]).replace(/\/$/,'/index.html'))
 if(!file.startsWith(path.resolve('docs')+'/')){res.writeHead(403).end();return}
 try{const data=fs.readFileSync(file);res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');res.end(data)}catch{res.writeHead(404).end()}
})
const external=process.env.SITE_URL
if(!external)await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
const url=external||'http://127.0.0.1:'+server.address().port+'/'
const browser=await chromium.launch({channel:'chrome',args:['--enable-webgl','--ignore-gpu-blocklist']})
const problems=[]
try{
const page=await browser.newPage({viewport:{width:1440,height:900}})
page.on('pageerror',e=>problems.push(e.message))
page.on('console',m=>{if(m.type()==='error')problems.push(m.text())})
page.on('response',r=>{if(r.status()>=400)problems.push(r.status()+' '+r.url())})
for(const variant of ['','classic.html']){
 await page.goto(url+variant)
 await page.waitForFunction(()=>window.frameAt,{},{timeout:60000})
 await page.click('#play');await page.waitForTimeout(700)
 assert.ok(await page.evaluate(()=>!document.querySelector('audio').paused&&+document.querySelector('input').value>0))
 await page.click('#after');await page.waitForTimeout(200)
 await page.click('#compare');await page.waitForTimeout(1200)
 assert.equal(await page.locator('#cut').isVisible(),true)
 await page.click('#orbit');await page.click('aside button:nth-child(2)');await page.waitForTimeout(200)
 await page.screenshot({path:'work/'+(variant?'classic':'realistic')+'.png'})
 await page.click('#info');assert.equal(await page.locator('dialog').isVisible(),true)
 await page.locator('dialog button').click()
 await page.click('#before')
 await page.setViewportSize({width:390,height:844})
 await page.waitForTimeout(350)
 await page.screenshot({path:'work/'+(variant?'classic':'realistic')+'-mobile.png'})
 assert.ok(await page.locator('a.variant').isVisible())
 await page.setViewportSize({width:1440,height:900})
}
assert.deepEqual(problems,[])
console.log('Both versions passed playback, audio, comparison, viewpoints and mobile checks at '+url)
}finally{await browser.close();if(!external)server.close()}
