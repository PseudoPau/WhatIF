const fs=require('fs'),vm=require('vm'),{createCanvas}=require('@napi-rs/canvas'),{performance}=require('perf_hooks')
let context={};vm.runInNewContext(fs.readFileSync('works.js','utf8')+';this.items=gallery',context)
const api=fs.readFileSync('engine.js','utf8').split('String.raw`')[1].split('`')[0]
function run(score,on){
const c=createCanvas(800,520),box={OffscreenCanvas:class{constructor(w,h){return createCanvas(w,h)}},Math,ctx:c.getContext('2d'),on}
vm.runInNewContext(api+score+`
x=ctx;init()
for(t=0;t<49;t++){
 if(on&&t>=4&&t<=28){P={x:205+13*t,y:180+4*t,down:t<28};input(t===4?'down':t===28?'up':'move')}
 x.save();draw();x.restore()
}
`,box,{timeout:40000});return c
}
for(let [i,g] of context.items.entries()){
let start=performance.now(),a=run(g.code,false),b=run(g.code,true),cost=performance.now()-start
const pix=c=>c.getContext('2d').getImageData(0,0,800,520).data,A=pix(a),B=pix(b);let n=0
for(let j=0;j<A.length;j+=4)if(Math.abs(A[j]-B[j])+Math.abs(A[j+1]-B[j+1])+Math.abs(A[j+2]-B[j+2])>24)n++
console.log(i,g.title,Math.round(cost), (100*n/416000).toFixed(2))
fs.writeFileSync('/tmp/check'+i+'.png',b.toBuffer('image/png'))
}
