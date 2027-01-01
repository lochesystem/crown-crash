import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {groundBlocks,plantDrops,plantProps,cityCircuit,cityStart,cityProp,drops,streets,placeItems} from './district.js'
import {settings} from './rules.js'
const bytes=gunzipSync(readFileSync('distrito.bin'))
const {scene}=await new GLTFLoader().parseAsync(new Uint8Array(bytes).buffer,'')
const blocks=JSON.parse(readFileSync('distrito.json'))
assert.equal(settings({arena:1}).arena,1)
assert.equal(settings({arena:2}).arena,2)
assert.equal(settings({arena:3}).arena,0)
assert.equal(scene.children.filter(m=>m.name.startsWith('Quadra')).length,blocks.length)
const ground=scene.getObjectByName('Ground').geometry
const jumps=scene.getObjectByName('Jumps').geometry
assert.equal(ground.index.count+jumps.index.count,128*128*6)
const p=ground.attributes.position
assert.equal(p.count,129*129)
const peaks=[]
for(let i=0;i<p.count;i++)if(p.getY(i)>3.5&&((p.getY(i-1)>3.5&&p.getY(i+1)>3.5)||(p.getY(i-129)>3.5&&p.getY(i+129)>3.5)))peaks.push([p.getX(i),p.getZ(i)])
assert.equal(peaks.length,9)
const pads=[174,232,292,349,74,134].map(deg=>[206*Math.sin(deg*Math.PI/180),16+206*Math.cos(deg*Math.PI/180)])
for(const [x,z] of [...pads,...drops,...peaks,...cityStart,...cityCircuit,...Array.from({length:80},(_,i)=>cityProp(i))]){
 for(const [X,,Z,w,,d] of blocks)assert.ok(Math.abs(x-X)>w/2+1||Math.abs(z-Z)>d/2+1,[x,z].join())
}
const ai=streets(blocks),dir=new Vector3(64,0,64)
ai({p:new Vector3(),ai:{}},dir,1/60)
assert.ok(dir.x===0||dir.z===0)
const boxes=drops.map(()=>({o:{position:new Vector3(1,1,1)}}))
placeItems(boxes,()=>0,true)
assert.equal(boxes[0].o.position.x,23)
placeItems(boxes,()=>0,false)
assert.equal(boxes[0].o.position.x,1)
console.log('District OK',blocks.length,'blocks',peaks.length,'ramps',drops.length,'pickups')

// All city blocks use the same packed facade maps and separate UV islands.
for(const block of scene.children.filter(m=>m.name.startsWith('Quadra'))){
 const {position,uv,color}=block.geometry.attributes
 assert.equal(position.count,uv.count)
 assert.equal(color.count,uv.count)
 const tiles=new Set()
 for(let i=0;i<uv.count;i++){
  const u=uv.getX(i),v=uv.getY(i)
  assert.ok(u>0&&v>0&&u<1&&v<1)
  tiles.add(Math.floor(u*4)+4*Math.floor(v*8))
 }
 assert.ok(tiles.size>=7,block.name)
}
for(const key of ['cor','normal','orm']){
 const file=readFileSync('quadras-'+key+'.webp')
 assert.equal(file.toString('ascii',8,12),'WEBP')
}

const plant=JSON.parse(readFileSync('usina.json'))
const plantData=gunzipSync(readFileSync('usina.bin'))
const {scene:factory}=await new GLTFLoader().parseAsync(new Uint8Array(plantData).buffer,'')
const roads=groundBlocks(plant.blocks)
assert.equal(factory.getObjectByName('Ground').geometry.attributes.position.count,129*129)
assert.equal(plant.tunnels.length,3)
assert.equal(plant.ramps.length,5)
assert.equal(plantDrops.length,drops.length)
assert.equal(plantProps.length,80)
for(const [x,z] of [...pads,...plantDrops,...plantProps,...cityStart,...cityCircuit,...plant.ramps]){
 for(const [X,,Z,w,,d] of roads)assert.ok(Math.abs(x-X)>w/2+1||Math.abs(z-Z)>d/2+1,[x,z].join())
}
for(const [i,[x,z,len,axis]] of plant.tunnels.entries()){
 assert.ok(factory.getObjectByName('Tunel_'+(i+1)))
 assert.ok(plant.blocks.some(([X,Y,Z,w,h])=>X===x&&Z===z&&Y-h/2>=7))
 for(let k=-len/2-5;k<=len/2+5;k++){
  const a=x+(axis?k:0),b=z+(axis?0:k)
  for(const [X,,Z,w,,d] of roads)assert.ok(Math.abs(a-X)>w/2+3||Math.abs(b-Z)>d/2+3,[a,b].join())
 }
}
placeItems(boxes,()=>0,2)
assert.deepEqual(boxes.map(({o:{position:p}})=>[p.x,p.z]),plantDrops)
