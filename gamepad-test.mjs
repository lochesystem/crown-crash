import assert from 'node:assert/strict'
import {cross,menuAxes,padReader,directionRepeat,neighbor} from './gamepad.js'
const pad=(index,mapping='standard')=>({
 index,mapping,id:'GameSir',connected:true,axes:[0,0,0,0],
 buttons:Array.from({length:17},()=>({pressed:false,value:0}))
})
const read=padReader(),idle=pad(0),xr=pad(1,'xr-standard'),player=pad(3)
const pads=[idle,xr,null,player]
assert.equal(read(pads),idle)
xr.buttons[0].pressed=true
assert.equal(read(pads),idle)
player.buttons[13].pressed=true
assert.equal(read(pads),player)
assert.deepEqual(menuAxes(player),[0,1])
player.buttons[13].pressed=false
assert.equal(read(pads),player)
player.axes=[-.84,.36]
assert.deepEqual(menuAxes(player),[-.84,0])
player.buttons[12].pressed=true
assert.deepEqual(menuAxes(player),[0,-1])
player.connected=false
assert.equal(read(pads),idle)
assert.equal(read([null,xr]),undefined)
const raw=pad(0,'')
raw.axes=[0,0,0,0,0,0,1,0]
assert.deepEqual(cross(raw),[1,0])
raw.axes=[0,0,0,0,0,0,0,0,0,-1]
assert.deepEqual(cross(raw),[0,-1])
raw.axes[9]=3.28
assert.deepEqual(cross(raw),[0,0])
const repeat=directionRepeat()
assert(repeat('down',0))
assert(!repeat('down',320))
assert(repeat('down',390))
assert(!repeat('down',465))
assert(repeat('down',541))
assert(repeat('up',558))
assert(!repeat('',560))
assert(repeat('up',562))
const keys=Array.from({length:10},(_,i)=>({x:(i%5)*84,y:Math.floor(i/5)*73,w:76}))
keys.push({x:0,y:146,w:412})
assert.equal(neighbor(keys,2,0,1),7)
assert.equal(neighbor(keys,7,1,0),8)
assert.equal(neighbor(keys,5,-1,0),9)
assert.equal(neighbor(keys,7,0,1),10)
assert.equal(neighbor(keys,10,0,1),0)
assert.equal(neighbor(keys,10,1,0),10)
console.log('Controller navigation OK')
