// Metres in cabin space. The grip slides along the rail, towards -Z to accelerate.
const x=-.399, y=-.312, z=-.268, travel=.116
export function manete(){
  let start, initial, armed=true
  return {
    active:false, held:false, value:0,
    get stop(){return this.active && this.value===0},
    get label(){return this.value===0?'PARAR':(this.value>0?'FRENTE ':'RÉ ')+Math.round(Math.abs(this.value)*100)+'%'},
    pose(out){return out.set(x,y,z-this.value*travel)},
    reset(block=false){
      this.held=this.active=false
      this.value=0
      armed=!block
    },
    track(hand,source,recovered){
      const p=hand.pos
      const distance=Math.hypot(p.x-x,p.y-y,p.z-z+this.value*travel)
      if(hand.grip<.28){this.held=false;armed=true}
      if(this.held && distance>.31){this.held=false;armed=false}
      const near=distance<.091
      if(!this.held && armed && hand.grip>.58){
        armed=false
        if(near && !hand.held && !hand.released){
          this.held=this.active=true
          recovered=true
          source.pulse?.()
        }
      }
      if(!this.held)return near
      if(recovered){start=p.z;initial=this.value}
      const raw=initial+(start-p.z)/travel
      // Hysteresis at the stop detent prevents accidental reversals.
      const a=Math.abs(raw)
      const next=a<(this.value===0?.17:.125)?0:a>.96?Math.sign(raw):raw
      if(next!==this.value && (next===0 || Math.abs(next)===1 || next*this.value<0))source.pulse?.()
      this.value=next
      return true
    }
  }
}

// Batch the fixed console and the sliding grip separately.
export function mountManete(root,{Group,Mesh,Box,Metal,Light,Plane,Texture,sRGB,merge}){
  const base=new Group(), handle=new Group()
  base.name='Manete'
  base.position.set(x,y,z)
  base.add(handle)
  root.add(base)
  const dark=new Metal({color:0x202731,metalness:.32,roughness:.55})
  const steel=new Metal({color:0xa7bac4,metalness:.72,roughness:.29})
  const rubber=new Metal({color:0x10141a,roughness:.83})
  const indicator=new Light({color:0xffc04c,toneMapped:false})
  function build(parent,draw){
    const batches=new Map()
    draw((mat,X,Y,Z,w,h,d,r=.003)=>{
      const part=new Box(w,h,d,1,r)
      part.translate(X,Y,Z)
      if(!batches.has(mat))batches.set(mat,[])
      batches.get(mat).push(part)
    })
    for(const [mat,parts] of batches)parent.add(new Mesh(merge(parts),mat))
  }
  build(base,box=>{
    box(dark,0,-.375,0,.139,.45,.337,.018)
    box(steel,0,-.159,0,.146,.018,.344,.008)
    box(dark,0,-.145,0,.14,.018,.34,.008)
    box(rubber,0,-.134,0,.032,.006,.284)
    for(const side of [-1,1]){
      box(steel,side*.021,-.131,0,.005,.008,.285)
      for(const end of [-1,1])box(steel,side*.055,-.135,end*.152,.009,.005,.009)
    }
  })
  build(handle,box=>{
    box(dark,0,-.12,0,.065,.023,.052,.009)
    box(steel,0,-.075,0,.021,.091,.022)
    box(rubber,0,0,0,.043,.123,.048,.019)
    for(const i of [-2,-1,0,1,2])box(dark,0,i*.015,0,.046,.009,.05,.004)
    for(const side of [-1,1])box(steel,0,side*.052,0,.049,.013,.055,.006)
    box(indicator,0,.061,0,.038,.006,.041)
    box(indicator,0,-.107,0,.073,.005,.009)
  })
  const canvas=document.createElement('canvas')
  canvas.width=160;canvas.height=1024
  const c=canvas.getContext('2d')
  c.fillStyle='#111921';c.fillRect(0,0,160,1024)
  c.textAlign='center';c.textBaseline='middle';c.font='bold 100px sans-serif'
  for(const [letter,at,color] of [['F',116,'#59ffe5'],['P',512,'#ffcf52'],['R',908,'#ff7460']]){
    c.fillStyle=color;c.fillText(letter,93,at);c.fillRect(0,at-8,32,16)
  }
  for(let i=-3;i<=3;i+=2)c.fillRect(0,512+i*99,19,6)
  const map=new Texture(canvas);map.colorSpace=sRGB;map.anisotropy=4
  const plate=new Mesh(new Plane(.043,.30),new Light({map,toneMapped:false}))
  plate.rotation.x=-Math.PI/2;plate.position.set(.047,-.135,0);base.add(plate)
  return control=>{
    handle.position.z=-control.value*travel
    indicator.color.setHex(control.value>0?0x59ffe5:control.value<0?0xff6040:0xffc04c)
  }
}
