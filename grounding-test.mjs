import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {BoxGeometry,Matrix4,Quaternion,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {groundPose,fenceProxy} from './grounding.js'

global.self=global
global.createImageBitmap=async()=>({})
const {scene}=await new GLTFLoader().parseAsync(new Uint8Array(readFileSync('track.glb')).buffer,'')
const far=fenceProxy(BoxGeometry)
assert.equal(far.attributes.position.count,108)
assert.equal(far.attributes.uv.count,108)
const objects=['Crate','Barrel','Fence','Ammo'].map(name=>scene.getObjectByName(name).geometry)
const up=new Vector3(0,1,0),p=new Vector3(),origin=new Vector3(2,40,-3)
for(const geo of [...objects,far]){
 for(const floor of [()=>0,(x,z)=>x*.31-z*.14+2,(x,z)=>Math.max(0,x-2)*.25]){
  const mat=groundPose(new Matrix4(),geo,origin,floor,up,new Vector3(),new Quaternion(),p)
  const vertices=geo.attributes.position
  const gaps=[Infinity,Infinity]
  for(let i=0;i<vertices.count;i++){
   p.fromBufferAttribute(vertices,i).applyMatrix4(mat)
   const side=p.x<origin.x?0:1
   gaps[side]=Math.min(gaps[side],p.y-floor(p.x,p.z))
  }
  assert(Math.abs(Math.min(...gaps)+.006)<.0001)
  if(geo===far)assert(Math.max(...gaps)<.035,'both feet of the barrier should touch ground')
  assert.equal(origin.y,40,'leave the gameplay object untouched')
 }
}
console.log('Ground contact OK')
