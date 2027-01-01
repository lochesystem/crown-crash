import assert from 'node:assert/strict'
import {Group,Mesh,CylinderGeometry,Box3,Vector3} from 'three'
import {groundCar,cabinView} from './fit.js'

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
