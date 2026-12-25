import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { rubrics } from '../src/rubriques.js'
import { questions } from '../src/questions.js'
const labels=['Accueil','Livrables','Prérequis','Méthode','Démonstration','Atelier pratique','Prompt maître','Contrôle qualité','Exemple','Préparation de S27','Ressources']
assert.deepEqual(rubrics.map(r=>r.label),labels)
assert.equal(new Set(rubrics.map(r=>r.id)).size,11)
assert.ok(rubrics.every(r=>r.action && r.outcome))
assert.equal(questions.length,10)
assert.equal(new Set(questions.map(q=>q[0])).size,10)
assert.ok(questions.every(q=>q.length===6 && q.every(Boolean)))
const readme=await readFile('README.md','utf8')
assert.equal((readme.match(/<details>/g)||[]).length,10)
const prompt=await readFile('PROMPT-MAITRE-PARTICIPANT-S26.md','utf8')
for(const q of questions) {assert.ok(readme.includes(q[0]),`Question absente du README : ${q[0]}`);assert.ok(prompt.includes(q[0]),`Question absente du prompt : ${q[0]}`)}
for(const file of ['public/logo-ln-ia.webp','public/fonts/inter-regular.woff2','public/fonts/inter-bold.woff2','public/fonts/barlow-condensed-bold.woff2','public/affiches/affiche-S26-dix-questions-LN-IA.png','.github/workflows/pages.yml','package-lock.json'])await access(file)
console.log('Sources conformes : onze rubriques, dix questions, README, prompt et ressources locales.')
