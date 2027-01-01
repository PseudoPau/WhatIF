const assert=require('node:assert/strict'),api=require('./trip-api.js'),server=require('./demo-server.cjs')
server.listen(0,'127.0.0.1',async()=>{
try{
const url='http://127.0.0.1:'+server.address().port+'/api/journey'
const http=q=>fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(q)}).then(r=>r.json())
const q={id:'a',previous:'snow',notes:[],available:['pond','garden']}
for(const [note,gift,mode] of [['等我','pond','wait'],['各走一段','pond','roam'],['叫你一声','pond','call'],['想看看别的','garden',null]]){
 const r=await api.plan({...q,notes:[note]},http)
 assert.equal(r.source,'endpoint');assert.equal(r.gift,gift);assert.equal(r.mode,mode)
}
assert.equal((await api.plan({...q,previous:null,available:['snow','garden','pond']},http)).gift,'snow')
for(const broken of [()=>{throw Error()},()=>({...api.mock(q),gift:'snow'}),()=>({...api.mock(q),id:'wrong'}),()=>({...api.mock(q),letter:''})])assert.equal((await api.plan(q,broken)).source,'fallback')
console.log('HTTP 5, fallback 4 passed')
}finally{server.close()}
})
