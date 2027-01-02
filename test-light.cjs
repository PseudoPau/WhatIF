const vm=require('vm'),assert=require('assert')
let mem={},run=()=>{let els={},timer;class E{constructor(){this.children=[];this.contentWindow={postMessage:x=>this.msg=x}}append(b){this.children.push(b)}replaceChildren(){this.children=[]}close(){}showModal(){}focus(){}setAttribute(){}style={setProperty(){}}}
let $=k=>els[k]??=new E(),input=$('input');input.form=new E()
let c={crypto,TripAPI:require('./trip-api.js'),document:{getElementById:$,querySelector:()=>input,createElement:()=>new E()},localStorage:{getItem:k=>mem[k]||null,setItem:(k,v)=>mem[k]=v},location:{search:'?trip=light'},setTimeout:(f,n)=>{if(f.name==='advance')timer=f;return f},clearTimeout:f=>{if(f===timer)timer=null}}
vm.runInNewContext(require('fs').readFileSync('room.html','utf8').split('<script>')[1].split('</script>')[0],c)
return {click:k=>$(k).onclick(),send:t=>{input.value=t;input.form.onsubmit({preventDefault(){}})},tick:()=>timer(),$,read:()=>JSON.parse(mem['whatif.home.3'])}}
;(async()=>{
let a=run()
for(let k of ['veil','shade','leaf']){
if(k!=='veil'){await a.tick();await a.tick();a.click('mail');a.click('close');await a.tick()}
assert.equal(a.read().gift,k);a.click('gift');assert(a.$('work').children[0].src.endsWith('#'+k));a.click('talk');a.send('想起海边');a.click('back');a=run()}
assert.equal(a.read().log.length,3);console.log(a.read().got)
for(let hash of ['#veil','#shade','#leaf']){
let canvas={getBoundingClientRect:()=>({left:0,top:0}),getContext:()=>new Proxy({},{get:()=>()=>{}}),setPointerCapture(){}}
let ctx={document:{body:{style:{}},querySelector:()=>canvas},location:{hash},innerWidth:390,innerHeight:844,devicePixelRatio:2}
vm.runInNewContext(require('fs').readFileSync('experience/light.html','utf8').split('<script>')[1].split('</script>')[0],ctx)
canvas.onpointerdown({clientX:7,clientY:78});ctx.onkeydown({key:'ArrowRight',preventDefault(){}});console.log(hash,'ok')}
})()
