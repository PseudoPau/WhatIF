import {readFile} from 'node:fs/promises';import {TOPICS,CORPUS,makeEngine} from './engine.mjs';import {createService} from './service.mjs';const E=makeEngine(TOPICS,CORPUS),html=await readFile(new URL('index.html',import.meta.url),'utf8'),script=html.match(/<script>([\s\S]*)<\/script>/)[1];const run=async()=>{
const checks=[],ck=(name,value)=>{if(!value)throw Error(name);checks.push(name)};
const clone=x=>JSON.parse(JSON.stringify(x)), makeAbort=()=>{const signal={aborted:false};return {signal,abort:()=>signal.aborted=true}};
let saved=null,clock=0,pollFn=null,opts={autonomous:true,stepDelay:1000,now:()=>clock,cap:{live:false,model:false,network:false},makeAbort,save:async s=>{saved=JSON.stringify(s)}};let svc=createService(E,E.initial(),opts);
const fetch=async(url,options={})=>{try{const action=url.split('/').pop(),data=options.method==='POST'?await svc.dispatch(action,JSON.parse(options.body)):svc.view();return {ok:true,json:async()=>clone(data)}}catch(e){return {ok:false,json:async()=>({error:e.message,state:clone(svc.view())})}}};
class N{
 constructor(tag){this.tagName=tag;this.children=[];this.style={};this.attrs={};this.value="";this.hidden=false;this.disabled=false;this.textContent="";this.className="";this.dataset={};this.listeners={};this.parent=null;this.clientWidth=390;this.clientHeight=760;this.classList={add:k=>{if(!this.className.split(" ").includes(k))this.className+=" "+k},remove:k=>{this.className=this.className.split(" ").filter(x=>x!==k).join(" ")},toggle:(k,v)=>{if(v===undefined)v=!this.className.split(" ").includes(k);v?this.classList.add(k):this.classList.remove(k);return v}}}
 append(...x){for(const n of x){if(n&&typeof n==="object")n.parent=this;this.children.push(n)}}
 replaceChildren(...x){this.children=[];this.append(...x)}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this)}
 setAttribute(k,v){this.attrs[k]=String(v);if(k==="class")this.className=String(v)}
 getBoundingClientRect(){return {left:0,top:0,width:2400,height:850}}
 scrollTo(p){this.scrollLeft=p.left;this.scrollTop=p.top}
 scrollBy(){}
 setPointerCapture(){}
 addEventListener(k,f){(this.listeners[k]||=[]).push(f)}
 dispatchEvent(e){for(const f of this.listeners[e.type]||[])f(e);return true}
 closest(){return null}
 querySelectorAll(s){if(s===":scope > g")return this.children.filter(x=>x.tagName==="g");if(s===":scope > ellipse")return this.children.filter(x=>x.tagName==="ellipse");return []}
 querySelector(s){return this.children.find(x=>x.className?.split(" ").includes(s.slice(1)))||null}
}
const idlist=[...new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]))], islandIds=[...html.matchAll(/data-id="([^"]+)"/g)].map(x=>x[1]);
function makeDocument(){const nodes=Object.fromEntries(idlist.map(id=>[id,new N("div")]));const groups=islandIds.map(id=>{const n=new N("g");n.dataset.id=id;const coast=new N("path");coast.className="coast";n.append(coast);return n});return {nodes,groups,getElementById:id=>{if(!nodes[id])throw Error("missing DOM id "+id);return nodes[id]},querySelectorAll:s=>s===".island"?groups:[],createElement:t=>new N(t),createElementNS:(_,t)=>new N(t),createTextNode:t=>new N("text"),addEventListener(){}}}
const win={addEventListener(){}},matchMedia=()=>({matches:true}),timer=(fn,ms)=>{if(ms===500)Promise.resolve().then(fn);return 1};
class Event{constructor(type){this.type=type}}
function boot(d){new Function("document","window","fetch","setTimeout","clearTimeout","matchMedia","Event","confirm","setInterval",script)(d,win,fetch,timer,()=>{},matchMedia,Event,()=>true,fn=>{pollFn=fn;return 1})}
async function drain(){for(let i=0;i<260;i++)await Promise.resolve()}
async function tick(){clock+=1000;await svc.dispatch("tick");await pollFn();await drain()}async function complete(){for(let i=0;i<8&&svc.view().phase!=="home";i++)await tick()}
function find(root,p){if(p(root))return root;for(const x of root.children||[]){if(typeof x==="object"){const f=find(x,p);if(f)return f}}return null}
let d=makeDocument();boot(d);await drain();let n=d.nodes;
ck("frontend loads backend state",n.modeStatus.textContent.includes("非 AI")&&!n.focus.disabled);
n.cat.dispatchEvent(new Event("click"));ck("cat opens conversation",!n.panel.hidden&&n.panelTitle.textContent==="小猫");
let input=find(n.panelBody,x=>x.tagName==="textarea");input.value="我最近在找工作，想知道其他职业";input.oninput();let send=find(n.panelBody,x=>x.tagName==="button"&&x.textContent==="记录");await send.onclick();await drain();ck("conversation reaches persistent backend",svc.view().messages.length===1&&JSON.parse(saved).messages[0].text.includes("找工作"));
n.closePanel.onclick();ck("conversation optional and dismissible",n.panel.hidden);
const select=(id)=>{const g=d.groups.find(x=>x.dataset.id===id);g.dispatchEvent({type:"keydown",key:"Enter",preventDefault(){},stopPropagation(){}})};
select("future1");await n.focus.onclick();await drain();ck("departure remains away",svc.view().phase==="planning"&&svc.view().cards.length===0);await tick();await tick();ck("visited before return",svc.view().projection.future1.visits===1&&svc.view().cards.length===0);await complete();ck("full frontend-triggered journey",svc.view().phase==="home"&&svc.view().cards.length===1&&!n.mailDot.hidden);
ck("map projection updated with committed source",svc.view().projection.future1.depth>=1&&d.groups.find(g=>g.dataset.id==="future1").querySelector(".coast").attrs["stroke-dasharray"]==="none");
n.mail.onclick();const card=find(n.panelBody,x=>x.className==="cardface");ck("returned card displayed",!!card&&n.panelTitle.textContent==="来信");
ck("front postcard contains no textarea",!find(card,x=>x.tagName==="textarea"));
card.onpointerdown({clientX:0,clientY:0,pointerId:1,target:card});card.onpointermove({clientX:120,clientY:3});card.onpointerup();await drain();ck("right swipe stores vote",svc.view().cards[0].vote==="keep");
n.journal.onclick();await drain();const open=find(n.panelBody,x=>x.tagName==="button"&&x.textContent==="打开");open.onclick();const reason=find(n.panelBody,x=>x.tagName==="textarea"&&x.placeholder==="为什么留下或略过？");reason.value="希望看具体工作日常";await find(n.panelBody,x=>x.tagName==="button"&&x.textContent==="保存想法").onclick();await drain();ck("detail stores reason",svc.view().cards[0].reason==="希望看具体工作日常");const outcome=find(n.panelBody,x=>x.tagName==="textarea"&&x.placeholder==="试过之后，有什么变化？");outcome.value="对比了设计工程与技术美术";const save=find(n.panelBody,x=>x.tagName==="button"&&x.textContent==="记下来");await save.onclick();await drain();ck("recorded real outcome reaches backend",svc.view().outcomes.length===1);
const follow=find(n.panelBody,x=>x.tagName==="button"&&x.textContent==="沿着这个方向");await follow.onclick();await drain();ck("follow closes card and selects next direction",n.panel.hidden);
await n.focus.onclick();await drain();await complete();ck("next journey completes using selected direction",svc.view().journeys===2&&svc.view().cards.length===2);
n.mail.onclick();const card2=find(n.panelBody,x=>x.className==="cardface");card2.onpointerdown({clientX:120,clientY:0,pointerId:1,target:card2});card2.onpointermove({clientX:0,clientY:0});card2.onpointerup();await drain();ck("left swipe passes",svc.view().cards.some(c=>c.vote==="pass"));
const undo=find(n.panelBody,x=>x.tagName==="button"&&x.textContent==="撤销上次判断");await undo.onclick();await drain();ck("undo restores unread",svc.view().cards.some(c=>!c.vote));
n.closePanel.onclick();select("life");await n.focus.onclick();await drain();await complete();ck("three journeys from same UI and service",svc.view().journeys===3&&svc.view().cards.length===3);
svc=createService(E,E.restore(saved),opts);d=makeDocument();boot(d);await drain();n=d.nodes;n.journal.onclick();await drain();ck("reload retains conversations cards and outcomes",svc.view().cards.length===3&&svc.view().outcomes.length===1&&svc.view().messages.length===1&&n.panelTitle.textContent==="手账");

// Long-history and navigation acceptance: populate enough records to exceed recent-message window.
for(let i=0;i<65;i++)await svc.dispatch("talk",{text:"历史 "+i+(i===1?" 旧词唯一":"")});
await pollFn();await drain();
n.closePanel.onclick();n.cat.dispatchEvent(new Event("click"));
const earlier=find(n.panelBody,x=>x.tagName==="button"&&String(x.textContent).includes("更早的对话"));
ck("old dialogue entry available",!!earlier);earlier.onclick();await drain();
ck("history page is bounded",!!find(n.panelBody,x=>x.tagName==="button"&&x.textContent==="下一页"));
const q=find(n.panelBody,x=>x.tagName==="input"&&x.placeholder==="搜索历史");q.value="旧词唯一";q.oninput();find(n.panelBody,x=>x.tagName==="button"&&x.textContent==="搜索").onclick();await drain();
ck("old message searchable in UI",!!find(n.panelBody,x=>x.textContent==="历史 1 旧词唯一"));
n.backPanel.onclick();ck("back returns to dialogue",n.panelTitle.textContent==="小猫");
n.closePanel.onclick();n.journal.onclick();await drain();find(n.panelBody,x=>x.tagName==="button"&&x.textContent==="旅程").onclick();await drain();
find(n.panelBody,x=>x.tagName==="button"&&x.textContent==="打开").onclick();await drain();
ck("trip detail retains source materials",!!find(n.panelBody,x=>x.textContent==="打开来源 ↗"));
n.backPanel.onclick();await drain();ck("back retains trip tab",n.panelTitle.textContent==="手账"&&!!find(n.panelBody,x=>x.textContent==="旅程"&&x.attrs["aria-pressed"]==="true"));
return checks;
};console.log(await run());
