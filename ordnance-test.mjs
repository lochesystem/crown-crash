import assert from 'node:assert/strict'
import * as T from 'three'
import {ordnance} from './ordnance.js'
const scene=new T.Scene()
const fx=ordnance(scene,{Geometry:T.BufferGeometry,Attribute:T.Float32BufferAttribute,
 Mesh:T.Mesh,Shader:T.ShaderMaterial,Vector:T.Vector3,add:T.AdditiveBlending,normal:T.NormalBlending},()=>0)
const shot={type:'Round',life:1,o:new T.Group(),v:new T.Vector3(100,0,0)}
shot.o.position.set(0,1,0)
fx.launch(shot)
shot.o.position.x=1
fx.update(.01,[shot])
const [light,cloud]=scene.children
assert(light.visible&&cloud.visible)
assert.equal(light.geometry.attributes.tail.getX(0),0,'tracer cannot extend behind muzzle')
assert.equal(light.geometry.attributes.position.getX(0),1)
const buffers=scene.children.map(m=>m.geometry.attributes.position.array)
const positions=new T.Float32BufferAttribute(new Float32Array(45),3)
for(let i=0;i<15;i++)positions.setXYZ(i,i,1,0)
const before=shot.o.position.clone()
for(let f=0;f<600;f++){
 if(f%7===0)fx.impact(before,f%2===0)
 if(f%20===0){fx.arc(positions);fx.wave(before)}
 shot.type=['Mine','Missile','Round'][Math.floor(f/30)%3]
 fx.update(1/72,[shot],f%2===1)
 for(const [i,m] of scene.children.entries()){
  assert.equal(m.geometry.attributes.position.array,buffers[i])
  assert(m.geometry.drawRange.count<=m.geometry.index.count)
 }
}
assert(before.equals(shot.o.position))
assert.equal(scene.children.length,2)
for(let i=0;i<240;i++)fx.update(1/90,[])
assert(scene.children.every(m=>!m.visible))
fx.impact(before,true);fx.update(1/60,[])
assert(light.visible)
fx.reset()
assert(scene.children.every(m=>!m.visible))
console.log('Two fixed weapon batches, 600 frames, effects cleared')
