const ink='#303930',paper='#fbf8e9',rust='#aa6048',green='#71846a',sand='#d9bd91',sea='#d5dfd7';
const rooms=['修理铺','档案室','Mori 的家','南码头'],descs=['门没锁。蓝布下面的琴还没修好，其他东西都可以碰。','退休录音师林先生留下了五箱东西。架子按收件顺序排，别信盒盖上的年份。','桌上那些票根我还在整理。喝茶的话，杯子在窗边。','清早适合听鸟。风大的时候，你会先听见岸上的铁件。']
const things=[
['缺口音叉','我学徒时掉过一次，老师让我把磕出来的缺口留着。每回有人递给我一把旧琴，我都先问一句，哪些地方不能动？','fork','https://collection.sciencemuseumgroup.org.uk/objects/co5933/tuning-fork-a-tuning-fork','科学博物馆群 · 音叉'],
['一对没调准的簧片','左边那片刚换过。我总想把两片调得一模一样，可琴主说，他认这把琴靠的就是那点颤音。','beat'],
['弯成圈的铜管','原来要横穿整间屋子。看过探索馆的回声管，我把它盘在架子下面，省得客人跨过去。','echo','https://www.exploratorium.edu/exhibits/echo-tube','探索馆 · 回声管'],
['旧琴键的背面','拆开才看到背后全是铅笔字。前一位修琴师给每个键写了绰号，我最喜欢「星期二」。','keys'],
['没寄出的维修单','琴主想去掉踏板声。他女儿偷偷打来电话，说隔壁房间听到这一声，就知道爸爸下班回家了。我还没下刀。','bill'],
['磁带 17 · 地点不详','纸盒上写着「站台」，可我听见了潮水。林先生总把磁带装错盒子。我在试着只凭声音，给它找个地点。','tape'],
['同一条街的两次录音','一条是街上的原声，另一条是有人听完之后做的作品。我总先听改编，再猜原来的地方。','streets','https://citiesandmemory.com/sound-map/','Cities and Memory · 声音地图'],
['唱片目录卡','给老电影找参考时，我会去美国国会图书馆的点唱机里翻录音。找到曲子以后，常常忘了原本来找什么。','disc','https://www.loc.gov/collections/national-jukebox/about-this-collection/','美国国会图书馆 · National Jukebox'],
['一段被剪掉的呼吸','导演嫌这段对白拖，我剪掉了说话前的吸气。重看时，一个犹豫的人突然显得很有把握。最后我把气口接了回去。','breath'],
['林先生的索引','他的标签不写曲名，写的是「楼上传来」「隔着墙」「离麦克风太近」。我打算沿用这套办法，但还没想好怎么找东西。','index'],
['四张旧车票','以前巡演，我总在车票背面记一句话。最后那张记的是「今天没人让我再来一首」，我当时居然很高兴。','ticket'],
['少了一只耳朵的茶杯','杯把断了以后，我用两只手捧着喝。练琴的时候，我现在会真的停下来喝完一杯茶。','tea'],
['没谱的练习曲','以前每天早上练音阶。现在我只弹昨晚记得住的几个音。你来试试，把最后那个音留给明天。','keys'],
['窗边的望远镜','认鸟这事我不在行，朋友教我先在野外录音档案里听叫声，再去找鸟。到现在我还是常认错。','bird','https://www.birds.cornell.edu/landtrust/macaulay-library/','康奈尔鸟类学实验室 · 野生动物录音档案'],
['周四的便笺','上午收修琴尾款，下午去帮邻居搬书柜。晚上留给自己。上周四也这样写，结果整晚在找滚进地板缝的螺丝。','note'],
['修好的自行车','有一阵我嫌花鼓太响，拆开抹了油。现在经过朋友家门口，狗都懒得出来接我了。','wheel'],
['系船的铁环','涨潮时绳子绷紧，铁环就安静了。我给一部没有海的电影录过这声音，导演把它放在了电梯里。','ring'],
['码头尽头的风铃','三个旧扳手挂在一起。邻居嫌半夜吵，我们约好天黑就把它们摘下来。','chime'],
['防波堤的草图','从修理铺走到这里，两边都能听见渡船。我想知道在哪个位置，岸上反射回来的声音会和船笛重合。','echo'],
['一封给林先生的信','我问他第十七卷究竟录在哪里。他只回了一句，「你把盒底翻过来了吗？」我翻了，上面有一小块发白的胶带。','letter']
]
const rect=(x,y,w,h,f=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"/>',at=(x,y,s,z=1)=>'<g transform="translate('+x+' '+y+') scale('+z+')">'+s+'</g>',rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function pix(s,z=4){return at(0,0,s.split('/').map((r,y)=>[...r].map((c,x)=>c==='.'?'':rect(x,y,1,1,({x:ink,w:paper,r:rust,g:green,p:sand,y:'#dfab4a',b:'#779eab'})[c])).join('')).join(''),z)}
const owner=pix('..rrrr../.rrrrrr./rrrrrrrr/.xppppx./.xxpxxx./..pppp../.ggwwgg./pggyyggp/.ggyygg./..x..x../.xx..xx.',4)
const tree=pix('...x.../..xgg../..xgg../.xgggg./..xgg../.xgggg./xgggggg/...x...',4)
const boat=pix('....x..../...wx..../..wwx..../.wwwxrr../wwwwxrrr./....x..../xxxxxxxxx/.rrrrrrr./..xxxxx..',5)
function house(color){return pix('..........xx.../..........px.../...xxxxxxxxxx../..xrrrrrrrrrrx./.xrrrrrrrrrrrrx/xxxxxxxxxxxxxxx/.xwwwwwwwwwwwx./.xwbbbwxxxwbbx./.xwbbbwxyxwbbx./.xwwwwwxyxwwwx./.xxxxxxxxxxxxx.'.replaceAll('r',color),6)}
const sprites=['.x...x./.x...x./.x...x./.x...x./.xxxxx./...x.../...x.../...x...','..x..x./..x..x./..x..x./..y..y./..y..y./..x..x.','xxxxxx./xyyyyx./xxxxxx./.....x./xxxxxx./xyyyyx./xxxxxx.','xxxxxxxxx/xwxwxwxwx/xwxwxwxwx/xwwwwwwwx/xxxxxxxxx','xxxxxxxx/xwwwwwwx/xwxxxxwx/xwwwwwwx/xwxxxwwx/xwwwwrrx/xxxxxxxx','xxxxxxxxx/xgggggggx/xwxwwwxwx/xgggggggx/xxwwwwwxx/xxxxxxxxx','..xxxx../.xggggx./xggxxggx/xgxrrxgx/xgxrrxgx/xggxxggx/.xggggx./..xxxx..','..xxx.../.xwwwx../xwwwrrx./xwwwrrx./xwwwwwx./.xwwwx../..xxx...','xxxxxxx/xwwwwwxx/xwwwww.x/xwwwwwxx/xwwwwwx/.xxxxx.','..xxx.../.xwwwx../xwwwwwx./xwwxwwx./xwwwwwx./.xwwwx../..xxx...']
sprites.push('..xxxxx../..xpppx../..xxxxx../....x..../..xxxxx../..xwwxx../..xxxxx..','..xx..xx./..xx..xx./.gggggggg/.ggg..ggg/xxxx..xxx/xbbx..xbx/xxxx..xxx','..x..xx.../...x.x..x../.xxxxxxx../x.x.xx.x.x/x.x..x.x.x/.x....xxx.','xxxxxxxxx/xxwwwwwxx/xwxwwwxwx/xwwxxxwwx/xwwwwwwwx/xxxxxxxxx','xxxyyxxxx/xwwyywwwx/xgggggggx/xwwwwwwwx/xxxyyxxxx','xxxxxxxxx/xwwwwwwwx/xwgwwwggx/xwwgggwwx/xwwwwwwwx/xxxxxxxxx','xxxxxxx./xyxxxyx./.x.x.x../.r.g.y../.r.g.y../...g.y../...g....')
const icons=[0,1,2,3,4,5,15,6,10,4,14,8,3,11,4,12,9,16,15,13]
