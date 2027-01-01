// A distant barrier still needs legs. Reuse the atlas UVs on all three boxes.
export function fenceProxy(Box){
 const parts=[new Box(4.5,.49,.21),...[-1,1].map(side=>
  new Box(.16,1.2,.32).translate(side*1.88,-.336,0))]
 const triangles=parts.map(part=>part.toNonIndexed())
 const result=triangles[0]
 for(const key of ['position','normal','uv']){
  const values=triangles.flatMap(g=>Array.from(g.attributes[key].array))
  const attr=result.attributes[key]
  result.setAttribute(key,new attr.constructor(new Float32Array(values),attr.itemSize))
 }
 return result
}

// Fit once per arena and detail level. The server continues to use the original
// pickup volumes. The render mesh sits on the actual terrain beneath its base.
export function groundPose(matrix,geometry,position,floor,up,normal,rotation,point){
 const {x,z}=position
 if(!geometry.boundingBox)geometry.computeBoundingBox()
 const box=geometry.boundingBox
 const w=(box.max.x-box.min.x)/2,d=(box.max.z-box.min.z)/2
 normal.set((floor(x-w,z)-floor(x+w,z))/(2*w),1,
            (floor(x,z-d)-floor(x,z+d))/(2*d)).normalize()
 matrix.makeRotationFromQuaternion(rotation.setFromUnitVectors(up,normal))
 const vertices=geometry.attributes.position
 let y=-Infinity
 for(let i=0;i<vertices.count;i++){
  point.fromBufferAttribute(vertices,i).applyMatrix4(matrix)
  y=Math.max(y,floor(x+point.x,z+point.z)-point.y)
 }
 return matrix.setPosition(x,y-.006,z)
}
