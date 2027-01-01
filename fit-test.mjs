import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import assert from 'node:assert/strict'
import {Group,Mesh,CylinderGeometry,Box3,Vector3,Float32BufferAttribute} from 'three'
import {groundCar,cabinView,openCabin,seatBase,seatTravel} from './fit.js'

for(const suffix of ['','0']){
  const model=new Group()
  for(let i=0;i<4;i++){
    const wheel=new Group()
    wheel.name='Wheel'+(suffix?i:i?String(i).padStart(3,'0'):'')
    const tyre=new Mesh(new CylinderGeometry(.47,.47,.21,48))
    tyre.rotation.z=Math.PI/2
    wheel.add(tyre)
    wheel.position.set(i%2?1:-1,-.41+.002*i,i<2?1:-1)
    wheel.rotation.x=.19*i
    model.add(wheel)
  }
  groundCar(model,new Vector3(),-2.4)
  for(const wheel of model.children){
    assert.ok(Math.abs(new Box3().setFromObject(wheel,true).min.y)<1e-6)
  }
}
const body=new Group(),seat=new Group(),grip=new Group()
body.add(seat);seat.add(grip)
body.position.set(5,3,-20)
body.rotation.set(.09,1.56,.28)
seat.position.set(0,.97,-.29)
seat.rotation.y=Math.PI
grip.position.set(.181,-.379,-.458)
const position=()=>grip.getWorldPosition(new Vector3())
const before=position()
assert.throws(()=>cabinView(body,seat,()=>{
  assert.ok(position().distanceTo(before)<1e-6)
  throw Error('interrupted')
}),/interrupted/)
assert.deepEqual(body.position.toArray(),[5,3,-20])
assert.deepEqual(body.scale.toArray(),[1,1,1])
assert.deepEqual(seat.scale.toArray(),[1,1,1])
assert.ok(position().distanceTo(before)<1e-6)

const shell=new Mesh()
shell.name='Body'
body.add(shell)
const regular=shell.material
cabinView(body,seat,()=>assert.notEqual(shell.material,regular))
assert.equal(shell.material,regular)

const interior=new Mesh()
const vertices=new Float32BufferAttribute([0,-.79,0,.38,-.48,0,.12,-.32,0],3)
interior.geometry.setAttribute('position',vertices)
openCabin(interior)
for(const [i,y] of [-.79-.28*.24-.16,-.60,-.32].entries()){
  assert.ok(Math.abs(vertices.getY(i)-y)<1e-6)
}

// Check the real cabin, including the rearmost eye setting.
const asset=readFileSync(new URL('./interior.glb',import.meta.url))
const {scene}=await new GLTFLoader().parseAsync(new Uint8Array(asset).buffer,'')
const rear=[],front=[]
scene.traverse(mesh=>{
  if(!mesh.isMesh)return
  const p=mesh.geometry.attributes.position
  for(let i=0;i<p.count;i++){
    const z=p.getZ(i)
    if(z<0)front.push({p,i,z})
    if(Math.abs(p.getX(i))<.27 && p.getY(i)>-.4 && z>.12 &&
       ['Carbon','Hide'].includes(mesh.material.name))rear.push({p,i,z})
  }
})
assert.ok(rear.length && front.length)
openCabin(scene)
for(const {p,i,z} of front)assert.equal(p.getZ(i),z)
for(const {p,i,z} of rear){
  assert.ok(Math.abs(p.getZ(i)-z-seatTravel)<1e-6)
  assert.ok(p.getZ(i)-seatBase.z-.14>.30)
}
