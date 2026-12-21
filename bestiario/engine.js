// A generated work owns an OffscreenCanvas in a disposable worker.
function run(score,audit){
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
 const verify=`
 function testInputs(){
 const read=()=>x.getImageData(0,0,800,520).data
 const diff=(a,b)=>{let n=0;for(let j=0;j<a.length;j+=4)if(Math.abs(a[j]-b[j])+Math.abs(a[j+1]-b[j+1])+Math.abs(a[j+2]-b[j+2])>55)n++;return (100*n/416000).toFixed(2)}
 for(let i=0;i<5;i++)frame()
 const before=read()
 for(let j=0;j<18;j++){P={kind:j?'move':'down',x:185+24*j,y:220+80*Math.sin(j/4),down:true};input(P.kind);frame()}
 const active=read()
 P={...P,kind:'up',down:false};input('up')
 for(let i=0;i<48;i++)frame()
 const after=read()
 postMessage({check:[diff(before,active),diff(before,after),diff(active,after)]})
 }
 `
 const url=blob(api+'\n;{\n'+score+'\n;'+(audit?verify:'')+`
 function frame(){x.save();draw();x.restore();t++}
 onmessage=e=>{
 if(e.data==='ping'){postMessage('alive');return}
 if(e.data.canvas){
 x=e.data.canvas.getContext('2d');init()
 ${audit?'testInputs();return;':''}
 frame();postMessage('ok');setInterval(frame,33)
 }else{P=e.data;input(P.kind)}
 }
 }
 `)
 let w=new Worker(url),waiting=0,ready=false
 function stop(reason){w.terminate();msg.textContent=reason;clearInterval(check);parent.postMessage('failed','*')}
 document.addEventListener('visibilitychange',()=>{waiting=0})
 let check=setInterval(()=>{
 if(document.hidden){waiting=0;return}
 if(!waiting){waiting=Date.now();w.postMessage('ping')}
 else if(Date.now()-waiting>10000)stop('作品暂停，请点重玩')
 },1500)
 w.onerror=()=>stop('作品运行出错，请重试')
 w.onmessage=e=>{
 if(e.data==='alive'){waiting=0;return}
 if(audit&&Array.isArray(e.data?.check)){msg.textContent='与初始画面对比　拖动 '+e.data.check[0]+'%　松手后 '+e.data.check[1]+'%　两者差异 '+e.data.check[2]+'%';return}
 if(e.data==='ok'&&!ready){ready=true;parent.postMessage('painted','*')}
 }
 const canvas=c.transferControlToOffscreen();w.postMessage({canvas},[canvas])
 let down=false
 for(let kind of ['down','move','up','cancel'])c.addEventListener('pointer'+kind,e=>{
 if(kind==='down'){c.setPointerCapture(e.pointerId);down=true}else if(kind!=='move')down=false
 let r=c.getBoundingClientRect();w.postMessage({kind:kind==='cancel'?'up':kind,x:(e.clientX-r.left)*800/r.width,y:(e.clientY-r.top)*520/r.height,down})})
}
function html(g,audit=false){
 return '<!doctype html><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\';script-src \'unsafe-inline\';style-src \'unsafe-inline\';worker-src blob:;connect-src \'none\';base-uri \'none\';form-action \'none\'"><title>'+escapeText(g.title)+'</title><style>*{margin:0}body{background:#111820;display:grid;place-items:center;height:100dvh;overflow:hidden}canvas{width:min(100vw,153.846vh);touch-action:none;cursor:crosshair}output{position:absolute;top:5%;color:white;background:#202520;padding:3px;pointer-events:none}output:empty{display:none}</style><canvas width=800 height=520></canvas><output></output><script>('+run.toString()+')('+JSON.stringify(g.code).replaceAll('<','\\u003c')+','+Boolean(audit)+')</scr'+'ipt>'
}
function escapeText(v){return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
