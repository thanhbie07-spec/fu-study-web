import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,writeFileSync,mkdirSync,cpSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {execFileSync,spawn} from 'node:child_process'
import {once} from 'node:events'
import {setTimeout as delay} from 'node:timers/promises'

test('local Git only: failed jobs, resume preferences and stale revisions', {timeout:30000},async t=>{
 const temp=mkdtempSync(join(tmpdir(),'fu-study-test-'))
 const repo=join(temp,'repo'),studio=join(repo,'Studio')
 const git=(...args)=>execFileSync('git',args,{cwd:repo,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim()
 mkdirSync(studio,{recursive:true})
 let server
 t.after(async()=>{
  if(server&&server.exitCode===null){const exit=once(server,'exit');server.kill();await exit}
  rmSync(temp,{recursive:true,force:true,maxRetries:4})
 })
 for(const f of ['server.mjs','sources.mjs','check.mjs','verify.mjs','ollama.mjs','.gitignore'])cpSync(new URL('../Studio/'+f,import.meta.url),join(studio,f))
 const file=join(studio,'server.mjs')
 const code=readFileSync(file,'utf8').replace('https://github.com/thanhbie07-spec/fu-study-web.git','../remote.git')
 .replace("const host='127.0.0.1:18763'","const host='127.0.0.1:'+req.socket.localPort")
 .replace(".listen(18763,'127.0.0.1',()=>console.log('http://127.0.0.1:18763/ai.html'))",".listen(0,'127.0.0.1',function(){console.log(this.address().port)})")
 assert(!code.includes('github.com/'))
 writeFileSync(file,code)
 writeFileSync(join(studio,'model.mjs'),"export function validate(){}; export async function solve(question){if(question==='fail')throw Error('OCR');return {question,answer:0,options:['A','B'],explanation:'test'}}")
 mkdirSync(join(repo,'js','data'),{recursive:true})
 writeFileSync(join(repo,'js/data/ai.json'),'[]')
 git('init','-b','main')
 git('config','user.email','test@example.invalid')
 git('config','user.name','Test')
 git('init','--bare','-b','main','../remote.git')
 git('remote','add','origin','../remote.git')
 git('add','.')
 git('commit','-m','fixture')
 git('push','-u','origin','main')
 const remote=()=>JSON.parse(git('--git-dir=../remote.git','show','main:js/data/ai.json'))
 server=spawn(process.execPath,[file],{cwd:repo,stdio:['ignore','pipe','pipe']})
 const origin='http://127.0.0.1:'+String((await once(server.stdout,'data'))[0]).trim()
 async function post(route,obj){
  const response=await fetch(origin+route,{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(obj)})
  let p=await response.json()
  while(p.running){await delay(25);p=await fetch(origin+'/progress').then(r=>r.json())}
  return p
 }
 const begin=()=>post('/generate',{subject:'new789',title:'Test',mode:'exam',text:'ok\n---PAGE---\nfail',autoPublish:true})
 const first=await begin()
 assert.equal(first.done,1)
 assert.equal(remote().length,0)
 assert.ok((await post('/resume',{id:'wrong',autoPublish:true})).error)
 await post('/resume',{id:first.id,autoPublish:false,fixes:{1:'fixed'}})
 assert.equal(remote().length,0)
 const second=await begin()
 await post('/resume',{id:second.id,autoPublish:true,fixes:{1:'fixed'}})
 assert.equal(remote()[0].subject,'NEW789')
 assert.equal(remote()[0].questions.length,2)
 const saved=await fetch(origin+'/draft').then(r=>r.json())
 assert.equal((await post('/publish',{...saved,title:'Updated'})).ok,true)
 assert.ok((await post('/save',{...saved,title:'Old tab'})).error)
 assert.equal(remote()[0].title,'Updated')
 assert.ok(!('_revision' in remote()[0]))
})
