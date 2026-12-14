import http from 'node:http';
import {readFile,mkdir,writeFile,rename} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
import {makeLive,GROUPS} from './live.mjs';
import {makeDesk} from './editorial/desk.mjs';
import {makeDeepSeek} from './deepseek.mjs';
const port=Number(process.env.WHATIF_PORT||4319),host='127.0.0.1';
const requested=process.env.WHATIF_LIVE==='1',brave=process.env.WHATIF_BRAVE_KEY||'',apiKey=process.env.DEEPSEEK_API_KEY||process.env.WHATIF_API_KEY||'',apiModel=process.env.WHATIF_MODEL||'deepseek-flash',localModel=process.env.WHATIF_OLLAMA_MODEL||'';
const endpoint=process.env.WHATIF_API_BASE||'https://api.deepseek.com/v1';
const nativeDeepSeek=!!apiKey&&/^https:\/\/api\.deepseek\.com(?:\/v1)?\/?$/.test(endpoint);
const DS=nativeDeepSeek?makeDeepSeek({key:apiKey,model:apiModel,fetcher:fetch,signal:ms=>AbortSignal.timeout(ms)}):null;
const cloud=!!apiKey&&!!apiModel;
if(requested&&!cloud&&(!localModel||localModel.toLowerCase().includes('cloud')))throw Error('Set WHATIF_API_KEY and WHATIF_MODEL, or WHATIF_OLLAMA_MODEL for local inference.');
if(cloud&&new URL(endpoint).protocol!=='https:')throw Error('API base must use HTTPS.');
const enabled=requested,allowNotes=!cloud||process.env.WHATIF_SEND_NOTES==='1';
const source=brave?'web':DS?'deepseek':'artic';
const html=await readFile(new URL('index.html',import.meta.url)),L=makeLive(GROUPS),D=makeDesk(),file=resolve(process.env.WHATIF_DESK_FILE||'.local/editorial-desk.json');
let desk=D.init();try{desk=D.restore(JSON.parse(await readFile(file,'utf8')))}catch(e){if(e.code!=='ENOENT')throw e}
const curation=(await readFile(new URL('SKILL.md',import.meta.url),'utf8'))+'\n'+(await readFile(new URL('editorial/CALIBRATION.md',import.meta.url),'utf8'));
let busy=false,used=0;const cap=20;
const clean=s=>String(s||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
async function persist(next){await mkdir(dirname(file),{recursive:true,mode:0o700});await writeFile(file+'.tmp',JSON.stringify(next,null,2),{mode:0o600});await rename(file+'.tmp',file)}
function send(res,n,x){res.writeHead(n,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(x))}
async function search(q){
 if(brave){const u=new URL('https://api.search.brave.com/res/v1/web/search');u.searchParams.set('q',q);u.searchParams.set('count','12');const r=await fetch(u,{headers:{Accept:'application/json','X-Subscription-Token':brave},signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('search HTTP '+r.status);return (await r.json()).web?.results||[]}
 if(DS)return DS.search(q);
 // Keyless, narrow collection adapter. Real source records, not general web search.
 const terms=/sound|sensory/i.test(q)?'musical instrument':/everyday|daily|ritual/i.test(q)?'interior daily life':/archive|marginalia|objects/i.test(q)?'manuscript album':/nature|pattern|scale/i.test(q)?'nature botanical pattern':/participa|observation|science/i.test(q)?'photograph street': 'design print pattern';
 const u=new URL('https://api.artic.edu/api/v1/artworks/search');u.searchParams.set('q',terms);u.searchParams.set('limit','18');u.searchParams.set('fields','id,title,artist_display,date_display,description,short_description,image_id,is_public_domain,artwork_type_title');
 const r=await fetch(u,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('archive HTTP '+r.status);const a=await r.json();return (a.data||[]).filter(x=>x.id&&x.title&&(x.description||x.short_description)).map(x=>({title:x.title,description:clean([x.artist_display,x.date_display,x.short_description||x.description].filter(Boolean).join(' · ')).slice(0,700),url:'https://www.artic.edu/artworks/'+x.id,thumbnail:x.is_public_domain&&x.image_id?{original:'https://www.artic.edu/iiif/2/'+x.image_id+'/full/843,/0/default.jpg',rights:'public-domain',credit:'Art Institute of Chicago / '+clean(x.artist_display)}:null}))
}
async function modelJSON(data,prompt){if(DS)return DS.json(data,prompt);const messages=[{role:'system',content:prompt},{role:'user',content:JSON.stringify(data)}];let r;if(cloud){r=await fetch(endpoint.replace(/\/$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+apiKey},signal:AbortSignal.timeout(90000),body:JSON.stringify({model:apiModel,messages,temperature:.4,max_tokens:850,response_format:{type:'json_object'}})})}else{r=await fetch('http://127.0.0.1:11434/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(90000),body:JSON.stringify({model:localModel,stream:false,format:'json',options:{num_predict:850,temperature:.4},messages})})}if(!r.ok)throw Error('model HTTP '+r.status);const j=await r.json();return JSON.parse(cloud?j.choices?.[0]?.message?.content||'{}':j.message?.content||'{}')}
const select=data=>modelJSON(data,curation);
const plan=data=>modelJSON(data,'你是小猫主编。根据当前研究问题、既有作品与观察、人的反馈，选择一个给定公开查询。形成或延续具体问题；只有有理由才换主题。不要暴露私人文字，不生成新的公开搜索词。用 JSON 返回 {id:整数,question:简短问题,change:是否另开主题}。');
async function body(req){let n=0,parts=[];for await(const x of req){n+=x.length;if(n>256000)throw Error('request too large');parts.push(x)}return JSON.parse(Buffer.concat(parts).toString('utf8'))}
http.createServer(async(req,res)=>{try{
 const hosts=[host+':'+port,'localhost:'+port];if(!hosts.includes(req.headers.host)||req.headers.origin&&!hosts.map(h=>'http://'+h).includes(req.headers.origin))return send(res,403,{error:'localhost only'});
 if(req.method==='GET'&&req.url==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer'});return res.end(html)}
 if(req.method==='GET'&&req.url==='/api/mode')return send(res,200,{mode:enabled?'live':'editorial',notes:allowNotes,source,model:cloud?apiModel:localModel});
 if(req.method==='GET'&&req.url==='/api/editorial')return send(res,200,{...D.context(desk),round:desk.round});
 if(req.method!=='POST'||req.url!=='/api/discover')return send(res,404,{error:'not found'});
 if(!enabled||!req.headers.origin||req.headers['x-whatif']!=='local'||!String(req.headers['content-type']||'').startsWith('application/json'))return send(res,403,{error:'disabled'});
 if(busy||used>=cap)return send(res,429,{error:'limit'});const p=await body(req);if(busy||used>=cap)return send(res,429,{error:'limit'});busy=true;used++;
 try{if(!allowNotes)p.reflections=[];p.seen=[...(Array.isArray(p.seen)?p.seen:[]),...desk.published.map(x=>({url:x.url,id:x.id}))];const card=await L.discover(p,{search,plan,model:select,editorial:D.context(desk),read:DS&&!brave?DS.read:null,requireRead:!!DS&&!brave,record:async trace=>{const next=JSON.parse(JSON.stringify(desk));D.record(next,trace);await persist(next);desk=next}});return send(res,200,{card,editorial:D.context(desk),usage:DS?.metrics()||null})}finally{busy=false}
 }catch(e){console.error('discovery:',e.message);send(res,502,{error:'discovery unavailable'})}}).listen(port,host,()=>console.log('What If Discovery: http://'+host+':'+port+' | '+(enabled?'live / '+source:'editorial')));
