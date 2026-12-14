// Real HTTP/disk smoke. Node 20.6+; uses temporary state; no real model/network.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {setTimeout as sleep} from 'node:timers/promises';
const dir=await mkdtemp(join(tmpdir(),'whatif-v04-')),file=join(dir,'state.json'),port=Number(process.env.WHATIF_TEST_PORT||44317),base='http://127.0.0.1:'+port;
let child=null;
async function boot(){child=spawn(process.execPath,[fileURLToPath(new URL('server.mjs',import.meta.url))],{env:{...process.env,WHATIF_PORT:String(port),WHATIF_STATE:file,WHATIF_NETWORK:'0',WHATIF_OLLAMA_MODEL:'',WHATIF_STEP_MS:'100'},stdio:'inherit'});for(let i=0;i<80;i++){if(child.exitCode!==null)throw Error('server exited');try{const s=await fetch(base+'/api/state');if(s.ok)return await s.json()}catch{}await sleep(100)}throw Error('server not ready')}
async function stop(){if(child&&child.exitCode===null){const exited=new Promise(r=>child.once('exit',r));child.kill();await exited}}
async function call(action,p){const r=await fetch(base+'/api/'+action,p===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json','Origin':base,'X-WhatIf':'local'},body:JSON.stringify(p)});const x=await r.json();assert.ok(r.ok,JSON.stringify(x));return x}
try{let s=await boot();assert.equal(s.mode,'fixture');assert.equal(s.cap.live,false);assert.match(await(await fetch(base)).text(),/actualRoutes/);
let denied=await fetch(base+'/api/reset',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});assert.equal(denied.status,403);
await call('talk',{text:'想探索不同职业'});for(const topic of ['future1','life','ridge']){await call('start',{mode:'point',topic});assert.notEqual((await call('state')).phase,'home');for(let i=0;i<80;i++){await sleep(100);s=await call('state');if(s.phase==='home')break}assert.equal(s.phase,'home')}
assert.equal(s.cards.length,3);const c=s.cards[0];await call('vote',{id:c.id,action:'keep',reason:'具体职业日常'});await call('outcome',{id:c.id,text:'对比两种职业'});await call('follow',{id:c.id});await call('start',{mode:'random'});const raw=JSON.parse(await readFile(file,'utf8'));assert.equal(raw.journey.snapshot.outcomes[0].text,'对比两种职业');assert.equal(raw.journey.snapshot.previous[0].reason,'具体职业日常');await call('cancel',{});await stop();s=await boot();assert.equal(s.cards.length,3);assert.equal(s.messages.length,1);assert.equal(s.outcomes.length,1);assert.equal(s.cards[0].vote,'keep');await call('reset',{});assert.equal((await call('state')).cards.length,0);console.log('Actual HTTP, disk persistence, restart, feedback, cancellation and reset smoke passed.')
}finally{await stop();await rm(dir,{recursive:true,force:true})}
