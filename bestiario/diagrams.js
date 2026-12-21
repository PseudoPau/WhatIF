const notes=['跟着邻居转弯','一枝分成两枝','节拍合上，振幅增大','沿轴翻出另一半','轮流起落','绕着中心运行','两层波纹叠出明暗','空白也能成形','涟漪向外传开','树梢间透出光','经纬交替穿过','屋顶勾出城市轮廓','河道分岔入海','墨色在水上流动','环带围着星球','冰晶沿六个方向长','点一下，开始生长','按住，移动位置','擦掉上面一层','拉开，松手发射','松手后慢慢停下','扫过的地方亮起','靠近时向外推','按一次，留一个印']
function stamp(c,i){
 c.width=c.height=320
 const x=c.getContext('2d'),ink='#203c3b',red='#ba4428',paper=getComputedStyle(c.parentNode).backgroundColor
 x.scale(3.2,3.2);x.lineJoin=x.lineCap='round'
 function path(d,k=ink,w=1.5,fill=false){let p=new Path2D(d);x.lineWidth=w;x.fillStyle=x.strokeStyle=k;fill?x.fill(p,'evenodd'):x.stroke(p)}
 function dot(a,b,r,k=red,solid=true){x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=x.strokeStyle=k;x.lineWidth=1.3;solid?x.fill():x.stroke()}
 function repeat(n,f){for(let j=0;j<n;j++){x.save();f(j);x.restore()}}
 function wave(f,k,w){let d='';for(let a=9;a<92;a++)d+=(a===9?'M':'L')+a+' '+f(a);path(d,k,w)}
 switch(i){
 case 0: [[15,52],[34,41],[53,30],[73,20],[38,60],[58,49],[61,70],[81,60],[82,41]].forEach(([a,b],j)=>{x.save();x.translate(a,b);path('M-9 -2Q-2 -4 0 3Q2 -5 9 -6',j===3?red:ink,2);x.restore()});break
 case 1: function twig(a,b,l,u){let h=a+l*Math.sin(u),v=b-l*Math.cos(u);path('M'+a+' '+b+'L'+h+' '+v,l<8?red:ink,l/8);if(l>6)[-.54,.54].forEach(d=>twig(h,v,l*.68,u+d))}twig(50,87,27,0);break
 case 2:wave(a=>50+Math.sin(a*.31)*a*.37);repeat(4,j=>dot(15+j*20,14,2));break
 case 3:path('M50 11V89');repeat(2,j=>{if(j){x.translate(100,0);x.scale(-1,1)}path('M46 49L12 20L21 54L38 58L19 64L34 83L46 61Z',j?red:ink,2,!j)});break
 case 4:wave(a=>50+25*Math.sin((a-10)*.16));path('M10 50H90',ink,.6);dot(20,75,4);dot(40,25,4);break
 case 5:x.translate(50,50);x.rotate(-.55);x.beginPath();x.ellipse(0,0,42,21,0,0,7);x.strokeStyle=ink;x.stroke();dot(-25,0,10,ink);dot(39,8,5);break
 case 6:repeat(6,j=>{dot(36,50,j*5+3,ink,false);dot(64,50,j*5+3,red,false)});break
 case 7:repeat(2,j=>{if(j){x.translate(100,0);x.scale(-1,1)}path('M11 12H45Q30 26 46 44L39 47L41 51L38 54Q40 61 31 62Q20 72 46 88H11Z',ink,1,true)});break
 case 8:repeat(4,j=>{x.beginPath();x.ellipse(50,60,10+j*10,3+j*5,0,0,7);x.strokeStyle=ink;x.stroke()});path('M50 17Q36 39 50 39Q64 39 50 17',red,1,true);break
 case 9:dot(55,35,13);repeat(5,j=>{let a=15+j*17,b=[45,56,70,54,43][j];path('M'+a+' 86V'+b,ink,2);dot(a,b,13,ink)});break
 case 10:repeat(6,j=>{x.translate(20+j*12,0);path('M0 12V88',ink,7)});repeat(6,j=>{x.translate(0,20+j*12);path('M12 0H88',red,7);repeat(3,k=>{x.translate(20+k*24+j%2*12,0);path('M0 -5V5',ink,7)})});break
 case 11:dot(72,32,12);path('M10 82V56H22V35H29V23H33V35H40V68H49V44H62V60H72V51H85V82Z',ink,1,true);break
 case 12:path('M48 12Q55 42 34 52L12 78M49 31L68 56L89 76M41 47L49 61L40 83M68 56L63 80',ink,3);path('M9 88H91',red);break
 case 13:repeat(14,j=>wave(a=>27+j*3.6+11*Math.sin(a*.075+j*.21)+4*Math.sin(a*.14),j===6?red:ink,j===6?4:1));break
 case 14:dot(50,50,24,ink);x.translate(50,50);x.rotate(-.38);repeat(3,j=>{x.beginPath();x.ellipse(0,0,40+j*3,9+j*3,0,0,Math.PI);x.strokeStyle=j===1?red:paper;x.lineWidth=2;x.stroke()});break
 case 15:x.translate(50,50);repeat(6,j=>{x.rotate(j*Math.PI/3);path('M0 0V-39M-9 -33L0 -23L9 -33M-7 -20L0 -13L7 -20',ink,2)});break
 case 16:dot(50,73,6);path('M50 65V44Q19 50 18 24Q50 21 50 44Q53 15 81 16Q80 41 50 44',ink,2);break
 case 17:dot(21,72,10,ink,false);dot(78,29,10);path('M32 68Q56 64 65 36M54 39L65 36L67 48',ink,2);break
 case 18:path('M14 18H86V82H14Z',ink,1,true);path('M10 70L88 28',paper,13);path('M26 62L76 35',red,5);break
 case 19:path('M20 44L37 75L42 24M37 75L80 16M68 20L80 16L81 29');dot(37,75,6);break
 case 20:wave(a=>50+Math.sin(a*.49)*32*Math.exp(-.04*(a-10)));path('M30 13V87',red,1);dot(30,13,3);break
 case 21:repeat(7,j=>{x.translate(15+j*12,0);path('M0 25V75',j<4?red:ink,j<4?4:1)});path('M55 15V85M64 50H90L82 43M90 50L82 57');break
 case 22:dot(50,50,11);repeat(6,j=>{x.translate(50,50);x.rotate(j*Math.PI/3);path('M19 0H37L31 -5M37 0L31 5');dot(42,0,3,ink)});break
 case 23:path('M27 50V42Q46 39 42 25A10 10 0 1 1 58 25Q54 39 73 42V50Z',ink,1,true);path('M28 61H72L81 80H19Z',red,3);path('M37 69H63',red,3)
 }
}
