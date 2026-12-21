const assert=require('assert'),fs=require('fs'),els={},store={};
const make=()=>({style:{},innerHTML:'',value:'',textContent:'',hidden:false,open:false,addEventListener(){},showModal(){this.open=true},close(){this.open=false},focus(){},querySelector(){return make()}});
const document={querySelector:s=>els[s]??=make(),activeElement:make()},location={pathname:'/island.html',search:''},localStorage={getItem:k=>store[k],setItem:(k,v)=>store[k]=v},matchMedia=()=>({matches:true});
eval(fs.readFileSync('world-data.js','utf8')+'\n'+fs.readFileSync('world.js','utf8')+`
assert(buildMap().includes("自己")===false);assert(buildMap().includes("信箱"));place='mori';assert(buildMap().includes('Mori'));for(let r=0;r<4;r++){room=r;let art=roomArt();for(let i=r*5;i<r*5+5;i++){assert(art.includes('data-place="i'+i+'"'));assert(artifactArt(i).includes('<svg'));assert(control(i));}}
S.memory=[{text:'我喜欢建筑空间和回声，也喜欢观察城市的尺度',id:1}];assert.equal(chooseGift().id,18);S.memory=[{text:'我喜欢鸟、摄影和野外观察',id:2}];assert.equal(chooseGift().id,13);S.memory=[{text:'我不喜欢音乐，也不喜欢自然',id:3}];assert.equal(chooseGift(),null);
place='home';room=null;S.gifts[0].opened=true;S.memory=[{text:'我喜欢鸟、摄影和野外观察',id:2}];nextDay().then(()=>{assert.equal(S.gifts[1].id,13);assert(!S.catAway);assert(S.trips.length===1);assert(S.trips[0].dialogue.length===3);console.log('PASS: map/room markup, 20 artworks, decision alternatives, no-gift, async return state')});
`)
