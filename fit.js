// Coordinates are metres in cabin space. Keep the head and both grips in sync.
export const seatBase = {x:0, y:0, z:.105}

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
      p.setX(i,x+Math.sign(x)*Math.max(0,Math.abs(x)-.43)*.61)
      p.setY(i,y+.45*Math.max(0,y)-.28*Math.max(0,-y-.55))
    }
    p.needsUpdate=true
    g.computeBoundingBox()
    g.computeBoundingSphere()
  })
}

// Widen the surrounding shell around the cabin origin for the driver's
// render pass. Keep all XR interaction points and the car physics unscaled.
export function cabinView(body,cabin,render){
  const {scale,position}=body
  const x=scale.x,y=scale.y,z=scale.z
  const cx=cabin.scale.x,cy=cabin.scale.y,cz=cabin.scale.z
  const px=position.x,py=position.y,pz=position.z
  const offset=cabin.position.clone()
  const wide=1.23,high=1.32
  offset.set(0,cabin.position.y*y*(1-high),0).applyQuaternion(body.quaternion)
  try{
    position.add(offset)
    scale.set(x*wide,y*high,z)
    cabin.scale.set(cx/wide,cy/high,cz)
    render()
  }finally{
    scale.set(x,y,z)
    position.set(px,py,pz)
    cabin.scale.set(cx,cy,cz)
    body.updateMatrixWorld(true)
  }
}
