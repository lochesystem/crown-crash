// One solver per hand. Angles in degrees, offsets in metres relative to the grip pivot.
export function makeGrasp(model, fingers, thumb, wrist, race) {
  const palm = model.getObjectByName('Palm')
  const px = palm.position.x, wx = wrist.x, pz = palm.position.z, wz = wrist.z
  const open = [[4,7,4],[10,16,7],[13,21,10],[17,24,12]]
  const fist = [[69,86,48],[71,88,52],[74,89,54],[77,90,56]]
  const stick = [[24,46,36],[58,37,32],[48,36,31],[34,27,25]]
  const throttle = [[43,35,28],[48,34,30],[44,35,29],[36,30,24]]
  const rim = [[60,47,34],[66,52,42],[60,50,38],[48,44,33]]
  const brake = [[57,39,30],[59,37,33],[46,36,31],[31,32,26]]
  const rad = Math.PI / 180
  const mix = (a,b,t) => a+(b-a)*t
  const state = new Float64Array(21)
  const aim = (idx,target,rate,dt) => {
    const prev = state[idx]
    return state[idx] = mix(prev,target,1-Math.exp(-rate*dt))
  }
  let first = true
  return function grasp(trigger, squeeze, touch, held, secondary, near, dt) {
    dt = first ? 1 : Math.max(0,dt)
    first = false
    const pose = race ? (secondary ? brake : rim) : (secondary ? throttle : stick)
    const dx = aim(19,held ? (race ? (secondary ? -.002 : -.011) : (secondary ? .005 : 0)) : 0,31,dt)
    const dz = aim(20,held && race && !secondary ? .004 : 0,31,dt)
    palm.position.x=px+dx
    palm.position.z=pz+dz
    wrist.x=wx+(race?dx:0)
    wrist.z=wz+dz
    for(let i=0;i<4;i++) {
      const input = i===0 ? trigger : squeeze
      const finger = fingers[i]
      const splay = aim(12+i,held ? 0 : (1.45-i)*4.4*(1-input)*(near ? .45 : 1),24,dt)
      for(let j=0;j<3;j++) {
        const free = mix(open[i][j]*(near ? .63 : 1),fist[i][j],Math.pow(input, .82+j*.27))
        const press = i===0 ? trigger*(race||secondary ? 1 : (j===0?7:5)) : squeeze*.8
        const target = held ? pose[i][j]+press : free
        const idx=3*i+j
        const closing = target>state[idx]
        const rate = (i===0 ? 40 : 26+2*i) * (closing ? 1-j*.18 : .74+j*.18)
        const flex = aim(idx,target,rate,dt)
        finger[j].rotation.set(j===0?splay*rad:0,0,flex*rad)
      }
    }
    // Opposition at the base, then flexion at MCP and IP. Release tip first.
    const opp = held ? (race ? (secondary ? .78 : .62) : (secondary ? .76 : .97)) : .52*squeeze+.26*touch
    const base = aim(16,opp,27,dt)
    const knuckle = aim(17,opp*.82+.18*touch,22,dt)
    const tip = aim(18,opp*.65+.35*touch,18,dt)
    thumb[0].rotation.set(rad*mix(-39,-1,base),0,rad*mix(-38,0,base))
    thumb[1].rotation.set(rad*mix(-10,0,knuckle),0,rad*mix(0,-11,knuckle))
    thumb[2].rotation.set(0,0,rad*mix(-8,-32,tip))
  }
}
