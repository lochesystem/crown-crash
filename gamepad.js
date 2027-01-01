// A controller can expose a standard D-pad, two raw axes or a single hat axis.
const pressed=(pad,i)=>!!pad?.buttons[i]?.pressed||pad?.buttons[i]?.value>.5
export function cross(pad){
 if(!pad)return [0,0]
 const x=+pressed(pad,15)-pressed(pad,14),y=+pressed(pad,13)-pressed(pad,12)
 if(x||y||pad.mapping==='standard')return [x,y]
 const axes=pad.axes||[]
 if(axes.length>=8&&(Math.abs(axes[6])>.7||Math.abs(axes[7])>.7))
  return [Math.round(axes[6]),Math.round(axes[7])]
 const h=axes[9]
 if(h>=-1&&h<=1&&Math.abs(h)>.08){
  const angle=Math.round((h+1)*3.5)*Math.PI/4
  return [Math.round(Math.sin(angle))||0,-Math.round(Math.cos(angle))||0]
 }
 return [0,0]
}
export function menuAxes(pad){
 const [x,y]=cross(pad)
 if(x||y)return [x,y]
 const a=pad?.axes[0]||0,b=pad?.axes[1]||0
 return Math.abs(a)>Math.abs(b)?[a,0]:[0,b]
}

// Keep the last actively used pad, even if an idle controller occupies slot 0.
export function padReader(){
 let selected=-1
 const wasActive=new Set()
 return pads=>{
  let first,current
  const valid=p=>p?.connected&&p.mapping!=='xr-standard'&&p.buttons.length>=8&&!/XR Controller/i.test(p.id||'')
  for(const p of pads||[]){
   if(!valid(p))continue
   first??=p
   const active=p.buttons.some(b=>b.pressed||b.value>.55)||menuAxes(p).some(v=>Math.abs(v)>.55)
   if(active&&!wasActive.has(p.index))selected=p.index
   if(active)wasActive.add(p.index)
   else wasActive.delete(p.index)
  }
  current=pads?.[selected]
  return valid(current)?current:first
 }
}

// Repeat directions only. An action like Play must wait for a fresh press.
export function directionRepeat(){
 let held='',next=0
 return (direction,now)=>{
  if(!direction){held='';return false}
  if(held!==direction){held=direction;next=now+390;return true}
  if(now<next)return false
  next=now+150
  return true
 }
}

// Follow the geometry of the keypad, paired buttons and vertical lists.
export function neighbor(items,index,dx,dy){
 const item=items[index]
 if(!item)return 0
 const row=items.filter(b=>b.y===item.y).sort((a,b)=>a.x-b.x)
 if(dx){
  if(row.length===1)return index
  return items.indexOf(row[(row.indexOf(item)+dx+row.length)%row.length])
 }
 const levels=[...new Set(items.map(b=>b.y))].sort((a,b)=>a-b)
 const y=levels[(levels.indexOf(item.y)+dy+levels.length)%levels.length]
 const center=item.x+item.w/2
 let best=Infinity,choice=index
 items.forEach((b,i)=>{
  if(b.y!==y)return
  const distance=row.length===1?b.x:Math.abs(b.x+b.w/2-center)
  if(distance<best){best=distance;choice=i}
 })
 return choice
}
