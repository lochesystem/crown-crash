import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {cityCircuit,cityStart,cityProp,drops,streets,placeItems} from './district.js'
import {settings} from './rules.js'
const bytes=gunzipSync(readFileSync('distrito.bin'))
const {scene}=await new GLTFLoader().parseAsync(new Uint8Array(bytes).buffer,'')
const blocks=JSON.parse(readFileSync('distrito.json'))
assert.equal(settings({arena:1}).arena,1)
assert.equal(settings({arena:2}).arena,0)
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
