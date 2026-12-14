const CORPUS=[
 {
  "id": "ucl",
  "title": "生物可附着混凝土",
  "publisher": "UCL Bartlett",
  "url": "https://www.ucl.ac.uk/bartlett/research-projects/2024/jul/computational-seeding-bio-receptive-materials",
  "tags": [
   "建筑",
   "植物",
   "时间"
  ],
  "fact": "研究团队在城市环境中对18块面板进行335天暴露实验，监测藻类和苔藓生长。",
  "lens": "让材料表面成为生长的初始条件",
  "kind": "conditions",
  "era": "现在",
  "origin": "curated_snapshot",
  "checked": "2026-12-14"
 },
 {
  "id": "sonfist",
  "title": "Time Landscape",
  "publisher": "Public Art Fund",
  "url": "https://www.publicartfund.org/exhibitions/view/time-landscape/",
  "tags": [
   "艺术",
   "植物",
   "时间"
  ],
  "fact": "Alan Sonfist 的公共艺术项目以重建森林的方式呈现纽约的生态历史。",
  "lens": "将时间与生态过程纳入作品",
  "kind": "time",
  "era": "过去",
  "origin": "curated_snapshot",
  "checked": "2026-12-14"
 },
 {
  "id": "kew",
  "title": "千年种子库",
  "publisher": "Royal Botanic Gardens, Kew",
  "url": "https://www.kew.org/science/collections-and-resources/research-facilities/millennium-seed-bank",
  "tags": [
   "植物",
   "自然",
   "未来"
  ],
  "fact": "Kew 的种子库为野生植物多样性的保护和可持续利用保存种子。",
  "lens": "保存未来可以重新展开的条件",
  "kind": "conditions",
  "era": "未来",
  "origin": "curated_snapshot",
  "checked": "2026-12-14"
 },
 {
  "id": "sound",
  "title": "自然声景",
  "publisher": "US National Park Service",
  "url": "https://www.nps.gov/seki/learn/nature/sound.htm",
  "tags": [
   "声音",
   "自然",
   "空间"
  ],
  "fact": "国家公园管理部门将声景定义为人对声学环境的感知，并指出动物也使用声音进行感知。",
  "lens": "空间体验可以通过听觉被重新认识",
  "kind": "perception",
  "era": "现在",
  "origin": "curated_snapshot",
  "checked": "2026-12-14"
 },
 {
  "id": "chladni",
  "title": "声音变成图案",
  "publisher": "Exploratorium",
  "url": "https://www.exploratorium.edu/exhibits/chladni-singing",
  "tags": [
   "声音",
   "艺术",
   "材料"
  ],
  "fact": "展品用声音使金属板上的沙粒振动，形成可以观察的图案。",
  "lens": "将不可见的作用转译成可见形态",
  "kind": "perception",
  "era": "现在",
  "origin": "curated_snapshot",
  "checked": "2026-12-14"
 },
 {
  "id": "maps",
  "title": "城市的时间切片",
  "publisher": "Library of Congress",
  "url": "https://www.loc.gov/collections/sanborn-maps/articles-and-essays/sanborn-time-series/",
  "tags": [
   "建筑",
   "历史",
   "时间"
  ],
  "fact": "不同年份的 Sanborn 地图可以用于研究同一地点的建筑增建、拆除等变化。",
  "lens": "借不同时间的记录重构变化过程",
  "kind": "time",
  "era": "过去",
  "origin": "curated_snapshot",
  "checked": "2026-12-14"
 },
 {
  "id": "nasa",
  "title": "宜居带",
  "publisher": "NASA Science",
  "url": "https://science.nasa.gov/exoplanets/habitable-zone/",
  "tags": [
   "宇宙",
   "自然",
   "未来"
  ],
  "fact": "宜居带是恒星周围在适当条件下可能允许行星表面存在液态水的区域，并不保证存在生命。",
  "lens": "可能性需要具体的边界条件",
  "kind": "conditions",
  "era": "未来",
  "origin": "curated_snapshot",
  "checked": "2026-12-14"
 },
 {
  "id": "eyes",
  "title": "漫游系外行星",
  "publisher": "NASA Science",
  "url": "https://science.nasa.gov/exoplanets/eyes-on-exoplanets-web/",
  "tags": [
   "宇宙",
   "空间",
   "艺术"
  ],
  "fact": "NASA 的交互式三维应用允许用户探索已知的系外行星系统。",
  "lens": "把抽象知识变成可进入的空间",
  "kind": "perception",
  "era": "现在",
  "origin": "curated_snapshot",
  "checked": "2026-12-14"
 },
 {
  "id": "ucl2",
  "title": "建筑表面与植物",
  "publisher": "UCL Bartlett",
  "url": "https://www.ucl.ac.uk/bartlett/case-studies/2019/oct/ucl-experts-develop-poikilohydric-living-walls-technology-greener-cities",
  "tags": [
   "建筑",
   "材料",
   "植物"
  ],
  "fact": "UCL 的研究使用苔藓和地衣探索可供生物定殖的城市表面。",
  "lens": "设计表面条件而非预设最终外观",
  "kind": "conditions",
  "era": "现在",
  "origin": "curated_snapshot",
  "checked": "2026-12-14"
 }
];
function Engine(sources){
 const topics=[...new Set(sources.flatMap(x=>x.tags))], uniq=a=>[...new Set(a)], clamp=(v,a,b)=>Math.max(a,Math.min(b,Number(v)||0));
 const modes={conditions:{title:"一间只设计起点的房间",idea:"如果不预设最终形态，而只设置允许变化发生的条件，会得到怎样的空间？",labels:["严格约束","开放条件"],branch:["限制条件","自主生长"],tag:["材料","植物"]},time:{title:"一间由时间完成的档案室",idea:"如果同一地点的不同时间切片可以并置，我们是否会改变对空间的判断？",labels:["单一时刻","多层时间"],branch:["历史切片","未来演化"],tag:["历史","未来"]},perception:{title:"一间可以用耳朵看见的房间",idea:"如果用另一种感官或表征进入空间，原先看不见的关系是否会浮现？",labels:["单一感官","多感官"],branch:["听觉空间","可视化表达"],tag:["声音","艺术"]}};
 const get=id=>sources.find(x=>x.id===id);
 const event=(s,type,data={})=>{const e={id:"e"+(++s.seq),tick:s.tick,type,...data};s.events.push(e);return e};
 function birth(seeds,settings={}){return {schema:2,personaId:"local-frog",seeds:uniq(seeds.filter(x=>typeof x==="string"&&x.trim()).map(x=>x.trim().slice(0,48))).slice(0,30),own:{},settings:{novelty:38,fiction:28,adventure:40,era:"任意",speed:1,...settings},tick:0,seq:0,phase:"home",budget:12,spent:0,trip:[],visited:{},events:[],artifacts:[],edges:[],selected:null,last:null,notice:null,journey:0,extraSources:[],network:{search:0,model:0},pending:[],focus:null}}
 function configure(s,k,v){if(["novelty","fiction","adventure"].includes(k))s.settings[k]=clamp(v,0,100);else if(k==="era"&&["任意","过去","现在","未来","虚构"].includes(v))s.settings[k]=v;else if(k==="speed"&&[1,2,4,8].includes(Number(v)))s.settings[k]=Number(v)}
 function seed(s,t){t=String(t).trim().slice(0,48);if(t&&!s.seeds.includes(t)&&s.seeds.length<30){s.seeds.push(t);event(s,"seed",{text:t});return true}return false}
 function fund(s,n){n=Math.floor(clamp(n,0,24));if(n){const actual=Math.min(24-s.budget,n);s.budget+=actual;if(actual)event(s,"budget",{amount:actual})}}
 function rank(s){const p=s.settings,n=p.novelty/100,ad=p.adventure/100,prev=get(s.last);return sources.filter(x=>!s.trip.includes(x.id)).map(x=>{let seedMatch=x.tags.filter(t=>s.seeds.includes(t)).length,own=x.tags.reduce((a,t)=>a+(s.own[t]||0),0),unknown=x.tags.filter(t=>!s.seeds.includes(t)&&!s.own[t]).length,vis=s.visited[x.id]||0,link=prev&&(x.kind===prev.kind||x.tags.some(t=>prev.tags.includes(t)))?1:0;let score=seedMatch*(1-n)*3.3+own*.55+unknown*n*2.1+link*(1-ad)*1.8-vis*2.5+(s.focus&&s.journey>=s.focus.targetJourney&&x.tags.includes(s.focus.tag)?2.5:0)+(s.pending?.includes(x.id)?5:0)+(p.era==="任意"||p.era==="虚构"?0:p.era===x.era?2:-1)+((s.tick*17+x.id.charCodeAt(0)*7)%19)/19*ad;return {x,score,reason:{seedMatch,acquired:Math.round(own*10)/10,unknown,vis,continuity:link,score:Math.round(score*100)/100}}}).sort((a,b)=>b.score-a.score||a.x.id.localeCompare(b.x.id))}
 function curate(s){const a=s.trip.map(get).filter(Boolean);if(a.length<2)return null;const pair=[...a].sort((x,y)=>x.id.localeCompare(y.id)).map(x=>x.id).join("+");if(s.artifacts.some(x=>x.pair===pair))return null;const shared=a[0].kind===a[1].kind?a[0].kind:a[1].kind;const m=modes[shared];const id="j"+s.journey;const tags=uniq(a.flatMap(x=>x.tags));const artifact={id,pair,sourceIds:a.map(x=>x.id),title:m.title,insight:`从「${a[0].lens}」到「${a[1].lens}」，我想把它们放进同一个设计实验。`,idea:(s.settings.fiction>=55||s.settings.era==="虚构"?"虚构场景：在一个想象中的世界里，":"假设实验：")+m.idea,labels:m.labels,branches:m.branch.map((label,i)=>({label,seed:m.tag[i]})),kind:shared,mode:s.settings.fiction>=55||s.settings.era==="虚构"?"fiction":"counterfactual",setting:{...s.settings},tags,level:50,origin:"rule_curated_snapshot",createdTick:s.tick,feedback:[]};return artifact}
 function step(s){if(s.phase==="home"&&s.budget<2)return false;s.tick++;
 if(s.phase==="home"){s.journey++;s.trip=[];s.phase="packing";event(s,"depart",{journey:s.journey});return true}
 if(s.phase==="packing"){s.phase="travel";event(s,"travel");return true}
 if(s.phase==="travel"){if(s.budget<1){s.phase="curate";return true}const r=rank(s)[0];if(!r){s.phase="curate";return true}const prev=s.last;s.last=r.x.id;s.trip.push(r.x.id);s.pending=(s.pending||[]).filter(id=>id!==r.x.id);s.visited[r.x.id]=(s.visited[r.x.id]||0)+1;s.budget--;s.spent++;if(prev&&prev!==r.x.id&&!s.edges.some(e=>e[0]===prev&&e[1]===r.x.id))s.edges.push([prev,r.x.id]);event(s,"discover",{source:r.x.id,reason:r.reason,cost:1});s.phase="observe";return true}
 if(s.phase==="observe"){s.phase=s.trip.length>=2||s.budget===0?"curate":"travel";event(s,"observe",{source:s.last});return true}
 if(s.phase==="curate"){const a=curate(s);if(a){s.artifacts.unshift(a);s.selected=a.id;const delta={};for(const t of a.tags){let before=s.own[t]||0;const inc=s.seeds.includes(t)?.2:.65;let after=Math.min(5,Math.round((before+inc)*100)/100);s.own[t]=after;delta[t]=Math.round((after-before)*100)/100}event(s,"curate",{artifact:a.id,delta,sources:a.sourceIds});}else event(s,"quiet",{reason:"素材不足或与已有发现重复"});s.phase="return";return true}
 if(s.phase==="return"){s.phase="home";s.notice=s.artifacts[0]?.createdTick===s.tick-1?s.artifacts[0].id:null;event(s,"return",{artifact:s.notice});s.last=null;s.trip=[];s.pending=[];if(s.focus&&s.journey>=s.focus.targetJourney)s.focus=null;return true}
 return false}
 function feedback(s,id,branch){const a=s.artifacts.find(x=>x.id===id),b=a?.branches[branch];if(!b||a.feedback.includes(branch))return false;a.feedback.push(branch);seed(s,b.seed);s.focus={tag:b.seed,targetJourney:s.journey+1,artifact:id,level:a.level};event(s,"feedback",{artifact:id,branch,seed:b.seed,level:a.level,targetJourney:s.focus.targetJourney});return true}
 function adjust(s,id,v){const a=s.artifacts.find(x=>x.id===id);if(a)a.level=clamp(v,0,100)}
 function forget(s,t){if(!s.seeds.includes(t))return false;s.seeds=s.seeds.filter(x=>x!==t);s.events=s.events.filter(e=>e.text!==t&&e.seed!==t);if(s.focus?.tag===t)s.focus=null;event(s,"seedRemoved",{scope:"user_seed_only"});return true}
 function addSource(x){if(!x||typeof x.id!=="string"||!/^live-[0-9]+$/.test(x.id)||typeof x.title!=="string"||typeof x.fact!=="string"||typeof x.url!=="string"||!/^https:\/\/en\.wikipedia\.org\/\?curid=[0-9]+$/.test(x.url)||!Array.isArray(x.tags)||!x.tags.every(t=>topics.includes(t))||!modes[x.kind]||x.origin!=="live_retrieval")return false;if(!get(x.id)&&sources.length>=69)return false;if(!get(x.id))sources.push({id:x.id,title:x.title.slice(0,180),publisher:"Wikipedia",url:x.url,fact:x.fact.slice(0,900),lens:String(x.lens||"新的资料").slice(0,100),tags:x.tags,kind:x.kind,era:"现在",origin:"live_retrieval",checked:String(x.checked||"").slice(0,30)});return true}
 function modelReflection(s,id,data){const a=s.artifacts.find(x=>x.id===id);if(!a||a.liveNote||typeof data?.note!=="string"||!data.note.trim())return false;a.liveNote=data.note.slice(0,600);const t=data.nextTopic;if(topics.includes(t)&&a.tags.includes(t)){const before=s.own[t]||0;s.own[t]=Math.min(5,Math.round((before+.25)*100)/100);event(s,"modelReflection",{artifact:id,topic:t,delta:{[t]:Math.round((s.own[t]-before)*100)/100}})}else event(s,"modelReflection",{artifact:id});return true}
 function load(raw){try{const s=JSON.parse(raw);if(s.schema!==2||s.personaId!=="local-frog"||!Array.isArray(s.events)||!Array.isArray(s.artifacts)||!Array.isArray(s.seeds)||!s.settings||!s.own||!s.visited||!Array.isArray(s.edges)||!Array.isArray(s.trip)||!Number.isInteger(s.budget)||s.budget<0||s.budget>24||!["home","packing","travel","observe","curate","return"].includes(s.phase)||s.artifacts.some(a=>!a.sourceIds?.every(id=>get(id))))return null;s.extraSources=Array.isArray(s.extraSources)?s.extraSources:[];s.network=s.network||{search:0,model:0};s.pending=Array.isArray(s.pending)?s.pending:[];s.focus=s.focus||null;return s}catch{return null}}
 return {sources,topics,get,birth,configure,seed,fund,rank,step,feedback,adjust,forget,addSource,modelReflection,load};
}

export {CORPUS,Engine};
