const gallery=[]
function work(title,hint,idea,body){gallery.push({title,hint,idea,code:body.toString().split('{').slice(1).join('{').slice(0,-1),preset:true})}
work('潮眼','按住水面，再松手。','两个波源趋向同频。松手后，余波会继续相遇。',function(){
let waves=[],phase=0
function init(){for(let i=0;i<12;i++)waves.push([i%2?302:498,260,i*29])}
function input(k){if(k==='down')waves.push([P.x,P.y,1])}
function draw(){
 bg('#062632');phase=P.down?Math.min(1,phase+.035):phase*.96
 if(t%12===0)waves.push([P.down?P.x:302, P.down?P.y:255,0])
 if(t%Math.round(18-6*phase)===0)waves.push([498,260,0])
 for(let a of waves)a[2]+=2;waves=waves.filter(a=>a[2]<415)
 for(let j=0;j<520;j+=5){let prev=0;for(let i=0;i<=800;i+=5){let z=0
 for(let [a,b,r] of waves){let d=Math.sqrt((i-a)**2+(j-b)**2)-r;if(Math.abs(d)<19)z+=Math.cos(d/7)*(1-Math.abs(d)/19)*(1-r/430)}
 line(i-5,j-prev*11,i,j-z*11,z>.68?'#ffcd7b':z>.16?'#adf2e0':'#1c5261',.9+Math.abs(z));prev=z}}
 dot(498,260,4,'#ffd082');dot(P.down?P.x:302,P.down?P.y:255,4,'#eafff1')
}})
work('林隙','在林间移动手指，拨开鸟群。','一只鸟改变方向，相邻的鸟也会转弯。',function(){
let birds=[],trees=[]
function init(){for(let i=0;i<260;i++)birds.push([R()*800,R()*460,1+R(),R()-.5]);for(let i=0;i<130;i++)trees.push([R()*820,R()*190+40,R()*80])}
function input(){}
function draw(){bg('#edcf91');dot(543,174,84,'#e85c38')
 for(let [a,b,r] of trees){line(a,520,a,500-b,'#42564a',3);dot(a,530-b,r,'#48695435');dot(a,550-b/2,r*.85,'#14352f88')}
 for(let a of birds){let u=a[0]-P.x,v=a[1]-P.y,d=Math.hypot(u,v)+1
 for(let b of birds){let dx=b[0]-a[0],dy=b[1]-a[1],h=dx*dx+dy*dy;if(h<1700&&h>0){let f=h<90?-.018:.00035;a[2]+=dx*f+(b[2]-a[2])*.008;a[3]+=dy*f+(b[3]-a[3])*.008}}
 if(d<125){a[2]+=u/d*.45;a[3]+=v/d*.45}
 a[2]+=.012;a[3]+=(207-a[1])*.00035;let speed=Math.max(1,Math.hypot(a[2],a[3])/2.8);a[2]/=speed;a[3]/=speed;a[0]=(a[0]+a[2]+800)%800;a[1]+=a[3]
 let wing=Math.sin(t*.45+a[0]) *4;for(let s of [-1,1])line(a[0],a[1],a[0]-a[2]*2+s*wing,a[1]-a[3]*2+s*4,'#172e2b',1.6)}
 ring(P.x,P.y,28,'#fffce999')
}})
work('纸下的海','按住拖动，刮开纸层。','擦掉表面，空白的形状由手的轨迹决定。',function(){
let old
function init(){bg('#132538');for(let i=0;i<19000;i++)dot(R()*800,R()*520,R()*1.1,'#e8d8b72a');for(let i=0;i<160;i++){let y=i*4;for(let j=0;j<800;j+=3){let a=y+34*Math.sin(j*.012+y*.017);line(j,a,j+3,a+Math.cos(j*.012+y*.017),'#abc9bd55',.7)}}scratch(400,260)}
function scratch(a,b){for(let i=0;i<850;i++){let u=a+R()*68-34,v=b+R()*68-34;if(Math.hypot(a-u,b-v)>32)continue;let z=Math.sin(u*.028+Math.sin(v*.04)*2+Math.sin(u*.01+v*.022)*3);dot(u,v,1+R()*2,z>.86?'#c5653e':z>.5?'#d89b53':z>-.2?'#e6d8b8':'#faf2d9')}}
function input(k){if(P.down){if(old){let n=Math.min(50,Math.ceil(Math.hypot(old.x-P.x,old.y-P.y)/12));for(let j=0;j<n;j++)scratch(P.x+(old.x-P.x)*j/n,P.y+(old.y-P.y)*j/n)}scratch(P.x,P.y);old=P}else old=null}
function draw(){}
})
