// Static scenery only. This camera never moves the driver's head or a physics body.
export function cameraObstacles(blocks,layout){
 const solids=blocks.slice()
 if(layout?.tunnels){
  // The sign, service pipes and lamps extend beyond the physical tunnel roof.
  for(const [x,z,length,across] of layout.tunnels){
   const span=length+3.2
   solids.push([x,10,z,across?span:25,6,across?25:span])
   for(const side of [-10,10])
    solids.push([x+(across?0:side),4,z+(across?side:0),across?span:3.6,8,across?3.6:span])
  }
  for(const [x,,z,,h] of layout.smoke)
   solids.push([x,(h+11)/2,z,6.8,h+11,6.8])
  for(const [x,y,z,w,h,d] of blocks){
   if(w===28&&d===26)solids.push([x,h+1.65,z,w,3.3,d+1])
   if(w===25&&d===24)solids.push([x,6,z+9,14,7.5,1.5])
  }
 }
 return solids
}

// Segment vs. padded, rotated boxes in local space. A segment entirely inside
// a box also counts. Sample the shared heightfield for hills and launch ramps.
export function clearance(blocks,floor){
 const boxes=blocks.map(([x,y,z,w,h,d,yaw=0])=>({
  x,y,z,w:w/2,h:h/2,d:d/2,c:Math.cos(yaw),s:Math.sin(yaw),
  rx:(Math.abs(w*Math.cos(yaw))+Math.abs(d*Math.sin(yaw)))/2,
  rz:(Math.abs(d*Math.cos(yaw))+Math.abs(w*Math.sin(yaw)))/2
 }))
 return (a,b,pad=.68)=>{
  const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z
  const mx=a.x+dx/2,my=a.y+dy/2,mz=a.z+dz/2
  const ex=Math.abs(dx)/2+pad*1.42,ey=Math.abs(dy)/2+pad,ez=Math.abs(dz)/2+pad*1.42
  for(const o of boxes){
   if(Math.abs(mx-o.x)>ex+o.rx||Math.abs(mz-o.z)>ez+o.rz||Math.abs(my-o.y)>ey+o.h)continue
   const x=a.x-o.x,z=a.z-o.z
   let lo=0,hi=1
   for(let j=0;j<3;j++){
    const u=j===0?x*o.c-z*o.s:j===1?a.y-o.y:x*o.s+z*o.c
    const v=j===0?dx*o.c-dz*o.s:j===1?dy:dx*o.s+dz*o.c
    const r=pad+(j===0?o.w:j===1?o.h:o.d)
    if(Math.abs(v)<1e-8){if(Math.abs(u)>r){lo=2;break}continue}
    const center=-u/v,extent=r/Math.abs(v)
    lo=Math.max(lo,center-extent)
    hi=Math.min(hi,center+extent)
    if(lo>hi)break
   }
   if(lo<=hi)return false
  }
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/1.25))
  for(let i=0;i<=steps;i++){
   const t=i/steps
   if(a.y+dy*t<floor(a.x+dx*t,a.z+dz*t)+pad)return false
  }
  return true
 }
}

export function menuDirector(Vector,blocks,floor){
 const clear=clearance(blocks,floor)
 const aim=new Vector(),focus=new Vector(),last=new Vector(),lead=new Vector(),ahead=new Vector()
 const goal=new Vector(),sample=new Vector(),next=new Vector(),offset=new Vector()
 let ready=false,yaw=0,height=0,radius=0,timer=0
 return function follow(cam,target,velocity,dt,clock){
  focus.copy(target)
  focus.y=Math.max(focus.y+.48,floor(focus.x,focus.z)+1.35)
  const eye=cam.position
  const reset=!ready||focus.distanceToSquared(last)>35*35
  const orbit=clock*.087
  lead.set(velocity?.x||0,0,velocity?.z||0).multiplyScalar(.38).clampLength(0,13)
  ahead.copy(focus).add(lead)
  ahead.y=Math.max(ahead.y,floor(ahead.x,ahead.z)+1.35)
  if(!clear(focus,ahead,.2))ahead.copy(focus)
  function point(angle,r,h){
   sample.set(focus.x+Math.sin(angle)*r,focus.y+h,focus.z-Math.cos(angle)*r)
   sample.y=Math.max(sample.y,floor(sample.x,sample.z)+1.4)
   return sample
  }
  // Prefer a continuous travelling shot. Compare the current bearing, the
  // slow orbit, the vehicle's wake and alternate views at street/roof level.
  timer-=dt
  const blocked=!reset&&!clear(focus,eye,.28)
  if(reset||blocked||timer<=0||!clear(focus,point(yaw,radius,height),.6)){
   timer=.10
   let best=Infinity
   const oldYaw=reset?orbit:yaw
   const delta=Math.atan2(Math.sin(orbit-oldYaw),Math.cos(orbit-oldYaw))
   const resume=oldYaw+Math.max(-.048,Math.min(.048,delta))
   function offer(angle,r,h,penalty){
    const p=point(angle,r,h)
    const move=reset?0:eye.distanceTo(p)
    let score=penalty+move*.36+5*(1-Math.cos(angle-orbit))+4*(1-Math.cos(angle-oldYaw))
    if(score>=best||!clear(focus,p,.6))return
    if(!reset&&!clear(eye,p,.48))score+=32
    if(!clear(ahead,p,.45))score+=15
    // Account for the delay of the damped camera behind a fast car.
    if(!reset){
     next.copy(eye).lerp(p,.7).addScaledVector(lead,.48)
     if(!clear(eye,next,.4)||!clear(ahead,next,.35))score+=12
    }
    offset.copy(p).add(lead)
    if(!clear(p,offset,.6)||!clear(ahead,offset,.45))score+=10
    if(score<best){best=score;yaw=angle;radius=r;height=h}
   }
   // Walk back toward the orbit without snapping to the opposite side.
   offer(resume,25,11.5,-.65)
   for(let j=-3;j<16;j++){
    const angle=j===-3?orbit:j===-2?oldYaw:j===-1?Math.atan2(-lead.x,lead.z):j*Math.PI/8
    offer(angle,25,11.5,0)
    offer(angle,17,7,3)
    offer(angle,14,3.2,5)
    offer(angle,8,2.4,9)
    offer(angle,4,1.9,16)
   }
   if(!Number.isFinite(best)){
    // At a scrape the focus itself may be inside the safety margin.
    for(let j=0;j<16;j++){
     const angle=oldYaw+j*Math.PI/8
     const p=point(angle,6,2)
     const cost=reset?j:eye.distanceTo(p)
     if(cost<best&&clear(focus,p,.025)&&clear(p,p,.5)){
      best=cost;radius=6;height=2;yaw=angle
     }
    }
    if(!Number.isFinite(best)){radius=0;height=1.5;yaw=oldYaw}
   }
  }
  goal.copy(point(yaw,radius,height))
  if(reset)next.copy(goal)
  else{
   next.copy(eye).lerp(goal,1-Math.exp(-dt*5))
   // Round a corner by retracting the boom towards the car before extending
   // on the new side. Never interpolate through a wall to a valid endpoint.
   if(!clear(eye,next,.38)||!clear(focus,next,.28)||next.distanceToSquared(focus)<16){
    let found=false
    // For an occluded corner, first slide along the wall on the
    // visible side. Pick the nearest reachable point to avoid a zoom.
    let cost=Infinity
    if(blocked||next.distanceToSquared(focus)<16){
     for(let j=0;j<12;j++){
      const angle=j*Math.PI/6
      for(const r of [1.5,3,5]){
       sample.copy(eye)
       sample.x+=r*Math.sin(angle);sample.z+=r*Math.cos(angle)
       const score=r+.15*sample.distanceTo(goal)
       if(score<cost&&sample.distanceToSquared(focus)>=16&&clear(eye,sample,.3)&&clear(focus,sample,.28)){
        cost=score;next.copy(sample);found=true
       }
      }
     }
    }
    for(let j=1;!found&&j<12;j++){
     sample.copy(next).lerp(focus,j/12)
     if(sample.distanceToSquared(focus)>=16&&clear(eye,sample,.35)&&clear(focus,sample,.25)){
      next.copy(sample);found=true;break
     }
    }
    // A sudden handoff behind a wall can disconnect the two views. Cut
    // directly to a visible angle instead of flying through the building.
    if(!found)next.copy(goal)
    timer=0
   }
  }
  eye.copy(next)
  if(reset)aim.copy(focus)
  else{
   aim.lerp(focus,1-Math.exp(-dt*11))
   offset.subVectors(aim,focus).clampLength(0,Math.min(2.6,eye.distanceTo(focus)*.13))
   aim.copy(focus).add(offset)
  }
  cam.lookAt(aim)
  cam.rotateY(.24)
  last.copy(focus)
  ready=true
 }
}
