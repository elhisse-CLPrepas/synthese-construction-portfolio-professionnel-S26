import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { rubrics } from '../src/rubriques.js'
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:{})})
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'})
const url=process.argv[2] || 'http://127.0.0.1:4264/'
const errors=[],failures=[];page.on('pageerror',e=>errors.push(e.message))
page.on('response',r=>{if(r.url().startsWith(url)&&r.status()>=400)failures.push(r.url())})
try{
 assert.equal((await page.goto(url)).status(),200)
 assert.deepEqual(await page.locator('[data-rubric]').evaluateAll(ns=>ns.map(n=>n.id)),rubrics.map(r=>r.id))
 assert.equal(await page.locator('.rubric-contract').count(),11)
 assert.equal(await page.locator('.rubric-pagination').count(),11)
 assert.equal(await page.locator('.section-index li').count(),11)
 assert.deepEqual(await page.locator('.section-index a').allTextContents(),rubrics.map((r,i)=>`${String(i+1).padStart(2,'0')} ${r.label}`))
 for(const [i,r] of rubrics.entries())assert.ok((await page.locator(`#${r.id} .rubric-label`).innerText()).includes(`${String(i+1).padStart(2,'0')} / 11`))
 assert.equal(await page.locator('.question input').count(),10)
 for(const r of rubrics){await page.locator(`.section-index a[href="#${r.id}"]`).click();await page.waitForTimeout(400);assert.equal(await page.locator(`.section-index a[href="#${r.id}"]`).getAttribute('aria-current'),'location')}
 const input=page.locator('[data-step="0"]');await input.check();await page.reload();assert.ok(await input.isChecked());assert.equal(await page.locator('#progress').evaluate(e=>e.value),1)
 for(const a of await page.locator('.question .links a:not([data-support])').all()){const u=new URL(await a.getAttribute('href'));assert.equal(u.protocol,'https:');assert.ok(u.hash)}
 for(const href of new Set(await page.locator('[data-support]').evaluateAll(nodes=>nodes.map(n=>n.href)))){const response=await page.request.get(href);assert.equal(response.status(),200,href);assert.ok((await response.body()).length>0)}
 const downloadPromise=page.waitForEvent('download');await page.locator('#export').click();const download=await downloadPromise;assert.equal(download.suggestedFilename(),'ma-progression-S26.md')
 await page.locator('#projection').click();assert.equal(await page.locator('#projection').getAttribute('aria-pressed'),'true')
 await page.waitForTimeout(400)
 const current=await page.locator('[data-rubric]').evaluateAll(nodes=>(nodes.filter(n=>n.getBoundingClientRect().top<=innerHeight*.35).at(-1)||nodes[0]).id)
 assert.equal(await page.locator('.section-index [aria-current]').getAttribute('href'),`#${current}`)
 await mkdir('rapports',{recursive:true});await page.screenshot({path:'rapports/projection.png',fullPage:false});await page.locator('#projection').click()
 await page.locator('.section-index a[href="#accueil"]').click();await page.screenshot({path:'rapports/bureau.png',fullPage:false})
 await page.locator('#methode').scrollIntoViewIfNeeded();await page.waitForTimeout(450);assert.equal(await page.locator('.section-index [aria-current]').getAttribute('href'),'#methode')
 const contrast=await page.locator('.hero').evaluate(element=>{const rgb=s=>s.match(/[\d.]+/g).slice(0,3).map(Number);const lum=s=>rgb(s).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);const c=getComputedStyle(element);const a=lum(c.color),b=lum(c.backgroundColor);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05)})
 assert.ok(contrast>=4.5,`Contraste accueil : ${contrast}`)
 await page.goto(`${url}#controle`);await page.waitForTimeout(400);assert.equal(await page.locator('.section-index [aria-current]').getAttribute('href'),'#controle')
 await page.locator('.section-index a[href="#accueil"]').click()
 await page.setViewportSize({width:390,height:844});await page.screenshot({path:'rapports/mobile.png',fullPage:false});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.locator('.section-index a[href="#ressources"]').click();await page.locator('.poster').scrollIntoViewIfNeeded();await page.waitForTimeout(300);assert.ok(await page.locator('.poster').evaluate(img=>img.complete&&img.naturalWidth>0));await page.screenshot({path:'rapports/mobile-ressources.png',fullPage:false})
 await page.emulateMedia({media:'print'});assert.equal(await page.locator('aside').isVisible(),false);await page.emulateMedia({media:'screen'})
 page.once('dialog',d=>d.accept());await page.locator('#reset').click();assert.equal(await page.locator('#progress').evaluate(e=>e.value),0)
 await page.goto(url);await page.keyboard.press('Tab');await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement.id),'contenu')
 assert.deepEqual(errors,[])
 assert.deepEqual(failures,[])
 await writeFile('rapports/recette.json',JSON.stringify({result:'conforme',url,rubriques:11,questions:10,contrasteAccueil:contrast,tests:['noms et ordre','contrats','paginations','rubrique active clic et défilement','ancre directe','persistance','export','réinitialisation','supports téléchargés','projection','mobile sans débordement','impression','clavier','absence erreur JS et ressource manquante'],limite:'Aucun appareil physique ni lecteur d’écran testé. Liens externes configurés ; disponibilité distante non testée par cette recette.'},null,2))
 console.log('Recette conforme : 11 rubriques, 10 questions, progression, export, projection, mobile.')
}finally{await browser.close()}
