import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
const documents = ['README.md', 'PROMPT-MAITRE-PARTICIPANT-S26.md']
export default defineConfig({
 base:process.env.VITE_BASE_PATH || './',
 server:{host:'127.0.0.1',port:4263,strictPort:true},
 preview:{host:'127.0.0.1',port:4264,strictPort:true},
 plugins:[{
  name:'documents-s26',
  configureServer(server){
   server.middlewares.use((request,response,next)=>{
    const name = request.url?.split('?')[0]?.replace(/^\/documents\//,'')
    if(!documents.includes(name)) return next()
    response.setHeader('Content-Type','text/plain; charset=utf-8')
    response.end(readFileSync(new URL(name,import.meta.url)))
   })
  },
  generateBundle(){for(const name of documents)this.emitFile({type:'asset',fileName:`documents/${name}`,source:readFileSync(new URL(name,import.meta.url))})}
 }]
})
