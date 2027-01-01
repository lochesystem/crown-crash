import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {PerspectiveCamera,Vector3} from 'three'
import {cameraObstacles,clearance,menuDirector} from './director.js'
const load=name=>JSON.parse(readFileSync(name+'.json'))
const plant=load('usina'),city=load('distrito'),flat=()=>0
const industrial=cameraObstacles(plant.blocks,plant)
const V=(x,y,z)=>new Vector3(x,y,z)
const diagonal=clearance([[0,3,0,2,6,16,Math.PI/4]],flat)
assert(!diagonal(V(-5,2,-5),V(-5,2,-5)))
assert(diagonal(V(-5,2,5),V(-5,3,5)))
assert(!diagonal(V(-6,2,6),V(6,2,-6)))
assert(!clearance([],x=>3-Math.abs(x))(V(-6,2,0),V(6,2,0)))
function check(blocks,route,clock,speed=32){
 const cam=new PerspectiveCamera(59,16/9,.055,550)
 const follow=menuDirector(Vector3,blocks,flat),clear=clearance(blocks,flat)
 const prev=new Vector3(),pos=cam.position
 let frames=0,cuts=0,hidden=0,close=0,peak=0
 for(let i=1;i<route.length;i++){
  const from=V(route[i-1][0],1,route[i-1][1]),to=V(route[i][0],1,route[i][1])
  const vel=to.clone().sub(from).normalize().multiplyScalar(speed)
  const n=Math.ceil(from.distanceTo(to)/speed*60)
  for(let j=0;j<n;j++){
   const target=from.clone().lerp(to,j/n)
   follow(cam,target,vel,1/60,clock+frames/60)
   const aim=target.clone();aim.y+=.48
   assert(clear(pos,pos,.12),JSON.stringify({target,pos,clock}))
   if(!clear(aim,pos,.1))hidden++
   if(frames&&!clear(prev,pos,.12))cuts++
   if(frames)peak=Math.max(peak,pos.distanceTo(prev))
   if(pos.distanceTo(target)<4)close++
   prev.copy(pos);frames++
  }
 }
 assert.equal(cuts,0,'camera crossed scenery')
 assert.equal(hidden,0,'target occluded')
 assert.equal(close,0,'camera inside vehicle')
 assert(peak<4,'camera jumped')
 return frames
}
let total=0
for(const [x,z,length,across] of plant.tunnels){
 const path=[-1,1].map(dir=>[x+dir*across*(length/2+29),z+dir*(1-across)*(length/2+29)])
 for(const clock of [0,18,36,54]){
  total+=check(industrial,path,clock)
  path.reverse()
 }
}
for(const clock of [0,18,36,54])total+=check(city,[[0,-80],[0,6],[64,6],[64,-64],[0,-64]],clock)
const cam=new PerspectiveCamera(),orbit=menuDirector(Vector3,[],flat)
for(let i=0;i<600;i++)orbit(cam,V(0,1,0),null,1/60,i/60)
assert(cam.position.x>17&&cam.position.z<0,'orbit should continue in open space')
console.log('Camera OK',total,'frames plus 10s of open orbit')
