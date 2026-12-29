const $=id=>document.getElementById(id)
const local=location.origin==='http://127.0.0.1:18763'
const key='fu-study-quiz-session-v2'
const letters='ABCDEFGH'
const asList=v=>v===undefined?[]:Array.isArray(v)?v:[v]
const correct=q=>q.answers||[q.answer]
const match=(q,v)=>correct(q).join(',')===asList(v).join(',')
const add=(root,tag,text)=>{const el=document.createElement(tag);el.textContent=text;root.append(el);return el}
const notice=t=>$('notice').textContent=t
let data=[],session,timer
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
function persist(){
 try{localStorage.setItem(key,JSON.stringify(session))}catch{notice('Không lưu được phiên trên thiết bị. Hãy giữ trang mở khi làm bài.')}
}
function start(practice){
 for(const id of ['count','minutes'])if(!$(id).reportValidity())return
 const list=[...pool()]
 if($('shuffle').checked)for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 const minutes=Number($('minutes').value)
 session={questions:list.slice(0,Number($('count').value)),title:current()?.title||$('subject').value,answers:{},practice,deadline:minutes&&!practice?Date.now()+minutes*60000:0}
 persist();render()
 $('bar').scrollIntoView()
}
function update(){
 const {answers,questions}=session
 const total=Object.keys(answers).length
 $('score').textContent='Đã làm '+total+'/'+questions.length
}
function tick(){
 if(!session.deadline||session.finished)return
 const seconds=Math.ceil((session.deadline-Date.now())/1000)
 if(seconds<=0){finish(true);return}
 $('clock').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
}
function finish(expired){
 if(session.finished)return
 session.finished=true;session.expired=expired
 persist();render();$('summary').focus();$('summary').scrollIntoView()
}
function showSummary(){
 const {answers,questions,expired}=session
 const wrong=questions.map((q,i)=>!match(q,answers[i])?i:-1).filter(i=>i>=0)
 const good=questions.length-wrong.length
 const summary=$('summary')
 summary.replaceChildren()
 add(summary,'small',expired?'ĐÃ HẾT GIỜ':'KẾT QUẢ')
 add(summary,'h2',good+'/'+questions.length+' câu đúng · '+(10*good/questions.length).toFixed(2)+'/10')
 const skipped=questions.length-Object.keys(answers).length
 add(summary,'p','Sai '+(wrong.length-skipped)+' · Bỏ trống '+skipped)
 for(const i of wrong)add(summary,'a','Câu '+(i+1)).href='#q-'+i
 add(summary,'p','Xem lời giải chi tiết bên dưới.')
 const reset=add(summary,'button','Chọn đề khác')
 reset.onclick=()=>{try{localStorage.removeItem(key)}catch{}location.reload()}
 if(wrong.length)add(summary,'button','Làm lại câu sai').onclick=()=>{
 session={title:session.title,questions:wrong.map(i=>questions[i]),answers:{},practice:true,deadline:0}
 persist();render();$('bar').scrollIntoView()
 }
}
function question(q,i){
 const card=add($('list'),'article','')
 card.id='q-'+i
 add(card,'small','CÂU '+(i+1))
 add(card,'h2',q.question)
 if(q.answers)add(card,'small','Chọn '+q.answers.length+' đáp án')
 const buttons=q.options.map((v,j)=>{
 const b=add(card,'button',letters[j]+'.  '+v)
 b.disabled=!!session.finished
 b.onclick=()=>{
 if(session.deadline&&Date.now()>=session.deadline)return finish(true)
 if(q.answers){
 const selected=new Set(asList(session.answers[i]))
 if(selected.has(j))selected.delete(j)
 else selected.add(j)
 if(selected.size)session.answers[i]=[...selected].sort((a,b)=>a-b)
 else delete session.answers[i]
 }else session.answers[i]=j
 persist();update();paint()
 }
 return b
 })
 if(q.vi){
 const t=add(card,'details','')
 add(t,'summary','Bản dịch tiếng Việt')
 add(t,'strong',q.vi.question)
 q.vi.options.forEach((v,j)=>add(t,'div',letters[j]+'. '+v))
 }
 const output=add(card,'output','')
 const solution=add(card,'details','')
 function paint(){
 const answer=session.answers[i]
 const reveal=session.finished||(session.practice&&answer!==undefined)
 buttons.forEach((b,j)=>{
 b.setAttribute('aria-pressed',String(asList(answer).includes(j)))
 b.className=reveal?(correct(q).includes(j)?'ok':asList(answer).includes(j)?'bad':''):''
 })
 solution.hidden=!reveal&&!session.practice
 if(!solution.hidden&&!solution.children.length){
 add(solution,'summary','AI lời giải')
 add(solution,'strong','Đáp án '+correct(q).map(k=>letters[k]+' · '+q.options[k]).join(' / '))
 add(solution,'div',q.explanation)
 solution.open=!!session.finished
 }
 output.textContent=reveal?(answer===undefined?'Bỏ trống':match(q,answer)?'Chính xác!':'Bạn chọn '+asList(answer).map(k=>letters[k]).join(', ')+' · Chưa đúng'):''
 }
 paint()
}
function render(){
 clearInterval(timer)
 $('setup').hidden=true;$('editor').hidden=true;document.querySelectorAll('nav button').forEach(b=>b.hidden=true);$('bar').hidden=!!session.finished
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
 const left=session.questions.length-Object.keys(session.answers).length
 if(!left||confirm('Còn '+left+' câu chưa trả lời. Nộp bài ngay?'))finish(false)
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
 if(data.length){
 const selected=new URLSearchParams(location.search).get('quiz')
 const params=new URLSearchParams(location.search)
 const index=data.findIndex(d=>selected ? d.id===selected : d.title===params.get('title') && d.subject.toUpperCase()===params.get('course'))
 if(index>=0)$('subject').value=data[index].subject
 fillSets()
 if(index>=0){$('sets').value=index;resetCount();$('editor').hidden=true}
 $('setup').hidden=false;notice('')
 }else notice('Chưa có đề.')
 let saved
 try{saved=JSON.parse(localStorage.getItem(key))}catch{}
 if(saved?.questions?.length){
 if(!saved.finished&&saved.deadline&&saved.deadline<=Date.now()){session=saved;finish(true);return}
 const back=add($('notice'),'button',(saved.finished?'Xem kết quả':'Tiếp tục')+' · '+saved.title)
 back.onclick=()=>{session=saved;render()}
 }
}
init().catch(e=>notice('Không tải được thư viện. Hãy thử tải lại. '+e.message))
