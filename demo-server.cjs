// node demo-server.cjs, then open http://127.0.0.1:8787/room.html?api=local
const http=require('node:http'), fs=require('node:fs'), api=require('./trip-api.js')
const files=['room.html','trip-api.js','experience/light.html','experience/snow-room.html','experience/tandem-room.html']
async function generate(q){return api.mock(q)}
const server=http.createServer(async(req,res)=>{
  const path=req.url.split('?')[0].slice(1)
  function end(status,body='',type='text/plain'){res.writeHead(status,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store'});res.end(body)}
  try{
    if(req.method==='GET'&&files.includes(path))return end(200,fs.readFileSync(__dirname+'/'+path),path.endsWith('.js')?'text/javascript':'text/html')
    if(req.method!=='POST'||path!=='api/journey')return end(404)
    if(req.headers['content-type']!=='application/json')return end(415)
    let body='';req.setEncoding('utf8')
    for await(const chunk of req){body+=chunk;if(body.length>8192)return end(413)}
    const q=JSON.parse(body)
    if(!Array.isArray(q.available)||!q.available.length||!q.available.every(x=>['snow','pond','garden','veil','shade','leaf'].includes(x))||!Array.isArray(q.notes)||q.notes.length>4||!q.notes.every(x=>typeof x==='string'&&x.length<=200)||typeof q.id!=='string')return end(400)
    end(200,JSON.stringify(await generate(q)),'application/json')
  }catch{end(400)}
})
if(require.main===module)server.listen(8787,'127.0.0.1')
module.exports=server
