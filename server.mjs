import {settings} from './rules.js'
import {createServer} from 'node:http'
import {randomBytes,randomInt} from 'node:crypto'
import {Worker} from 'node:worker_threads'
import {WebSocketServer} from 'ws'
const rooms=new Map()
// Quest preview only. Serve this revision's game and its own WebSocket rooms together.
import {readFileSync,createReadStream,statSync} from 'node:fs'
import {extname} from 'node:path'
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.wasm':'application/wasm','.css':'text/css','.woff2':'font/woff2','.webp':'image/webp','.bin':'application/octet-stream','.json':'application/json','.glb':'model/gltf-binary','.mp3':'audio/mpeg','.txt':'text/plain'}
const client=readFileSync('game.js','utf8')
const original='"wss://crown-crash-rooms.onrender.com"'
if(!client.includes(original))throw Error('Unexpected room endpoint')
const preview=Buffer.from(client.replace(original,'("wss://"+location.host)'))
const http=createServer((req,res)=>{
 const path=req.url.split('?')[0]
 if(path==='/health')return res.end('Crown Crash / Quest 3 / 2ce2d58')
 const file=path==='/'?'index.html':path.slice(1)
 const type=types[extname(file)]
 if(!['GET','HEAD'].includes(req.method)||!type||!/^([a-z0-9-]+[.])+(js|wasm|css|woff2|webp|bin|glb|mp3)$/.test(file)&&!['solid.json','index.html','licenses.txt'].includes(file))return res.writeHead(404).end()
 const stat=statSync(file,{throwIfNoEntry:false})
 if(!stat?.isFile())return res.writeHead(404).end()
 res.setHeader('Content-Type',type)
 res.setHeader('Cache-Control',file==='index.html'||file.endsWith('.js')?'no-cache':'public, max-age=86400')
 res.setHeader('Content-Length',file==='game.js'?preview.length:stat.size)
 if(req.method==='HEAD')return res.end()
 if(file==='game.js')return res.end(preview)
 createReadStream(file).on('error',()=>res.destroy()).pipe(res)
})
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
  for(const k of ['brake','boost','fire','alt','special','reset'])cmd[k]=!!m[k]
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
