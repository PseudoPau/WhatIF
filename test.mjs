import assert from 'node:assert/strict'
import worker,{Budget} from './worker.mjs'
const state=new Map(), env={DAILY_LIMIT:'3',PER_MINUTE:'2'}
const budget=new Budget({storage:{transaction:fn=>fn({get:k=>state.get(k),put:(k,v)=>state.set(k,v)})}},env)
env.QUOTA={idFromName:x=>x,get:()=>({fetch:(u,o)=>budget.fetch(new Request(u,o))})}
let count=0
globalThis.fetch=async(u,o)=>{
 count++
 assert.equal(u,'https://api.deepseek.com/chat/completions')
 assert.equal(o.headers.Authorization,'Bearer mock')
 const x=JSON.parse(o.body)
 assert(x.messages[0].content.includes('潮水'))
 assert.equal(x.messages.length,4)
 assert.equal(x.model,'deepseek-flash')
 return Response.json({choices:[{message:{content:'模拟回答'}}]})
}
const call=(extras={},ip='test',origin='https://island.test')=>worker.fetch(new Request('https://island.test/api/chat',{method:'POST',headers:{origin,'Content-Type':'application/json','CF-Connecting-IP':ip},body:JSON.stringify({subject:5,question:'录音里有什么？',history:['hi','hello'],...extras})}),env)
assert.equal((await call()).status,503)
env.DEEPSEEK_API_KEY='mock'
assert.equal((await call({history:['odd']})).status,400)
assert.equal((await call({subject:20})).status,400)
assert.equal((await call({question:'?'.repeat(601)})).status,400)
assert.equal((await call({},'test','https://other.test')).status,403)
assert.deepEqual(await (await call()).json(),{answer:'模拟回答'})
assert.equal((await call()).status,200)
assert.equal((await call()).status,429)
assert.equal((await call({},'other')).status,200)
assert.equal((await call({},'third')).status,429)
assert.equal(count,3)
console.log('mock API, quota and input checks passed')
