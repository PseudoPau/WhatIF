// A generated work owns an OffscreenCanvas in a disposable worker.
function run(score){
 const c=document.querySelector('canvas'),msg=document.querySelector('output')
 const blob=code=>URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
 const api=String.raw`
 let x,t=0,P={x:400,y:260,down:false},seed=1234
 const R=()=>((seed=seed*16807%2147483647)/2147483647),tau=Math.PI*2,
 bg=k=>{x.fillStyle=k;x.fillRect(0,0,800,520)},
 dot=(a,b,r,k)=>{x.fillStyle=k;x.beginPath();x.arc(a,b,Math.abs(r),0,tau);x.fill()},
 line=(a,b,u,v,k,w=1)=>{x.strokeStyle=k;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(u,v);x.stroke()},
 ring=(a,b,r,k,w=1)=>{x.strokeStyle=k;x.lineWidth=w;x.beginPath();x.arc(a,b,Math.abs(r),0,tau);x.stroke()}
 `
 const url=blob(api+'\n'+score+'\n'+`
 onmessage=e=>{if(e.data.canvas){x=e.data.canvas.getContext('2d');init();setInterval(()=>{x.save();draw();x.restore();t++;if(t%12===1)postMessage('ok')},33)}
 else{P=e.data;input(P.kind)}}
 `)
 let w=new Worker(url),last=Date.now(),ready=false
 function stop(){w.terminate();msg.textContent='作品未响应，请关闭后重试';clearInterval(check)}
  document.addEventListener("visibilitychange",()=>{last=Date.now()});let check=setInterval(()=>{if(!document.hidden&&Date.now()-last>4000)stop()},900)
 w.onerror=stop;w.onmessage=e=>{if(e.data==='ok'){last=Date.now();if(!ready){ready=true;parent.postMessage('painted','*')}}}
 const canvas=c.transferControlToOffscreen();w.postMessage({canvas},[canvas])
 let down=false
 for(let kind of ['down','move','up','cancel'])c.addEventListener('pointer'+kind,e=>{
 if(kind==='down'){c.setPointerCapture(e.pointerId);down=true}else if(kind!=='move')down=false
 let r=c.getBoundingClientRect();w.postMessage({kind:kind==='cancel'?'up':kind,x:(e.clientX-r.left)*800/r.width,y:(e.clientY-r.top)*520/r.height,down})})
}
function html(g){
 return '<!doctype html><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\';script-src \'unsafe-inline\';style-src \'unsafe-inline\';worker-src blob:;connect-src \'none\';base-uri \'none\';form-action \'none\'"><title>'+escapeText(g.title)+'</title><style>*{margin:0}body{background:#111820;display:grid;place-items:center;height:100dvh;overflow:hidden}canvas{width:min(100vw,153.846vh);touch-action:none;cursor:crosshair}output{position:absolute;top:5%;color:white}</style><canvas width=800 height=520></canvas><output></output><script>('+run.toString()+')('+JSON.stringify(g.code).replaceAll('<','\\u003c')+')</scr'+'ipt>'
}
function escapeText(v){return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
