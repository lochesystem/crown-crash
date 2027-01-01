// Shared geometry helpers for the browser and the authoritative race worker.
export const cityCircuit=[[64,0],[64,-64],[-64,-64],[-64,64],[0,64]]
export const cityStart=[[0,-12],[-8,46],[32,2],[-28,5],[21,-5],[-61,35]]
export const drops=[[23,-9],[-6,10],[8,18],[-17,-9],[-63,33],[46,8],[0,52],[0,-36],[-60,-5],[62,-49],[-36,61],[4,-65],[-58,-142],[-122,78],[56,146],[120,-86],[0,-126],[-133,-78],[92,124],[0,172],[-162,7],[152,59],[64,-158],[-8,-174],[-138,123],[-82,-129],[189,-25],[-185,-28]]
export function cityProp(i){
 const n=Math.floor(i/4),a=i%4
 const road=(n%5-2)*64+(a<2?-1:1)*11
 const block=(Math.floor(n/5)-1.5)*64+(a%2)*3
 return n%2?[road,block]:[block,road]
}
// Roofs still block projectiles and airborne vehicles. Keep their passages open for bots.
export const groundBlocks=blocks=>blocks.filter(([,y,,w,h])=>y<=h/2+.01)
export const plantDrops=[[23, -9], [-6, 10], [8, 18], [-17, -9], [-63, 33], [46, 8], [0, 52], [0, -36], [-60, -5], [62, -49], [-36, 61], [4, -65], [0, -92], [-96, 0], [96, 64], [120, -86], [0, -126], [-133, -78], [92, 124], [0, 172], [-162, 7], [152, 59], [64, -158], [-8, -174], [-138, 123], [-82, -129], [189, -25], [-185, -28]]
export const plantProps=[[-96.0, -141], [-93.0, -141], [-96.0, -115], [-93.0, -115], [-77, -96.0], [-77, -93.0], [-51, -96.0], [-51, -93.0], [-96.0, -13], [-93.0, -13], [-96.0, 13], [-93.0, 13], [51, -96.0], [51, -93.0], [77, -96.0], [77, -93.0], [-96.0, 115], [-93.0, 115], [-96.0, 136], [-93.0, 136], [-141, -32.0], [-141, -29.0], [-115, -32.0], [-115, -29.0], [-32.0, -77], [-29.0, -77], [-32.0, -51], [-29.0, -51], [-13, -32.0], [-13, -29.0], [13, -32.0], [13, -29.0], [-32.0, 51], [-29.0, 51], [-32.0, 77], [-29.0, 77], [115, -32.0], [115, -29.0], [141, -32.0], [141, -29.0], [32.0, -141], [35.0, -141], [32.0, -115], [35.0, -115], [-77, 32.0], [-77, 35.0], [-51, 32.0], [-51, 35.0], [32.0, -13], [35.0, -13], [32.0, 13], [35.0, 13], [51, 32.0], [51, 35.0], [77, 32.0], [77, 35.0], [32.0, 115], [35.0, 115], [32.0, 141], [35.0, 141], [-141, 96.0], [-141, 99.0], [-115, 96.0], [-115, 99.0], [96.0, -77], [99.0, -77], [96.0, -51], [99.0, -51], [-13, 96.0], [-13, 99.0], [13, 96.0], [13, 99.0], [96.0, 51], [99.0, 51], [96.0, 77], [99.0, 77], [115, 96.0], [115, 99.0], [141, 96.0], [141, 99.0]]
export function placeItems(items,floor,city,props=false){
 items.forEach((item,i)=>{
   const p=item.o.position
   item.original??=[p.x,p.z]
   const [x,z]=city===2?(props?plantProps[i]:plantDrops[i]):city?(props?cityProp(i):drops[i]):item.original
   p.set(x,floor(x,z)+(props?(item.type==='Fence'?.94:.69):.98),z)
   item.x=undefined
 })
}
// Test a swept line against blocks expanded by a vehicle-width margin.
function clear(blocks,x,z,u,v){
 const dx=u-x||1e-7,dz=v-z||1e-7
 for(const [a,,b,w,,d] of blocks){
   const r=w/2+3,s=d/2+3
   const X=(a-x)/dx,Z=(b-z)/dz,W=r/Math.abs(dx),D=s/Math.abs(dz)
   if(Math.max(0,X-W,Z-D)<Math.min(1,X+W,Z+D))return false
 }
 return true
}
export function streets(blocks){
 const points=[]
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)
   if(i*i+j*j<=13)points.push([i*64,j*64])
 const cost=points.map(([x,z])=>points.map(([u,v])=>clear(blocks,x,z,u,v)?Math.hypot(x-u,z-v):Infinity))
 for(let k=0;k<points.length;k++)for(const row of cost)for(let j=0;j<row.length;j++)row[j]=Math.min(row[j],row[k]+cost[k][j])
 return (car,dir,dt)=>{
   const {x,z}=car.p, ai=car.ai
   ai.plan=(ai.plan||0)-dt
   if(ai.plan<=0||ai.next&&Math.hypot(ai.next[0]-x,ai.next[1]-z)<9){
     ai.plan=.26
     ai.next=null
     const u=x+dir.x,v=z+dir.z
     if(!clear(blocks,x,z,u,v)){
       let end=0,best=Infinity
       points.forEach(([a,b],j)=>{const d=Math.hypot(a-u,b-v);if(d<best){best=d;end=j}})
       best=Infinity
       points.forEach(([a,b],j)=>{
         const distance=Math.hypot(a-x,b-z)
         if(distance<8)return
         const score=distance+cost[j][end]-.03*distance
         if(score<best&&clear(blocks,x,z,a,b)){best=score;ai.next=points[j]}
       })
     }
   }
   if(ai.next)dir.set(ai.next[0]-x,0,ai.next[1]-z)
 }
}

export function drawBlocks(ctx,blocks,project){
 ctx.save()
 ctx.fillStyle='#a4b9c644'
 for(const [x,,z,w,,d] of blocks){
   ctx.beginPath()
   for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
     const [u,v]=project({x:x+a*w/2,z:z+b*d/2})
     ctx.lineTo(u,v)
   }
   ctx.closePath()
   ctx.fill()
 }
 ctx.restore()
}

// Thin, windblown smoke over a few bombed roofs. Shared texture, no shadow pass.
export function smoke(scene,blocks,{Mesh,Plane,Basic,CanvasTexture,random},indices=[3,7,14,18]){
 const canvas=document.createElement('canvas')
 canvas.width=256;canvas.height=512
 const ctx=canvas.getContext('2d'),rand=random(135)
 for(let i=0;i<220;i++){
   const t=rand(),x=55+112*t+(rand()-.5)*(24+80*t),y=520-538*t
   const r=12+rand()*26+t*33,c=Math.floor(36+rand()*36+50*t)
   const g=ctx.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,'rgba('+c+','+(c-4)+','+(c-6)+','+(.34*(1-t))+')')
   g.addColorStop(1,'rgba(55,46,43,0)')
   ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 const mat=new Basic({map:new CanvasTexture(canvas),transparent:true,opacity:.72,depthWrite:false,toneMapped:false})
 const plane=new Plane(38,76)
 const columns=indices.map(i=>{
   const [x,,z,,h]=blocks[i]
   const plume=new Mesh(plane,mat)
   plume.position.set(x,h+28,z)
   scene.add(plume)
   return plume
 })
 return (time,eye,enabled=true)=>{
   mat.visible=enabled
   if(!enabled)return
   for(const p of columns){
     p.rotation.y=Math.atan2(eye.x-p.position.x,eye.z-p.position.z)
     p.rotation.z=Math.sin(.38*time+p.position.x)*.04
   }
 }
}
