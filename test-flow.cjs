const vm=require('vm'),assert=require('assert')
let mem={},run=()=>{let els={},timer;class E{constructor(){this.children=[];this.contentWindow={postMessage:x=>this.msg=x}}append(b){this.children.push(b)}replaceChildren(){this.children=[]}close(){}showModal(){}focus(){}setAttribute(){}style={setProperty(){}}}
let $=k=>els[k]??=new E(),input=$('input');input.form=new E()
let c={crypto,TripAPI:require('./trip-api.js'),document:{getElementById:$,querySelector:()=>input,createElement:()=>new E()},localStorage:{getItem:k=>mem[k]||null,setItem:(k,v)=>mem[k]=v},location:{},setTimeout:f=>timer=f,clearTimeout:f=>{if(f===timer)timer=null}}
vm.runInNewContext(require('fs').readFileSync('room.html','utf8').split('<script>')[1].split('</script>')[0],c)
return {click:k=>$(k).onclick(),send:t=>{input.value=t;input.form.onsubmit({preventDefault(){}})},tick:()=>timer(),$,read:()=>JSON.parse(mem['whatif.cabin.2'])}}
;(async()=>{
let a=run();for(let i=0;i<3;i++){await a.tick();assert(a.read().pending);await a.tick();assert(a.read().sent);a.click('mail');a.click('close');await a.tick();assert(a.read().gift);a.click('gift');a.click('back')}
assert.equal(new Set(a.read().got).size,3)
mem={};a=run();a.click('cat');a.send('下大雪了');await a.click('next');await new Promise(r=>setImmediate(r));assert.equal(a.read().pending,'snow');a=run();await a.tick();await a.tick();a.click('gift');a.click('talk');a.send('雪再大一点');assert.equal(a.read().weather,'heavy');a.click('back');a.click('book');a.click('close');await a.click('next');await new Promise(r=>setImmediate(r));assert.equal(a.read().pending,'pond');console.log('ok')
})()
