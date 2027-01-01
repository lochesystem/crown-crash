import assert from 'node:assert/strict'
import {Vector3 as V, Quaternion, Group, BufferGeometry, BufferAttribute} from 'three'
import {pilotFrame,sleeveSolver,jacketUpper} from './arms.js'
import {seatBase} from './fit.js'

const frame=pilotFrame(V), up=new V(0,1,0), ref=new V(.14,1.7,.23)
const solver=sleeveSolver(V,frame), forearm=new Group(), upper=new Group()
const rotation=new Quaternion().setFromAxisAngle(new V(1,0,0),.12)
const near=(a,b)=>assert.ok(a.distanceTo(b)<1e-6)
const endpoint=(obj,z)=>new V(0,0,z).multiply(obj.scale).applyQuaternion(obj.quaternion).add(obj.position)
function check(sign){
  const before=forearm.position.clone()
  solver(sign,forearm,upper)
  near(before,forearm.position)
  near(endpoint(forearm,.268),upper.position)
  near(endpoint(upper,.31),frame.shoulder(sign,new V()))
}
for(const sign of [-1,1]){
  frame.update(seatBase,null,null,null,0,up,null)
  const neutral=frame.shoulder(sign,new V())
  assert.ok(neutral.z>seatBase.z)
  for(let i=-136;i<=136;i++){
    const a=i/100
    forearm.position.set(sign*.181*Math.cos(a),-.38+sign*.181*Math.sin(a),-.36)
    const old=upper.position.clone()
    check(sign)
    if(i!==-136)assert.ok(upper.position.distanceTo(old)<.01)
  }
  const offset=new V(.05,-.07,.1),lean=new V(-.12,.025,-.18)
  frame.update(seatBase,offset,ref.clone().add(lean),ref,.34,up,rotation)
  near(frame.shoulder(sign,new V()),neutral.add(offset).add(lean.applyAxisAngle(up,-.34)).applyQuaternion(rotation))
  for(const pos of [[.416,-.285,-.279],[.416,-.285,-.17],[.25,-.5,-.09],[.22,-.16,-.65]]){
    forearm.position.set(...pos);check(sign)
  }
}
const geometry=jacketUpper(BufferGeometry,BufferAttribute)
assert.ok(geometry.attributes.normal.array.every(Number.isFinite))
