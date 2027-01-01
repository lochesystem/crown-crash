import assert from 'node:assert/strict'
import * as T from 'three'
import {rearGesture,reverseSeat,cockpitMirrors} from './mirrors.js'

const poll=rearGesture()
assert.deepEqual([poll(true,0),poll(false,90),poll(false,100)],[0,1,0])
assert.deepEqual([poll(true,110),poll(true,289),poll(true,290),poll(true,480),poll(false,490)],[0,0,2,2,0])
assert.deepEqual([poll(true,500),poll(true,700,false),poll(true,950),poll(false,960)],[0,0,0,0])
assert.deepEqual([poll(true,970),poll(false,981,true,false),poll(false,992)],[0,0,0])
const head=new T.Vector3(.19,1.4,-.17),rig=new T.Group()
rig.rotation.y=1.83
rig.position.set(50,6,-41)
const eye=rig.localToWorld(head.clone()),dir=rig.getWorldDirection(new T.Vector3())
reverseSeat(rig,head)
assert.ok(eye.distanceTo(rig.localToWorld(head.clone()))<1e-8)
assert.ok(dir.dot(rig.getWorldDirection(new T.Vector3()))<-.99999)

const types={...T,Geometry:T.BufferGeometry,Attribute:T.BufferAttribute,Material:T.MeshBasicMaterial,
 Camera:T.PerspectiveCamera,Target:T.WebGLRenderTarget,Box:T.BoxGeometry,Vector:T.Vector3,srgb:T.SRGBColorSpace}
const scene=new T.Scene(),sky=new T.Group(),car={group:new T.Group(),k:0}
let target=null,views=[]
const renderer={xr:{enabled:true},shadowMap:{autoUpdate:true,needsUpdate:false},
 getRenderTarget:()=>target,setRenderTarget:t=>target=t,render(_,camera){
   assert.ok(!rig.visible&&!car.group.visible&&!this.xr.enabled)
   views.push(camera)
 }}
const glass=cockpitMirrors(types,scene,renderer,car.group,sky,rig)
for(const fps of [72,90,120]){
 glass.reset()
 views=[]
 for(let i=0;i<fps;i++)glass.refresh(car,i/fps,true,0)
 assert.equal(views.length,40)
 views.forEach((view,i)=>assert.equal(view,glass.sides[i%2].camera))
}
renderer.render=()=>{throw Error('interrupted')}
assert.throws(()=>glass.refresh(car,2,true,2),/interrupted/)
assert.equal(target,null)
assert.ok(rig.visible&&car.group.visible&&renderer.xr.enabled&&renderer.shadowMap.autoUpdate)
assert.equal(sky.scale.x,1)
assert.equal(glass.sides[0].target.width,144)
