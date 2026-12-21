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
 for(let j=0;j<520;j+=6){let prev=0;for(let i=0;i<=800;i+=8){let z=0
 for(let [a,b,r] of waves){let q=(i-a)**2+(j-b)**2;if(q>(r+19)**2||q<r*r-38*r)continue;let d=Math.sqrt(q)-r;if(Math.abs(d)<19)z+=Math.cos(d/7)*(1-Math.abs(d)/19)*(1-r/430)}
 line(i-8,j-prev*11,i,j-z*11,z>.68?'#ffcd7b':z>.16?'#adf2e0':'#1c5261',.9+Math.abs(z));prev=z}}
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
work('冬印','在空处落印，试着把两枚印章叠在一起。','每枚印章由一片枝叶和它的镜像旋转六次组成。',function(){
function stamp(a,b,r,color){
 x.save();x.translate(a,b);x.rotate(R());x.strokeStyle=color
 let n=4+Math.floor(R()*6),l=.17+R()*.26
 for(let j=0;j<6;j++){x.rotate(tau/6);line(0,0,r,0,color,r*.024)
 for(let m=1;m<n;m++)for(let s of [-1,1]){
 let u=r*m/n,h=r*(1-m/n)*l
 line(u,0,u+h,s*h,color,1.6);dot(u+h,s*h,r*.012,color)
 if(m%2)line(u+h*.5,s*h*.5,u+h,s*h*.5,color,1)
 }}
 x.restore()}
function init(){bg('#f1e6cc');for(let j=0;j<17000;j++)dot(R()*800,R()*520,R(),'#7850371d')
 stamp(310,238,203,'#123d56');stamp(539,278,113,'#c84e32cb')}
function input(k){if(k==='down')stamp(P.x,P.y,35+R()*103,R()<.48?'#b43b2cca':'#173952cf')}
function draw(){}
})
work('错经','拖动织物，寻找两层线之间的大波纹。','细密的两层经线发生相对位移，交叠的地方出现更宽的明暗带。',function(){
let a=355,b=266
function init(){}
function input(){if(P.down){a=P.x;b=P.y}}
function draw(){
 bg('#f2dfb2');for(let y=0;y<520;y+=6)line(0,y,800,y,'#83533355',1)
 for(let j=-120;j<920;j+=6){
 line(j,0,j,520,'#232b40',2.7)
 x.beginPath();for(let y=0;y<=520;y+=5){let dx=j-a,dy=y-b,h=55*Math.exp(-(dx*dx+dy*dy)/59000)
 x.lineTo(j+h+dy*.025,y)}x.strokeStyle='#ac3214ce';x.lineWidth=2.6;x.stroke()}
 ring(a,b,14,'#fff3d9',2)}
})
work('河口','点下种子，看河道向海分流。','每条新水道继承上游的方向，再向两侧生出支流。',function(){
let branches=[]
function start(a,b){branches.push([a,b,0,9,0])}
function init(){bg('#122f30');for(let i=0;i<13000;i++)dot(R()*800,R()*520,R()*2,'#bac89614');start(408,0)}
function input(k){if(k==='down'){dot(P.x,P.y,7,'#ffd99a');start(P.x,P.y)}}
function draw(){for(let j=0;j<4;j++){
 let next=[]
 for(let [a,b,v,w,n] of branches){if(b>530||a<0||a>800||w<.27)continue
 v=v*.987+(R()-.5)*.35
 line(a,b,a+v,b+1,'#89cacb',w);dot(a+v+R()*w,b,w*.22,'#fbe3a264')
 if(n>10&&R()<.055){for(let s of [-1,1])next.push([a+v,b+1,v+s*R()*1.65,w*.69,0])}
 else next.push([a+v,b+1,v,w*.999,n+1])}branches=next.slice(-1600)}}
})
work('夜班','横扫天际线，让楼群依次亮起来。','窗户随扫过的时间差轮流闪动。',function(){
let homes=[]
function init(){for(let j=0;j<40;j++)homes.push([j*21,110+R()*290,-500])}
function input(){for(let h of homes)if(Math.abs(h[0]-P.x)<44)h[2]=t}
function draw(){bg('#372642');dot(566,120,72,'#ff7656')
 for(let [a,b,start] of homes){
 x.fillStyle='#141a31';x.fillRect(a,b,22,520-b);line(a,b,a,b-33,'#1b1a35',2)
 let d=t-start;for(let v=b+9;v<520;v+=10)for(let j=0;j<3;j++){
 let z=Math.sin(v*.025+j+a+t*.045);x.fillStyle=d<115&&Math.sin(d*.18-v*.017)>-.42?'#ffce5c':z>.75?'#856290':'#313359';x.fillRect(a+2+j*6,v,4,6)}}
 line(P.x,0,P.x,520,'#f7aa8055',2)}
})
work('引力井','按住拉开，松开发射。试着绕过暗星。','速度和方向决定一条光迹会绕行、坠落还是飞出环带。',function(){
let a=null,paths=[[400,113,3,0]]
function init(){bg('#111126');x.save();x.translate(400,260);x.rotate(-.35);x.scale(1,.53);for(let i=0;i<7200;i++){let r=130+R()*191,u=R()*tau;if(r>212&&r<239)continue;dot(r*Math.cos(u),r*Math.sin(u),R()*1.6,'#ebc4ff66')}x.restore();dot(400,260,64,'#030514');ring(400,260,67,'#ffc680',3)}
function input(k){if(k==='down')a=[P.x,P.y];if(k==='up'&&a){paths.push([...a,(a[0]-P.x)*.011,(a[1]-P.y)*.011]);a=null}}
function draw(){if(a){line(...a,P.x,P.y,'#bba5ec55');ring(...a,Math.min(55,Math.hypot(P.x-a[0],P.y-a[1])*.16),'#ffd88a')}
 for(let p of paths){for(let j=0;j<3;j++){
 let u=400-p[0],v=260-p[1],d=Math.hypot(u,v);if(d<66||d>1100){p[4]=1;break}
 p[2]+=u*1400/d**3;p[3]+=v*1400/d**3;line(p[0],p[1],p[0]+=p[2],p[1]+=p[3],'#faba81',3);dot(p[0],p[1],1,'#fff6d0')}}
 paths=paths.filter(p=>!p[4]).slice(-40)}
})
work('霜径','按住划过，沿途结晶。','手指移动的速度决定每颗晶体可以生长多久。',function(){
let buds=[],last
function init(){bg('#142f4b');for(let i=0;i<3000;i++)dot(R()*800,R()*520,R()*1.6,'#c3dcf23a');buds.push([400,260,1,140])}
function input(k){if(P.down){let d=last?Math.hypot(P.x-last.x,P.y-last.y):0;if(!last||d>8){buds.push([P.x,P.y,1,Math.max(13,72-d)]);last=P}}else last=null}
function draw(){for(let p of buds){
 let [a,b,r]=p;x.save();x.translate(a,b);x.rotate(a)
 for(let j=0;j<6;j++){x.rotate(tau/6);line(r-1,0,r,0,'#efffff',1.5);if(r%6===0)for(let s of [-1,1])line(r,0,r*.68,s*r*.32,'#95e4edbb')}
 x.restore();p[2]++}buds=buds.filter(p=>p[2]<p[3]).slice(-130)}
})
work('掩星','按住划开环带，松手看切口绕行。','两组略微偏心的轨道在切口中交叠。越靠近中心，切口漂移得越快。',function(){
let scars=[[220,-.5,.46]]
function init(){}
function input(){if(P.down){scars.push([Math.hypot(P.x-400,P.y-260),Math.atan2(P.y-260,P.x-400),.21]);scars=scars.slice(-70)}}
function draw(){bg('#32192e');for(let r=55;r<510;r+=5)ring(400,260,r,'#eb8554',2)
for(let p of scars){p[1]+=2.5/(p[0]+55);let a=400+p[0]*Math.cos(p[1]),b=260+p[0]*Math.sin(p[1]);x.save();x.beginPath();x.arc(a,b,32+p[2]*48,0,tau);x.clip();for(let r=Math.max(1,Math.floor((p[0]-145)/5))*5;r<p[0]+145;r+=5)ring(462,255,r,'#301735',3);x.restore()}
dot(400,260,70,'#f8c47d')}
})
work('水纹纸','按住拖动，擦开纸面。松手后，墨纹会慢慢停下来。','你画出的空白决定了能看到哪一部分墨纹。',function(){
let mask,energy=0,phase=0,last
function brush(a,b,u,v,w){
 mask.lineCap='round';mask.strokeStyle='#fff';mask.lineWidth=w;mask.beginPath();mask.moveTo(a,b);mask.lineTo(u,v);mask.stroke()
}
function init(){
 mask=new OffscreenCanvas(800,520).getContext('2d')
 mask.beginPath();mask.moveTo(55,350);mask.bezierCurveTo(265,110,410,332,738,128);mask.bezierCurveTo(560,390,305,209,55,350);mask.fill()
 energy=.85
}
function input(k){
 if(k==='down'){last=[P.x,P.y];brush(P.x,P.y,P.x+.2,P.y,55)}
 if(P.down&&last){brush(...last,P.x,P.y,55);last=[P.x,P.y];energy=1}
 if(k==='up'||k==='cancel')last=null
}
function draw(){
 if(!P.down&&energy<.003)return
 phase+=energy*.054;energy=P.down?1:energy*.94
 x.clearRect(0,0,800,520);bg('#152f46')
 let colors=['#102d45','#143f58','#266678','#b4c7b8','#faf1db','#214860','#0f263d','#bf4828','#df995d','#fbefd7']
 for(let j=-18;j<91;j++){
 x.beginPath()
 for(let a=-5;a<=810;a+=5){
 let b=j*7+42*Math.sin(.013*a+j*.09+phase)+22*Math.sin(.018*a-j*.07-phase)+10*Math.sin(.036*a+j*.17)+.09*(400-a)
 x.lineTo(a,b)}
 x.lineWidth=10;x.strokeStyle=colors[(j+200)%10];x.stroke()
 }
 x.globalCompositeOperation='destination-in';x.drawImage(mask.canvas,0,0)
 x.globalCompositeOperation='destination-over';bg('#f6efdb')
}
})
