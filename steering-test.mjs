import assert from 'node:assert/strict'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import {grabAngle,steeringTarget,handWeight} from './steering.js'
import {manete} from './manete.js'
// Exercise the same hand capture, release, filtering and grip coordinates as VR.
const optionsCC={wheel:1}
const code=readFileSync('game.js','utf8')
const wheel=Function('D','dt','He','manete','grabAngle','steeringTarget','handWeight','optionsCC',
 code.slice(code.indexOf('var Yi=(...i)=>new D'),code.indexOf('function R0(i,e,t)'))+';return Lb')(
 T.Vector3,T.Quaternion,T.MathUtils,manete,grabAngle,steeringTarget,handWeight,optionsCC)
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

// Pulling, moving inward, turning with one active hand, and returning
// without retracing an ideal circle. Test both primary hands.
for(const hz of [30,72,90,120])for(const sign of [-1,1])for(const side of [0,1])for(const both of [true,false]){
 const w=wheel()
 function drag(y,z,x=0,grip=1){
  const hands=[hand(Math.PI),hand(0)]
  if(!both)hands[1-side]=null
  hands[side].pos.add(new T.Vector3(x*(side?1:-1),y*sign*(side?1:-1),z))
  hands[side].grip=grip
  w.step(hands,0,1/hz,false)
  assert(w.hands[side].held,'lost grip on pull')
 }
 drag(0,0)
 for(let i=1;i<=hz;i++)drag(0,i*.44/hz)
 assert(Math.abs(w.angle)<.01,'depth must not steer')
 for(let i=1;i<=hz;i++)drag(.21*i/hz,.42,.035*Math.sin(i/hz*5))
 assert(w.angle*sign>1.33,'full lock by straight stroke')
 const end=w.angle*sign
 for(let i=1;i<=Math.ceil(hz*.1);i++)drag(.21-.06*i/Math.ceil(hz*.1),.35,-.014)
 assert(end-w.angle*sign>.06,'return while still outside rim')
 for(let i=0;i<hz;i++)drag(0,.3,-.025)
 assert(Math.abs(w.angle)<.02,'return after pull')
 drag(0,.4,0,0);drag(0,.4)
 for(let i=0;i<hz;i++)drag(0,.3,-.25*i/hz)
 assert(Math.abs(w.angle)<.02,'reaching across centre must not invert steering')
}
for(const setting of [0,1,2]){
 optionsCC.wheel=setting
 const w=wheel(),range=[66,46,32][setting]*Math.PI/180
 w.step([null,hand(0)],0,1/90,false)
 for(let i=0;i<90;i++)w.step([null,hand(range)],0,1/90,false)
 assert(w.angle>1.34)
 for(let i=0;i<30;i++)w.step([null,null],0,1/90,false)
 assert(w.hands[1].held)
 w.step([null,hand(.2)],0,1/90,false)
 assert(w.angle>1.34,'no jump on tracking recovery')
 for(let i=0;i<60;i++)w.step([null,null],0,1/90,false)
 assert(!w.hands[1].held)
}
console.log('32 off-rim cases and 3 sensitivity/tracking cases OK')
