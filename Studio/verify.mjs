export function verifyAnswer(q){
 const keys=q.answers||[q.answer]
 if(keys.length!==1)return
 const label='ABCDEFGH'[q.answer]
 const claims=[...q.explanation.matchAll(/(?:đáp án đúng (?:là|:)|kết luận\s*[:：]\s*(?:chọn)?|vậy chọn|correct answer is)\s*[*_]*\(?([A-H])(?=[\s.:,)\]*]|$)/giu)]
 if(claims.some(m=>m[1].toUpperCase()!==label)){
  throw Error('Kết luận trong lời giải không khớp đáp án. Hãy kiểm tra trước khi đăng.')
 }
 const m=q.question.trim().match(/^(?:(?:Câu|Question)\s*\d+[.:)]?\s*)?(?:(?:what is|tính|kết quả của)\s+)?(-?\d{1,7})\s*([+*×−-])\s*(-?\d{1,7})\s*(?:=\s*)?\??$/iu)
 if(!m)return
 const a=Number(m[1]),b=Number(m[3])
 const exact=m[2]==='+'?a+b:['×','*'].includes(m[2])?a*b:a-b
 const value=q.options[q.answer].trim()
 if(/^-?\d+$/.test(value)&&Number(value)!==exact)throw Error('Đáp án không khớp kết quả phép tính. Kiểm tra lại đề.')
}
