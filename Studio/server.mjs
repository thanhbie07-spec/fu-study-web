import {verifyAnswer} from './verify.mjs'
import {sourcesFor} from './sources.mjs'
import http from 'node:http'
import {readFileSync as read,writeFileSync as write,existsSync,renameSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {homedir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {solve,validate} from './model.mjs'
const project=fileURLToPath(new URL('../',import.meta.url))
const root=existsSync(join(project,'js','data','ai.json'))?project:join(homedir(),'Downloads','FU-Study-Live')
const here=fileURLToPath(new URL('.',import.meta.url))
const path='js/data/ai.json', db=join(root,path), draft=join(here,'draft.json')
const git=(...args)=>execFileSync('git',args,{cwd:root,timeout:90000,encoding:'utf8',env:{...process.env,GIT_TERMINAL_PROMPT:'0'}}).trim()
const save=(file,x)=>{write(file+'.tmp',JSON.stringify(x,null,2)+'\n');renameSync(file+'.tmp',file)}
const files={'/sources.mjs':[join(here,'sources.mjs'),'text/javascript',true],'/quiz.css':['quiz.css','text/css'],'/quiz.js':['quiz.js','text/javascript'],'/':['ai.html','text/html'],'/ai.html':['ai.html','text/html'],'/js/data/ai.json':[path,'application/json'],'/editor.js':[join(here,'editor.js'),'text/javascript',true]}
for(const f of ['pdf.min.mjs','pdf.worker.min.mjs'])files['/'+f]=['assets/ocr/'+f,'text/javascript']
for(const f of ['tesseract.min.js','worker.min.js','tesseract-core-lstm.wasm.js','eng.traineddata.gz','vie.traineddata.gz']){
 files['/ocr/'+f]=['assets/ocr/'+f,f.endsWith('.js')?'text/javascript':'application/octet-stream']
}
const checkpoint=join(here,'progress.json')
import {check,signature} from './check.mjs'
const auditFile=join(here,'checks.json')
let results=existsSync(auditFile)?JSON.parse(read(auditFile)):{}
let checking=false,cancel=false,index=0,count=0,issue=''
const auditStatus=()=>({checking,index,count,issue,results})
async function audit(questions,only){
 checking=true;cancel=false;issue='';count=questions.length
 try{
 for(const [i,q] of questions.entries()){
 if(cancel)break
 if(only!==undefined&&only!==i)continue
 if(only===undefined&&results[i]?.key===signature(q))continue
 index=i+1
 try{results[i]=await check(q)}catch(e){issue='Câu '+(i+1)+' · '+e.message;continue}
 save(auditFile,results)
 }
 }catch(e){issue=e.message}
 finally{checking=false}
}
const pickModel=m=>m==='qwen3:4b'?'qwen3:4b':'qwen3:8b'

let job=existsSync(checkpoint)?JSON.parse(read(checkpoint)):null
import {mkdirSync,readdirSync} from 'node:fs'
import {randomUUID,createHash} from 'node:crypto'
const library=join(here,'library')
mkdirSync(library,{recursive:true})
function subjectName(v){
 const s=String(v||'KHAC').trim().toUpperCase()
 if(!/^[A-Z0-9][A-Z0-9_-]{0,31}$/.test(s)||/^(CON|PRN|AUX|NUL|COM\d|LPT\d)$/.test(s))throw Error('Mã môn cần từ 1–32 ký tự chữ, số, gạch dưới hoặc gạch ngang.')
 return s
}
function revision(d){
 return createHash('sha256').update(JSON.stringify([d.title,d.subject,d.questions.map(signature)])).digest('hex')
}
function archive(d){
 d.subject=subjectName(d.subject)
 if(!/^[a-f0-9-]{36}$/.test(d.id||''))d.id=randomUUID()
 const folder=join(library,d.subject)
 mkdirSync(folder,{recursive:true})
 const file=join(folder,d.id+'.json')
 if(existsSync(file)){
  const previous=JSON.parse(read(file))
  if(d._revision!==previous._revision&&revision(previous)!==revision(d))throw Error('Đã có bản mới ở tab khác. Tải lại để tránh ghi đè.')
  d._base=previous._base
 }
 d._revision=revision(d)
 save(file,d)
}
function listLibrary(){
 const docs=[]
 for(const dir of readdirSync(library,{withFileTypes:true})){
 if(!dir.isDirectory())continue
 for(const file of readdirSync(join(library,dir.name))){
 if(file.endsWith('.json'))docs.push(JSON.parse(read(join(library,dir.name,file))))
 }
 }
 return docs.reverse()
}
function snapshot(){
 const d={id:job.id,subject:job.subject,title:job.title,questions:job.items.filter(Boolean)}
 if(d.questions.length===job.sources.length)archive(d)
 save(draft,d)
}
const cacheDir=join(here,'cache')
mkdirSync(cacheDir,{recursive:true})
async function cachedSolve(text){
 const model=pickModel(job.model)
 const key=createHash('sha256').update(JSON.stringify(['v3',model,text,job.translate,job.mode])).digest('hex')
 const path=join(cacheDir,key+'.json')
 const use=job.mode==='exam'&&job.exact
 if(use&&existsSync(path)){
 const q=JSON.parse(read(path));validate(q);verifyAnswer(q);if(job.items.some(x=>x&&x.question===q.question&&JSON.stringify(x.options)===JSON.stringify(q.options)))throw Error('Trùng câu đã giải. Kiểm tra nguồn.');return q
 }
 const q=await solve(text,job.translate,job.items.filter(Boolean),job.exact,model,job.mode)
 if(use)save(path,q)
 return q
}

if(job){job.id ||= randomUUID();job.subject ||= subjectName(job.sources[0].match(/^[A-Z]{2,}\d{2,}/)?.[0]);if(job.items.every(Boolean)&&existsSync(draft)){const d=JSON.parse(read(draft));if(!d.id){d.id=job.id;d.subject=job.subject;archive(d);save(draft,d)}}}
function publishQuiz(d){
 if(git('branch','--show-current')!=='main'||git('remote','get-url','origin')!=='https://github.com/thanhbie07-spec/fu-study-web.git')throw Error('Kiểm tra lại kho Git.')
 if(git('status','--porcelain'))throw Error('Kho Git đang có thay đổi chưa lưu. Đề vẫn còn trong thư viện máy.')
 const subject=subjectName(d.subject)
 const questions=d.questions.map((q,i)=>{
  try{validate(q);verifyAnswer(q)}catch(e){throw Error('Câu '+(i+1)+' · '+e.message)}
  const {question,options,answer,answers,explanation,vi}=q
  return {question,options,answer,answers,explanation,vi:vi?{question:vi.question,options:vi.options}:undefined}
 })
 const item={id:d.id,subject,title:d.title,questions}
 git('fetch','origin','main')
 if(git('rev-list','--count','HEAD..origin/main')!=='0')git('merge','--ff-only','origin/main')
 const ahead=Number(git('rev-list','--count','origin/main..HEAD'))
 if(ahead&&(ahead!==1||git('diff','--name-only','origin/main','HEAD')!==path||git('log','-1','--format=%s')!=='Publish FU Study quiz '+d.id))throw Error('Có commit khác chưa đẩy. Kiểm tra Git rồi bấm đăng lại.')
 const sets=JSON.parse(read(db))
 const old=sets.find(s=>s.id===item.id)
 if(old&&old.subject!==item.subject)throw Error('Mã môn không trùng với đề đã đăng.')
 if(old&&revision(old)!==revision(item)&&d._base!==revision(old))throw Error('Bản công khai đã thay đổi. Hãy đối chiếu trước khi thay thế.')
 if(!old||revision(old)!==revision(item)){
  if(ahead)throw Error('Cần đẩy phiên bản đang chờ trước khi đăng bản sửa.')
  if(old)sets[sets.indexOf(old)]=item
  else sets.unshift(item)
  const before=read(db)
  save(db,sets)
  try{git('commit','-m','Publish FU Study quiz '+d.id,'--',path)}
  catch(e){write(db,before);throw e}
 }
 if(git('rev-parse','HEAD')!==git('rev-parse','origin/main'))git('push','origin','HEAD:main')
}
function publishAndReport(d){
 try{
  publishQuiz(d)
  d._base=revision(d);save(join(library,d.subject,d.id+'.json'),d);save(draft,d)
  if(job?.id===d.id)job.publishMessage='Đã đẩy đề lên web chính · '+d.subject+'. GitHub Pages đang cập nhật.'
 }catch(e){
  if(job?.id===d.id)job.publishMessage='Đã lưu trên máy. Chưa đăng được, hãy bấm Đăng lên FU Study để thử lại. '+e.message.slice(0,240)
  throw e
 }finally{if(job?.id===d.id)save(checkpoint,job)}
}

let running=false,paused=false
function info(){
 if(!job)return null
 return {id:job.id,mode:job.mode,autoPublish:!!job.autoPublish,publishMessage:job.publishMessage,subject:job.subject,model:pickModel(job.model),running,done:job.items.filter(Boolean).length,total:job.sources.length,current:job.current,errors:job.errors,paused,title:job.title,translate:job.translate}
}
async function processJob(){
 running=true;paused=false;job.errors=[]
 try{
 for(let i=0;i<job.sources.length&&!paused;i++){
 if(job.items[i])continue
 job.current=i+1
 try{
 const text=job.sources[i]
 if(!text.trim())throw Error('Không nhận diện được chữ.')
 job.items[i]=await cachedSolve(text)
 }catch(e){job.errors.push({index:i,message:e.message})}
 save(checkpoint,job)
 if(job.items[i])snapshot()
 }
 }catch(e){job.errors.push({index:job.current-1,message:e.message})}
 finally{
  try{
   if(paused&&job.items.every(Boolean)){job.publishMessage="Đã dừng trước khi đăng. Bấm Đăng lên FU Study nếu muốn công khai.";save(checkpoint,job)}
   if(!paused&&job.autoPublish&&!job.errors.length&&job.items.every(Boolean)){
    const ready=JSON.parse(read(draft))
    if(ready.id!==job.id||ready.questions.length!==job.sources.length)throw Error('Bản nháp không trùng tiến độ.')
    publishAndReport(ready)
   }
  }catch(e){if(!job.publishMessage)job.publishMessage='Chưa thể đăng. '+e.message.slice(0,200)}
  finally{running=false}
 }
}
function begin(d){
 const subject=subjectName(d.subject)
 const sources=sourcesFor(d),n=sources.length,exact=d.mode==='exam'
 if(existsSync(draft))save(join(here,'previous-draft.json'),JSON.parse(read(draft)))
 results={};save(auditFile,results)
 job={autoPublish:d.autoPublish===true,id:randomUUID(),subject,mode:d.mode,model:pickModel(d.model),title:d.title,sources,exact,translate:!!d.translate,items:Array(n).fill(null),errors:[]}
 save(checkpoint,job)
 processJob()
}
let busy=false
http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Frame-Options','DENY')
 const host='127.0.0.1:18763'
 if(req.headers.host!==host)return res.writeHead(403).end()
 const url=req.url.split('?')[0]
 const send=x=>res.end(JSON.stringify(x))
 let locked=false
 try{
 if(req.method==='GET'){
 if(url==='/library')return send(listLibrary())
 if(url==='/checks'){const a=auditStatus();if(existsSync(draft)){const qs=JSON.parse(read(draft)).questions;a.results=Object.fromEntries(Object.entries(results).filter(([i,x])=>qs[i]&&x.key===signature(qs[i])))}return send(a)}
 if(url==='/progress')return send(info())
 if(url==='/failed')return send(job?.errors.map(e=>({...e,text:job.sources[e.index]}))||[])
 if(url==='/draft')return send(existsSync(draft)?JSON.parse(read(draft)):null)
 if(!Object.hasOwn(files,url))return res.writeHead(404).end()
 const [f,t,local]=files[url]
 res.setHeader('Content-Type',t+'; charset=utf-8')
 return res.end(read(local?f:join(root,f)))
 }
 if(req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return res.writeHead(403).end()
 if(busy)throw Error('Đang xử lý yêu cầu khác.')
 busy=locked=true
 let raw=''
 req.setEncoding('utf8')
 for await(const chunk of req){raw+=chunk;if(raw.length>2000000)throw Error('Tài liệu quá dài. Hãy chia nhỏ.')}
 const d=JSON.parse(raw)
 if(url==='/cancel'){cancel=true;return send({ok:true})}
 if(checking)throw Error('GPT đang kiểm tra đề.')
 if(['/resume','/pause','/partial'].includes(url)&&d.id!==job?.id)throw Error('Đề đang mở đã thay đổi. Hãy tải lại trang.')
 if(url==='/pause'){if(running)paused=true;return send(info())}
 if(running)throw Error('Đang tạo đề. Hãy tạm dừng trước khi sửa.')
 if(url==='/partial'&&job&&job.items.some(Boolean)){
 save(join(here,'incomplete.json'),job);job.autoPublish=false
 job.items=job.items.filter(Boolean);job.sources=job.items.map(q=>q.question);job.errors=[]
 save(checkpoint,job)
 snapshot()
 return send(info())
 }
 if(url==='/resume'&&job){
 if(job.items.every(Boolean))throw Error('Đề đã hoàn tất.')
 job.model=pickModel(job.model)
 job.autoPublish=d.autoPublish===true
 for(const [key,v] of Object.entries(d.fixes||{}))if(job.errors.some(e=>e.index===Number(key)))job.sources[key]=v
 save(checkpoint,job);processJob();return send(info())
 }
 if(!d.title?.trim())throw Error('Nhập tên bộ đề.')
 if(url==='/generate'){if(job?.items.includes(null)&&d.replaceId!==job.id)throw Error('Có đề khác chưa hoàn tất. Tải lại để tiếp tục.');begin(d);return send(info())}
 if(job&&job.items.includes(null))throw Error('Còn câu chưa xong. Hãy tiếp tục tạo đề trước khi đăng.')
 if(!['/save','/publish','/check'].includes(url)||!d.questions?.length)throw Error('Thiếu đề.')
 d.questions.forEach(validate)
 const only=d.only;delete d.only;archive(d);save(draft,d)
 if(url==='/check'){audit(d.questions,only);return send({ok:true,revision:d._revision})}
 if(url==='/publish'){try{publishAndReport(d)}catch(e){return send({error:e.message.slice(0,420),revision:d._revision})}}
 send({ok:true,revision:d._revision})
 }catch(e){send({error:e.message.slice(0,450)})}finally{if(locked)busy=false}
}).listen(18763,'127.0.0.1',()=>console.log('http://127.0.0.1:18763/ai.html'))
