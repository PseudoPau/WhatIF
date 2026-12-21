'use strict';
const $=s=>document.querySelector(s), E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const B=(id,label,cls='')=>'<button type="button" data-act="'+id+'" class="'+cls+'">'+E(label)+'</button>';
const row=(...a)=>'<div class="row">'+a.join('')+'</div>';
const params=new URLSearchParams(location.search),qaMode=params.get('qa')==='1';
if(params.get('embed')==='1')document.body?.classList.add('embed');
const key='whatif.archipelago.20261221'+(qaMode?'.qa':'');
const fresh=()=>({name:'小猫',day:1,gifts:[{id:-1,opened:false,day:1,at:Date.now(),reason:'自己的旅行见闻',source:'小猫第一次旅行'}],memory:[],chat:{cat:[],mori:[]},seen:[],stars:[],trips:[],catAway:false,place:'home',room:null,pos:{home:[261,271],mori:[290,335]},visited:false});
let S=fresh();try{const old=JSON.parse(localStorage.getItem(key));if(old)S={...S,...old}}catch{}
const isMori=location.pathname.endsWith('mori-island.html');
if(isMori&&S.place!=='mori'){S.place='mori';S.room=null;S.visited=true}
if(location.search.includes('home=1')&&S.place!=='home'){S.place='home';S.room=null}
let place=S.place,room=S.room, panelType='',subject=-1,chatPerson='cat',busy=false,travel=false,dialogStack=[],lastFocus=null, audio,players=[],journalTab='calendar', api={url:'https://api.deepseek.com/chat/completions',model:'deepseek-chat',key:''},status='';
if(S.catAway){S.catAway=false;S.trips.push({day:S.day,at:Date.now(),kind:'interrupted',note:'上次旅行因关闭页面中断。可以再出发。'})}
function save(){S.place=place;S.room=room;try{localStorage.setItem(key,JSON.stringify(S))}catch{status='浏览器未能保存这次进度。'}}
const timeText=(n)=>Number.isFinite(n)?new Intl.DateTimeFormat('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false}).format(n):'';
const dateText=(n)=>Number.isFinite(n)?new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'long',day:'numeric'}).format(n):'早前记录';
const stamp=(n)=>Number.isFinite(n)?dateText(n)+' · '+timeText(n):'早前记录';
const hRooms=['家','码头'], names={home:'自己的岛',mori:'Mori 的岛'};
const svg=(body,h=410)=>'<svg viewBox="0 0 640 '+h+'" xmlns="http://www.w3.org/2000/svg" aria-label="探索场景">'+body+'</svg>';
const R=rect, T=(x,y,t,color=ink,size=14,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+color+'" style="font-size:'+size+'px">'+E(t)+'</text>';
const path=(d,fill,stroke='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const line=(d,c,w=3)=>path(d,'none',c,w);
const cat=pix('..x...x../..xx.xx../..xxxxx../..xwxwx../..xxxxx../.xxxxxx.x/xxxxxxxxx/xx.xxxx../...x..x..',5);
const person=pix('.xxx./xxxxx/.ppp./.bbb./bbbbb/.x.x.',5);
const homeOutline='M31 159H62V98H112L153 59H221V35H304V49H388V27H430V55H499L535 91V131H570L605 165V244H577V277L541 306H474V339H400V354H353V369H216V338H142L114 310H72V268L31 243Z';
const moriOutline='M24 160H71V112L121 112V70H225V44H305L338 27H408V49L477 49V83H524L568 125V154H606V235L578 263H541V302H498L465 348H360V370H280L247 345H204V315H121V302H74V254H42V213H24Z';
function architectureField(home,outline){
 const clip='landform',a=home?'#c5c8ab':'#bec7ac',b=home?'#abbca7':'#aebfc0',c=home?'#d8c6a1':'#c6baa1';
 return '<defs><clipPath id="'+clip+'"><path d="'+outline+'"/></clipPath><pattern id="hatches" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V9" stroke="#6f7b6e" stroke-opacity=".32" stroke-width="1"/></pattern><pattern id="grid" width="17" height="17" patternUnits="userSpaceOnUse"><path d="M0 17V0H17" stroke="#7c8c7b" stroke-opacity=".19" fill="none" stroke-width=".6"/></pattern></defs>'+
 '<g clip-path="url(#'+clip+')">'+
 path(home?'M23 69L254 24L222 125L193 152L37 186Z':'M27 61L269 36L235 126L107 178L22 159Z',a)+path(home?'M367 27L606 108L551 153L380 117L328 66Z':'M353 28L613 83V201L449 175L413 97Z',b)+path(home?'M28 269L200 226L297 284L237 381L20 327Z':'M25 249L210 216L318 290L205 373L48 337Z',b)+path(home?'M395 257L587 239L613 359L431 389Z':'M420 227L626 241L606 376L400 410Z',c)+
 R(0,0,640,410,'url(#grid)')+
 path(home?'M50 88H147V115H122V198H56Z':'M56 126H147V180H118V219H56Z','url(#hatches)')+
 path(home?'M463 85H532V159H486V139H463Z':'M449 56H540V150H510V120H449Z','url(#hatches)')+
 path(home?'M369 304H453V350H369Z':'M439 285H529V342H439Z','url(#hatches)')+
 rep(8,j=>line('M36 '+(193+j*7)+'L'+(113+j*5)+' '+(176+j*6)+'L'+(205+j*11)+' '+(211+j*5)+'L'+(285+j*14)+' '+(193+j*7),'#8a9885',.75))+
 rep(5,j=>line('M'+(410+j*5)+' 48L'+(365+j*8)+' 118L'+(434+j*8)+' 208L'+(570+j*5)+' '+(211+j*6),'#8a9885',.65))+
 rep(4,j=>line('M111 '+(288+j*9)+'H'+(174+j*6)+'L'+(206+j*9)+' '+(315+j*7)+'H'+(282+j*9),'#7c9381',.7))+
 path('M40 248L118 248L158 208L244 208L276 240L412 240L477 305L580 305','none','#66786c',1.5).replace('/>',' stroke-dasharray="3 7"/>')+'</g>'+
 // Small detached terrain readings outside the island, treated as drafting fragments.
 path('M5 81H53V66H91V104H40V126H5Z','#c8d2bf','#a7b2a1',1)+path('M571 320H618V337H640V366H604V392H571Z','#c0cbb8','#a7b2a1',1)+line('M9 133H52V167M590 306V267H637','#94a294',1).replace('/>',' stroke-dasharray="2 5"/>');
}
function building(kind){
 const walls='#e8e0c9',roof=kind==='repair'?'#a46c55':kind==='archive'?'#687c75':kind==='mori'?'#bea270':'#9c745e';
 const base=R(-49,-27,99,27,'#b2b29a')+R(-43,-32,86,30,walls)+R(-43,-32,86,3,ink);
 if(kind==='archive')return at(0,0,base+R(-48,-59,96,28,roof)+R(-48,-60,96,3,ink)+R(-45,-31,88,3,ink)+rep(4,i=>R(-35+i*18,-25,11,16,'#7d9b9a'))+R(31,-17,9,15,ink)+line('M-51 -65H51M-51 -69H51','#a3aa93',1));
 if(kind==='repair')return base+path('M-53 -31L-23 -65H23L53 -31Z',roof,ink,2)+R(32,-22,25,19,'#a9b2a0')+R(34,-25,23,4,ink)+R(-32,-27,21,17,'#91aaa3')+R(0,-25,14,23,ink)+R(4,-22,7,18,'#c8b18a')+line('M-35 -48H35','#e0bd9f',2);
 return base+path('M-50 -31L0 -68L50 -31Z',roof,ink,2)+R(24,-62,10,15,ink)+R(-32,-25,21,17,'#91aaa3')+R(17,-25,21,17,'#91aaa3')+R(-6,-26,16,24,ink)+R(-3,-22,8,18,'#c8b18a')+line('M-25 -47H25','#e0bd9f',2)
}
function spots(k,x,y,art,label,w=106,wide=106){
return '<g data-place="'+k+'" role="button" tabindex="0" aria-label="'+E(label)+'">'+at(x,y,R(-wide/2,-87,wide,114,'transparent')+art+R(-w/2+2,2,w,25,'#929e8e')+'<rect x="'+(-w/2)+'" y="-1" width="'+w+'" height="25" fill="#f4f1e5" stroke="#718074" stroke-width="1"/>'+T(0,16,label,ink,13))+'</g>'}
const plant=(x,y)=>at(x,y,tree,1.2);
function water(){return R(0,0,640,410,sea)+'<g class="water">'+rep(140,i=>R(i*137%640,i*53%410,5+i%17,2,i%4?'#aac4b9':'#f5f6ed'))+'</g>'}
function buildMap(){
 const home=place==='home',p=S.pos[place],islandPath=home?homeOutline:moriOutline;
 let art=water()+'<path d="'+islandPath+'" fill="#99ad9e" transform="translate(6 11)"/>'+path(islandPath,home?'#daddc0':'#d4d9bd',ink,1.6)+architectureField(home,islandPath)+path(islandPath,'none',ink,1.6);
 // sparse details, walkways, docks
 art+=rep(190,i=>R(77+i*53%479,100+i*37%194,2+i%3,2,i%4?'#b5bd9d':'#f7f4e2'))+
 line(home?'M321 359V284H202V152H433V264H321':'M321 359V286H184V161H332V118H455V265H321','#f5eed8',13)+line(home?'M321 359V284H202V152H433V264H321':'M321 359V286H184V161H332V118H455V265H321','#718c79',.9).replace('/>',' stroke-dasharray="1 6"/>')+
 rep(9,i=>R(292,328+i*8,58,6,'#a38864'))+
 [[75,113],[101,89],[524,105],[524,210],[374,53],[339,58],[121,246],[159,285],[493,296],[58,183]].map(([x,y])=>plant(x,y)).join('');
 if(home){
  art+=spots('r0',192,147,at(0,-4,building('home'),1.12),'家',75,130);
  art+=spots('r1',321,361,at(45,-15,boat,1.1),'码头',87);
  art+=S.catAway?spots('away',540,333,at(-22,-60,'<g class="cat">'+boat+'</g>'),S.name+' 出游中',108):spots('cat',324,238,at(-23,-52,'<g class="cat">'+cat+'</g>'),S.name.slice(0,8),108);
  art+=spots('gifts',439,263,at(-32,-49,R(0,8,64,34,'#a36047')+R(4,0,56,36,'#eee6cf')+line('M4 0L32 22L60 0',ink,2)+R(28,19,8,8,'#a25d45')),'信箱'+(S.gifts.some(g=>!g.opened)?' · 新':''));
 }else{
  art+=spots('r0',184,144,at(0,-4,building('repair'),1.04),rooms[0]);
  art+=spots('r1',453,136,at(0,-4,building('archive'),1.04),rooms[1]);
  art+=spots('r2',462,272,at(0,-4,building('mori'),1.04),rooms[2],118);
  art+=spots('r3',321,361,at(44,-12,boat,1.06),rooms[3]);
  art+=spots('mori',316,221,at(-20,-55,owner,1.25),'Mori',75);
 }
 art+='<g id="avatar" class="avatar" style="transform:translate('+p[0]+'px,'+p[1]+'px)">'+person+'</g>';
 return svg(art)
}
const positions=[
 [[135,160],[258,160],[443,151],[185,285],[437,285]],
 [[133,139],[319,139],[504,139],[185,291],[446,291]],
 [[148,152],[430,144],[154,293],[474,297],[318,214]],
 [[146,162],[330,170],[489,140],[179,287],[456,285]]
];
// Separate room layouts with furniture that belongs to that space.
function roomFrame(r,home){
 let base=R(0,0,640,410,'#e4e4d4')+R(0,244,640,166,'#c8b99a')+rep(18,i=>R(i*37,244,1,166,'#b4a989'))+R(0,235,640,9,'#a78e6d')+R(18,19,604,219,'#eae6d9')+rep(21,i=>line('M'+(23+i*29)+' 25V232','#b6b9a5',.35))+rep(9,i=>line('M24 '+(32+i*24)+'H616','#b6b9a5',.35));
 if(home&&r===1)return water()+R(20,35,600,220,'#daddc0')+R(267,215,106,195,'#b49770')+rep(15,i=>R(270,218+i*13,100,2,'#e1c49b'))+at(381,230,boat,2)+T(320,50,'渡船停在岸边');
 if(home){
  base+=R(32,60,160,124,'#a88a66')+R(40,67,144,107,'#acccc4')+R(110,67,5,107,ink)+R(40,118,144,5,ink)+R(261,71,124,112,'#b69a74')+R(272,83,102,84,'#e7ddc3')+
  R(40,257,230,93,'#b09471')+R(44,249,222,85,'#eee5ce')+R(44,252,85,34,'#f6f1e3')+R(365,229,222,15,'#957956')+R(375,244,12,84,'#957956')+R(562,244,12,84,'#957956')+R(235,300,130,73,'#9baf93')+rep(9,i=>R(240+i*14,305,7,63,'#c2c4a6'));
  return base
 }
 if(r===0){
  // woodworking bench and piano
  base+=R(35,51,240,85,'#b6ad8f')+rep(7,i=>R(55+i*30,70,6,48,'#657b6c'))+R(27,170,566,15,'#96724e')+R(44,185,13,99,'#96724e')+R(570,185,13,99,'#96724e')+R(96,257,187,65,'#69766a')+R(103,288,174,27,'#f7f2df')+rep(15,i=>R(105+i*11,288,2,27,ink))+rep(9,i=>R(110+i*18,288,7,17,ink))+R(397,260,151,52,'#d8cba9')+R(406,311,13,45,'#a88e6b')+R(530,311,13,45,'#a88e6b')
 }else if(r===1){
  base=R(0,0,640,410,'#e1ddc7')+R(0,240,640,170,'#bfb79d');
  for(let x of [28,215,402]){base+=R(x,26,186,198,'#a68b69')+R(x+8,35,170,178,'#d9c8a3')+R(x,112,186,9,'#a68b69')+R(x,205,186,11,'#a68b69')+rep(9,i=>R(x+12+i*18,42,13,60,['#8e9f8a','#986f53','#d6c4a4'][i%3]))}
  base+=R(81,250,478,19,'#9a7d59')+R(102,269,13,96,'#9a7d59')+R(535,269,13,96,'#9a7d59');
 }else if(r===2){
  base+=R(362,33,208,115,'#97866d')+R(370,42,192,98,'#afc8c1')+R(465,42,4,98,ink)+R(370,90,192,3,ink)+R(55,55,196,119,'#8e9d86')+R(66,66,174,90,'#d1bd9a')+R(71,163,165,10,'#9f8260')+R(78,240,209,69,'#736953')+R(85,267,196,32,'#f1e9d0')+rep(15,i=>R(86+i*13,267,1,32,ink))+R(357,235,206,13,'#957956')+R(366,248,10,94,'#957956')+R(547,248,10,94,'#957956')+R(266,174,84,75,'#bca786')
 }else{
  base=water()+path('M0 35H640V206H543V263H94V230H0Z','#daddc0',ink,1)+R(46,236,550,19,'#a88b63')+R(42,255,560,115,'#c4a47b')+rep(12,i=>R(46,258+i*9,552,2,'#947e5f'))+R(490,54,9,107,ink)+R(530,54,9,107,ink)+R(482,54,67,7,ink)+at(530,330,boat,1.5)+line('M37 233V124H584V233','#8e927c',3)
 }
 return base;
}
function objectIcon(i,scale=7){
 const m='#707e70', brass='#b7945e',light='#f3ead4';
 if(i===0)return R(15,6,6,36,m)+R(40,6,6,36,m)+R(15,36,31,6,m)+R(27,42,7,18,m)+R(15,14,3,7,'#eae6d9');
 if(i===1)return R(13,7,14,53,brass)+R(35,7,14,53,brass)+R(19,13,3,42,'#e3ca8b')+R(41,13,3,42,'#e3ca8b');
 if(i===2)return line('M2 11H53V55H10V22H44V45H19V32H35','#a37352',6);
 if(i===5||i===6)return R(1,12,61,39,m)+R(6,16,51,23,light)+R(11,25,16,10,ink)+R(36,25,16,10,ink)+R(22,44,21,5,ink);
 if([3,4,7,8,9,10,14,18,19].includes(i))return R(9,7,45,56,'#a6a38d')+R(6,4,45,56,light)+line('M12 16H44','#a46750',2)+rep(4,j=>R(12,23+j*7,26-(j%2)*8,2,m))+(i===18?path('M11 48L22 30L34 48L44 23','none',rust,2):'');
 if(i===11)return R(12,9,39,43,light)+R(14,9,35,8,'#937e67')+R(51,18,10,5,brass)+R(51,40,10,5,brass);
 if(i===12)return R(0,14,66,41,ink)+R(3,22,60,28,light)+rep(8,j=>R(4+j*7,22,1,28,ink))+rep(5,j=>R(10+j*10,22,4,16,ink));
 if(i===13)return R(14,9,14,40,m)+R(34,9,14,40,m)+R(10,9,42,7,ink)+R(10,43,42,7,ink)+R(24,20,14,10,m);
 if(i===15||i===16)return '<circle cx="30" cy="30" r="26" fill="none" stroke="#78877a" stroke-width="7"/>'+(i===15?rep(8,j=>line('M30 30L'+(30+Math.cos(j*Math.PI/4)*24)+' '+(30+Math.sin(j*Math.PI/4)*24),'#78877a',1)):line('M49 50L62 63','#a88b63',6));
 if(i===17)return R(0,6,63,6,brass)+rep(3,j=>{let x=12+j*18;return line('M'+x+' 12V22',m,2)+R(x-4,22,8,20+j*7,m)+R(x-7,19,14,9,ink)});
 return pix(sprites[icons[i]],scale)
}
function roomArt(){
 const home=place==='home',r=room;let art=roomFrame(r,home);
 if(home&&r===0){
  art+=(S.catAway?'':spots('cat',288,301,at(-23,-51,cat),S.name,95));
 }else if(home){art+=spots('travel',322,310,at(-23,-64,boat,1.22),'去 Mori 的岛',144,150)}
 else{
  art+=positions[r].map(([x,y],j)=>{const i=r*5+j;return spots('i'+i,x,y,at(-29,-64,objectIcon(i,7)),things[i][0].slice(0,10),Math.min(185,Math.max(90,things[i][0].length*15)),140)}).join('');
  art+=spots('mori',548,377,at(-18,-53,owner,1.05),'Mori',72);
 }
 art+=spots('out',74,377,at(-24,-59,R(0,0,48,49,ink)+R(5,4,38,45,'#c2ad83')+R(31,26,4,4,ink)),'出门',70);
 return svg(art)
}
function render(){
 $('#locationType').textContent=(place==='home'?'HOME':'AWAY · MORI')+' / ARCHIPELAGO';
 $('#locationName').textContent=room==null?names[place]:(place==='home'?hRooms[room]:rooms[room]);
 $('#world').innerHTML=room==null?buildMap():roomArt();
 $('#backBtn').hidden=room==null;
 $('#mode').textContent=(qaMode?'验收模式 · ':'')+(api.key?'已填写 API · 未验证时使用离线兜底':'离线原型 · 模拟对话与决策');
 let g='',a=[];
 if(place==='home'){
  if(room===1){g='渡船在这里。你可以自己出发，小猫也能独自去拜访。';a=[B('travel','乘船去 Mori 的岛','primary'),B('out','回到岛上')]}
  else if(room===0){g='这里是你和 '+S.name+' 的家。';a=S.catAway?[]:[B('cat','聊聊')]}
  else {g=S.gifts.some(a=>!a.opened)?S.name+' 带了东西回来。打开信箱看看。':S.catAway?S.name+' 正在旅行。你可以翻看手帐或自己登岛。':'点房子、信箱或码头，也可以点地面走走。';a=[B('cat','和'+S.name+'聊聊'),B('r1','去码头')];if(S.gifts[0].opened&&!S.catAway)a.push(B('nextday','继续生活'))}
 }else{
  if(room==null){g='你在 Mori 的岛上。点建筑进屋，点 Mori 打招呼。';a=[B('mori','找 Mori'),B('r3','去南码头'),B('return','乘船回家','primary')]}
  else {g=descs[room]+' 点击物品查看。';a=[B('mori','和 Mori 聊聊'),B('out','回到岛上')];if(room===3)a.push(B('return','乘船回家','primary'))}
 }
 $('#guide').textContent=g;$('#actions').innerHTML=a.join('');$('#status').textContent=status;save()
}
function step(id){if(travel)return;if(id==='journal')return showJournal();if(id==='travelLog')return showJournal(true,'visits');if(id==='gifts')return showGifts();if(id==='cat')return openChat('cat');if(id==='mori')return openChat('mori');if(id==='away')return;
 if(id==='out'){room=null;render();return}
 if(id==='travel'||id==='return')return voyage(id==='travel'?'mori':'home');
 if(id==='nextday')return nextDay();
 if(/^r[0-3]$/.test(id)){let r=Number(id[1]);if(room===null){S.pos[place]=(place==='home'?[[194,185],[316,322]]:[[188,188],[451,176],[459,299],[316,322]])[r];const a=$('#avatar');if(a)a.style.transform='translate('+S.pos[place][0]+'px,'+S.pos[place][1]+'px)';travel=true;setTimeout(()=>{room=r;travel=false;render()},matchMedia('(prefers-reduced-motion: reduce)').matches?0:370)}return}
 if(/^i\d+$/.test(id))return openItem(Number(id.slice(1)))
}
function voyage(dest){if(travel||place===dest)return;closePanel();travel=true;$('#tripText').textContent=dest==='mori'?'渡船驶向 Mori 的岛…':'渡船正在回家…';$('#tripmask').hidden=false;setTimeout(()=>{place=dest;room=null;try{const u=new URL(location.href);u.pathname=u.pathname.replace(/[^/]+$/,dest==='mori'?'mori-island.html':'island.html');u.searchParams.delete('home');history.replaceState(null,'',u)}catch{}S.pos[dest]=[300,330];if(dest==='mori')S.visited=true;S.trips.push({day:S.day,at:Date.now(),kind:dest==='mori'?'visit':'return',note:dest==='mori'?'你乘船拜访 Mori。':'你乘船回到自己的岛。'});travel=false;$('#tripmask').hidden=true;status=dest==='mori'?'已经靠岸。':'欢迎回家。';render()},matchMedia('(prefers-reduced-motion: reduce)').matches?30:1150)}
$('#world').addEventListener('click',e=>{let el=e.target.closest('[data-place]');if(el)return step(el.dataset.place);if(room!=null||travel)return;const svg=$('#world svg'),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;let q=p.matrixTransform(svg.getScreenCTM().inverse());const land=svg.querySelector('path[fill="#daddc0"],path[fill="#d4d9bd"]');if(land&&land.isPointInFill(q)&&q.y<348){S.pos[place]=[Math.round(q.x)-10,Math.round(q.y)-24];$('#avatar').style.transform='translate('+S.pos[place][0]+'px,'+S.pos[place][1]+'px)';save()}});
$('#world').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset.place){e.preventDefault();step(e.target.dataset.place)}});
$('#backBtn').onclick=()=>step('out');$('#actions').onclick=e=>{if(e.target.closest('[data-act]'))step(e.target.closest('[data-act]').dataset.act)};
const dlg=$('#panel'),body=$('#panelBody');
function setPanel(type,title,html,push=true){
 if(!dlg.open){lastFocus=document.activeElement;dlg.showModal();dialogStack=[]}
 else if(push&&panelType)dialogStack.push({type:panelType,subject,person:chatPerson,scroll:dlg.scrollTop,tab:journalTab});
 dlg.classList.toggle('book',type==='journal');stopAudio();panelType=type;$('#panelTitle').textContent=title;body.innerHTML=html;dlg.scrollTop=0;const returnBtn=body.querySelector('[data-act=dismiss]');if(returnBtn&&dialogStack.length&&returnBtn.textContent!=='放回')returnBtn.textContent='← 返回上一步';
}
function closePanel(){if(dlg.open)dlg.close()}
dlg.addEventListener('close',()=>{stopAudio();panelType='';dialogStack=[];lastFocus?.focus?.();render()});
$('#closeBtn').onclick=dismiss;
dlg.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}});
function dismiss(){if(!dialogStack.length)return closePanel();const a=dialogStack.pop();if(a.type==='item')openItem(a.subject,false);else if(a.type==='chat')openChat(a.person,a.subject,false);else if(a.type==='gift')showGift(a.subject,false);else if(a.type==='gifts')showGifts(false);else if(a.type==='journal')showJournal(false,a.tab||'calendar');else if(a.type==='map')showMap(false);else closePanel();dlg.scrollTop=a.scroll||0}
const back=()=>dialogStack.length?B('dismiss','← 返回上一步'):B('dismiss','放回 / 关闭');
const notes=[
 '磕缺的金属会影响振动。Mori 留着它，却不用它给客人定标准音。',
 '频率接近的两个音叠加，会产生周期性的强弱变化。把差值设成 0，再和 3 Hz 比较。',
 '两次敲击间隔越短，越难分辨为两个声音。滑块改变的是模拟回声延迟。',
 '琴键正面几乎一样，背面的记号保存了人的使用痕迹。翻一翻。',
 '修理不只是恢复标准，也可能意味着保留一种有意义的习惯。翻看维修单上的备注。',
 '录音没有唯一的地点答案。试听是两种合成线索，不是真实的第 17 卷历史录音。',
 '在外部声音地图中可以找到来自不同地点的录音与再创作。这里的 A/B 是合成对照。',
 'Mori 的目录卡指向真实馆藏。卡片本身和卡上的编号是虚构的。',
 '按两个版本，比较同一行字在不同停顿下的阅读节奏。这里用视觉停顿示意。',
 '索引按听者的位置组织，而不是按物品名称。翻开看看三个标签。',
 '票根的正面是时间和地点，背面是旅行者的私人记忆。逐张翻看。',
 '旧杯子的缺陷改变了喝茶的动作。转动杯子观察断口。',
 '自由按琴键，试听自己随意建立的一段旋律。无需预先会弹琴。',
 '望远镜与听声辨鸟是两种不同的观察方式。拖动取景框找小鸟。',
 '手写清单既是安排也是生活的记录。翻看周四结束后的补记。',
 '花鼓的转速决定咔哒声的密度。拖动滑块并试听。',
 '一件物品的声音脱离原场景后，可能被重新理解。听合成的两次金属撞击。',
 '三把扳手的长度不同，发出的音也不同。逐个敲击。',
 '用不同的观察点比较两次回声的间隔。图示为示意，不是测绘结果。',
 '信里并没有明确地点。翻到背面查看 Mori 补记的线索。'
];
const topicWords=[
 ['金属','音叉','音准','材料','修复','修理','缺陷'],['振动','波','频率','声音','节奏','物理','共振','图案','参数'],['空间','建筑','回声','尺度','声音','物理','管'],['琴键','手工','字','记号','设计','痕迹'],['家人','爸爸','记忆','修复','家庭','习惯','故事'],['海','旅行','录音','城市','调查','谜','声音'],['城市','街道','地图','声音','录音','观察','再创作','艺术'],['历史','唱片','电影','档案','资料','音乐'],['电影','语言','表达','停顿','对话','剪辑','情绪'],['知识','索引','档案','分类','观察','信息','关系'],['旅行','火车','车票','文字','记忆','城市','日记'],['茶','生活','习惯','日常','材料'],['琴','音乐','记忆','练习','创作','即兴'],['鸟','自然','观察','摄影','望远镜','野外'],['计划','生活','日记','时间','工作','习惯'],['车','自行车','机械','速度','修理','声音'],['码头','海','声音','电影','金属','想象'],['风','乐器','声音','金属','邻居','手工'],['城市','空间','建筑','回声','地图','海','观察','测量','尺度','几何'],['信','录音','故事','谜','文字','档案']
];
const frontText={7:['NATIONAL JUKEBOX','Mori 的收藏目录','录音档案 · 外部链接'],3:['C4 / 星期二','D4 / 薄荷','E4 / 老朋友'],4:['维修单 04','踏板处异响','委托：消除声音'],9:['索引 / 林先生','楼上传来','隔着墙','离麦克风太近'],10:['旧车票 / 1998','夜车 · 22:10','第三站 · 06:30'],14:['THU.','上午 · 修琴','下午 · 搬书柜','晚上 · 自己的时间'],19:['Mori 收','林 / 亲笔','请翻看盒底']};
const reverseText={7:['索引卡背面','先找演奏者','再找换气的那一刻'],3:['背面 · 铅笔字','“星期二想休息”','手写的键序没有变。'],4:['补记 / 女儿来电','在隔壁听到这一声','就知道爸爸回家了。'],9:['检索练习','从听者的位置出发','而不是物品名称'],10:['票根背面','第一张：忘带伞','第二张：夜车太冷','第三张：没人让我再来一首'],14:['Mori','晚上找了三个小时','掉进地板缝的螺丝。','没找到。'],19:['信的背面','“你把盒底翻过来了吗？”','Mori：只有一小块白胶带。']};
function artifactArt(i,flipped=false){
 const bg=R(0,0,320,230,'#e3e2d4')+rep(35,j=>R(j*49%320,j*53%230,2,2,'#c5c3b1'));
 let art='';
 if(i===-1){
  art=R(25,23,270,184,'#f6efd8')+R(35,34,250,130,'#778e89')+R(35,128,250,35,'#56726f');
  [24,38,30,53,42,26,48].forEach((h,j)=>{let x=43+j*34,y=119-h;art+=R(x,y,32,h,'#3f5351')+rep(3,k=>'<rect data-window="'+j+'" x="'+(x+4+k*9)+'" y="'+(y+8)+'" width="5" height="7" fill="'+(j<4?'#f9de8e':'#677a72')+'"/>')});
  art+=T(160,188,'渡船上的七扇窗',ink,13)+line('M36 197H284','#b7aa8c',1)
 }else if(frontText[i]){
  const t=flipped?reverseText[i]:frontText[i];art=R(56,26,208,181,'#b5ab92')+R(51,20,208,181,'#f7efd8')+line('M65 52H245','#b5a88b',1);
  t.forEach((v,j)=>art+=T(155,42+j*35,v,j===0?rust:ink,j===0?15:12));
 }else if(i===13){
  art=R(25,26,270,178,'#95b4a3')+rep(15,j=>at(16+j*23%290,155-j*11%70,tree,.7))+at(208,77,pix('...xx../.xxxx../xxxxxxx/.xx..x.',3))+R(15,10,50,50,'#34493e')+R(255,170,50,50,'#34493e');
 }else if(i===0){
  art=R(117,39,14,100,'#67776e')+R(193,39,14,100,'#67776e')+R(117,125,90,14,'#67776e')+R(155,139,14,48,'#69796f')+R(120,40,4,82,'#a9b5aa')+R(196,40,4,82,'#a9b5aa')+R(117,69,7,8,'#e3e2d4')+R(145,187,34,7,'#adb2a3')
 }else if(i===1){
  for(let x of [100,183]){art+=R(x,32,35,163,'#887553')+R(x+4,36,27,155,'#d4b36b')+R(x+9,45,17,135,'#a48d59')+R(x+12,52,11,122,'#e7d09a')+R(x+13,23,9,9,ink)+R(x+13,197,9,9,ink)}
 }else if(i===2){
  art=line('M35 65H230Q266 65 266 102V148Q266 185 226 185H97Q58 185 58 146V124Q58 91 96 91H214Q235 91 235 114V142Q235 156 214 156H109Q90 156 90 140V123H193','#92583d',17)+line('M35 62H230Q262 62 262 102V148Q262 181 226 181H97Q62 181 62 146V124Q62 95 96 95H214Q231 95 231 114V142Q231 152 214 152H109Q94 152 94 140V126H193','#c79163',5);
 }else if(i===5||i===6){
  art=R(43,51,234,130,'#626d65')+R(49,57,222,118,'#859088')+R(61,68,198,73,'#e7d8b5')+T(160,88,i===5?'TAPE 17 / STATION?':'STREET / A-B',ink,13)+R(91,100,138,29,'#69766d')+R(94,105,33,19,'#f0ecdf')+R(193,105,33,19,'#f0ecdf')+R(103,110,14,9,ink)+R(202,110,14,9,ink)+R(120,154,80,18,ink)+rep(4,j=>R(51+j*70,62,5,5,ink))
 }else if(i===8){
  art=R(25,30,270,168,'#f3ecda')+T(42,53,'TAKE 04',ink,13,'start')+T(42,89,'我愿意。',ink,16,'start')+T(42,153,'我……愿意。',ink,16,'start')+line('M40 114H280','#9ca993',1)+line('M40 179H280','#9ca993',1)+R(70,103,31,7,rust)+R(76,168,100,7,'#b0c2b0')+R(180,168,31,7,rust)
 }else if(i===11){
  art=R(90,48,120,120,'#a8a68a')+R(96,53,110,109,'#f4e6c7')+R(98,56,106,15,'#8c7662')+R(108,59,86,8,'#534b3d')+R(111,164,81,13,'#a7a38a')+R(210,78,flipped?7:25,11,'#b39879')+R(210,128,flipped?7:25,11,'#b39879')+R(flipped?82:235,91,9,30,'#b39879')+R(75,194,160,4,'#b6b3a1')
 }else if(i===15){
  art='<circle cx="160" cy="121" r="79" fill="none" stroke="#53645a" stroke-width="12"/><circle cx="160" cy="121" r="66" fill="none" stroke="#9ca89b" stroke-width="4"/>'+rep(14,j=>line('M160 121L'+(160+Math.cos(j*Math.PI/7)*65)+' '+(121+Math.sin(j*Math.PI/7)*65),'#9e9e91',2))+'<circle cx="160" cy="121" r="13" fill="#a48055" stroke="#685e4e" stroke-width="3"/>'
 }else if(i===16){
  art=R(104,31,112,14,'#a88d63')+'<circle cx="160" cy="111" r="65" fill="none" stroke="#6f7260" stroke-width="19"/><circle cx="160" cy="111" r="62" fill="none" stroke="#b0aa8d" stroke-width="5"/>'+line('M160 174L226 213','#a58b63',12)
 }else if(i===17){
  art=R(65,31,190,12,'#997e52')+rep(3,j=>{let x=100+60*j,h=74+j*24;return line('M'+x+' 43V62','#6c675a',2)+R(x-7,62,14,h,'#8b9185')+R(x-13,62,26,17,'#6b776d')+R(x-13,62+h-12,26,18,'#626f64')+R(x-3,64+h-8,6,10,'#d6ddce')})
 }else if(i===18){
  art=R(24,24,272,182,'#f2e8d0')+path('M26 60H126V109H174V190H26Z','#b5ba9f',ink)+path('M26 190H175V109H290V205H26Z','#aec7bd')+line('M67 87L152 87L202 160','#977f5c',4)+rep(3,j=>R(66+j*67,80+j*37,9,9,rust))+T(93,44,'修理铺',ink,12)+T(241,184,'渡船',ink,12)+line('M75 85Q160 48 258 152','#718f8a',2)
 }else{
  const a=sprites[icons[i]],w=a.split('/')[0].length,h=a.split('/').length,z=Math.min(21,Math.floor(160/h),Math.floor(240/w));art=R(49,194,222,4,'#b5b9a8')+at(160-w*z/2,192-h*z,pix(a,z));if(flipped)art=at(320,0,'<g transform="scale(-1 1)">'+art+'</g>');
 }
 return '<svg viewBox="0 0 320 230" aria-label="'+E(i===-1?'渡船明信片':things[i][0])+'">'+bg+art+'</svg>'
}
function sound(f,d=.7,t=0,vol=.11){try{audio??=new AudioContext();audio.resume();let o=audio.createOscillator(),g=audio.createGain(),a=audio.currentTime+t;o.frequency.value=f;o.connect(g).connect(audio.destination);g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(vol,a+.02);g.gain.exponentialRampToValueAtTime(.0001,a+d);o.start(a);o.stop(a+d+.02);players.push(o);o.onended=()=>players=players.filter(x=>x!==o)}catch{status='无法播放合成声音。'}}
function stopAudio(){players.forEach(o=>{try{o.stop()}catch{}});players=[]}
function range(label,min,max,val,unit){return '<label>'+label+' <output id="value">'+val+'</output> '+unit+'<input id="param" type="range" min="'+min+'" max="'+max+'" value="'+val+'"></label>'}
const tone=[262,294,330,349,392,440,494];
function control(i){let a='';
 if(i===-1)return '<label>窗口亮灯数量 <output id="value">4</output><input id="param" type="range" min="0" max="7" value="4"></label>';
 if(i===1)a=range('频差',0,9,3,'Hz')+B('sound','试听两片')+B('stop','停止')+'<svg viewBox="0 0 250 60" id="wave" aria-label="拍频波形"></svg>';
 else if(i===2||i===18)a=range('回声延迟',80,700,300,'ms')+row(B('sound','敲一下'),B('stop','停止'));
 else if(i===12)a=row(...tone.map((n,j)=>B('tone'+j,['C','D','E','F','G','A','B'][j])));
 else if(i===17)a=row(...[0,1,2].map(j=>B('chime'+j,['短扳手','中扳手','长扳手'][j])));
 else if(i===5||i===6||i===8)a=row(B('sampleA',i===8?'无停顿':'线索 A'),B('sampleB',i===8?'停顿两拍':'线索 B'),B('stop','停止'))+'<p id="sample" class="figure-note">选择一种版本。</p>';
 else if(i===15)a=range('模拟转速',1,8,4,'')+row(B('sound','转动车轮'),B('stop','停止'));
 else if([0,16].includes(i))a=row(B('sound','敲一下'),B('stop','停止'));
 else if(i===13)a=range('移动取景框',0,100,18,'%')+'<p id="sample" class="figure-note">慢慢向右移动。</p>';
 else if(i===7)a=B('flip','翻看目录卡');else a=B('flip',i===10?'翻看票根':'翻面观察');
 return '<div class="artifact-controls">'+a+'</div>'
}
let flipped=false;
function wireControls(i){
 const p=$('#param');if(!p)return;
 function update(){
  $('#value').textContent=p.value;
  if(i===1){let f=Number(p.value);$('#wave').innerHTML=line('M'+Array.from({length:250},(_,x)=>x+','+(30+Math.sin(x*.87)*Math.cos(x*f*.028)*22)).join('L'),green,1.5)}
  if(i===-1){const el=$('.objectview svg');if(el){let n=Number(p.value);el.querySelectorAll('[data-window]').forEach(w=>w.setAttribute('fill',Number(w.dataset.window)<n?'#f9de8e':'#677a72'))}}
  if(i===13){const el=$('.objectview svg');if(el){el.querySelector('#finder')?.remove();el.insertAdjacentHTML('beforeend','<g id="finder">'+R(18+Number(p.value)*2.2,58,72,62,'transparent').replace('/>',' stroke="#f8f1d5" stroke-width="4"/>')+'</g>')}$('#sample').textContent=(+p.value>=64&&+p.value<=91)?'找到一只停在枝头的小鸟。':'移动取景框，找一找小鸟。'}
 }p.oninput=update;update()
}
function exhibit(i){
 if(i===14)return '<button class="memo" data-act="flip"><span>THU.</span>上午　修琴<br>下午　帮邻居搬书柜<br>晚上　留给自己</button><small class="hint">点击便笺翻面</small>';
 if(frontText[i])return '<button class="objectview fold" data-act="flip">'+artifactArt(i)+'</button><small class="hint">点击翻面</small>';
 return '<div class="objectview">'+artifactArt(i)+'</div>'+control(i)
}
function openItem(i,push=true){if(!things[i])return;
 const extra=things[i][3]?'<a href="'+E(things[i][3])+'" target="_blank" rel="noopener noreferrer">'+E(things[i][4])+' ↗</a>':'';
 setPanel('item',things[i][0],'<div class="solo">'+exhibit(i)+(!frontText[i]?'<p>'+E(things[i][1])+'</p>':'')+'<div class="aside" '+(i===14?'hidden':'')+'>'+B('star',S.stars.includes(i)?'★ 已收藏':'☆ 收藏')+extra+B(place==='mori'?'askMori':'visitFromGift',place==='mori'?'和 Mori 聊聊':'去找 Mori')+'</div></div>',push);
 subject=i;flipped=false;if(!S.seen.includes(i))S.seen.push(i);save();wireControls(i)
}
function playControl(id){
 const i=subject, v=Number($('#param')?.value||3);stopAudio();
 if(id==='stop')return;
 if(id==='flip'){flipped=!flipped;
 if(i===14){const note=$('.memo');note.classList.toggle('reverse',flipped);note.innerHTML=flipped?'晚上找了三个小时<br>掉进地板缝的螺丝。<br><br>没找到。<em>Mori</em>':'<span>THU.</span>上午　修琴<br>下午　帮邻居搬书柜<br>晚上　留给自己';if(panelType==='item')$('.aside').hidden=false}
 else $('.objectview').innerHTML=artifactArt(i,flipped);
 const hint=body.querySelector('.hint');if(hint)hint.hidden=true;return}
 if(/^tone/.test(id)){sound(tone[+id.slice(4)]);return}if(/^chime/.test(id)){sound([880,660,440][+id.slice(5)],1.5);return}
 if(id==='sampleA'||id==='sampleB'){
  const b=id==='sampleB'; if(i===8){$('#sample').textContent=b?'我……（停两拍）愿意。':'我愿意。';sound(440,.14,0);sound(440,.14,b?1.2:.22);return}
  $('#sample').textContent=i===5?(b?'三次低频的起伏，可能像水声。':'两次短促的金属撞击。'):(b?'改编：节奏被重新排列。':'原声示意：短、短、长。');
  (b?[170,0,210,0,170]:[350,530,0,350]).forEach((f,j)=>{if(f)sound(f,.3,j*(b?.48:.22))});return
 }
 if(i===1){sound(440,3);if(v)sound(440+v,3);return}
 if(i===2||i===18){sound(315,.15);for(let j=1;j<4;j++)sound(315,.15,j*v/1000,.11*.6**j);return}
 if(i===15){for(let j=0;j<12;j++)sound(920,.035,j/(2+v),.05);return}
 if(i===16){sound(145,.25);sound(380,.4,.35);return}
 sound(440,1.1)
}
const lore='你是虚构人物 Mori，38岁，靠修乐器、电影声音与工作坊生活。曾经巡演，收集车票，修自行车，学认鸟。独立于访客和猫，有自己的收藏与生活。语气平实、短，诚实承认未知。不要捏造新的藏品或真实录音。';
async function callModel(messages,json=false){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),18000);
 try{
  const endpoint=new URL(api.url);if(endpoint.protocol!=='https:'||endpoint.username||endpoint.password)throw Error('API 地址必须使用 HTTPS');
  const result=await fetch(endpoint.href,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+api.key},body:JSON.stringify({model:api.model,messages,max_tokens:550,stream:false,...(json?{response_format:{type:'json_object'}}:{})}),signal:controller.signal,redirect:'error'});
  if(!result.ok)throw Error('HTTP '+result.status);const data=await result.json(),s=data.choices?.[0]?.message?.content;
  if(typeof s!=='string'||!s.trim())throw Error('空响应');return s.trim()
 }finally{clearTimeout(timer)}
}
function mini(i){return '<div style="flex:0 0 65px">'+artifactArt(i)+'</div>'}
function chatHtml(who,idx){
 const title=who==='cat'?S.name:'Mori',arr=S.chat[who];
 let intro=who==='cat'?(S.gifts[0].opened?'我在家呢。想聊点什么？':'你好！我刚从外面回来，信箱里有一张我画的明信片。'):(idx>=0?'你拿的是'+things[idx][0]+'。'+(S.seen.includes(idx)?'想知道哪部分？':'来看看。'):'你好，门没锁。工作台上有几件没收好的东西，你随便逛。');
 return '<div class="row"><div style="width:58px;background:#e2e6d7">'+svg(at(225,45,who==='cat'?cat:owner,4),640)+'</div><div><h3>'+E(title)+'</h3><small>'+(who==='cat'?'与你生活的 AI 伙伴':'修理师 · 住在另一座岛')+'</small></div></div><p class="muted">'+(api.key?'已填写 API，无法连接时会标注离线回复。':'免配置模式：下方回复来自本地规则与人物资料，不是实时生成。')+'</p>'+(idx>=0&&who==='mori'?'<p class="memory">正在聊：'+E(things[idx][0])+'</p>':'')+'<div class="chatlog" id="chatlog"><div class="bubble"><small>'+E(title)+'</small>'+E(intro)+'</div>'+arr.map(m=>'<div class="bubble '+(m.role==='user'?'me':'')+'"><small>'+E(m.role==='user'?'你':title+(m.mode?' · '+m.mode:''))+'</small>'+E(m.text)+'</div>').join('')+'</div><form id="chatForm" class="compose"><textarea rows="2" maxlength="500" id="msg" required aria-label="输入消息" placeholder="'+(who==='cat'?'聊聊你的经历、兴趣或想法':'自由问 Mori，也可以从一件藏品聊起')+'"></textarea><button class="primary" type="submit">发送</button></form><p class="muted">'+(who==='cat'?'你的消息会进入本机手帐。可随时删除，不会自动推断为偏好。':'对话记录留在本机。')+'</p>'+row(...(who==='cat'?[]:[B('suggest','最近在忙什么？'),B('related','看相关藏品')]),back())
}
function openChat(who,idx=-1,push=true){
 if(who==='cat'&&S.catAway){setPanel('away','小猫出门了','<p>它正在 Mori 的岛上，回来后再聊。</p>'+back());return}
 setPanel('chat',who==='cat'?S.name:'与 Mori 交谈',chatHtml(who,idx),push);chatPerson=who;subject=idx;wireChat()
}
function wireChat(){$('#chatlog').scrollTop=$('#chatlog').scrollHeight;$('#chatForm').onsubmit=e=>{e.preventDefault();sendChat($('#msg').value)}}
const moriStories=[
 ['缺口会影响音准吗？','会有影响，所以我不拿它给客人定音。抽屉里那对簧片倒是故意没调齐。',1],
 ['你最后调准了吗？','我给他听了两遍。他一听见那个微微发颤的音就笑了。我收起了锉刀。',4],
 ['管子盘起来，回声还有吗？','有。把间隔调短，听听从哪一刻开始，两声听着像一声。去码头也能试。',18],
 ['为什么叫星期二？','我问过，师傅说那是他每周休息的日子。这个键偶尔也想休息。',12],
 ['换成你，会把踏板声修掉吗？','我会把松动的部位修好，先让父女俩在隔壁听一遍。有些声音在房间外才听得明白。',8],
 ['盒子上写着站台，你却听到了海？','耳机里先是两下铁器磕碰，接着才有一阵低响。你愿意陪我到南码头听听吗？',16],
 ['为什么先听改编？','先听原声，我总会忙着挑哪里改了。反过来听，才会注意到自己脑子里的那条街是什么样。',5],
 ['你找唱片会先看年份吗？','我先找演奏的人。有一次翻了半天，只为听一个人换气。',8],
 ['剪掉一次呼吸，有那么大区别？','试着把“我愿意”说两遍。第二遍先吸一口气，等两秒。你觉得他在等什么？',4],
 ['你会怎么找那卷磁带？','按林先生的办法，我应该先问声音离人多远。可我现在连录音机放在哪儿都不确定。',5],
 ['你还想巡演吗？','我想念夜车，也想念大家分着吃一包饼干。演出本身倒是很少想起。',12],
 ['你现在还练琴吗？','会。水烧开以前弹几分钟，泡好茶就停。',12],
 ['为什么只弹还记得的音？','谱子一摆出来，我就只顾着弹对了。偶尔忘一半，我才会自己补后半句。',3],
 ['最近认出了什么鸟？','上次我认定是一只鸟，结果朋友骑车经过，那声音就跟着走了。',15],
 ['找到那颗螺丝了吗？','周六才找到，卡在车胎的纹路里。我把它装进了一个空唱片套。',15],
 ['轮子修好后还想改回来吗？','昨天我路过那家门口，特意按了铃。狗跑出来了，看来不用改。',16],
 ['这像磁带里的声音吗？','节奏很像。可铁环隔几秒响一次，磁带上却只响了两下。林先生后来给我寄过一封信。',19],
 ['夜里真的都摘下来？','每天三只，按大小挂在门后。早上装回去，邻居就知道我起床了。',14],
 ['哪里听得最清楚？','我画了三个位置，等渡船经过时逐个试。离水最近的那个点，反倒只能听见风。',2],
 ['胶带下面有字吗？','还没揭。我怕连纸一起撕下来。也许可以先找斜一点的光照一照。要不要再听一次第十七卷？',5]]

function offlineReply(who,q,i){
 if(who==='cat'){
  if(/不喜欢|不感兴趣|别再|不要|不想/.test(q))return '好，我记下这句话。你可以在手帐里随时删掉它。';
  if(/你好|hi|hello/i.test(q)&&q.length<12)return '你好！我刚回来。今天你做了什么？';
  if(/明信片|窗|屋顶|坐船/.test(q))return '我当时是坐在渡船最后一排画的。你提到的这件事我记在手帐里了，下次遇见有关的东西再和你聊。';
  if(/谢谢|好看|喜欢/.test(q)&&q.length<8)return '谢谢你看完。哪一部分让你有兴趣？';
  return '我把你刚才说的原话留在手帐里了。如果之后碰到有关的东西，我会试着带回来。';
 }
 if(i<0){const matches=topicWords.map((w,j)=>({j,n:w.filter(v=>q.includes(v)).length})).sort((a,b)=>b.n-a.n);if(matches[0].n)i=matches[0].j}
 if(/你好|hi|hello/i.test(q)&&q.length<12)return '你好！来坐。茶还热，今天刚收了一批旧物。';
 if(/你是谁|工作|职业|以前|巡演|最近|忙/.test(q)&&i<0)return '以前常跟着乐队巡演，现在在这里做修复和电影声音。最近整理林先生的旧磁带，发现第十七卷的标签可能贴错了。';
 if(i>=0){const prev=S.chat.mori.filter(m=>m.role==='assistant').at(-1)?.text||'';if(i===16&&/电梯|电影/.test(q))return '做电影声音时，我给导演听过那次铁环的碰撞。他觉得它像电梯里金属件撞在一起的声音。我只把它录下来交给他，最后是他放进去的。';if(/原理|频率|间隔|区别/.test(q))return notes[i].replace('图示为示意，不是测绘结果。','');if(/为什么|怎么|能不能|有什么|后来|然后|还/.test(q)||prev.includes(things[i][1]))return moriStories[i][1];return things[i][1]}
 return '这个我没把握，不想乱猜。我的修理铺、档案室和码头都有自己做过的东西，要从哪件聊起？'
}
async function sendChat(raw){
 if(busy)return;let q=raw.trim();if(!q)return;const who=chatPerson,i=subject;busy=true;
 const arr=S.chat[who],past=arr.slice(-10).map(m=>({role:m.role,content:m.text}));
 arr.push({role:'user',text:q,at:Date.now()});if(who==='cat')S.memory.push({text:q,id:Date.now(),day:S.day,at:Date.now()});save();
 if(panelType==='chat'){body.innerHTML=chatHtml(who,i);wireChat();$('#chatForm button').disabled=true;$('#msg').disabled=true}
 let answer='',mode='离线规则';
 if(api.key){
  try{const profile=who==='cat'?'你是用户共同生活的小猫 Agent，名字是'+S.name+'。以自然、简短的中文交流。你可以记录用户明确说的话，不擅自推断兴趣，不假装已旅行。':lore+' 藏品：'+things.map((t,j)=>j+' '+t[0]+'：'+t[1]).join('\n')+(i>=0?'。当前藏品：'+things[i][0]:'');
   answer=await callModel([{role:'system',content:profile},...past,{role:'user',content:q}]);mode='模型回复'
  }catch{mode='API 失败 · 离线规则'}
 }
 if(!answer)answer=offlineReply(who,q,i);arr.push({role:'assistant',text:answer,mode,at:Date.now()});save();busy=false;
 if(dlg.open&&panelType==='chat'&&chatPerson===who){body.innerHTML=chatHtml(who,subject);wireChat();$('#msg').focus()}
 render()
}
function showGifts(push=true){
 const mail=S.gifts.map((g,i)=>g.opened?'':B('gift'+i,'拆开 '+S.name+' 的礼物 · '+dateText(g.at))).join('');setPanel('gifts','信箱',(mail||'<p>没有新邮件。</p>')+row(back()),push)
}
function showGift(n,push=true){
 const g=S.gifts[n];if(!g)return;g.opened=true;save();
 setPanel('gift',g.id===-1?'渡船上的七扇窗':g.title||things[g.id][0],'<div class="solo">'+exhibit(g.id)+'<p>'+E(g.id<0?'我坐在渡船的最后一排，画了岸边亮灯的窗户。':g.message||g.reason)+'　— '+E(S.name)+'</p>'+(g.id>=0?'<details><summary>为什么选它</summary>'+(g.message?'<p>'+E(g.reason)+'</p>':'')+(g.quote?'<blockquote>'+E(g.quote)+'</blockquote>':'')+'<small>'+E(g.mode||'离线规则')+'</small>'+B('source','查看原物')+B('visitFromGift','拜访 Mori')+'</details>':'')+'<div class="aside">'+B('reply','回应 '+S.name)+'</div></div>',push);
 subject=n;flipped=false;wireControls(g.id);render()
}
let picked=new Date(),oldPage=false;
function showJournal(push=true,tab='calendar'){
 const items=[],add=(at,type,html)=>items.push({at,type,html});
 const speech=(who,m)=>'<p class="speech"><b>'+E(who)+'</b><span>'+E(m.text)+'</span></p>';
 for(const t of S.trips)if(t.dialogue?.length)add(t.dialogue[0].at||t.at,'talk','<small>Mori 的岛 · '+E(t.mode||'离线示意')+'</small>'+t.dialogue.map(m=>speech(m.who,m)).join(''));
 for(const who of ['mori','cat'])S.chat[who].forEach((m,i)=>{
 const mine=m.role==='user',name=who==='cat'?S.name:'Mori';
 add(m.at,'talk',speech(mine?'你':name,m)+(mine&&who==='cat'?B('erase'+i,'删除这句话','erase'):'')+(m.mode?'<small>'+E(m.mode)+'</small>':''))
 });
 S.stars.forEach(i=>add(S.starDates?.[i],'stars','<button class="sample" data-act="item'+i+'">'+artifactArt(i)+'<span>'+E(things[i][0])+'</span></button>'));
 S.gifts.forEach((g,i)=>{if(g.opened)add(g.at,'gifts','<button class="postcard" data-act="gift'+i+'">'+artifactArt(g.id)+'<strong>'+E(g.id<0?'渡船上的七扇窗':g.title||things[g.id][0])+'</strong><small>'+E(S.name)+' · '+E(dateText(g.at))+'</small></button>')});
 items.sort((a,b)=>(a.at||0)-(b.at||0));
 const y=picked.getFullYear(),m=picked.getMonth(),date=d=>new Date(y,m,d),same=(a,d)=>dateText(a)===dateText(+d);
 let days='<i style="grid-column:span '+((date(1).getDay()+6)%7||1)+'" '+((date(1).getDay()+6)%7?'':'hidden')+'></i>';
 for(let d=1;d<=new Date(y,m+1,0).getDate();d++){
 const entries=items.filter(i=>same(i.at,date(d)));
 days+='<button data-act="pick'+d+'" aria-label="'+(m+1)+'月'+d+'日" aria-pressed="'+(!oldPage&&picked.getDate()===d&&tab==='calendar')+'">'+d+'<small>'+['talk','stars','gifts'].map((k,j)=>entries.some(i=>i.type===k)?['●','▪','◆'][j]:'').join('')+'</small></button>'
 }
 const left='<section class="leaf month"><div class="monthline">'+B('prevMonth','‹')+'<strong>'+picked.toLocaleString('en',{month:'long'})+' <small>'+y+'</small></strong>'+B('nextMonth','›')+'</div><div class="days">'+'一二三四五六日'.split('').map(x=>'<span>'+x+'</span>').join('')+days+'</div><div class="legend">● 对话　▪ 收藏　◆ 礼物</div>'+B('today','今天')+(items.some(i=>!i.at)?B('earlier','早前记录'):'')+'</section>';
 const daily=tab==='calendar',list=daily?items.filter(i=>oldPage?!i.at:same(i.at,picked)):items.filter(i=>i.type===tab).reverse();
 const title=daily?(oldPage?'早前记录':(m+1)+' 月 '+picked.getDate()+' 日'):tab==='stars'?'收藏 · 标本册':'礼物 · 明信片册';
 const right='<section class="leaf ruled"><h3>'+title+'</h3><div class="pages '+tab+'">'+(list.map(i=>daily?'<div class="entry">'+(i.at?'<small>'+timeText(i.at)+'</small> ':'')+i.html+'</div>':i.html).join('')||(daily?'':tab==='stars'?'在 Mori 的岛上收藏的物件会放在这里。':'拆开的礼物会放在这里。'))+'</div></section>';
 const tabs=['calendar','stars','gifts'].map((v,j)=>B('tab'+v,['日历','收藏','礼物'][j],v===tab?'active':'')).join('');
 setPanel('journal','手帐','<div class="spread">'+left+right+'<nav>'+tabs+'</nav></div>',push);journalTab=tab
}
function chooseGift(){
 const mem=S.memory.filter(m=>!(/不喜欢|不感兴趣|别再|不要|不想/.test(m.text))),used=new Set(S.gifts.filter(g=>g.id>=0).map(g=>g.id));
 const denied=S.memory.filter(m=>/不喜欢|不感兴趣|别再|不要|不想/.test(m.text));let best=null;
 for(const m of mem){for(let i=0;i<things.length;i++){if(used.has(i)||denied.some(d=>topicWords[i].some(w=>d.text.includes(w))))continue;
  const hits=topicWords[i].filter(w=>m.text.includes(w));let score=hits.length;
  if(score>0&&(!best||score>=best.score))best={id:i,quote:m.text,score,reason:'你的原话中提到“'+hits.join('、')+'”。岛上的「'+things[i][0]+'」与这个主题有联系。',title:things[i][0]+' · 一份小实验',message:'Mori 让我看了'+things[i][0]+'。我想起了我们聊过的'+hits[0]+'，所以整理了一个可以亲手试试的版本。',mode:'离线关键词匹配'};
 }}
 return best
}
function parseModel(s){return JSON.parse(s.replace(/^\x60\x60\x60(?:json)?\s*/,'').replace(/\x60\x60\x60$/,'').trim())}
function updateTrip(t,note,who,text){
 if(who&&text)t.dialogue.push({who,text,at:Date.now()});
 if(note)t.note=note;save();render();
 if(dlg.open&&panelType==='journal'&&journalTab==='calendar'){const top=dlg.scrollTop;showJournal(false);dlg.scrollTop=top}
}
function fallbackEncounter(t,gift){
 const i=gift?.id??5,q=moriStories[i][0];
 t.mode='离线示意';t.dialogue=[];
 updateTrip(t,'正在 Mori 的岛上交流。',S.name,q);
 updateTrip(t,'正在 Mori 的岛上交流。','Mori',moriStories[i][1]);
 updateTrip(t,'准备回家。',S.name,gift?'我想把这个物品的原理整理成一份可以试的礼物。':'今天没有找到与共同经历足够相关的发现，我先回家。')
}
async function modelEncounter(t){
 const memories=S.memory.slice(-30),used=S.gifts.filter(g=>g.id>=0).map(g=>g.id),collection=things.map((a,i)=>({id:i,name:a[0],story:a[1],interaction:notes[i]}));
 // First the cat decides what to investigate; the island owner responds from his own collection.
 const plan=parseModel(await callModel([{role:'system',content:'你是旅行中的小猫 Agent。现在拜访有独立人格的 Mori 的岛。不要假设用户喜好之外的内容。根据共同经历和收藏，选最多两件想了解的物品、向 Mori 提一个具体问题。也可以只出于自己的兴趣选择物品。输出 JSON {"visits":[{"id":整数,"question":"问题"}]}，只允许给定的藏品 ID。'},{role:'user',content:JSON.stringify({memories,collection:collection.map(x=>({id:x.id,name:x.name,story:x.story}))})}],true));
 const requests=Array.isArray(plan.visits)?plan.visits.filter(v=>Number.isInteger(v.id)&&things[v.id]&&typeof v.question==='string'&&v.question.trim()).slice(0,2):[];
 if(!requests.length)throw Error('没有有效的访问计划');
 for(const v of requests){v.question=v.question.slice(0,220);updateTrip(t,'正在和 Mori 交流。',S.name,'关于「'+things[v.id][0]+'」：'+v.question)}
 const mori=parseModel(await callModel([{role:'system',content:lore+' 你正在和来访的小猫交流。只依据给定藏品资料简短回答它的问题，不要猜测用户或做推荐。输出 JSON {"answers":[{"id":整数,"answer":"自然的简短回答"}]}。'},{role:'user',content:JSON.stringify({requests,collection:requests.map(v=>collection[v.id])})}],true));
 const answers=Array.isArray(mori.answers)?mori.answers.filter(a=>requests.some(v=>v.id===a.id)&&typeof a.answer==='string'&&a.answer.trim()).map(a=>({id:a.id,answer:a.answer.slice(0,400)})):[];
 if(!answers.length)throw Error('Mori 未返回有效回答');
 for(const a of answers)updateTrip(t,'小猫在考虑这次发现。','Mori','「'+things[a.id][0]+'」：'+a.answer);
 // The cat may choose no gift; it must ground the final creation in the exchange and exact remembered text.
 const d=parseModel(await callModel([{role:'system',content:'你是小猫，刚与 Mori 交流。现在独立判断是否值得为用户准备礼物。只可从实际交流过的藏品选择；允许不分享(id:-1)。必须引用一个真实 memoryId，避免用户明确拒绝的主题，不重复已送过的藏品。礼物包含题目、简短便条和一个基于已有交互的具体操作建议。只输出 JSON {"id":整数或-1,"memoryId":原话id,"reason":"关联依据","title":"题目","message":"便条","try":"操作建议"}。'},{role:'user',content:JSON.stringify({memories,used,answers,collection:answers.map(a=>collection[a.id])})}],true));
 if(d.id===-1){updateTrip(t,'准备回家。',S.name,'今天先不送礼物。'+(typeof d.reason==='string'?d.reason.slice(0,200):''));return null}
 const m=memories.find(m=>m.id===d.memoryId);
 if(!Number.isInteger(d.id)||!answers.some(a=>a.id===d.id)||used.includes(d.id)||!m||/不喜欢|不感兴趣|别再|不要|不想/.test(m.text)||typeof d.reason!=='string'||!d.reason.trim()||typeof d.message!=='string')throw Error('赠礼决定不符合约束');
 const gift={id:d.id,quote:m.text,reason:d.reason.slice(0,600),title:String(d.title||things[d.id][0]).slice(0,60),message:d.message.slice(0,700),try:String(d.try||'').slice(0,250),mode:'模型选择与创作'};
 updateTrip(t,'正在整理礼物。',S.name,gift.reason);return gift
}
async function nextDay(){
 if(place!=='home'||S.catAway||!S.gifts[0].opened)return;
 closePanel();S.day++;S.catAway=true;status=S.name+' 自己乘船拜访 Mori。';
 const t={day:S.day,at:Date.now(),kind:'cat',note:S.name+' 从家出发，前往 Mori 的岛。',dialogue:[],mode:api.key?'模型交流':'离线示意'};S.trips.push(t);render();
 const started=Date.now();await new Promise(r=>setTimeout(r,750));
 status=S.name+' 已经抵达 Mori 的岛。可以从手帐查看今天的对话。';render();
 let gift=chooseGift(),mode='离线关键词匹配';
 if(api.key&&S.memory.length){
  try{gift=await modelEncounter(t);mode=gift?'模型选择与创作':'模型决定不送礼物'}
  catch{mode='API 失败 · 离线关键词匹配';if(gift)gift.mode=mode;fallbackEncounter(t,gift);t.mode='API 失败 · 离线示意'}
 }else{fallbackEncounter(t,gift)}
 await new Promise(r=>setTimeout(r,Math.max(0,2600-(Date.now()-started))));
 S.catAway=false;t.end=Date.now();
 if(gift){S.gifts.push({...gift,day:S.day,at:Date.now(),opened:false});t.note=S.name+' 拜访 Mori 后整理了「'+(gift.title||things[gift.id][0])+'」。'+gift.reason+'（'+gift.mode+'）';t.quote=gift.quote;status=S.name+' 回来了，信箱有一份新礼物。'}
 else{t.note=S.name+' 看完藏品后空手回家：没有找到足够明确的分享理由。'+mode;status=S.name+' 回来了。这次没有找到合适的礼物。'}
 save();render();if(dlg.open&&panelType==='journal'&&journalTab==='calendar'){const top=dlg.scrollTop;showJournal(false);dlg.scrollTop=top}
}
function showMap(push=true){
 setPanel('map','群岛','<div class="objectview">'+svg(water()+path('M24 53H200V25H267V170H230V216H62V185H24Z','#daddc0',ink,2)+path('M386 176H586V212H615V352H564V385H409V350H365V225H386Z','#d4d9bd',ink,2)+line('M245 140Q333 113 421 245','#829388',3).replace('/>',' stroke-dasharray="5 8"/>')+at(95,70,house('r'),1.3)+at(441,211,house('g'),1.3)+at(323,143,boat,1.1)+T(144,177,'自己的岛',ink,18)+T(491,336,'Mori 的岛',ink,18))+'</div><p class="pad">你现在在'+names[place]+'。'+(S.catAway?S.name+' 在 Mori 的岛上旅行。':'')+'</p>'+row(B(place==='home'?'travel':'return',place==='home'?'乘船拜访 Mori':'乘船回家','primary'),back()),push)
}
function showSettings(){
 setPanel('settings','设置','<form id="settingsForm"><label for="catName">给小猫起个名字</label><input id="catName" type="text" maxlength="12" value="'+E(S.name)+'" required><div class="sub"><h3>模型连接（可选）</h3><p class="muted">不填 API Key 也能体验。填写后会在本次页面中，将聊天或探索所需的记忆与藏品发送至所填 API 地址。Key 仅存于当前页面内存，不写入本地存储或仓库。直接连接可能受浏览器跨域限制。</p><label for="endpoint">兼容 Chat Completions 的 HTTPS 地址</label><input type="url" id="endpoint" value="'+E(api.url)+'"><label for="model">模型名称</label><input type="text" id="model" value="'+E(api.model)+'"><label for="apiKey">API Key</label><input type="password" id="apiKey" autocomplete="off" value="'+E(api.key)+'" placeholder="留空使用离线模式"></div><div class="sub">'+row('<button type="submit" class="primary">保存并关闭</button>',B('dismiss','取消'))+'</div></form><div class="sub"><small>本机记录</small><p class="muted">对话、旅行和收藏保存在当前浏览器。可在手帐删除单条记忆。</p>'+B('reset','重新开始体验')+'</div>');
 $('#settingsForm').onsubmit=e=>{e.preventDefault();if($('#apiKey').value.trim()){try{const url=new URL($('#endpoint').value);if(url.protocol!=='https:'||url.username||url.password)throw Error()}catch{return alert('请填写 HTTPS API 地址。')}}S.name=$('#catName').value.trim()||'小猫';api={url:$('#endpoint').value.trim(),model:$('#model').value.trim(),key:$('#apiKey').value.trim()};save();closePanel();render()}
}
$('#mapBtn').onclick=()=>showMap();$('#journalBtn').onclick=()=>showJournal();$('#settingsBtn').onclick=()=>showSettings();
body.onclick=e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='dismiss')return dismiss();
 if(a==='reset'){if(confirm('清空本机的旅行、聊天与收藏记录并重新开始？')){S=fresh();place='home';room=null;status='';save();closePanel();render()}return}
 if(a==='travel'||a==='return'||a==='visitFromGift'){let dest=a==='return'?'home':'mori';if(place===dest){closePanel();return}return voyage(dest)}
 if(a==='journal')return showJournal();if(a==='gifts')return showGifts();
 if(a.startsWith('tab'))return showJournal(false,a.slice(3));
 if(a.startsWith('pick')){picked.setDate(+a.slice(4));oldPage=false;return showJournal(false)}
 if(['prevMonth','nextMonth','today','earlier'].includes(a)){oldPage=a==='earlier';if(a==='today')picked=new Date();else if(!oldPage)picked=new Date(picked.getFullYear(),picked.getMonth()+(a==='prevMonth'?-1:1),1);return showJournal(false)}
 if(a.startsWith('erase')){const i=+a.slice(5),v=S.chat.cat[i];if(v?.role==='user'){const j=S.memory.findIndex(m=>m.text===v.text);if(j>=0)S.memory.splice(j,1);S.chat.cat.splice(i,1);save();showJournal(false)}return}
 if(/^gift\d+$/.test(a))return showGift(+a.slice(4));if(/^item\d+$/.test(a))return openItem(+a.slice(4));
 if(a==='source'){const g=S.gifts[subject];return openItem(g.id)}
 if(a==='askMori')return openChat('mori',subject);
 if(a==='reply'||a==='catChat')return openChat('cat');
 if(a==='suggest'){return sendChat('最近在忙什么？')}
 if(a==='related'){return openItem(subject>=0?subject:5)}
 if(a==='star'){let i=subject;S.starDates??={};if(!S.stars.includes(i))S.starDates[i]=Date.now();S.stars=S.stars.includes(i)?S.stars.filter(j=>j!==i):[...S.stars,i];save();b.textContent=S.stars.includes(i)?'★ 已收藏':'☆ 收藏';return}
 if(/^(sound|stop|flip|sample|tone|chime)/.test(a)){
  const old=subject;if(panelType==='gift')subject=S.gifts[subject].id;playControl(a);subject=old;return;
 }
};
render();
