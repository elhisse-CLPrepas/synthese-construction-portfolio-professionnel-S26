import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
const html=await readFile('dist/index.html','utf8')
const base=process.env.VITE_BASE_PATH || './'
for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g)){
 const href=match[1];if(href.startsWith('#')||/^https?:/.test(href))continue
 assert.ok(href.startsWith(base),`Préfixe incorrect : ${href}`)
 await access(`dist/${href.slice(base.length)}`)
}
for(const name of ['README.md','PROMPT-MAITRE-PARTICIPANT-S26.md'])assert.equal(await readFile(`dist/documents/${name}`,'utf8'),await readFile(name,'utf8'))
await access('dist/affiches/affiche-S26-dix-questions-LN-IA.png')
console.log(`Build conforme : ressources, documents synchronisés, affiche et préfixe ${base}`)
