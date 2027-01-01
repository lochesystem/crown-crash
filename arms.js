// The headset gives us a seated origin, not a tracked torso. Translation
// follows the pilot. Looking sideways must not turn both shoulders.
export function pilotFrame(Vector) {
  const center=new Vector(), shoulder=new Vector()
  let basis=null
  return {
    update(base,offset,viewer,reference,yaw,up,rotation){
      center.copy(base)
      basis=rotation
      if(rotation){
        if(viewer)center.copy(viewer).sub(reference).applyAxisAngle(up,-yaw).add(base)
        center.add(offset)
      }
    },
    shoulder(sign,out){
      shoulder.set(sign*.205,-.175,.115).add(center)
      if(basis)shoulder.applyQuaternion(basis)
      return out.copy(shoulder)
    }
  }
}

// Equal-length two-link IK. Project the downward/outward elbow preference
// perpendicular to the reach. Ease into extension instead of snapping straight.
export function sleeveSolver(Vector,frame){
  const shoulder=new Vector(),elbow=new Vector(),axis=new Vector(),bend=new Vector()
  const z=new Vector(0,0,1)
  return (sign,lower,upper)=>{
    frame.shoulder(sign,shoulder)
    const wrist=lower.position
    axis.subVectors(wrist,shoulder)
    const reach=axis.length()
    if(reach<.0001)axis.set(0,0,-1)
    else axis.multiplyScalar(1/reach)
    // Rotate a down-and-out pole from forward to the reach direction.
    // This stays continuous when a free controller drops to the pilot's lap.
    bend.set(sign*.47,-1,0)
    if(axis.z<.9999){
      const k=bend.dot(axis)/(1-axis.z)
      bend.addScaledVector(axis,-k)
      bend.z+=k
    }else bend.addScaledVector(axis,-bend.dot(axis))
    const h2=.31*.31-reach*reach*.25
    const height=Math.sqrt(.5*(h2+Math.hypot(h2,.009)))
    elbow.copy(shoulder).lerp(wrist,.5).addScaledVector(bend.normalize(),height)
    axis.subVectors(elbow,wrist)
    lower.scale.set(sign,1,axis.length()/.268)
    lower.quaternion.setFromUnitVectors(z,axis.normalize())
    upper.position.copy(elbow)
    axis.subVectors(shoulder,elbow)
    upper.scale.z=axis.length()/.31
    upper.quaternion.setFromUnitVectors(z,axis.normalize())
  }
}

// A rounded fabric elbow overlaps the existing open end of the flight jacket.
export function jacketUpper(Geometry,Attribute){
  const g=new Geometry(),positions=[],uv=[],indices=[]
  const rings=[[-.074,.001],[-.067,.033],[-.05,.055],[-.028,.069],[0,.075],
    [.026,.076],[.036,.073],[.055,.078],[.074,.075],[.09,.079],[.104,.076],
    [.16,.08],[.206,.084],[.218,.081],[.235,.085],[.275,.088],[.31,.087],
    [.34,.079],[.366,.059],[.385,.03],[.39,.001]]
  const count=20
  rings.forEach(([z,r],i)=>{
    for(let k=0;k<=count;k++){
      const angle=2*Math.PI*k/count
      const radius=r*(1+.017*Math.sin(4*angle+50*z))
      positions.push(radius*Math.cos(angle),radius*Math.sin(angle),z)
      uv.push(k/count,z/.31)
      if(i&&k){
        const a=i*(count+1)+k,b=a-count-1
        indices.push(b-1,b,a,b-1,a,a-1)
      }
    }
  })
  g.setAttribute('position',new Attribute(new Float32Array(positions),3))
  g.setAttribute('uv',new Attribute(new Float32Array(uv),2))
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}
