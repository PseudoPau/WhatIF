// One decision per departure. The same contract runs offline and over HTTP.
const TripAPI = (() => {
  const letters = {
veil:'两扇纱窗叠到一起，窗外没风，窗上却起了浪。',
shade:'我跑到了戏台。灯一亮，地上多了两只猫。我甩了甩尾巴，它俩也甩了甩。',
leaf:'树下每一枚光斑都缺了一小口。我伸爪盖住一个，藏起了一场小小的日食。',
    snow: '我跟着脚印走了好久。拐过第三棵松树，才认出是自己的爪印。',
    garden: '钻篱笆时蹭了一身草籽。抖掉两粒，剩下的想带回去种在窗边。',
    wait: '过桥的时候我走得太快了。回头看了好几次，才看见你也到了岸边。',
    roam: '我沿着芦苇走，你从月亮底下过。两条路在桥那头碰了面。',
    call: '隔着那么宽的水，我试着叫了一声。对岸居然也亮了一下。'
  }
  function mock(q) {
    const text=q.notes.at(-1)||''
    const mode=/别叫|不用叫|各走|分开|绕|自己走|自由|别等|不用等|跑远|走远/.test(text)?'roam':/叫|喊|呼唤|回应/.test(text)?'call':'wait'
    const other=/换个|随便|别的|换一|不想继续/.test(text)
    const preferred=other?'garden':/雪|冬天/.test(text)?'snow':/种子|花|植物|春天/.test(text)?'garden':/夜航|湖|船|水面|等|喊|叫|跑远|各走/.test(text)?'pond':/月牙|日食/.test(text)?'leaf':/影子|尾巴/.test(text)?'shade':/纱窗|光/.test(text)?'veil':''
    const next={snow:'pond',pond:'veil',veil:'shade',shade:'leaf',leaf:'garden',garden:'snow'}[q.previous]
    const gift=[preferred,other?'snow':next,...q.available].find(k=>q.available.includes(k))
    const link=gift===next&&!other
    return {id:q.id, gift, relation:link?'association':'independent',
      mode:gift==='pond'?mode:null, letter:(link&&q.previous==='snow'?'上次我们在雪里走，这回换条水路。':'')+letters[gift==='pond'?mode:gift]}
  }
  function valid(q,r) {
    return r && r.id===q.id && q.available.includes(r.gift)
      && ['association','independent'].includes(r.relation)
      && (r.relation!=='association'||!!q.previous)
      && (r.gift==='pond'?['wait','roam','call'].includes(r.mode):r.mode===null)
      && typeof r.letter==='string' && r.letter.trim().length>0 && r.letter.length<=180
  }
  async function plan(q,transport=mock) {
    try {
      const r=await transport(q)
      if(valid(q,r))return {...r,source:transport===mock?'mock':'endpoint'}
    } catch {}
    return {...mock(q),source:'fallback'}
  }
  async function http(q) {
    const response=await fetch('/api/journey',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(q),signal:AbortSignal.timeout(8000)})
    if(!response.ok)throw Error('Journey unavailable')
    return response.json()
  }
  return {mock,plan,http}
})()
if(typeof module!=='undefined')module.exports=TripAPI
