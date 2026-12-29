import {spawn} from 'node:child_process'
import {join} from 'node:path'
import {setTimeout as delay} from 'node:timers/promises'
async function ready(){
 try{
  const r=await fetch('http://127.0.0.1:11537/api/version',{signal:AbortSignal.timeout(1200)})
  return r.ok && Boolean((await r.json()).version)
 }catch{return false}
}
export async function ensureOllama(){
 if(await ready())return
 const exe=join(process.env.LOCALAPPDATA,'Programs','Ollama','ollama.exe')
 const child=spawn(exe,['serve'],{windowsHide:true,stdio:'ignore',env:{...process.env,OLLAMA_HOST:'127.0.0.1:11537',OLLAMA_NO_CLOUD:'1',OLLAMA_KEEP_ALIVE:'2m'}})
 let failure
 child.once('error',e=>{failure=e})
 child.unref()
 for(let i=0;i<60;i++){
  await delay(500)
  if(await ready())return
  if(failure||child.exitCode!==null)break
 }
 throw Error('Không khởi động được Ollama. Kiểm tra cài đặt Ollama và thử lại.')
}
