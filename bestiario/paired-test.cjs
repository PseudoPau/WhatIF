// Offline contract check. This test neither calls DeepSeek nor executes returned code.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(p,'utf8')
const a=read('gifts.js')
let abort=new AbortController(),key='fixture',found,offline=false,invalid=false,requests=[],cardsSent=[]
const $=()=>({}),reels=()=>{}
async function fetch(url,opts){
 if(url instanceof URL){
 assert(!String(url).includes(encodeURIComponent('空间留白')))
 if(offline)throw Error('offline')
 return {ok:true,json:async()=>({query:{pages:[{title:'Paper marbling',extract:'A '.repeat(100)}]}})}
 }
 let body=JSON.parse(opts.body),data=JSON.parse(body.messages[1].content);requests.push(data)
 const v=data.catalog?{ids:[13,7,24]}:{choice:invalid?99:0,title:'fixture',idea:'test',hint:'press',code:'function init(){}function draw(){bg("red")}function input(k){P.x++}\n//'+String(data.reply)}
 return {ok:true,json:async()=>({choices:[{message:{content:JSON.stringify(v)}}],usage:{total_tokens:12}})}
}
eval(read('cards.js')+'\n'+a.slice(a.indexOf('const source='),a.indexOf('gallery.forEach'))+a.slice(a.indexOf('const brief='),a.indexOf('async function runGift'))+`
;(async()=>{
 const first=await createGift('空间留白',null,'',20,false,false)
 assert.equal(first.tokens,24);assert.match(first.via,/在线/);assert.equal(first.memory,'空间留白')
 for(let reply of ['只留纸纹','只留余波']){
 let next=await createGift(first.memory,first,reply,20,false,false)
 assert.equal(requests.at(-2).reply,reply);assert.equal(requests.at(-1).reply,reply);assert.equal(next.parent,first.id);assert.equal(next.reply,reply);assert.equal(next.chance,20)
 }
 offline=true;assert.match((await createGift(first.memory,first,'看纸纹',20,false,false)).via,/内置/)
 invalid=true;await assert.rejects(createGift('空间留白',null,'',20,false,false),/来源/)
 console.log('PASS first, 2 replies, fallback, source rejection')
})()`)
