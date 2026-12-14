import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=x=>readFile(new URL(x,import.meta.url),'utf8');
const [eng,app,html,shell,style]=await Promise.all(['engine.mjs','app.js','index.html','shell.html','style.css'].map(read));
const runtime=eng.replace(/\nexport \{CORPUS,Engine\};\n?$/,'');
assert.equal(html,shell.replace('/*STYLE*/',()=>style).replace('/*SCRIPT*/',()=>runtime+'\n'+app));
const store=new Map(),storage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
class N{constructor(tag){this.tagName=tag;this.children=[];this.style={};this.attrs={};this.value='';this.checked=false;this.hidden=false;this.disabled=false;this.textContent='';this.className='';this.classList={add:t=>{this.className+=' '+t},remove:t=>{this.className=this.className.split(' ').filter(x=>x!==t).join(' ')}}}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=[...x]}setAttribute(k,v){this.attrs[k]=String(v)}getBoundingClientRect(){return {left:0,top:0,width:100,height:100}}setPointerCapture(){}click(){this.onclick?.()}}
class Abort{constructor(){this.signal={}}abort(){this.signal.aborted=true}}
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
function document(){const nodes=Object.fromEntries(ids.map(id=>[id,new N('div')]));return {nodes,getElementById:id=>{assert.ok(nodes[id],'missing '+id);return nodes[id]},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t)}}
const boot=d=>new Function('document','localStorage','location','setTimeout','clearTimeout','confirm','fetch','AbortController',runtime+'\n'+app)(d,storage,{protocol:'file:'},()=>1,()=>{},()=>true,()=>{throw Error('offline should not fetch')},Abort);
let d=document();boot(d);const n=d.nodes;n.initial.value='建筑,时间';n.born.onclick();n.pause.onclick();const state=()=>JSON.parse(storage.getItem('whatif-v02'));
assert.ok(state().seeds.includes('建筑'));
for(let i=0;i<24;i++){n.step.onclick();await Promise.resolve()}
let s=state();assert.ok(s.journey===3&&s.artifacts.length===3&&s.phase==='home');
assert.ok(n.nodes.children.length>=4&&n.frog.className.includes('home')&&n.log.children.length>0);
const find=(x,p)=>p(x)?x:x.children.map(y=>find(y,p)).find(Boolean);
const slider=find(n.artifact,x=>x.attrs['aria-label']==='概念实验参数');slider.value=90;slider.oninput();assert.equal(state().artifacts[0].level,90);
const branchButton=find(n.artifact,x=>x.tagName==='button'&&x.textContent.startsWith('继续探索'));branchButton.onclick();assert.ok(state().focus?.targetJourney===4&&state().artifacts[0].feedback.length===1);
n.field.onpointerdown({pointerId:1,clientX:90,clientY:80});assert.ok(state().settings.novelty===90&&state().settings.fiction===80);
d=document();boot(d);assert.ok(d.nodes.artifact.children.length>0&&d.nodes.status.textContent.includes('暂停'));
d.nodes.clear.onclick();assert.ok(!storage.getItem('whatif-v02')&&!d.nodes.birth.hidden);
console.log('8 mock-DOM interaction checks passed; bundle equals sources. No real browser layout/animation test.');
