// Derive movement from the car, never from the player's head or hands.
export function motionLevel(car,previousSpeed,dt){
 const speed=Math.abs(car.speed)
 const accel=Math.abs(speed-previousSpeed)/Math.max(.01,dt)
 const slip=Math.abs(car.vel.x*car.dir.z-car.vel.z*car.dir.x)
 return Math.min(1,Math.max(0,(Math.abs(car.yawRate||0)-.24)/1.8,
   (accel-6)/26,(slip-2)/14,car.nitro?.58:0))
}
export function comfortState(){
 let lastSpeed=0,angle=null,shade=0,fade=0,rear=false
 return {
  reset(){angle=null;shade=fade=0;rear=false},
  step(car,prefs,requested,dt){
   const heading=Math.atan2(car.dir.x,car.dir.z)
   const delta=heading-(angle??heading)
   const rate=Math.abs(Math.atan2(Math.sin(delta),Math.cos(delta)))/Math.max(dt,.01)
   const amount=angle===null?0:Math.max(motionLevel(car,lastSpeed,dt),Math.min(1,Math.max(0,(rate-.24)/1.8)))
   angle=heading;lastSpeed=Math.abs(car.speed)
   const q=car.group.quaternion
   const tilt=prefs.roll?Math.min(1,Math.max(0,2*(q.x*q.x+q.z*q.z)-.38)):0
   const target=Math.max(tilt*.9,amount*[0,.32,.56,.8][prefs.vignette])
   shade+=(target-shade)*(1-Math.exp(-dt*(target>shade?9:4)))
   if(!prefs.rear){rear=requested;fade=0}
   else if(requested!==rear){
    fade=Math.min(1,fade+dt/.085)
    if(fade>=1)rear=requested
   }else fade=Math.max(0,fade-dt/.12)
   return {rear,fade,shade}
  }
 }
}

// Render once in the main pass, using each eye's asymmetric projection.
export function comfortOverlay(scene,Mesh,Plane,Shader){
 const uniforms={shade:{value:0},fade:{value:0}}
 const overlay=new Mesh(new Plane(2,2),new Shader({
  uniforms,transparent:true,depthWrite:false,depthTest:false,toneMapped:false,
  vertexShader:`varying vec2 rayXY;
    void main(){
      rayXY=(position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
      gl_Position=vec4(position.xy,0.,1.);
    }`,
  fragmentShader:`varying vec2 rayXY;
    uniform float shade, fade;
    void main(){
      float edge=smoothstep(mix(.76,.32,shade),1.28,length(rayXY));
      gl_FragColor=vec4(0.,0.,0.,mix(shade*edge,1.,fade));
    }`
 }))
 overlay.frustumCulled=false;overlay.renderOrder=10000;overlay.visible=false
 overlay.name='VR comfort'
 scene.add(overlay)
 return (state,draw)=>{
  uniforms.shade.value=state.shade;uniforms.fade.value=state.fade
  overlay.visible=state.shade>.003||state.fade>0
  try{draw()}finally{overlay.visible=false}
 }
}
