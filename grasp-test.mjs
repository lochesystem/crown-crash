import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {makeGrasp} from './grasp.js'
const race = true
const path = race ? 'driver.glb' : 'assets/Pilot.glb'
const bytes = readFileSync(new URL(path,import.meta.url))
const {scene} = await new GLTFLoader().parseAsync(new Uint8Array(bytes).buffer,'')
const fingers=Array.from({length:4},(_,i)=>[0,1,2].map(j=>scene.getObjectByName('Digit'+i+'_'+j)))
const thumb=[0,1,2].map(j=>scene.getObjectByName('Thumb'+j))
const wrist=scene.getObjectByName('Jacket').position.clone()
const grasp=makeGrasp(scene,fingers,thumb,wrist,race)
const joints=[...fingers.flat(),...thumb]
const snapshot=()=>joints.map(o=>o.quaternion.clone())
const dist=(q,i)=>joints[i].quaternion.angleTo(q[i])
const step=(t,g,h,second,dt=1)=>grasp(t,g,0,h,second,false,dt)
step(0,0,false,false)
const start=snapshot()
step(1,0,false,false)
assert(dist(start,1)>.6)
for(let i=3;i<12;i++)assert(dist(start,i)<1e-6)
step(0,1,false,false)
assert(dist(start,1)<1e-6)
for(let i=3;i<12;i++)assert(dist(start,i)>.4)
step(0,0,false,false)
step(0,1,false,false,1/90)
assert(dist(start,3)>dist(start,5))
let previous
for(const secondary of [false,true]){
 let reference
 for(const hz of [60,72,90,120]){
  step(0,0,false,false)
  for(let i=0;i<hz;i++)step(.3,1,true,secondary,1/hz)
  if(reference) for(let i=0;i<15;i++)assert(dist(reference,i)<1e-5)
  reference=snapshot()
  for(const q of reference)assert(Math.abs(q.length()-1)<1e-6)
  step(1,1,true,secondary)
  assert(dist(reference,0)>.008)
  for(let i=3;i<12;i++)assert(dist(reference,i)<1e-6)
 }
 if(previous)assert(dist(previous,3)>.05)
 previous=reference
}
step(0,0,false,false)
for(let i=0;i<15;i++)assert(dist(start,i)<1e-6)
assert(Math.abs(wrist.x-.038)<1e-6)
console.log(path,'OK: isolated trigger, phased curl, distinct grips, release, 60/72/90/120 Hz')
