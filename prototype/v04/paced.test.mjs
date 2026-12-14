import {TOPICS,CORPUS,makeEngine} from './engine.mjs';import {createService as S} from './service.mjs';const E=makeEngine(TOPICS,CORPUS);const run=async()=>{
let clock=0,saved;const checks=[],check=(n,v)=>{if(!v)throw Error(n);checks.push(n)},makeAbort=()=>{const signal={aborted:false};return {signal,abort:()=>signal.aborted=true}};
const opts={autonomous:true,stepDelay:1000,now:()=>clock,cap:{live:false,model:false},makeAbort,save:async s=>saved=JSON.stringify(s)};
let service=S(E,E.initial(),opts);
await service.dispatch("talk",{text:"我想学声音艺术"});check("no fabricated response",service.view().messages.length===1);
await service.dispatch("start",{mode:"point",topic:"sound"});await service.dispatch("tick");check("departure not instant",service.view().phase==="planning"&&service.view().cards.length===0);
async function tick(){clock+=1000;await service.dispatch("tick")}
await tick();await tick();check("visit recorded before return",service.view().phase==="observing"&&service.view().projection.sound.visits===1&&!service.view().cards.length);
await service.dispatch("pause");clock+=5000;await service.dispatch("tick");check("pause blocks future steps",service.view().phase==="observing");
await service.dispatch("resume");service=S(E,E.restore(saved),opts);check("saved journey survives service reconstruction",service.view().phase==="observing");
await tick();await tick();await tick();check("two stops, no premature mail",service.view().phase==="returning"&&service.view().journey.route.length===2&&!service.view().cards.length);
await tick();check("return releases mail",service.view().phase==="home"&&service.view().cards.length===1&&service.view().routes[0].route.length===2);
const card=service.view().cards[0];await service.dispatch("vote",{id:card.id,action:"keep"});await service.dispatch("annotate",{id:card.id,reason:"更想做作品"});check("post-swipe reason",service.view().cards[0].reason==="更想做作品");
await service.dispatch("start",{mode:"point",topic:"life"});await tick();await tick();await service.dispatch("cancel");check("cancel retains completed visit without card",service.view().projection.life.visits>=1&&service.view().cards.length===1);
let calls=[],queries=[];const lOpts={...opts,cap:{live:true,model:true},modelName:"stub",model:async(stage,data)=>{calls.push(stage);if(stage==="talk")return {value:{reply:data.dialogue.length?"再看看声音。":"你想探索哪种声音？"}};return {usage:10,value:stage==="plan"?{topic:"future1",queryIndex:2,nextTopic:"home"}:{empty:true}}},search:async q=>{queries.push(q);return []}};
const live=S(E,E.initial(),lOpts);await live.dispatch("config",{mode:"fixture",arm:"loop",allowContext:true,chatEnabled:true});await live.dispatch("talk",{text:"声音"});await live.dispatch("talk",{text:"继续"});check("model-only multi-turn chat",live.view().messages[3].text==="再看看声音。");
await live.dispatch("config",{mode:"live",arm:"loop",allowContext:true,chatEnabled:true});await live.dispatch("start",{mode:"point",topic:"future1"});for(let i=0;i<6;i++){clock+=1000;await live.dispatch("tick")}check("live stub empty search still records visits and no mail",live.view().cards.length===0&&live.view().projection.future1.liveVisits===1&&live.view().projection.home.liveVisits===1&&queries.length===2&&queries[0]==="Technical artist");
return checks;
};console.log(await run());
