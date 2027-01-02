const vm=require('vm'),assert=require('assert')
let mem={},run=()=>{let els={},timer;class E{constructor(){this.children=[];this.contentWindow={postMessage:x=>this.msg=x}}append(b){this.children.push(b)}replaceChildren(){this.children=[]}close(){}showModal(){}focus(){}setAttribute(){}style={setProperty(){}}}
let $=k=>els[k]??=new E(),input=$('input');input.form=new E()
let c={crypto,TripAPI:require('./trip-api.js'),document:{getElementById:$,querySelector:()=>input,createElement:()=>new E()},localStorage:{getItem:k=>mem[k]||null,setItem:(k,v)=>mem[k]=v},location:{},setTimeout:(f,n)=>{if(f.name==='advance')timer=f;return f},clearTimeout:f=>{if(f===timer)timer=null}}
vm.runInNewContext(require('fs').readFileSync('room.html','utf8').split('<script>')[1].split('</script>')[0],c)
return {click:k=>$(k).onclick(),send:t=>{input.value=t;input.form.onsubmit({preventDefault(){}})},tick:()=>timer(),$,read:()=>JSON.parse(mem['whatif.home.3'])}}
; (async()=>{
const seed=(got,gift)=>{mem={'whatif.home.3':JSON.stringify({got,gift,log:[],seeds:[],color:'#ffda86',mode:'wait',weather:'soft',met:true,last:got.at(-1)})};return run()}
let a=seed(['snow','pond'],'garden')
a.click('book');a.$('entries').children[2].children[0].onclick()
assert.equal(a.read().opened,'snow');assert.equal(a.read().last,'pond')
a=run();assert(a.$('work').children[0].src.includes('snow-room'));a.click('back');assert.equal(a.read().gift,'garden')
a=seed([],'garden');a.click('gift')
let soil=a.$('work').children[0];soil.children[0].onclick();a.send('粉色');assert.equal(soil,a.$('work').children[0])
soil.children[1].onclick();a=run();assert.deepEqual(a.read().petals,{0:'#ffda86',1:'#ffacc2'})
a=seed([],'pond');a.click('gift');let f=a.$('work').children[0];a.send('别等我');assert.equal(a.read().mode,'roam');assert.equal(f,a.$('work').children[0])
a=seed([],'snow');a.click('gift');a.send('我停下来等你了，雪很美');assert.equal(a.read().weather,'soft')
a.send('雪大一点');assert.equal(a.read().weather,'heavy');a=run();assert(a.$('work').children[0].src.endsWith('heavy'))
a.click('back');a.click('book');assert.equal(a.$('entries').children[0].children.at(-1).children.length,3)
console.log('replay, resume, colors, live changes and journal passed')
})()