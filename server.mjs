import {settings} from './rules.js'
import {createServer} from 'node:http'
import {randomBytes,randomInt} from 'node:crypto'
import {Worker} from 'node:worker_threads'
import {WebSocketServer} from 'ws'
const rooms=new Map()
const http=createServer((req,res)=>{res.setHeader('Access-Control-Allow-Origin','*');res.end('Crown Crash • 0.7.0')})
const wss=new WebSocketServer({server:http,maxPayload:1024,perMessageDeflate:false})
function send(w,obj){if(w.readyState===1)w.send(JSON.stringify(obj))}
const host=r=>r.players.find(p=>p.ws)
function info(r){
 const roster=r.players.map(({k,gear,ws})=>({k,gear,online:!!ws}))
 for(const p of r.players)if(p.ws)send(p.ws,{code:r.code,session:p.session,host:p===host(r),i:r.players.indexOf(p),bots:r.bots,opts:r.opts,roster,field:r.field,round:r.round})
}
function clean(r){
 if(!r.players.some(p=>p.ws||p.timer)){
  rooms.delete(r.code);r.worker?.terminate();r.worker=null
 }
}
function start(r){
 if(!r.bots&&r.players.length<2)return send(host(r).ws,{notice:'Aguarde outro piloto'})
 if([...rooms.values()].filter(a=>a.worker).length>=Number(process.env.MAX_RACES||2))return send(host(r).ws,{notice:'Servidor ocupado. Tente em instantes.'})
 if(r.players.some(p=>!p.ws))return send(host(r).ws,{notice:'Aguardando reconexão'})
 const field=r.players.map(({k,gear})=>({k,gear}))
 if(r.bots)for(let k=0;field.length<6;k++)if(!field.some(p=>p.k===k))field.push({k,gear:k%3})
 r.field=field;r.round++;r.done=false
 const worker=r.worker=new Worker(new URL('race.mjs',import.meta.url),{workerData:{field,opts:r.opts,humans:r.players.length}})
 worker.on('error',e=>{console.error(e);for(const p of r.players)p.ws?.close(1011,'simulation');r.worker=null;r.done=true})
 worker.on('message',({data,done})=>{
  if(worker!==r.worker)return
  for(const p of r.players)if(p.ws?.readyState===1&&(done||p.ws.bufferedAmount<32768))p.ws.send(data)
  if(done){r.done=true;r.worker=null;worker.terminate();for(const p of r.players)clearTimeout(p.timer);r.players=r.players.filter(p=>p.ws);clean(r)}
 })
 info(r)
}
const axis=x=>Number.isFinite(x)?Math.min(1,Math.max(-1,x)):0
wss.on('connection',w=>{
 let r,p,last=0,count=0
 w.ok=true;w.on('pong',()=>w.ok=true)
 const timeout=setTimeout(()=>{if(!p)w.close()},12000)
 w.on('message',raw=>{
  if(Date.now()-last>1000){last=Date.now();count=0}
  if(++count>100)return w.close()
  let m
  try{m=JSON.parse(raw)}catch{return w.close()}
  if(!m||typeof m!=='object')return
  function fail(error){send(w,{error});w.close()}
  if(!p){
   if(![6,7].includes(m.v))return fail('Atualize o jogo')
   let code=m.code
   if(typeof code!=='string'||!Number.isInteger(m.k)||m.k<0||m.k>6||![0,1,2].includes(m.gear))return fail('Escolha um carro e uma arma')
   if(!code&&!m.session){
    if(rooms.size>=64)return fail('Servidor cheio')
    do{code=String(randomInt(10000)).padStart(4,'0')}while(rooms.has(code))
    rooms.set(code,{code,opts:settings(m.v===7?m.opts||{}:{}),players:[],round:0,bots:!!m.bots})
   }
   r=rooms.get(code)
   if(r?.opts.arena===2&&!m.plant)return fail('Atualize o jogo para entrar na Usina 09')
   if(r?.opts.arena&&!m.city)return fail('Atualize o jogo para entrar no Distrito Zero')
   if(m.v===6&&r?.opts.mode)return fail("Atualize o jogo para este modo")
   if(!r)return fail('Sala não encontrada')
   if(m.session){
    const old=r.players.find(x=>x.session===m.session)
    if(!old||r.done)return fail('Sessão encerrada')
    old.ws?.close();clearTimeout(old.timer);old.timer=null;p=old;p.ws=w
   }else{
    if(r.field||r.players.length>=6)return fail('Sala cheia ou em partida')
    if(r.players.some(x=>x.k===m.k))return fail('Carro em uso. Troque na garagem.')
    p={ws:w,k:m.k,gear:m.gear,session:randomBytes(18).toString('hex')}
    r.players.push(p)
   }
   clearTimeout(timeout);info(r);return
  }
  if(w!==p.ws)return
  if(m.start&&host(r)===p&&!r.worker)return start(r)
  if(!r.worker||!Number.isSafeInteger(m.seq)||m.seq<1)return
  const cmd={gas:axis(m.gas),turn:axis(m.turn),seq:m.seq,dodge:Math.sign(axis(m.dodge)),target:Number.isInteger(m.target)?m.target:-1}
  for(const k of ['stop','brake','boost','fire','alt','special','reset'])cmd[k]=!!m[k]
  r.worker.postMessage({i:r.players.indexOf(p),cmd})
 })
 w.on('close',code=>{
  clearTimeout(timeout)
  if(!p||p.ws!==w)return
  p.ws=null
  if(r.worker){
   const i=r.players.indexOf(p)
   r.worker.postMessage({i,cmd:{brake:true}})
   p.timer=setTimeout(()=>{p.timer=null;r.worker?.postMessage({i,out:true});p.session=null;clean(r)},code===1000?0:5000)
  }else r.players.splice(r.players.indexOf(p),1)
  info(r);clean(r)
 })
})
setInterval(()=>{for(const w of wss.clients){if(!w.ok)w.terminate();else{w.ok=false;w.ping()}}},15000).unref()
http.listen(process.env.PORT||8787)
