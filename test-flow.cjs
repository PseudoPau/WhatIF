const vm=require('vm'),assert=require('assert')
let mem={},run=()=>{let els={},timer;class E{constructor(){this.children=[];this.contentWindow={postMessage:x=>this.msg=x}}append(b){this.children.push(b)}replaceChildren(){this.children=[]}close(){}showModal(){}focus(){}setAttribute(){}style={setProperty(){}}}
let $=k=>els[k]??=new E(),input=$('input');input.form=new E()
let c={crypto,TripAPI:require('./trip-api.js'),document:{getElementById:$,querySelector:()=>input,createElement:()=>new E()},localStorage:{getItem:k=>mem[k]||null,setItem:(k,v)=>mem[k]=v},location:{},setTimeout:(f,n)=>{if(f.name==='advance')timer=f;return f},clearTimeout:f=>{if(f===timer)timer=null}}
vm.runInNewContext(require('fs').readFileSync('room.html','utf8').split('<script>')[1].split('</script>')[0],c)
return {click:k=>$(k).onclick(),send:t=>{input.value=t;input.form.onsubmit({preventDefault(){}})},tick:()=>timer(),$,read:()=>JSON.parse(mem['whatif.home.3'])}}
;(async()=>{
let a=run();a.click('book')
const places=()=>a.$('entries').children.find(el=>el.className==='places')
assert.equal(places().children.length,6)
for(let i=0;i<5;i++){places().children[1].onclick();assert.equal(a.read().gift,'snow');a.click('back');a.click('book')}
assert(!places());a.click('close');a.click('gift');assert.equal(new Set(a.read().got).size,6)
mem={};a=run();a.click('gift');a.click('back');await a.tick();a.click('book');places().children[1].onclick();assert(!a.read().pending)
mem={};a=run();for(let i=0;i<6;i++){if(i){await a.tick();assert(a.read().pending);await a.tick();assert(a.read().sent);a.click('mail');a.click('close');await a.tick()}assert(a.read().gift);a.click('gift');a.click('back')}
assert.equal(new Set(a.read().got).size,6)
mem={};a=run();a.click('cat');a.send('下大雪了');assert.equal(a.read().gift,'snow');a=run();a.click('gift');a.click('talk');a.send('雪再大一点');assert.equal(a.read().weather,'heavy');a.click('back');a.click('book');a.click('close');await a.click('next');await new Promise(r=>setImmediate(r));assert.equal(a.read().pending,'pond');for(let [phrase,mode] of [['我喜欢猫偶尔跑远一点','roam'],['我想叫你一声','call'],['我停下来等你','wait']]){
mem={};a=run();a.send('我想看雪花');assert.equal(a.read().gift,'snow');a.click('gift');a.click('back');a.send(phrase);a=run();await a.tick();assert.equal(a.read().pending,'pond');assert.equal(a.read().mode,mode);assert.equal(a.read().links.pond.text,phrase)}
mem={'whatif.light.1':JSON.stringify({log:['b'],got:['veil'],gift:'shade'}),'whatif.cabin.2':JSON.stringify({log:['a'],got:['snow'],gift:'pond'})}
a=run();assert.deepEqual(a.read().got,['snow','veil']);a.click('gift');a.click('back');assert.equal(a.read().gift,'shade');a=run();a.click('gift');a.send('影子靠近');assert.equal(a.read().settings.shade,1);assert.equal(a.read().log.length,3)
console.log('6 trips, second visits, migration, editing passed')
})()
