import assert from 'node:assert/strict'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import {grabAngle,steeringTarget} from './steering.js'
import {manete} from './manete.js'
// Exercise the same hand capture, release, filtering and grip coordinates as VR.
const code=readFileSync('game.js','utf8')
const wheel=Function('D','dt','He','manete','grabAngle','steeringTarget',
 code.slice(code.indexOf('var Yi=(...i)=>new D'),code.indexOf('function R0(i,e,t)'))+';return Lb')(
 T.Vector3,T.Quaternion,T.MathUtils,manete,grabAngle,steeringTarget)
function hand(a,grip=1){
 return {pos:new T.Vector3(.181*Math.cos(a),.181*Math.sin(a),0).applyAxisAngle(new T.Vector3(1,0,0),-.29).add(new T.Vector3(0,-.379,-.458)),q:new T.Quaternion(),grip}
}
for(const hz of [30,72,90,120])for(const sign of [-1,1])for(const mask of [1,2,3]){
 const w=wheel(),step=(a,g=1)=>w.step([mask&1?hand(Math.PI+sign*a,g):null,mask&2?hand(sign*a,g):null],0,1/hz,false)
 for(let i=0;i<=hz;i++)step(i*2.1/hz)
 for(let i=0;i<hz/3;i++)step(2.1)
 assert(w.angle*sign>1.34)
 const end=w.angle*sign
 step(2.04)
 assert(w.angle*sign<end-.003,'reverse at stop')
 for(let i=0;i<=hz;i++)step(2.04*(1-i/hz))
 for(let i=0;i<hz/3;i++)step(0)
 assert(Math.abs(w.angle)<.018)
 for(let i=0;i<=hz;i++)step(i*2.1/hz)
 for(let i=0;i<hz*.5;i++)step(2.1,0)
 assert.equal(w.angle,0)
 assert.equal(w.step(null,.73,1/hz,true),.73)
}
console.log('24 steering cases OK')
