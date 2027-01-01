// Coordinates are metres in cabin space. Keep the head and both grips in sync.
export const seatBase = {x:0, y:0, z:.105}

// At rest the front of the headrest was only 21.5 mm behind the eyes.
// Keep the wheel, the tracked origin and the hand controls in place.
export const seatTravel=.42
function rearSpace(x,z){
  // Carry the backrest and headrest rigidly. Extend the cushion, floor,
  // roof and side panels behind the driver without moving the dashboard.
  const start=Math.abs(x)<.31 ? .12 : .18
  return seatTravel*Math.min(1,Math.max(0,z/start))
}

// Use the actual tyre vertices. A rotated bounding box or suspension link
// can extend below the rubber. Only the cached showroom clone is modified.
export function groundCar(model, vector, fallbackY) {
  model.updateMatrixWorld(true)
  const wheels=[]
  for(const part of model.children){
    if(!/^Wheel\d*$/.test(part.name)) continue
    let bottom=Infinity
    part.traverseVisible(mesh=>{
      const p=mesh.isMesh && mesh.geometry.attributes.position
      if(!p)return
      for(let i=0;i<p.count;i++){
        vector.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld)
        bottom=Math.min(bottom,vector.y)
      }
    })
    if(Number.isFinite(bottom))wheels.push({part,bottom})
  }
  if(!wheels.length){model.position.y=-fallbackY;return}
  const base=wheels.reduce((sum,w)=>sum+w.bottom,0)/wheels.length
  model.position.y=-base
  for(const {part,bottom} of wheels)part.position.y+=base-bottom
  model.updateMatrixWorld(true)
}

// Move the outer panels away from the driver while preserving the instruments.
export function openCabin(interior){
  const seen=new Set()
  interior.traverse(mesh=>{
    if(!mesh.isMesh)return
    const g=mesh.geometry,p=g.attributes.position
    if(seen.has(p))return
    seen.add(p)
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i)
      const z=p.getZ(i)
      p.setZ(i,z+rearSpace(x,z))
      p.setX(i,x+Math.sign(x)*Math.max(0,Math.abs(x)-.43)*.61)
      // Drop the footwell as a unit and extend the side panels below the dash.
      const floor=Math.min(1,Math.max(0,(-y-.49)/.22))
      const side=Math.min(1,Math.max(0,(Math.abs(x)-.30)/.025))
      const ledge=Math.min(1,Math.max(0,(-y-.39)/.055))
      const drop=Math.max(.16*floor,.12*side*ledge)
      p.setY(i,y+.45*Math.max(0,y)-.28*Math.max(0,-y-.55)-drop)
    }
    p.needsUpdate=true
    g.computeBoundingBox()
    g.computeBoundingSphere()
  })
}

// The original vehicle shell includes a floor of its own. Cut out only
// the part inside the driver's footwell, only for the cabin render pass.
const shellCache=new WeakMap()
function shellPanels(body,cabin){
  if(shellCache.has(body))return shellCache.get(body)
  const panels=[]
  const shell=body.getObjectByName('Body')||body.getObjectByName('Body_shell')
  shell?.traverse(mesh=>{
    if(!mesh.isMesh)return
    const original=mesh.material, cut=original.clone()
    cut.onBeforeCompile=shader=>{
      original.onBeforeCompile(shader)
      shader.uniforms.seatOrigin={value:cabin.position}
      shader.vertexShader='uniform vec3 seatOrigin; varying vec3 footwell;\n'+shader.vertexShader.replace(
        '#include <project_vertex>',
        'footwell = transformed - seatOrigin;\n#include <project_vertex>')
      shader.fragmentShader='varying vec3 footwell;\n'+shader.fragmentShader.replace(
        '#include <clipping_planes_fragment>',
        '#include <clipping_planes_fragment>\nif(footwell.y < -0.105 && abs(footwell.x)<0.59 && footwell.z > -0.82 && footwell.z < 0.94)discard;\nif(abs(footwell.x)<0.47 && footwell.y<0.25 && footwell.z > -0.82 && footwell.z < 0.09)discard;')
    }
    cut.customProgramCacheKey=()=>original.customProgramCacheKey()+'-driver-floor'
    panels.push({mesh,original,cut})
  })
  if(panels.length)shellCache.set(body,panels)
  return panels
}

// Widen the surrounding shell around the cabin origin for the driver's
// render pass. Keep all XR interaction points and the car physics unscaled.
export function cabinView(body,cabin,render){
  const {scale,position}=body
  const x=scale.x,y=scale.y,z=scale.z
  const cx=cabin.scale.x,cy=cabin.scale.y,cz=cabin.scale.z
  const px=position.x,py=position.y,pz=position.z
  const panels=shellPanels(body,cabin)
  const offset=cabin.position.clone()
  const wide=1.23,high=1.32
  offset.set(0,cabin.position.y*y*(1-high),0).applyQuaternion(body.quaternion)
  try{
    for(const p of panels)p.mesh.material=p.cut
    position.add(offset)
    scale.set(x*wide,y*high,z)
    cabin.scale.set(cx/wide,cy/high,cz)
    render()
  }finally{
    for(const p of panels)p.mesh.material=p.original
    scale.set(x,y,z)
    position.set(px,py,pz)
    cabin.scale.set(cx,cy,cz)
    body.updateMatrixWorld(true)
  }
}
