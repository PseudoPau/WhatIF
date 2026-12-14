function createService(E,initial,ports){
let s=initial,active=null,stopController=null,cancelling=false;
const view=()=>({...E.view(s),cap:ports.cap,autonomous:!!ports.autonomous});const now=()=>ports.now?ports.now():Date.now();const stepDelay=()=>ports.stepDelay||15000;
const persist=()=>ports.save(s);
const callPorts=()=>({...ports,model:async(...args)=>{await persist();return ports.model(...args)},search:async(...args)=>{await persist();return ports.search(...args)}});
async function dispatch(action,p={},signal){
 if(action==="history")return E.history(s,p);
 if(action==="cancel"){
  if(cancelling)throw Error("正在取消");
  cancelling=true;try{if(active){stopController?.abort();try{await active}catch{}}E.cancel(s);await persist();return view()}finally{cancelling=false}
 }
 if(action==="tick"&&(active||cancelling||!s.journey||s.journey.paused||now()<s.journey.dueAt))return view();
 if(action==="pause"&&active&&!cancelling){if(s.journey)s.journey.paused=true;await active.catch(()=>{});if(s.journey)s.journey.paused=true;await persist();return view()}
 if(active||cancelling){const e=Error("正在处理，请稍后");e.status=409;throw e}
 stopController=ports.makeAbort?ports.makeAbort():new AbortController();const abort=()=>stopController?.abort();signal?.addEventListener("abort",abort,{once:true});
 const operation=async()=>{if(signal?.aborted)throw Error("cancelled");const sig=stopController.signal;
  if(action==="config")E.config(s,p,ports.cap);
  else if(action==="remember"){if(s.journey)throw Error("请先结束旅行");if(s.memories.length>=40)throw Error("记忆上限");E.remember(s,p.text)}
  else if(action==="talk"){if(s.messages.length>=200)throw Error("对话上限，请导出");const t=typeof p.text==="string"?p.text.trim().slice(0,800):"";if(!t)throw Error("请输入内容");let reply="",origin="fixture";
   if(s.chatEnabled&&ports.cap.model){if(s.budget.model>=40)throw Error("模型调用达到实验上限");if(!s.allowContext)throw Error("请在设置中同意本地模型读取对话");s.budget.model++;await persist();const result=await ports.model("talk",{message:t,context:E.context(s),dialogue:s.messages.slice(-16).map(({role,text})=>({role,text})),journey:s.journey?{phase:s.phase,location:s.journey.location,route:s.journey.route}:null},sig);if(sig.aborted)throw Error("cancelled");reply=typeof result.value?.reply==="string"?result.value.reply.trim().slice(0,320):"";if(!reply)throw Error("模型未返回对话");origin="live_model"}
   E.talk(s,t,reply,origin)
  }
  else if(action==="start"){if(s.mode==="live"&&!ports.cap.live)throw Error("真实模式未配置");E.start(s,p,ports.autonomous?{now:now(),delay:stepDelay()}:null)}
  else if(action==="advance"||action==="tick"){if(action==="advance"&&ports.autonomous)throw Error("旅行由本地后台推进");if(!s.journey)throw Error("没有旅行");if(s.journey.mode==="live"&&!ports.cap.live)E.fail(s,new Error("真实模式未配置"));else try{if(ports.autonomous){s.journey.inFlight=true;await persist()}await E.advance(s,callPorts(),sig);if(s.journey){s.journey.inFlight=false;s.journey.dueAt=now()+stepDelay()}}catch(e){if(sig.aborted)E.cancel(s);else E.fail(s,e)}}
  else if(action==="pause"){if(s.journey)s.journey.paused=true}
  else if(action==="resume"){if(s.journey){s.journey.paused=false;s.journey.dueAt=now()+stepDelay()}}
  else if(action==="vote")E.vote(s,p.id,p.action,p.reason);
  else if(action==="annotate")E.annotate(s,p.id,p.reason);
  else if(action==="follow")E.follow(s,p.id);
  else if(action==="outcome")E.outcome(s,p.id,p.text);
  else if(action==="reset"){if(s.journey)throw Error("请先取消旅行");const budget=s.budget;s=E.initial();s.budget=budget}
  else if(action==="export")return E.clone(s);
  else throw Error("unknown action");
  await persist();return view()
 };
 active=operation();try{return await active}finally{active=null;signal?.removeEventListener("abort",abort);stopController=null}
}
return {view,dispatch};
}
export {createService};
