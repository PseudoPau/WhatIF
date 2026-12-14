function app(){
 const $=id=>document.getElementById(id), key="whatif-v02"; let E=Engine([...CORPUS]);
 const el=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n}, button=(t,f,c)=>{const b=el("button",t,c);b.type="button";b.onclick=f;return b};
 const svg=(tag,attrs)=>{const n=document.createElementNS("http://www.w3.org/2000/svg",tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n};
 let s=null, running=false,busy=false,timer=0,epoch=0,controller=null,health={network:false,model:false},live=false,picks=new Set(["建筑","植物","时间"]),hint="";
 try{const raw=localStorage.getItem(key);const rawState=JSON.parse(raw||"null");for(const x of rawState?.extraSources||[])E.addSource(x);s=raw?E.load(raw):null;if(raw&&!s)hint="旧数据无法读取，可重新开始。"}catch{hint="本地存储不可用。"}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{hint="本地保存失败，请导出状态。"}};
 const pretty={home:"在家 · 等待",packing:"收拾行囊",travel:"在路上 · 漫游",observe:"停下来观察",curate:"整理发现",return:"带着东西回来"};
 function presets(){$("presets").replaceChildren(...E.topics.map(t=>button(t,()=>{picks.has(t)?picks.delete(t):picks.add(t);presets()},"chip"+(picks.has(t)?" chosen":""))))}presets();
 function pos(id){const i=E.sources.findIndex(x=>x.id===id), angle=(i*137.508-90)*Math.PI/180,r=i%2===0?36:30;return [50+Math.cos(angle)*r,52+Math.sin(angle)*r*.93]}
 function line(a,b){return svg("line",{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:"#6f985c","stroke-width":.45,"stroke-opacity":.65,"stroke-dasharray":"1.2 1"})}
 function scene(a,value){const v=el("div",undefined,"scene"),g=svg("svg",{viewBox:"0 0 240 120",role:"img","aria-label":"概念实验图，非科学模拟"});
 const n=Math.floor(value/10)+1;
 if(a.kind==="conditions"){g.append(svg("path",{d:"M20 100V22H220V100Z",fill:"#d5d5b5",stroke:"#71826a","stroke-width":1}));for(let i=0;i<n*3;i++){const x=30+(i*47%180),y=35+(i*23%58),r=3+i%5;g.append(svg("circle",{cx:x,cy:y,r,fill:i%2?"#7c9b58":"#a9bf72",opacity:.8}))}}
 else if(a.kind==="time"){for(let i=0;i<n;i++){let x=24+i*13;g.append(svg("rect",{x,y:21+i*3,width:100,height:72,rx:2,fill:"#8cae74","fill-opacity":.10,stroke:"#68845e","stroke-width":1}));g.append(svg("path",{d:"M"+(x+10)+" "+(75+i*3)+"h70v-24h-30v-14h-40z",fill:"none",stroke:"#526b54","stroke-opacity":.65}))}}
 else {for(let i=0;i<n;i++)g.append(svg("ellipse",{cx:120,cy:60,rx:12+i*8,ry:7+i*4.5,fill:"none",stroke:"#6f875e","stroke-width":1.1,"stroke-opacity":.8}));g.append(svg("circle",{cx:120,cy:60,r:5,fill:"#ba563d"}))}
 v.append(g);return v}
 function artifact(){const root=$("artifact");root.replaceChildren();const a=s.artifacts.find(x=>x.id===s.selected)||s.artifacts[0];if(!a){root.append(el("p","还没有带回发现。观察它第一次出发。","muted"));return}
 const card=el("article",undefined,"card");card.append(el("div","JOURNEY "+a.id.slice(1).padStart(2,"0"),"eyebrow"),el("h3",a.title),el("span",a.mode==="fiction"?"虚构创作":"假设推演","tag"),el("p",a.insight),el("p",a.idea));
 for(const id of a.sourceIds){const x=E.get(id);if(!x)continue;const d=el("div",undefined,"evidence"),link=el("a",x.title);link.href=x.url;link.target="_blank";link.rel="noopener noreferrer";d.append(el("div",x.publisher+" · "+(x.origin==="live_retrieval"?"实时检索，未独立核实":"资料快照"),"muted"),link,el("p",x.fact));card.append(d)}
 if(a.liveNote)card.append(el("span","本地模型的推演 · 非事实","tag"),el("p",a.liveNote));
 const holder=el("div"),label=el("div",a.labels[0]+" ↔ "+a.labels[1],"muted"),slider=el("input");slider.type="range";slider.min=0;slider.max=100;slider.value=a.level;slider.setAttribute("aria-label","概念实验参数");holder.append(scene(a,a.level));slider.oninput=()=>{E.adjust(s,a.id,slider.value);holder.replaceChildren(scene(a,a.level));save()};card.append(holder,label,slider,el("p","改变条件，观察一种可能世界的表达。图形为示意，不是预测或物理仿真。","muted"));
 const row=el("div",undefined,"row");a.branches.forEach((b,i)=>{const x=button(a.feedback.includes(i)?"已播种 · "+b.label:"继续探索 · "+b.label,()=>{E.feedback(s,a.id,i);save();render()},"chip");x.disabled=a.feedback.includes(i);row.append(x)});card.append(row);root.append(card)}
 function render(){ $("birth").hidden=!!s;$("app").hidden=!s;if(!s)return;
 $("seeds").replaceChildren(...s.seeds.map(t=>{const b=button(t+" ×",()=>{E.forget(s,t);save();render()},"seed");b.title="移除此种子，保留独立旅行历史";return b}));for(const k of ["novelty","fiction","adventure"]){$(k).value=s.settings[k];$(k+"V").textContent=s.settings[k]+"%"}$("fieldDot").style.left=s.settings.novelty+"%";$("fieldDot").style.top=s.settings.fiction+"%";$("era").value=s.settings.era;$("speed").value=s.settings.speed;
 $("budget").textContent=s.budget+" / 24";$("budgetBar").style.width=s.budget/24*100+"%";$("refill").disabled=s.budget>=24;
 $("edges").replaceChildren(...s.edges.map(e=>line(pos(e[0]),pos(e[1]))));$("nodes").replaceChildren(...Object.keys(s.visited).map(id=>{const x=E.get(id),p=pos(id),b=button(x?.title||id,()=>{const a=s.artifacts.find(a=>a.sourceIds.includes(id));if(a){s.selected=a.id;save();render()}else{hint="它正在观察这个节点。";render()}},"worldnode");b.style.left=p[0]+"%";b.style.top=p[1]+"%";return b}));
 const p=s.last&&s.phase!=="home"?pos(s.last):[50,52];$("frog").style.left=p[0]+"%";$("frog").style.top=p[1]+"%";$("frog").className="frog "+s.phase;$("frog").setAttribute("aria-label","小青蛙，"+pretty[s.phase]);$("status").textContent=pretty[s.phase]+(busy?" · 正在请求":running?"":" · 暂停");$("clock").textContent="T"+s.tick+" · 第 "+s.journey+" 次旅程";$("thought").textContent=hint|| (s.phase==="observe"?"它在观察："+E.get(s.last)?.title:s.phase==="home"&&s.notice?"它带回了新的发现，你可以打开，也可以不回应。":"它正在沿着自己的探索路线行动。");
 $("run").disabled=running||busy||(s.phase==="home"&&s.budget<2);$("step").disabled=busy||(s.phase==="home"&&s.budget<2);$("pause").disabled=!running&&!busy;$("counts").textContent=Object.keys(s.visited).length+" 个地点 · "+s.artifacts.length+" 次发现";
 $("log").replaceChildren(...s.events.slice(-25).reverse().map(e=>el("div","T"+e.tick+" · "+({depart:"出发",travel:"漫游",discover:"发现",observe:"观察",curate:"策展",return:"重逢",seed:"播种",feedback:"参与",quiet:"空手归来",budget:"补充额度",seedRemoved:"移除种子",modelReflection:"模型反思"})[e.type]+" "+(e.source?E.get(e.source)?.title||"":e.text||e.artifact||""))));
 $("artifactlist").replaceChildren(...s.artifacts.map(a=>button("T"+a.createdTick+" · "+a.title,()=>{s.selected=a.id;save();render()},"chip"+(s.selected===a.id?" chosen":""))));artifact();
 $("interests").replaceChildren(...Object.entries(s.own).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([t,v])=>{const d=el("div"),r=el("div",undefined,"row between"),m=el("div",undefined,"meter"),i=el("i");r.append(el("span",t),el("span",v.toFixed(2),"muted"));i.style.width=v/5*100+"%";m.append(i);d.append(r,m);return d}));
 $("netStatus").textContent="联网请求 "+(s.network?.search||0)+" · 本地模型请求 "+(s.network?.model||0)+(health.network||health.model?"（开启前请确认）":"；当前为离线模式");$("modeLabel").textContent=live?"实验模式 · 联网 / 本地模型":"资料快照 · 规则策展"}
 function schedule(){clearTimeout(timer);if(running&&!busy&&s)timer=setTimeout(()=>advance(),1400/s.settings.speed)}
 function stop(){running=false;epoch++;clearTimeout(timer);controller?.abort();if(s)save();render()}
 async function request(url,options,signal){const r=await fetch(url,{...options,signal});if(!r.ok)throw Error("HTTP "+r.status);return r.json()}
 async function advance(){if(!s||busy)return;const stamp=epoch,target=s;hint="";busy=true;controller=new AbortController();render();try{
 if(live&&health.network&&s.phase==="home"&&s.budget>=2){const topic=s.seeds.find(t=>E.topics.includes(t))||Object.keys(s.own)[0]||"自然";s.network.search++;save();try{const data=await request("/api/search?topic="+encodeURIComponent(topic),{},controller.signal);if(stamp!==epoch||s!==target)return;for(const x of data.sources||[])if(E.addSource(x)){const z=E.get(x.id);if(!s.extraSources.some(k=>k.id===z.id))s.extraSources.push(z);s.pending.push(z.id)}hint="本次旅程已取得公开检索资料。"}catch(e){if(stamp!==epoch)return;hint="联网失败，本次使用资料快照。"}}
 if(stamp!==epoch||s!==target)return;const advanced=E.step(s);if(!advanced)running=false;save();
 if(live&&health.model&&s.phase==="return"&&s.artifacts[0]?.createdTick===s.tick){const a=s.artifacts[0];if(!a.modelAttempted){a.modelAttempted=true;s.network.model++;save();try{const data=await request("/api/curate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sources:a.sourceIds.map(id=>{const x=E.get(id);return {title:x.title,fact:x.fact,tags:x.tags}}),idea:a.idea})},controller.signal);if(stamp!==epoch||s!==target)return;E.modelReflection(s,a.id,data)}catch(e){if(stamp!==epoch)return;hint="本地模型不可用，保留规则策展，未生成模型内容。"}}}
 if(s.phase==="home"&&s.budget<2)running=false;save();
 }finally{busy=false;controller=null;render();schedule()}}
 $("born").onclick=()=>{const seeds=[...picks,...$("initial").value.split(/[,，、]/).map(x=>x.trim()).filter(Boolean)];s=E.birth(seeds.length?seeds:["自然"]);running=true;save();render();schedule()};
 $("seedForm").onsubmit=e=>{e.preventDefault();E.seed(s,$("newSeed").value);$("newSeed").value="";save();render()};
 for(const k of ["novelty","fiction","adventure","era","speed"])$(k).oninput=()=>{E.configure(s,k,$(k).value);save();render();schedule()};
 function field(e){if(!s)return;const r=$("field").getBoundingClientRect();E.configure(s,"novelty",Math.round((e.clientX-r.left)/r.width*100));E.configure(s,"fiction",Math.round((e.clientY-r.top)/r.height*100));save();render()}
 $("field").onpointerdown=e=>{$("field").setPointerCapture(e.pointerId);field(e)};$("field").onpointermove=e=>{if(e.buttons)field(e)};
 $("run").onclick=()=>{running=true;hint="";render();schedule()};$("step").onclick=()=>{running=false;clearTimeout(timer);advance()};$("pause").onclick=stop;$("refill").onclick=()=>{E.fund(s,6);save();render()};
 $("frog").onclick=()=>{$("frog").classList.add("hello");hint=s.phase==="home"?"它抬头看了看你。":"它停了一下，又看向前方。";$("thought").textContent=hint;setTimeout(()=>$("frog").classList.remove("hello"),1000)};
 $("export").onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:"application/json"}));const a=el("a");a.href=url;a.download="whatif-state.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 $("clear").onclick=()=>{if(confirm("清除全部本地记忆和旅行记录？")){stop();s=null;E=Engine([...CORPUS]);live=false;$("live").checked=false;hint="";try{localStorage.removeItem(key)}catch{}render()}};
 $("live").onchange=()=>{live=$("live").checked;if(live&&!confirm("允许向 Wikipedia 查询公开主题词；如已配置本地模型，将两条公开资料发送给该模型。不会发送原始个人种子。继续？")){live=false;$("live").checked=false}render()};
 if(location.protocol!=="file:")fetch("/api/health").then(r=>r.ok?r.json():null).then(h=>{if(h&&(h.network||h.model)){health=h;$("liveRow").hidden=false;render()}}).catch(()=>{});
 render()
}
app();
