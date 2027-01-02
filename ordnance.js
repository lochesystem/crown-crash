// World-space batches: one alpha layer for soot and fire, one for luminous streaks.
// Expand in each eye's view plane. No full-screen flash or extra scene lights.
const vertexShader=`
 attribute vec3 tail, tint;
 attribute vec4 params;
 varying vec2 st;
 varying vec3 col;
 varying vec3 fx;
 void main(){
  vec4 a=viewMatrix*vec4(position,1.), b=viewMatrix*vec4(tail,1.);
  st=uv*2.-1.;col=tint;fx=params.yzw;
  vec4 p=a;
  if(params.z<.5){
   vec2 delta=a.xy*max(.01,-b.z)-b.xy*max(.01,-a.z);
   vec2 axis=length(delta)>.00001?normalize(delta):vec2(1.,0.);
   p=mix(b,a,uv.x);
   p.xy+=params.x*(vec2(-axis.y,axis.x)*st.y+axis*st.x);
  }else p.xy+=st*params.x;
  fx.x*=smoothstep(.28,1.25,-p.z);
  gl_Position=projectionMatrix*p;
 }`
const fragmentShader=`
 varying vec2 st;
 varying vec3 col,fx;
 float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float noise(vec2 p){
  vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
   mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);
 }
 void main(){
  float r=length(st), alpha=fx.x;
  vec3 c=col;
  if(fx.y<.5){
   float w=abs(st.y),u=st.x*.5+.5;
   float streak=(.38*exp(-4.*w*w)+.95*exp(-100.*w*w));
   alpha*=streak*smoothstep(0.,.85,u)*(1.-smoothstep(.86,1.,u));
   c=mix(col,vec3(1.),.7*exp(-85.*w*w)*u);
  }else if(fx.y<1.5){
   alpha*=exp(-5.7*r*r)*(1.-smoothstep(.76,1.,r));
  }else if(fx.y<2.5){
   vec2 p=st*2.7+fx.z;
   float grains=noise(p)*.56+noise(p*2.15)*.29+noise(p*5.)*.15;
   alpha*=(1.-smoothstep(.08,.91,r+.53*(.5-grains)))*(.5+.6*grains);
   c*=.6+.68*grains;
  }else{
   vec2 p=st*3.+fx.z;
   float fire=1.-r+.58*(noise(p)+.47*noise(p*2.7)-.72);
   alpha*=smoothstep(.09,.55,fire)*(1.-smoothstep(.77,1.,r));
   c=mix(vec3(.74,.105,.018),col,smoothstep(.18,.54,fire));
   c=mix(c,vec3(1.,.96,.72),smoothstep(.58,.95,fire));
  }
  gl_FragColor=vec4(c,clamp(alpha,0.,1.));
 }`
function layer(scene,T,capacity,add){
 const geometry=new T.Geometry()
 const attr=(name,size)=>{
  const a=new T.Attribute(new Float32Array(capacity*size*4),size)
  geometry.setAttribute(name,a);return a
 }
 const head=attr('position',3),tail=attr('tail',3),tint=attr('tint',3),uv=attr('uv',2),params=attr('params',4)
 const indices=[]
 for(let i=0;i<capacity*4;i+=4){
  indices.push(i,i+1,i+2,i,i+2,i+3)
  uv.setXY(i,0,0);uv.setXY(i+1,1,0);uv.setXY(i+2,1,1);uv.setXY(i+3,0,1)
 }
 geometry.setIndex(indices)
 const mat=new T.Shader({vertexShader,fragmentShader,transparent:true,depthWrite:false,
  blending:add?T.add:T.normal,toneMapped:false})
 const mesh=new T.Mesh(geometry,mat)
 mesh.name=add?'Weapon light':'Weapon plumes'
 mesh.visible=false;mesh.frustumCulled=false;mesh.renderOrder=add?26:25
 scene.add(mesh)
 let count=0
 return {
  put(a,b,width,color,opacity,style=1,seed=0){
   if(count>=capacity||opacity<.008)return
   const k=4*count++
   for(let j=k;j<k+4;j++){
    head.setXYZ(j,a.x,a.y,a.z);tail.setXYZ(j,b.x,b.y,b.z)
    tint.setXYZ(j,(color>>16)/255,((color>>8)&255)/255,(color&255)/255)
    params.setXYZW(j,width,opacity,style,seed)
   }
  },
  flush(){
   mesh.visible=count>0
   geometry.setDrawRange(0,count*6)
   if(count)for(const a of [head,tail,tint,params]){
    a.clearUpdateRanges();a.addUpdateRange(0,4*count*a.itemSize);a.needsUpdate=true
   }
   count=0
  }
 }
}
export function ordnance(scene,T,floor){
 const lights=layer(scene,T,512,true),clouds=layer(scene,T,220,false)
 const vec=()=>new T.Vector(),end=vec(),dir=vec(),tip=vec()
 const pool=Array.from({length:330},()=>({p:vec(),v:vec(),life:0}))
 const tracks=new WeakMap()
 let cursor=0,seed=715,time=0,generation=0
 function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 function emit(p,style,width,life,color,alpha,x=0,y=0,z=0){
  const q=pool[cursor++%pool.length]
  q.p.copy(p);q.v.set(x,y,z);q.age=0;q.life=life;q.style=style
  q.width=width;q.color=color;q.alpha=alpha;q.seed=rand()*77
 }
 function launch(round,at=round.o.position){
  let track=tracks.get(round)
  if(!track){track={prev:vec()};tracks.set(round,track)}
  track.prev.copy(at);track.distance=0;track.gen=generation
  if(round.type==='Mine')return
  const rocket=round.type==='Missile',large=round.o.scale.x>2
  const size=large?1.28:rocket?.74:.48
  emit(at,1,size,.095,0xff842a,.86)
  emit(at,3,size*.53,.082,0xffb42f,.95)
  emit(at,2,size*.66,.28,0x887c70,.38,0,1.3,0)
 }
 function impact(p,big){
  const s=big?1:.27
  emit(p,1,5*s,.26,0xff7826,.95)
  emit(p,3,2.65*s,.29,0xff9c1d,1,0,s*1.7,0)
  if(big)for(let j=0;j<6;j++){
   const a=j*1.047
   emit(p,3,.95+rand()*.94,.34+rand()*.22,0xff8320,.95,Math.cos(a)*3.8,1+rand()*4,Math.sin(a)*3.8)
  }
  for(let j=0;j<(big?8:2);j++)
   emit(p,2,(2+rand()*1.7)*s,(.88+rand()*.55)*(big?1:.48),big?0x413c38:0x9d8d77,.76,
    (rand()-.5)*6*s,(1.4+rand()*3.5)*s,(rand()-.5)*6*s)
  for(let j=0;j<(big?29:8);j++){
   const a=rand()*Math.PI*2,v=(5+rand()*15)*(big?1:.64)
   emit(p,0,big?.13:.085,.16+rand()*(big?.58:.2),j%3?0xff8127:0xffda70,1,
    Math.cos(a)*v,rand()*v,Math.sin(a)*v)
  }
 }
 function projectile(r,light){
  const p=r.o.position
  if(r.type==='Mine'){
   tip.copy(p);tip.y+=.22
   lights.put(tip,tip,.55,0xff3416,.53+.36*Math.sin(time*11))
   lights.put(tip,tip,.13,0xffc870,1)
   // Three rotating marker arcs trace the casing, not the damage radius.
   for(let j=0;j<3;j++){
    const a=j*2.094395+time*1.5
    tip.set(p.x+Math.cos(a)*.68,p.y+.06,p.z+Math.sin(a)*.68)
    end.set(p.x+Math.cos(a+.86)*.68,p.y+.06,p.z+Math.sin(a+.86)*.68)
    lights.put(tip,end,.095,0xff5520,.96,0)
   }
   return
  }
  let track=tracks.get(r)
  if(!track||track.gen!==generation){launch(r);track=tracks.get(r)}
  const dist=track.prev.distanceTo(p)
  track.distance+=dist
  dir.copy(r.v).normalize()
  if(r.type==='Missile'){
   end.copy(p).addScaledVector(dir,-Math.min(2.2,track.distance))
   tip.copy(p).addScaledVector(dir,-.5)
   lights.put(tip,end,.38,0x46baff,1,0)
   lights.put(tip,tip,.84,0x4bd6ff,.86)
   if(dist>.18&&dist<12){
    const count=Math.min(6,Math.ceil(dist/(light?1.25:.72)))
    for(let j=0;j<count;j++){
     tip.copy(track.prev).lerp(p,j/count)
     emit(tip,2,.56+rand()*.22,.56+rand()*.24,0xc8c3b9,.54,
      (rand()-.5)*.68,.45+rand()*.43,(rand()-.5)*.68)
    }
   }
  }else{
   const heavy=r.o.scale.x>2,w=heavy?.33:.135,color=heavy?0xff5317:0xffad32
   end.copy(p).addScaledVector(dir,-Math.min(track.distance,heavy?6:4.2))
   lights.put(p,end,w,color,1,0)
   lights.put(p,p,heavy?.72:.34,color,.84)
   lights.put(p,p,heavy?.25:.12,0xffefad,1)
  }
  track.prev.copy(p)
 }
 // Short-lived abilities share the tracer batch. The arc is fixed at hit
 // time and the expanding dust follows the arena floor, even on ramps.
 const arcs=Array.from({length:4},()=>({life:0,points:Array.from({length:15},vec)}))
 const waves=Array.from({length:4},()=>({life:0,origin:vec()}))
 function arc(vertices){
  const slot=arcs.find(b=>b.life<=0)||arcs[0]
  slot.life=.29
  slot.points.forEach((v,i)=>v.fromBufferAttribute(vertices,i))
 }
 function wave(origin){
  const slot=waves.find(w=>w.life<=0)||waves[0]
  slot.life=.48;slot.origin.copy(origin)
 }
 function abilities(dt,light){
  for(const a of arcs)if(a.life>0){
   const energy=Math.min(1,a.life*6)
   for(let i=1;i<a.points.length;i++){
    const from=a.points[i-1],to=a.points[i]
    lights.put(to,from,.28,0x448aff,energy,0)
    lights.put(from,to,.095,0xc2f8ff,energy,0)
    if(!light&&i%3===0){
     tip.copy(from);tip.y+=.4;tip.x+=.68*Math.sin(i);tip.z+=.68*Math.cos(i)
     lights.put(from,tip,.09,0x5bb4ff,energy*.84,0)
    }
   }
   a.life-=dt
  }
  for(const w of waves)if(w.life>0){
   const r=16*(1-w.life/.48),n=light?32:56
   for(let j=0;j<=n;j++){
    const a=j*2*Math.PI/n
    const x=w.origin.x+Math.cos(a)*r,z=w.origin.z+Math.sin(a)*r
    tip.set(x,floor(x,z)+.16,z)
    if(j)lights.put(end,tip,.26,0xffab36,Math.min(1,w.life*8),0)
    if(j%4===0&&j<n)clouds.put(tip,tip,1.14,0xb6844a,.55*w.life/.48,2,j+r*.22)
    end.copy(tip)
   }
   w.life-=dt
  }
 }
 function update(dt,rounds,light=false){
  dt=Math.min(dt,.1);time+=dt
  for(const r of rounds)if(r.life>0&&r.o.visible)projectile(r,light)
  abilities(dt,light)
  for(const q of pool){
   if(q.life<=0)continue
   const t=q.age/q.life,k=1-t
   if(k<=0){q.life=0;continue}
   const p=q.p,w=q.width
   if(q.style===0){
    end.copy(p).addScaledVector(q.v,-Math.min(q.age+.008,.045))
    lights.put(p,end,w,q.color,q.alpha*Math.sqrt(k),0)
    q.v.y-=19*dt
    if(p.y<floor(p.x,p.z)){q.life=0;continue}
   }else if(q.style===1)lights.put(p,p,w*(.85+.45*t),q.color,q.alpha*k*k)
   else if(q.style===2){
    if(!light||q.seed%2<1)clouds.put(p,p,w*(.49+1.19*t),q.color,q.alpha*k*k,2,q.seed+t*.54)
   }else clouds.put(p,p,w*(.66+.5*Math.sin(t*3.14)),q.color,q.alpha*Math.min(1,1.8*k),3,q.seed+t*.85)
   p.addScaledVector(q.v,dt);q.age+=dt
  }
  clouds.flush();lights.flush()
 }
 function reset(){
  for(const q of pool)q.life=0
  for(const wave of waves)wave.life=0
  for(const arc of arcs)arc.life=0
  generation++;cursor=0;clouds.flush();lights.flush()
 }
 return {launch,impact,arc,wave,update,reset}
}
