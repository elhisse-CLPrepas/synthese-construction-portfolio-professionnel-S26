import { spawn } from 'node:child_process'
import { setTimeout } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
const base=process.env.VITE_BASE_PATH || './'
const path=base==='./'?'/':base
const url=`http://127.0.0.1:4265${path}`
const vite=new URL('../node_modules/vite/bin/vite.js',import.meta.url)
const server=spawn(process.execPath,[fileURLToPath(vite),'preview','--host','127.0.0.1','--port','4265','--strictPort'],{stdio:'inherit'})
try{
 let ready=false
 for(let i=0;i<80;i++){
  if(server.exitCode!==null)throw new Error('Le serveur de recette a quitté avant son démarrage.')
  try{const response=await fetch(url);if(response.ok){ready=true;break}}catch{}
  await setTimeout(250)
 }
 if(!ready)throw new Error('Serveur de recette indisponible.')
 const child=spawn(process.execPath,['scripts/recette.mjs',url],{stdio:'inherit'})
 const result=await new Promise((resolve,reject)=>{child.on('error',reject);child.on('exit',resolve)})
 if(result!==0)process.exitCode=result || 1
}finally{server.kill()}
