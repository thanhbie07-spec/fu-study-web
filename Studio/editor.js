import {splitExam} from './sources.mjs'
let trackedId,dirty=false
window.addEventListener("beforeunload",e=>{if(dirty){e.preventDefault();e.returnValue=""}})
const $=id=>document.getElementById(id)
function switchToLibrary(){
 $('editor').hidden=true
 $('setup').scrollIntoView()
}

$('home').href='https://thanhbie07-spec.github.io/fu-study-web/'
$('editor').innerHTML=`<section><h2>Tạo đề trên máy · Qwen3</h2><details><summary>Hướng dẫn nhập đề và tài liệu</summary>
<p>1–100 câu. Điền mã môn và chọn chế độ trước khi tải tệp. Đề ảnh dùng một câu mỗi ảnh, xếp theo tên. Với văn bản, đặt từng lựa chọn A. B. trên dòng riêng và tách các câu bằng dòng ---PAGE---. Có thể chọn nhiều ảnh PNG, JPG, WebP, BMP hoặc một tệp PDF, TXT, MD. AI tự tạo đề và lưu từng câu. Hãy kiểm tra chữ, mã nguồn và đáp án trước khi đăng. Tệp dài được lấy mẫu theo số câu.</p>
</details><div class="grid"><label>Mã môn<input id="course" maxlength="32" placeholder="VD: PRO192"></label><label>Chế độ<select id="mode"><option value="exam">Giải đề gốc · giữ nguyên câu</option><option value="compose">Soạn đề mới từ tài liệu</option></select></label></div><label>Mô hình cho đề mới<select id="model"><option value="qwen3:4b">Qwen3 4B · Nhanh</option><option value="qwen3:8b">Qwen3 8B · Chi tiết</option></select></label><label>Số câu khi soạn mới <input type="number" min="1" max="100" value="3" id="n"></label>
<label>Tên bộ đề (để trống để dùng tên tệp)<input id="newTitle" maxlength="120" placeholder="VD: PRO192 · Ôn cuối kỳ"></label>
<label><input id="autoPublish" type="checkbox" checked> Tự đăng công khai lên web chính khi tạo đủ đề</label>
<p class="hint">Đăng tên đề, câu hỏi, các lựa chọn, đáp án, lời giải và bản dịch. Tắt trước khi chọn tệp nếu cần giữ riêng hoặc duyệt trước. Ảnh và tệp nguồn ở lại trên máy.</p>
<label><input id="translate" type="checkbox" checked> Tạo bản dịch tiếng Việt</label><br><label><input type="checkbox" id="inspect"> Xem và sửa văn bản trước khi giải (nên dùng cho ảnh mã nguồn)</label><br><input type="file" multiple accept=".txt,.md,.pdf,.png,.jpg,.jpeg,.webp,.bmp" id="file" aria-label="Tài liệu"><small id="selection"></small>
<textarea id="source" rows="4" placeholder="Hoặc dán nội dung tại đây"></textarea>
<button id="create">Tạo từ văn bản</button><output id="status"></output><progress id="meter" hidden style="width:100%"></progress><div id="fixes"></div><button id="resume" hidden>Tiếp tục / thử lại</button><button id="partial" hidden>Chỉ lấy câu đã xong</button><button id="pause" hidden>Tạm dừng</button>
<div id="review" hidden><hr><h2>Kiểm tra trước khi đăng</h2>
<label>Tên bộ đề <input id="title"></label><p><strong>GPT-OSS 20B · Kiểm tra trên máy</strong><br>Đối chiếu đáp án, lời giải và bản dịch. Nhận xét chỉ lưu trên máy. Kiểm tra sẽ lưu bản nháp hiện tại.</p><button id="check">Kiểm tra cả đề / tiếp tục</button> <button id="stopGPT" hidden>Dừng sau câu này</button><output id="stats"></output><div id="flags"></div><div id="toolbar"></div><div id="questions"></div>
<button id="save">Lưu vào môn</button> <button id="try">Lưu & làm thử</button> <button id="publish" style="background:#1745ad;color:white">Đăng lên FU Study</button></div></section>`
$('toolbar').append($('save'),document.createTextNode(' '),$('try'),document.createTextNode(' '),$('publish'))
const toLibrary=document.createElement('button')
toLibrary.textContent='Thư viện & làm bài ↓'
toLibrary.onclick=switchToLibrary
const toEditor=document.createElement('button')
toEditor.textContent='Mở Studio'
toEditor.onclick=()=>{$('editor').hidden=false;$('editor').scrollIntoView()}
$('home').after(toLibrary,toEditor)
async function post(url,d){
 const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
 const x=await r.json()
 if(x.revision&&draft?.id===d.id){draft._revision=x.revision;dirty=false}
 if(x.error)throw Error(x.error)
 return x
}
let draft
$('title').oninput=()=>{dirty=true}
let version=0
function renderChecks(a){
 const flagged=[]
 let done=0
 for(const [i,x] of Object.entries(a.results)){
 const el=$('checked-'+i)
 if(!el)continue
 done++
 el.textContent=(x.ok?'GPT đồng ý':x.choice==='?'?'Chưa đủ dữ kiện':'Cần xem lại')+' · GPT chọn '+x.choice+'\n'+x.reason
 el.closest('details').classList.toggle('flagged',!x.ok);el.style.color=x.ok?'#096342':'#963c06'
 if(!x.ok)flagged.push(Number(i)+1)
 }
 $('stats').textContent=(a.checking?'GPT đang kiểm tra câu '+a.index+'… ':'')+'Đã kiểm tra '+done+'/'+draft.questions.length+' câu. '+(a.issue?'Lỗi: '+a.issue:'')
 $('flags').replaceChildren()
 for(const n of flagged){
 const link=document.createElement('a')
 link.href='#item-'+(n-1);link.onclick=()=>{$('item-'+(n-1)).open=true};link.textContent='Xem lại câu '+n+' · '
 $('flags').append(link)
 }
}
async function monitorChecks(a){
 $('stopGPT').hidden=!a.checking
 try{
 while(a.checking){
 renderChecks(a)
 await new Promise(r=>setTimeout(r,2500))
 a=await fetch('/checks').then(r=>r.json())
 }
 renderChecks(a)
 }finally{$('stopGPT').hidden=true}
}
async function checkDraft(only){
 draft.title=$('title').value.trim()
 await post('/check',{...draft,only})
 await monitorChecks(await fetch('/checks').then(r=>r.json()))
}
$('stopGPT').onclick=()=>post('/cancel',{})
$('check').onclick=()=>run(()=>checkDraft())
$('model').value=localStorage.getItem('studioModel')==='qwen3:8b'?'qwen3:8b':'qwen3:4b'
$('model').onchange=()=>localStorage.setItem('studioModel',$('model').value)

function review(d){
 if(!d)return
 const v=++version;dirty=false;draft=d;$('review').hidden=false;$('title').value=d.title
 $('questions').replaceChildren()
 d.questions.forEach((q,i)=>{
 const card=document.createElement('details')
 const head=document.createElement('summary')
 head.textContent=(i+1)+'. '+q.question.slice(0,100)
 card.append(head)
 card.ontoggle=()=>{if(card.open)for(const x of $('questions').querySelectorAll('details[open]'))if(x!==card)x.open=false}
 function field(label,value,update,rows=2){
 const el=document.createElement('textarea');el.rows=rows;el.value=value;el.oninput=()=>update(el.value)
 el.setAttribute('aria-label',label);card.append(label,el)
 }
 field('Đề bài',q.question,x=>q.question=x)
 q.options.forEach((v,j)=>field('ABCDEFGH'[j],v,x=>q.options[j]=x,1))
 const select=document.createElement('select')
 for(const l of 'ABCDEFGH'.slice(0,q.options.length))select.add(new Option(l))
 if(q.answers){
 select.multiple=true;select.size=q.options.length
 for(const i of q.answers)select.options[i].selected=true
 select.onchange=()=>{q.answers=[...select.selectedOptions].map(o=>o.index);q.answer=q.answers[0]}
 card.append('Giữ Ctrl để chọn nhiều đáp án. ')
 }else{select.selectedIndex=q.answer;select.onchange=()=>q.answer=select.selectedIndex}
 select.setAttribute('aria-label','Đáp án câu '+(i+1));card.append('Đáp án đúng',select)
 if(q.vi){field('Bản dịch',q.vi.question,x=>q.vi.question=x);q.vi.options.forEach((v,j)=>field('Dịch '+'ABCDEFGH'[j],v,x=>q.vi.options[j]=x,1))}
 field('Lời giải',q.explanation,x=>q.explanation=x,7)
 card.id='item-'+i
 const btn=document.createElement('button')
 btn.textContent='Kiểm tra câu này bằng GPT'
 btn.onclick=()=>run(()=>checkDraft(i))
 const note=document.createElement('output')
 note.id='checked-'+i
 card.addEventListener('input',()=>{
 version++;dirty=true
 note.textContent='Đã sửa. Kiểm tra lại để cập nhật nhận xét.'
 note.style.color='#963c06'
 $('stats').textContent='Bản nháp có thay đổi.'
 $('flags').replaceChildren()
 })
 card.append(btn,note)
 $('questions').append(card)
 })
 fetch('/checks').then(r=>r.json()).then(a=>{if(v===version){if(a.checking)run(()=>monitorChecks(a));else renderChecks(a)}})
}
async function run(fn){
 const fields=[...$('editor').querySelectorAll('input,button,textarea,select')]
 fields.forEach(x=>x.disabled=!['pause','stopGPT'].includes(x.id))
 try{await fn()}catch(e){$('status').textContent='Chưa hoàn tất. '+e.message}
 finally{fields.forEach(x=>x.disabled=false)}
}
async function track(p){
 trackedId=p.id
 $('autoPublish').checked=!!p.autoPublish
 $('mode').value=p.mode||'exam';refreshMode()
 $('model').value=p.model
 dirty=false;$('review').hidden=true
 $('course').value=p.subject||'';$('n').value=p.total;$('translate').checked=p.translate
 $('fixes').replaceChildren()
 $('resume').hidden=true;$('partial').hidden=true
 $('pause').textContent='Tạm dừng';$('pause').hidden=!p.running
 $('meter').hidden=false
 while(true){
 $('meter').max=p.total;$('meter').value=p.done
 $('status').textContent=p.title+' · '+(p.model||'qwen3:8b')+' · Đã lưu '+p.done+'/'+p.total+' câu'+(p.running?' · Đang làm câu '+p.current:'')+(p.errors.length?' · Cần kiểm tra '+p.errors.length+' câu':'')
 if(!p.running)break
 await new Promise(resolve=>setTimeout(resolve,2000))
 p=await fetch('/progress').then(r=>r.json())
 if(p.id!==trackedId)throw Error('Đề đã thay đổi ở tab khác. Hãy tải lại trang.')
 }
 $('pause').hidden=true
 if(p.done===p.total){$('model').value=localStorage.getItem('studioModel')||'qwen3:4b';if(p.publishMessage)$('status').textContent+=' · '+p.publishMessage;review(await fetch('/draft').then(r=>r.json()));return}
 $('resume').hidden=false;$('partial').hidden=!p.done
 $('status').textContent+=' · Sửa nguồn bên dưới nếu cần rồi bấm Tiếp tục.'
 for(const e of await fetch('/failed').then(r=>r.json())){
 const el=document.createElement('textarea');el.dataset.index=e.index;el.value=e.text;el.rows=6
 $('fixes').append('Câu '+(e.index+1)+' · '+e.message,el)
 }
}
$('pause').onclick=async()=>{await post('/pause',{id:trackedId});$('pause').textContent='Sẽ dừng sau câu này'}
$('resume').onclick=()=>run(async()=>{
 const fixes=Object.fromEntries([...$('fixes').querySelectorAll('textarea')].map(x=>[x.dataset.index,x.value]))
 await track(await post('/resume',{id:trackedId,fixes,autoPublish:$('autoPublish').checked}))
})
$('partial').onclick=()=>run(async()=>{
 if(confirm('Kết thúc lần tạo này và bỏ các câu chưa xong khỏi đề?'))await track(await post('/partial',{id:trackedId}))
})
async function openOCR(){
 const base=location.origin+'/ocr/'
 if(!window.Tesseract)await new Promise((resolve,reject)=>{
 const el=document.createElement('script');el.src=base+'tesseract.min.js';el.onload=resolve;el.onerror=()=>reject(Error('Không tải được bộ đọc ảnh.'));document.head.append(el)
 })
 return await window.Tesseract.createWorker(['eng','vie'],1,{workerPath:base+'worker.min.js',workerBlobURL:false,corePath:base+'tesseract-core-lstm.wasm.js',langPath:base.slice(0,-1),cacheMethod:'none'})
}
async function create(title){
 if(dirty&&!confirm('Bạn có thay đổi chưa lưu. Bỏ thay đổi để tạo đề mới?'))return
 let n=Number($('n').value)
 if($('mode').value==='exam')n=splitExam($('source').value).length
 if(!Number.isInteger(n)||n<1||n>100)throw Error('Chọn từ 1 đến 100 câu.')
 $('pause').textContent='Tạm dừng'
 if(!$('resume').hidden&&!confirm('Thay tiến độ hiện tại bằng đề mới?'))return
 title=$('newTitle').value.trim()||title
 const detected=$('source').value.trim().match(/^([A-Z]{2,8}\d{2,4}[a-z]?)(?=[\s_:-])/i)?.[1]?.toUpperCase()
 const subject=$('course').value.trim().toUpperCase()||detected
 if(detected&&subject!==detected&&!confirm('Tài liệu có mã '+detected+'. Bạn vẫn muốn tạo đề cho '+subject+'?'))return
 if(!subject)throw Error('Điền mã môn rồi bấm Tạo từ văn bản. Nội dung vẫn còn ở trên.')
 $('course').value=subject
 await track(await post('/generate',{replaceId:trackedId,autoPublish:$('autoPublish').checked,subject,mode:$('mode').value,model:$('model').value,text:$('source').value,n,title,translate:$('translate').checked}))
}
$('create').onclick=()=>run(()=>create('Đề ôn tập'))
$('file').onchange=()=>run(async()=>{
 const files=Array.from($('file').files).sort((a,b)=>a.name.localeCompare(b.name,'vi',{numeric:true}))
 const file=files[0];if(!file)return
 if(files.length>100)throw Error('Chọn tối đa 100 ảnh mỗi lần.')
 $('selection').textContent=files.length+' tệp · '+file.name
 $('file').value='';$('source').value=''
 $('status').textContent='Đang đọc tài liệu…'
 const isPhoto=f=>/\.(png|jpe?g|webp|bmp)$/i.test(f.name)
 if(files.length>1&&!files.every(isPhoto))throw Error('Nếu chọn nhiều tệp, hãy chỉ chọn ảnh.')
 if(isPhoto(file)){
 const worker=await openOCR()
 if($('mode').value==='exam')$('n').value=files.length
 const pages=[]
 try{
 for(const [i,image] of files.entries()){
 $('status').textContent='Đang đọc ảnh '+(i+1)+'/'+files.length+' · '+image.name
 try{const {data}=await worker.recognize(image);pages.push(data.text.trim())}catch{pages.push('')}
 }
 }finally{await worker.terminate()}
 $('source').value=pages.join('\n---PAGE---\n')
 }else if(/\.pdf$/i.test(file.name)){
 const pdf=await import('./pdf.min.mjs')
 pdf.GlobalWorkerOptions.workerSrc='./pdf.worker.min.mjs'
 const task=pdf.getDocument({data:await file.arrayBuffer(),isEvalSupported:false})
 const doc=await task.promise
 let worker
 const pages=[]
 try{
 for(let i=1;i<=doc.numPages;i++){
 $('status').textContent='Đọc PDF · trang '+i+'/'+doc.numPages
 const page=await doc.getPage(i)
 const items=(await page.getTextContent()).items
 let text=items.map(x=>x.str+(x.hasEOL?'\n':' ')).join('')
 if(!text.trim()){
 worker ||= await openOCR()
 const view=page.getViewport({scale:1})
 const viewport=page.getViewport({scale:Math.min(2.5,2300/Math.max(view.width,view.height))})
 const canvas=document.createElement('canvas')
 canvas.width=viewport.width;canvas.height=viewport.height
 await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise
 text=(await worker.recognize(canvas)).data.text
 }
 pages.push(text.trim());page.cleanup()
 }
 }finally{await worker?.terminate();await task.destroy()}
 $('source').value=pages.join($('mode').value==='exam'&&pages.length===Number($('n').value)?'\n---PAGE---\n':'\n')
 }else $('source').value=await file.text()
 if(!$('source').value.trim())throw Error('Không đọc được chữ. Nếu là bản scan, hãy nhận dạng chữ trước.')
 if($('inspect').checked){if(!$('newTitle').value.trim())$('newTitle').value=file.name.replace(/\.[^.]+$/,'');$('status').textContent='Đã đọc tài liệu. Kiểm tra ký hiệu, chữ số và tên hàm, sau đó bấm Tạo từ văn bản.';return}
 await create(file.name.replace(/\.[^.]+$/,''))
})
$('try').onclick=()=>run(async()=>{draft.title=$('title').value.trim();await post('/save',draft);location.href='./ai.html?quiz='+draft.id})
for(const action of ['save','publish'])$(action).onclick=()=>run(async()=>{
 draft.title=$('title').value.trim()
 if(action==='publish'&&!confirm('Đăng công khai tên đề, câu hỏi, đáp án và lời giải lên GitHub? Kiểm tra thông tin riêng tư trước khi tiếp tục.'))return
 $('status').textContent='Đang lưu…'
 await post('/'+action,draft)
 $('status').textContent=action==='save'?'Đã lưu vào thư mục môn.':'Đã đẩy lên GitHub. Chờ Pages cập nhật rồi tải lại trang.'
})
function refreshMode(){
 $('n').parentElement.hidden=$('mode').value==='exam'
}
$('mode').addEventListener('change',refreshMode)
refreshMode()
const oldSets=await fetch('/library').then(r=>r.json())
if(oldSets.length){
 const choose=document.createElement('select')
 choose.setAttribute('aria-label','Mở đề đã lưu để chỉnh sửa')
 choose.add(new Option('Mở lại đề đã lưu để chỉnh sửa…',''))
 oldSets.forEach((d,i)=>choose.add(new Option(d.subject+' · '+d.title+' · '+d.questions.length+' câu',i)))
 choose.onchange=async()=>{
 if(choose.value==='')return
 if(!confirm('Mở đề đã lưu và thay bản nháp hiện tại?'))return
 const d=(await fetch('/library').then(r=>r.json())).find(x=>x.id===oldSets[Number(choose.value)].id);if(!d)return
 await run(async()=>{await post('/save',d);review(d)})
 }
 $('editor').querySelector('section').prepend(choose)
}
const state=await fetch('/progress').then(r=>r.json())
if(state&&(state.running||state.done<state.total)) await run(()=>track(state))
else {
 const d=await fetch('/draft').then(r=>r.json())
 review(d)
 if(state?.publishMessage&&d?.id===state.id)$('status').textContent=state.publishMessage
 const requested=new URLSearchParams(location.search).get('subject')
 if(requested&&/^[a-z0-9_-]{1,32}$/i.test(requested)){
 $('course').value=requested.toUpperCase();$('n').value=3
 if(d?.subject!==requested.toUpperCase())$('review').hidden=true
 }
}
