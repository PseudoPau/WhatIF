// One decision per departure. The same contract runs offline and over HTTP.
const TripAPI = (() => {
  const letters = {
    snow: '我跟着脚印走了好久。拐过第三棵松树，才认出是自己的爪印。',
    garden: '钻篱笆时蹭了一身草籽。抖掉两粒，剩下的想带回去种在窗边。',
    wait: '过桥的时候我走得太快了。回头看了好几次，才看见你也到了岸边。',
    roam: '我沿着芦苇走，你从月亮底下过。两条路在桥那头碰了面。',
    call: '隔着那么宽的水，我试着叫了一声。对岸居然也亮了一下。'
  }
  function mock(q) {
    const text = q.notes.join(' ')
    const preferred = /换个|随便|别的|种子|花园|植物|春天|花/.test(text) ? 'garden'
      : /夜航|湖|船|水面/.test(text) ? 'pond' : /雪|冬天/.test(text) ? 'snow' : ''
    const first = !q.previous && !preferred && /[0-5]$/.test(q.id) ? 'garden' : ''
    const gift = [preferred, first, q.previous === 'snow' ? 'pond' : '', ...q.available].find(x => q.available.includes(x))
    const mode = /叫|喊|呼唤|回应/.test(text) ? 'call' : /各走|分开|绕|自己走|自由|别等|不用等/.test(text) ? 'roam' : 'wait'
    const link = gift === 'pond' && q.previous === 'snow' && preferred !== 'garden'
    return {id:q.id, gift, relation:link?'association':'independent',
      mode:gift==='pond'?mode:null, letter:letters[gift==='pond'?mode:gift]}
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
