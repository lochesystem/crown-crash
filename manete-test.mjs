import {strict as assert} from 'node:assert'
import {manete} from './manete.js'
import {Vector3} from 'three'
const m=manete()
let pulses=0
const h={pos:m.pose(new Vector3()),grip:1}
const step=(value,grip=1,recovered=false)=>{
  h.pos.z=-.268-value*.116
  h.grip=grip
  m.track(h,{pulse(){pulses++}},recovered)
}
assert.ok(!m.active&&!m.stop)
step(0)
assert.ok(m.stop&&m.held)
step(.12)
assert.ok(m.stop)
step(.5)
assert.ok(Math.abs(m.value-.5)<1e-6)
step(1)
assert.equal(m.value,1)
step(1,0)
step(-1,0)
assert.ok(!m.held&&m.value===1)
step(1)
step(.06)
assert.ok(m.stop)
step(-1)
assert.equal(m.value,-1)
step(-.5,1,true)
assert.equal(m.value,-1)
assert.ok(pulses>=5)
m.reset(true)
step(0)
assert.ok(!m.active)
step(0,0)
h.held=true
step(0)
assert.ok(!m.held)
h.held=false
step(0)
assert.ok(!m.held)
step(0,0)
step(0)
assert.ok(m.stop)
