import test from 'node:test'
import assert from 'node:assert/strict'
import {sourcesFor,splitExam} from '../Studio/sources.mjs'
import {validate,solve} from '../Studio/model.mjs'

const example='Which option?\nA. First\nB. Second\nC. Third\nD.0'
test('preserve an empty page for retry and accept CRLF',()=>{
 assert.deepEqual(splitExam('A\r\n---PAGE---\r\n\r\n---PAGE---\r\nB'),['A','','B'])
})
test('question count follows exam content, not the previous creation settings',()=>{
 const text=['Câu 1. ','Question 2: ','3. '].map(x=>x+example).join('\n')
 assert.equal(sourcesFor({text,mode:'exam',n:1}).length,3)
 assert.equal(sourcesFor({text,mode:'compose',n:7}).length,7)
 assert.throws(()=>sourcesFor({text,mode:'compose',n:101}))
 assert.throws(()=>sourcesFor({text:Array(101).fill(example).join('\n---PAGE---\n'),mode:'exam'}))
})
test('question numbers inside code are not boundaries',()=>{
 assert.equal(splitExam('1. int a=1;\n2. int b=2;\n'+example).length,1)
})
test('reject duplicate or inconsistent keys and translations',()=>{
 const q={question:'Test',options:['one','two','three'],answer:0,answers:[0,2],explanation:'Reasoning. '.repeat(8)}
 validate(q)
 for(const answers of [[0,0],[0,3],[2,0],[]])assert.throws(()=>validate({...q,answers}))
 assert.throws(()=>validate({...q,vi:{question:'Câu',options:['A']}}))
 assert.throws(()=>validate({...q,options:['one','one ','three']}))
})
test('parse OCR labels without spaces and keep multiple answers',async t=>{
 t.mock.method(globalThis,'fetch',async()=>({ok:true,json:async()=>({version:'fixture',message:{content:JSON.stringify({answer:['D','A'],explanation:'An explanation. '.repeat(6)})}})}))
 const q=await solve('(Chọn 2 đáp án)\n'+example,false,[],true,'qwen3:4b','exam')
 assert.deepEqual(q.options,['First','Second','Third','0'])
 assert.deepEqual(q.answers,[0,3])
 await assert.rejects(solve(example+'\n'+example,false,[],true,'qwen3:4b','exam'))
})
import {verifyAnswer} from '../Studio/verify.mjs'
test('do not publish a contradictory solution or wrong arithmetic',()=>{
 const q={question:'Câu 2. What is 9 - 5?',options:['3','2','4','5'],answer:0,explanation:'Kết luận: C.'}
 assert.throws(()=>verifyAnswer(q),/Kết luận/)
 assert.throws(()=>verifyAnswer({...q,explanation:'3'}),/phép tính/)
 verifyAnswer({...q,answer:2})
 verifyAnswer({...q,question:'What is 9 - 5 in base 2?',explanation:'Kết luận: A.'})
})
