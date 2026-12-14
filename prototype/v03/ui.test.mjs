import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';const read=p=>readFile(new URL(p,import.meta.url),'utf8');const [eng,app,html]=await Promise.all(['engine.mjs','app.js','index.html'].map(read));const core=eng.replace(/\nexport \{CORPUS,Engine\};\n?$/,'');const ok=(name,value)=>{assert.ok(value,name);console.log(name)};
const store=new Map(),storage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
class N{constructor(tag){this.tagName=tag;this.children=[];this.style={};this.attrs={};this.value="";this.hidden=false;this.disabled=false;this.textContent="";this.className="";this.classList={add:t=>{this.className+=" "+t},remove:t=>{this.className=this.className.split(" ").filter(x=>x!==t).join(" ")}}}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=[...x]}setAttribute(k,v){this.attrs[k]=String(v)}getBoundingClientRect(){return {left:0,top:0,width:100,height:100}}setPointerCapture(){}}
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
function document(){const nodes=Object.fromEntries(ids.map(id=>[id,new N("div")]));return {nodes,getElementById:id=>{if(!nodes[id])throw Error("missing "+id);return nodes[id]},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t)}}
const boot=d=>new Function("document","localStorage","setTimeout","clearTimeout","confirm",core+"\n"+app)(d,storage,()=>1,()=>{},()=>true);
const state=()=>JSON.parse(storage.getItem("whatif-v03"));
let d=document();boot(d);let n=d.nodes;
n.example.onclick();n.addLife.onclick();ok("life event saved and travel pane shown",state().life.length===1&&!n.travel.hidden);
for(let i=0;i<8;i++)n.step.onclick();
ok("one complete journey linked to life",state().phase==="home"&&state().artifacts.length===1&&state().artifacts[0].lifeId===state().life[0].id);
n.seeMail.onclick();ok("postcard displayed only after return",!n.inbox.hidden&&n.deck.children[0].className==="card");
const card=n.deck.children[0];card.onpointerdown({clientX:0,clientY:0,pointerId:1,target:{}});card.onpointermove({clientX:120,clientY:10});card.onpointerup();ok("right swipe saves and adjusts taste",state().ratings.j1==="keep"&&state().taste.career===1&&!n.detail.hidden);
n.undo.onclick();ok("undo restores card",!state().ratings.j1&&n.deck.children[0].className==="card");
const left=n.deck.children[0];left.onpointerdown({clientX:150,clientY:0,pointerId:1,target:{}});left.onpointermove({clientX:0,clientY:5});left.onpointerup();ok("left swipe passes and adjusts taste",state().ratings.j1==="pass"&&state().taste.career===-1);
n.undo.onclick();n.later.onclick();ok("later is neutral",state().ratings.j1==="later"&&!state().taste.career);
n.deferred.children[0].children[1].onclick();ok("deferred card can be reviewed",!state().ratings.j1);
n.keep.onclick();d=document();boot(d);n=d.nodes;n["tab-inbox"].onclick();ok("reload preserves collection and feedback",n.saved.children.length===1&&state().ratings.j1==="keep");
n["tab-life"].onclick();n.clear.onclick();ok("clear restores fresh life pane",!storage.getItem("whatif-v03")&&!n.life.hidden);
