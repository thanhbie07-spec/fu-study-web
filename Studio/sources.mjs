export function splitExam(text) {
 const normalized=text.replace(/\r\n?/g,'\n')
 if(/^\s*---PAGE---\s*$/m.test(normalized))return normalized.split(/^[ \t]*---PAGE---[ \t]*$/m).map(t=>t.trim())
 const markers=[...normalized.matchAll(/^[ \t]*(?:(?:Question|Câu(?: hỏi)?)\s*\d+\b[.:)]?|\d+[.)](?=\s))[^\n]*/gimu)]
 const parts=markers.map((m,i)=>normalized.slice(m.index,markers[i+1]?.index).trim())
 if(parts.length>1&&parts.every(p=>/^[ \t]*A[.)：:]/m.test(p)))return parts
 return [normalized.trim()]
}
export function sourcesFor({text,mode,n}){
 if(!text?.trim())throw Error('Chưa có nội dung.')
 if(mode==='exam'){
  const sources=splitExam(text)
  if(sources.length>100)throw Error('Mỗi lần tối đa 100 câu.')
  return sources
 }
 if(mode!=='compose'||!Number.isInteger(n)||n<1||n>100)throw Error('Chọn chế độ và số câu từ 1 đến 100.')
 const full=text.replace(/---PAGE---/g,'\n').trim()
 if(!full)throw Error('Không đọc được nội dung. Hãy kiểm tra tệp.')
 return Array.from({length:n},(_,i)=>{
  const center=Math.floor((i+.5)*full.length/n)
  const start=Math.max(0,Math.min(center-2250,full.length-4500))
  return full.slice(start,start+4500)
 })
}
