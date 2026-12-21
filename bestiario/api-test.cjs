// Contract only. Does not call an API.
const fs=require('fs'),assert=require('assert')
const src=f=>fs.readFileSync(f,'utf8'),fixture={title:'test',hint:'press',idea:'ink',code:'function init(){}function input(){}function draw(){bg("red")}'}
const $=()=>({value:'test'}),key='dummy';let ids,abort,baseWork,response,status,request
const fetch=async(url,args)=>{assert.equal(url,'https://api.deepseek.com/chat/completions');request=JSON.parse(args.body);return {ok:status===200,status,json:async()=>({choices:[{message:{content:response}}],usage:{total_tokens:202}})}}
const a=src('app.js')
eval(src('diagrams.js')+'\n'+src('cards.js')+'\n'+a.slice(a.indexOf('const brief='),a.indexOf('function probe'))+`
;(async()=>{
status=200;response=JSON.stringify(fixture)
for(ids of JSON.parse(src('cases.json'))){
 let g=await generate();assert.deepEqual(g.ids,ids);assert(!g.preset);assert.deepEqual(JSON.parse(request.messages[1].content).cards,ids.map((v,i)=>cards[i*8+v]));baseWork=g
}
for(status of [401,402,429,503])await assert.rejects(generate())
status=200;for(response of ['{',JSON.stringify({...fixture,code:'fetch()'})])await assert.rejects(generate())
console.log('10 contracts, 6 negative cases passed')
})()`)
