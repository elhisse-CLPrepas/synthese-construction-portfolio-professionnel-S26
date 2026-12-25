import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
const mini=process.argv[2]||'http://127.0.0.1:4263/'
const presentation=process.argv[3]||'http://127.0.0.1:4260/'
const demo=process.argv[4]||'http://127.0.0.1:4262/'
const local=new URL(mini).hostname==='127.0.0.1'
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:{})})
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'})
const checks=[]
async function check(label,condition){assert.ok(condition,label);checks.push(label)}
try{
 await mkdir('rapports',{recursive:true})
 await page.goto(mini)
 await check('Affiche mise en avant à l’accueil',await page.locator('.overview-poster').evaluate(img=>img.complete&&img.naturalWidth>0))
 await check('Navigation vers les deux supports',await page.locator('[data-support-presentation],[data-support-demo]').count()===2)
 await page.screenshot({path:'rapports/navigation-mini-bureau.png',fullPage:false})
 if(local){await page.locator('[data-support-mode]').click();await check('Choix explicite des versions locales',new URL(page.url()).searchParams.get('supports')==='locaux');await check('Présentation locale configurée',(await page.locator('[data-support-presentation]').getAttribute('href')).startsWith(presentation));await check('Démonstration locale configurée',(await page.locator('[data-support-demo]').getAttribute('href')).startsWith(demo))}
 await page.setViewportSize({width:390,height:844});await page.waitForTimeout(350);await page.screenshot({path:'rapports/navigation-mini-mobile.png'});await check('Mini-site sans débordement',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.setViewportSize({width:1440,height:1000})
 for(const [label,url,selector] of [['présentation',presentation,'#accueil a[href*="4263"],#accueil a[href*="construction-portfolio-professionnel-S26"]'],['démonstration',demo,'header [data-synthesis-link]']]){
  await check(label+' accessible',(await page.goto(url)).status()===200)
  const link=page.locator(selector).first();await check('Lien vers le carnet depuis '+label,await link.count()===1)
  await link.click();await page.waitForURL(u=>u.pathname===new URL(mini).pathname&&u.origin===new URL(mini).origin);await check('Retour réel au carnet depuis '+label,await page.locator('#titre-accueil').count()===1)
  await page.goto(url+'#ressources');await check('Accès carnet dans les ressources de '+label,await page.locator('#ressources a[href*="4263"],#ressources a[href*="construction-portfolio-professionnel-S26"]').count()>0)
  await page.setViewportSize({width:390,height:844});await page.waitForTimeout(350);await check(label+' sans débordement',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.screenshot({path:`rapports/navigation-${label==='présentation'?'atelier':'demo'}-mobile.png`});await page.setViewportSize({width:1440,height:1000})
 }
 await writeFile('rapports/navigation-entre-supports.json',JSON.stringify({statut:'conforme',mini,presentation,demo,checks},null,2))
 console.log(checks.length+' contrôles de navigation entre les trois supports conformes.')
}finally{await browser.close()}
