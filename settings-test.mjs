import assert from 'node:assert/strict'
import {pages,preferences,settingsPanel,steerAxis} from './settings.js'
import {comfortState,comfortOverlay} from './comfort.js'
import * as T from 'three'
let value='{"steer":9,"master":0,"shadows":-1}'
const storage={getItem:()=>value,setItem:(k,v)=>{value=v}}
const prefs=preferences(storage),p=prefs.values
assert.equal(p.steer,1)
assert.equal(p.shadows,0)
assert.equal(p.master,0)
const panel=settingsPanel(prefs,()=>{})
const draw=()=>{
 const items=[]
 panel.draw({items,rect(){},text(){},navigate(){},focus:0})
 return items
}
panel.open()
for(const [i,[,,fields]] of pages.entries()){
 draw()[i].fn()
 const rows=draw()
 for(const [j,[id,,options]] of fields.entries()){
  const start=p[id]
  rows[j].adjust(1)
  assert(p[id]>=0&&p[id]<options.length)
  if(id!=='music'&&id!=='radar')assert.equal(preferences(storage).values[id],p[id])
  if(options.length===11&&start===10)assert.equal(p[id],10)
 }
 rows.at(-2).fn()
 for(const [id,,,initial] of fields)assert.equal(p[id],initial)
 panel.back()
}
assert(!preferences().persisted)
assert.equal(steerAxis(.11,p),0)
assert.equal(steerAxis(-.5,p),-.5)
assert(steerAxis(.5,{...p,steer:0})<.5)
assert(steerAxis(.5,{...p,steer:2})>.5)
const car={dir:new T.Vector3(0,0,1),vel:new T.Vector3(0,0,30),speed:30,group:new T.Group()}
const state=comfortState()
const step=(request=false)=>state.step(car,p,request,1/90)
assert.equal(step().shade,0)
car.nitro=true
assert.equal(step().shade,0)
p.vignette=3
for(let i=0;i<50;i++)step()
assert(step().shade>.4)
car.nitro=false
for(let i=0;i<180;i++)step()
assert(step().shade<.001)
p.vignette=0;p.roll=1
car.group.rotation.z=Math.PI
for(let i=0;i<30;i++)step()
assert(step().shade>.8)
p.rear=1
assert(!step(true).rear)
for(let i=0;i<7;i++)step(true)
assert(step(true).rear)
for(let i=0;i<25;i++)step()
assert.deepEqual([step().rear,step().fade],[false,0])
state.reset()
assert.equal(step().rear,false)
const scene=new T.Scene()
const overlay=comfortOverlay(scene,T.Mesh,T.PlaneGeometry,T.ShaderMaterial)
assert.throws(()=>overlay({shade:.5,fade:0},()=>{throw Error('draw')}))
assert.equal(scene.children[0].visible,false)
console.log('Settings and comfort OK')
