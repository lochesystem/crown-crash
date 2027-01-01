export const modes=['Coroa','Mata-mata','Mata-mata em equipe']
export const levels=['Fácil','Normal','Difícil']
export const profiles=[
 {reaction:.65,lead:.44,range:35,delay:.72,alt:5,cruise:32,steer:1.45,gas:.67,boost:23},
 {reaction:.24,lead:1,range:48,delay:.49,alt:3.5,cruise:42,steer:1.7,gas:.83,boost:35},
 {reaction:.09,lead:1,range:67,delay:.24,alt:1.8,cruise:55,steer:2,gas:1,boost:46}
]
export function settings(o={}){
 const mode=[1,2].includes(o.mode)?o.mode:0
 return {arena:[1,2].includes(o.arena)?o.arena:0,mode,level:[0,2].includes(o.level)?o.level:1,limit:[5,10,15,25,35].includes(o.limit)?o.limit:mode===2?25:10,minutes:[3,5,7,10].includes(o.minutes)?o.minutes:mode===2?7:5,ff:mode===2&&o.ff===true}
}
export const ally=(a,b)=>a&&b&&a!==b&&a.team>=0&&a.team===b.team
export function resetGame(g,opts){
 Object.assign(g,settings(opts),{clock:0,sudden:false,leader:null,totals:[0,0]})
 g.players.forEach((c,i)=>Object.assign(c,{team:g.mode===2?i%2:-1,level:g.level,ff:g.ff,mode:g.mode,kills:0,deaths:0,assists:0,dealt:0,taken:0,streak:0,best:0,guard:0,quiet:0,hits:new Map(),out:false,focusTime:0,focusEnemy:null,notice:''}))
}
export function allow(c,src){return !(c.guard>0||c.out||(ally(c,src)&&!c.ff))}
export function credit(g,c,src,before){
 if(!g.mode)return
 const loss=Math.max(0,before-c.hp-c.shield)
 c.quiet=0;c.taken+=loss
 if(src&&src!==c&&!ally(c,src)){
  src.dealt+=loss
  let list=c.hits.get(src)||[]
  list.push([g.clock,loss]);c.hits.set(src,list.filter(([t])=>t>=g.clock-10))
 }
 if(c.hp>0)return
 c.deaths++;c.streak=0;c.kind=null;c.ammo=0;c.burstLeft=0
 const killer=src||c
 if(killer===c||ally(c,killer))killer.kills--
 else{
  killer.kills++;killer.best=Math.max(killer.best,++killer.streak)
  for(const [p,list] of c.hits)if(p!==killer&&list.reduce((n,[t,d])=>n+(t>=g.clock-10?d:0),0)>=100)p.assists++
 }
 c.hits.clear()
 if(g.sudden)c.out=true
}
export const rank=(a,b)=>b.kills-a.kills||a.deaths-b.deaths||b.dealt-a.dealt
export function advance(g,dt){
 g.clock+=dt
 const p=g.players,sorted=[...p].sort(rank),first=sorted[0]
 g.leader=g.mode===1&&first.kills>0&&first.kills>sorted[1].kills?first:null
 const sums=g.totals=[0,0]
 for(const c of p){
  if(c.team>=0)sums[c.team]+=c.kills
  if(c.dead>0)continue
  c.guard=Math.max(0,c.guard-dt);c.quiet+=dt
  if(!g.sudden&&c.quiet>=5)c.shield=Math.min(100,c.shield+dt*10)
 }
 if(g.sudden){
  const alive=p.filter(c=>!c.out)
  if(alive.length===0){g.winner=first;return}
  if(g.mode===2?alive.every(c=>c.team===alive[0].team):alive.length===1)g.winner=alive.sort(rank)[0]
  return
 }
 if(g.clock<g.minutes*60&&(g.mode===2?Math.max(...sums):first.kills)<g.limit)return
 if(g.mode===2&&sums[0]!==sums[1])g.winner=sorted.find(c=>c.team===+(sums[1]>sums[0]))
 else if(g.mode===1&&rank(first,sorted[1])!==0)g.winner=first
 else{
  g.sudden=true
  for(const c of p){
   if(g.mode===1&&rank(first,c)!==0){c.out=true;c.dead=999;c.group.visible=false;c.park()}
   else if(c.dead>0)c.dead=.001
  }
 }
}
export function pack(g){
 return [g.clock,g.sudden,g.players.indexOf(g.leader),g.totals,g.players.map(c=>[c.kills,c.deaths,c.assists,Math.round(c.dealt),Math.round(c.taken),c.best,c.streak,c.guard,c.out])]
}
export function unpack(g,a){
 g.clock=a[0];g.sudden=a[1];g.leader=g.players[a[2]];g.totals=a[3]
 g.players.forEach((c,i)=>{[c.kills,c.deaths,c.assists,c.dealt,c.taken,c.best,c.streak,c.guard,c.out]=a[4][i]})
}
