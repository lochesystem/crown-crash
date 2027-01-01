// Touch R3 shares one button between map and rear view. Poll only in a live match.
export function rearGesture(holdMs=180) {
  let down=null, held=false, blocked=false
  return function poll(pressed, time, active=true, connected=true) {
    if (!active || !connected) {
      down=null
      held=false
      blocked=!!pressed && connected
      return 0
    }
    if (blocked) { blocked=!!pressed; return 0 }
    if (pressed) {
      if (down===null) down=time
      if (time-down>=holdMs) held=true
      return held ? 2 : 0
    }
    const tap=down!==null && !held && time-down<holdMs
    down=null
    held=false
    return tap ? 1 : 0
  }
}

// Rotate around the tracked viewer, not the origin of the Quest play space.
export function reverseSeat(rig,head) {
  const {x,z}=head
  const c=Math.cos(rig.rotation.y),s=Math.sin(rig.rotation.y)
  rig.position.x+=2*(c*x+s*z)
  rig.position.z+=2*(c*z-s*x)
  rig.rotation.y+=Math.PI
}

export function cockpitMirrors(T,scene,renderer,cabin,sky,rig) {
  const {Mesh,Group,Geometry,Attribute,Material,Camera,Target,Box,Vector,Quaternion,srgb}=T
  const frameMat=new Material({color:0x151c23,toneMapped:false})
  const edgeMat=new Material({color:0x778896,toneMapped:false})
  const glassMat=target=>new Material({map:target.texture,color:0xf1faff,toneMapped:false})
  function panel(w,h,cut,flip=false) {
    const g=new Geometry(), pos=[],uv=[],idx=[]
    const corners=[[-w+cut,-h],[w-cut,-h],[w,-h+cut],[w,h-cut],[w-cut,h],[-w+cut,h],[-w,h-cut],[-w,-h+cut]]
    corners.forEach(([x,y],i)=>{
      pos.push(x,y,0)
      uv.push(.5+(flip?-x:x)/(2*w),.5+y/(2*h))
      if(i>1) idx.push(0,i-1,i)
    })
    g.setAttribute('position',new Attribute(new Float32Array(pos),3))
    g.setAttribute('uv',new Attribute(new Float32Array(uv),2))
    g.setIndex(idx)
    return g
  }
  const rim=panel(.144,.080,.019),gasket=panel(.138,.074,.016),glass=panel(.128,.064,.012,true)
  const sides=[-1,1].map(sign=>{
    const mount=new Group()
    mount.name=sign<0?'Retrovisor esquerdo':'Retrovisor direito'
    cabin.add(mount)
    const target=new Target(256,128,{depthBuffer:true,generateMipmaps:false})
    target.texture.colorSpace=srgb
    target.texture.generateMipmaps=false
    const screen=new Mesh(glass,glassMat(target))
    screen.position.z=.006
    const seal=new Mesh(gasket,frameMat)
    seal.position.z=.003
    const housing=new Mesh(new Box(.275,.147,.052),frameMat)
    housing.position.z=-.027
    const arm=new Mesh(new Box(1,.023,.029),frameMat)
    mount.add(housing,new Mesh(rim,edgeMat),seal,screen,arm)
    const camera=new Camera(46,2,.09,132)
    return {mount,sign,screen,target,camera,arm}
  })
  const pos=new Vector(), q=new Quaternion()
  let last=null, next=0, due=0, quality=-1
  function fit(car) {
    for(const {mount,sign,arm,screen} of sides) {
      const stock=car.k===0
      const [x,y,z]=stock ? [1.045,-.259,-.862]
        : car.k===3 ? [.671,-.137,-.752]
        : car.k===4 ? [.719,.096,-.81]
        : [.876,-.175,-.81]
      mount.position.set(sign*x,y,z)
      mount.rotation.y=-sign*.29
      arm.visible=!stock
      arm.scale.x=.24
      arm.rotation.z=.48*sign
      arm.position.set(-sign*.207,-.081,-.045)
      if(car.k===4){
        arm.scale.x=.16
        arm.rotation.z=Math.PI/2
        arm.position.set(sign*.05,-.142,-.022)
      }
      screen.visible=false
    }
    next=0;due=0;last=car
  }
  function refresh(car,time,vr,level) {
    if(last!==car)fit(car)
    const tier=Math.min(2,Math.max(0,level|0))
    if(tier!==quality){
      quality=tier
      const width=[256,192,144][tier]
      for(const side of sides){
        side.target.setSize(width,width/2)
        side.screen.visible=false
      }
      due=0
    }
    if(time+.00001<due)return
    const {mount,sign,screen,target,camera}=sides[next]
    next=1-next
    const hz=vr?[20,14,9][tier]:[24,18,12][tier]
    due=Math.max(due+.5/hz,time+.25/hz)
    mount.getWorldPosition(pos)
    cabin.getWorldQuaternion(q)
    camera.position.copy(pos)
    camera.quaternion.copy(q)
    camera.rotateY(Math.PI+sign*.37)
    camera.rotateX(-.105)
    const previous=renderer.getRenderTarget(),xr=renderer.xr.enabled
    const shadow=renderer.shadowMap, auto=shadow.autoUpdate, dirty=shadow.needsUpdate
    const visible=car.group.visible,scale=sky.scale.x,rigVisible=rig.visible
    try {
      renderer.xr.enabled=false
      shadow.autoUpdate=shadow.needsUpdate=false
      rig.visible=false
      car.group.visible=false
      sky.scale.setScalar(.27)
      renderer.setRenderTarget(target)
      renderer.render(scene,camera)
      screen.visible=true
    } finally {
      renderer.setRenderTarget(previous)
      renderer.xr.enabled=xr
      shadow.autoUpdate=auto
      shadow.needsUpdate=dirty
      rig.visible=rigVisible
      car.group.visible=visible
      sky.scale.setScalar(scale)
    }
  }
  return {refresh,sides,reset(){last=null}}
}
