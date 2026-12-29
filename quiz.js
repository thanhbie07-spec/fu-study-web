const $=id=>document.getElementById(id)
const local=location.origin==='http://127.0.0.1:18763'
const key='fu-study-quiz-session-v2'
const themeKey='fu-study-quiz-theme'
const appStateKey='fu_study_v3_state'
const letters='ABCDEFGH'
const asList=v=>v===undefined?[]:Array.isArray(v)?v:[v]
const correct=q=>q.answers||[q.answer]
const match=(q,v)=>correct(q).join(',')===asList(v).join(',')
const add=(root,tag,text)=>{const el=document.createElement(tag);el.textContent=text;root.append(el);return el}
const notice=t=>$('notice').textContent=t
let data=[],session,timer

function readTheme(){
 try{
  const ws=JSON.parse(localStorage.getItem(appStateKey)||'null')
  if(ws?.preferences?.theme==='dark'||ws?.preferences?.theme==='light')return ws.preferences.theme
 }catch{}
 try{return localStorage.getItem(themeKey)==='dark'?'dark':'light'}catch{return 'light'}
}
function applyTheme(theme){
 const t=theme==='dark'?'dark':'light'
 document.documentElement.dataset.theme=t
 const btn=$('themeToggle')
 if(btn){
  btn.textContent=t==='dark'?'☀ Giao diện sáng':'☾ Giao diện tối'
  btn.setAttribute('aria-pressed',String(t==='dark'))
 }
}
applyTheme(readTheme())
$('themeToggle')?.addEventListener('click',()=>{
 const next=document.documentElement.dataset.theme==='dark'?'light':'dark'
 applyTheme(next)
 try{localStorage.setItem(themeKey,next)}catch{}
 try{
  const ws=JSON.parse(localStorage.getItem(appStateKey)||'null')
  if(ws&&typeof ws==='object'){
   ws.preferences={...(ws.preferences||{}),theme:next}
   localStorage.setItem(appStateKey,JSON.stringify(ws))
  }
 }catch{}
})

function isCodeLine(line){
 return /[{};]|^\s*(class|public|private|protected|import|interface|abstract|int|double|float|String|Map<|TreeMap<|FileWriter|System\.out)\b/.test(line)
}
function renderPrompt(container,text,tag='h2'){
 const lines=String(text||'').split('\n')
 const codeStart=lines.findIndex((ln,idx)=>idx>0&&isCodeLine(ln))
 if(codeStart>0){
  const headText=lines.slice(0,codeStart).join('\n').trim()
  const codeText=lines.slice(codeStart).join('\n').trimEnd()
  if(headText)add(container,tag,headText)
  const pre=document.createElement('pre')
  pre.className='code-block'
  const code=document.createElement('code')
  code.textContent=codeText
  pre.append(code)
  container.append(pre)
 }else{
  add(container,tag,text)
 }
}

const current=()=>data[Number($('sets').value)]
function fillSets(){
 const sets=$('sets')
 sets.replaceChildren()
 data.forEach((d,i)=>{if(d.subject===$('subject').value)sets.add(new Option(d.title+' · '+d.questions.length+' câu',i))})
 if(sets.length>1)sets.add(new Option('Tổng hợp tất cả đề của môn','all'))
 resetCount()
}
function pool(){
 return $('sets').value==='all'?data.filter(d=>d.subject===$('subject').value).flatMap(d=>d.questions):current().questions
}
function resetCount(){
 $('count').max=$('count').value=pool().length
 $('minutes').value=current()?.minutes||0
}
const prefix=key+':'
function savedAttempts(){
 const items=[]
 try{
  for(let i=0;i<localStorage.length;i++){
   const k=localStorage.key(i)
   if(k!==key&&!k?.startsWith(prefix))continue
   try{
    const saved=JSON.parse(localStorage.getItem(k))
    if(saved?.questions?.length&&saved.answers)items.push({...saved,storageKey:k})
   }catch{}
  }
 }catch{}
 return items.sort((a,b)=>(b.updated||0)-(a.updated||0))
}
function showAttempts(autoExpired=false){
 notice('')
 const rows=savedAttempts()
 const latest=rows[0]
 if(autoExpired&&latest&&!latest.finished&&latest.deadline&&latest.deadline<=Date.now()){
  session=latest;finish(true);return
 }
 for(const saved of rows){
  const row=add($('notice'),'div','')
  const expired=!saved.finished&&saved.deadline&&saved.deadline<=Date.now()
  const back=add(row,'button',(saved.finished||expired?'Xem kết quả':'Tiếp tục')+' · '+saved.title)
  back.onclick=()=>{
   try{session=JSON.parse(localStorage.getItem(saved.storageKey))||saved}catch{session=saved}
   session.storageKey=saved.storageKey
   if(!session.finished&&session.deadline&&session.deadline<=Date.now())finish(true)
   else render()
   $(session.finished?'summary':'bar').scrollIntoView()
  }
  const remove=add(row,'button','Xóa lượt')
  remove.setAttribute('aria-label','Xóa lượt '+saved.title)
  remove.onclick=()=>{
   if(!confirm('Xóa lượt làm bài này trên thiết bị?'))return
   try{localStorage.removeItem(saved.storageKey);row.remove()}catch{notice('Không xóa được lượt trên trình duyệt.')}
  }
 }
}
function complete(i){
 const q=session.questions[i]
 return asList(session.answers[i]).length===correct(q).length
}
function completedCount(){
 return session.questions.reduce((total,_,i)=>total+Number(complete(i)),0)
}

function persist(){
 session.updated=Date.now()
 try{localStorage.setItem(session.storageKey,JSON.stringify(session))}catch{notice('Không lưu được phiên trên thiết bị. Hãy giữ trang mở khi làm bài.')}
}
function start(practice,overrideQuestions,overrideTitle){
 if(!overrideQuestions){
  for(const id of ['count','minutes'])if(!$(id).reportValidity())return
 }
 const list=overrideQuestions?[...overrideQuestions]:[...pool()]
 if(!overrideQuestions&&$('shuffle').checked)for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 const minutes=practice?0:overrideQuestions?(session?.minutes||0):Number($('minutes').value)
 const title=overrideTitle||($('sets').value==='all'?$('subject').value+' · Tổng hợp':current()?.title||$('subject').value)
 const count=overrideQuestions?list.length:Number($('count').value)
 session={storageKey:prefix+crypto.randomUUID(),minutes,questions:list.slice(0,count),title,answers:{},checked:{},openVi:{},practice,deadline:minutes&&!practice?Date.now()+minutes*60000:0}
 persist();render()
 $('bar').scrollIntoView({block:'start'})
}
function update(){
 const {answers,questions}=session
 const total=completedCount()
 $('score').textContent='Đã làm '+total+'/'+questions.length
}
function tick(){
 if(!session?.deadline||session.finished)return
 const seconds=Math.ceil((session.deadline-Date.now())/1000)
 if(seconds<=0){finish(true);return}
 $('clock').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
}
function finish(expired){
 if(session.finished)return
 session.finished=true;session.expired=expired
 persist();render();$('summary').focus();$('summary').scrollIntoView({block:'start'})
}
function backToSetup(){
 clearInterval(timer)
 session=null
 showAttempts()
 $('bar').hidden=true
 $('summary').hidden=true
 $('list').replaceChildren()
 $('setup').hidden=false
 document.querySelectorAll('nav button:not(#themeToggle)').forEach(b=>b.hidden=false)
}
function showSummary(){
 const {answers,questions,expired}=session
 const wrong=questions.map((q,i)=>!match(q,answers[i])?i:-1).filter(i=>i>=0)
 const wrongSet=new Set(wrong)
 const good=questions.length-wrong.length
 const summary=$('summary')
 summary.replaceChildren()
 add(summary,'small',expired?'ĐÃ HẾT GIỜ':'KẾT QUẢ')
 add(summary,'h2',good+'/'+questions.length+' câu đúng · '+(10*good/questions.length).toFixed(2)+'/10')
 const skipped=questions.length-Object.keys(answers).length
 add(summary,'p','Sai '+(wrong.length-skipped)+' · Bỏ trống '+skipped)
 for(const i of wrong)add(summary,'a','Câu '+(i+1)).href='#q-'+i
 add(summary,'p','Xem lời giải chi tiết bên dưới.')
 const actions=document.createElement('div')
 actions.className='summary-actions'
 if(wrong.length&&wrong.length<questions.length){
  const allBtn=add(actions,'button','Tất cả ('+questions.length+')')
  allBtn.className='active-filter'
  const wrongBtn=add(actions,'button','Chỉ câu sai ('+wrong.length+')')
  const applyFilter=onlyWrong=>{
   allBtn.classList.toggle('active-filter',!onlyWrong)
   wrongBtn.classList.toggle('active-filter',onlyWrong)
   questions.forEach((_,i)=>{const el=$('q-'+i);if(el)el.hidden=onlyWrong&&!wrongSet.has(i)})
  }
  allBtn.onclick=()=>applyFilter(false)
  wrongBtn.onclick=()=>applyFilter(true)
 }
 if(wrong.length){
  const retryWrong=add(actions,'button','Làm lại câu sai')
  retryWrong.onclick=()=>start(true,wrong.map(i=>questions[i]),session.title+' · Câu sai')
 }
 const retryAll=add(actions,'button','Làm lại đề này')
 retryAll.onclick=()=>start(session.practice,questions,session.title)
 const reset=add(actions,'button','Chọn đề khác')
 reset.onclick=backToSetup
 summary.append(actions)
}
function question(q,i){
 const card=add($('list'),'article','')
 card.id='q-'+i
 add(card,'small','CÂU '+(i+1))
 renderPrompt(card,q.question,'h2')
 if(q.answers)add(card,'small','Chọn '+q.answers.length+' đáp án')
 const isMulti=Boolean(q.answers)
 const buttons=q.options.map((v,j)=>{
  const b=add(card,'button',letters[j]+'.  '+v)
  b.disabled=!!session.finished
  b.onclick=()=>{
   if(session.deadline&&Date.now()>=session.deadline)return finish(true)
   if(isMulti){
    if(session.practice&&session.checked?.[i])return
    const selected=new Set(asList(session.answers[i]))
    if(selected.has(j))selected.delete(j)
    else if(selected.size>=q.answers.length){output.textContent='Đã chọn đủ. Bỏ một đáp án trước khi đổi.';return}
    else selected.add(j)
    if(selected.size)session.answers[i]=[...selected].sort((a,b)=>a-b)
    else delete session.answers[i]
   }else session.answers[i]=j
   persist();update();paint()
  }
  return b
 })
 let checkBtn=null
 if(isMulti&&session.practice&&!session.finished){
  checkBtn=add(card,'button','Kiểm tra đáp án')
  checkBtn.className='check-multi'
  checkBtn.onclick=()=>{
   session.checked=session.checked||{}
   session.checked[i]=true
   persist();paint()
  }
 }
 if(q.vi){
  const t=add(card,'details','')
  t.open=Boolean(session.openVi?.[i])
  t.addEventListener('toggle',()=>{
   if(!session||!t.isConnected)return
   session.openVi=session.openVi||{}
   session.openVi[i]=t.open
   persist()
  })
  add(t,'summary','Bản dịch tiếng Việt')
  renderPrompt(t,q.vi.question,'strong')
  q.vi.options.forEach((v,j)=>add(t,'div',letters[j]+'. '+v))
 }
 const output=add(card,'output','')
 const solution=add(card,'details','')
 function paint(){
  const answer=session.answers[i]
  const reveal=session.finished||(session.practice&&(isMulti?Boolean(session.checked?.[i]):answer!==undefined))
  buttons.forEach((b,j)=>{
   const picked=asList(answer).includes(j)
   const isOk=correct(q).includes(j)
   b.setAttribute('aria-pressed',String(picked))
   b.className=reveal?(isOk?'ok':picked?'bad':''):''
   if(reveal&&isMulti&&isOk&&!picked){
    b.textContent=letters[j]+'.  '+q.options[j]+'  (✓ đáp án đúng)'
   }else{
    b.textContent=letters[j]+'.  '+q.options[j]
   }
  })
  if(checkBtn){
   const countPicked=asList(answer).length
   checkBtn.hidden=reveal
   checkBtn.disabled=!complete(i)
   checkBtn.textContent=countPicked>0?'Kiểm tra đáp án ('+countPicked+'/'+q.answers.length+' đã chọn)':'Kiểm tra đáp án'
  }
  solution.hidden=!reveal
  if(!solution.hidden&&!solution.children.length){
   add(solution,'summary','AI lời giải')
   add(solution,'strong','Đáp án '+correct(q).map(k=>letters[k]+' · '+q.options[k]).join(' / '))
   add(solution,'div',q.explanation)
   solution.open=!!session.finished||(session.practice&&!match(q,answer))
  }
  output.textContent=reveal?(answer===undefined?'Bỏ trống':match(q,answer)?'Chính xác!':'Bạn chọn '+asList(answer).map(k=>letters[k]).join(', ')+' · Chưa đúng'):''
 }
 paint()
}
function render(){
 clearInterval(timer)
 session.checked=session.checked||{}
 session.openVi=session.openVi||{}
 $('setup').hidden=true
 $('editor').hidden=true
 document.querySelectorAll('nav button:not(#themeToggle)').forEach(b=>b.hidden=true)
 $('bar').hidden=!!session.finished
 $('summary').hidden=!session.finished
 $('clock').textContent=''
 notice(session.title+(session.practice?' · Ôn từng câu':''))
 $('list').replaceChildren()
 session.questions.forEach(question)
 if(session.finished)return showSummary()
 update()
 if(session.deadline){timer=setInterval(tick,500);tick()}
}
$('submit').onclick=()=>{
 const left=session.questions.length-completedCount()
 if(!left||confirm('Còn '+left+' câu chưa chọn đủ đáp án. Nộp bài ngay?'))finish(Boolean(session.deadline&&Date.now()>=session.deadline))
}
$('exitQuiz').onclick=()=>{
 persist();backToSetup()
}
$('start').onclick=()=>start(false)
$('practice').onclick=()=>start(true)
$('subject').onchange=fillSets
$('sets').onchange=resetCount
document.addEventListener('visibilitychange',()=>{if(session)tick()})
async function init(){
 if(local){
  $('studioLink').hidden=true
  import('./editor.js').catch(e=>{ $('editor').textContent='Không mở được Studio. '+e.message })
 }
 const response=await fetch('./js/data/ai.json',{cache:'no-cache'})
 data=await response.json()
 if(local)data=[...await fetch('/library').then(r=>r.json()),...data]
 data=data.filter((d,i)=>d.questions?.length&&data.findIndex(x=>x.id&&x.id===d.id)===i||(!d.id&&d.questions?.length))
 for(const d of data)d.subject ||= d.title.match(/^[A-Z]{2,}\d{2,}/)?.[0]||'Khác'
 for(const subject of new Set(data.map(d=>d.subject)))$('subject').add(new Option(subject,subject))
 const params=new URLSearchParams(location.search)
 const selected=params.get('quiz')
 const explicitQuiz=Boolean(selected||(params.get('title')&&params.get('course')))
 if(data.length){
  const index=data.findIndex(d=>selected ? d.id===selected : d.title===params.get('title') && d.subject.toUpperCase()===params.get('course'))
  if(index>=0)$('subject').value=data[index].subject
  fillSets()
  if(index>=0){$('sets').value=index;resetCount();$('editor').hidden=true}
  $('setup').hidden=false;notice('')
 }else notice('Chưa có đề.')
 showAttempts(!explicitQuiz)
}
init().catch(e=>notice('Không tải được thư viện. Hãy thử tải lại. '+e.message))
