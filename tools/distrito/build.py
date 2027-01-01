"""Run from the repository root. +Y up, metres. Fixed seed, one mesh per city block."""
from math import *
from random import Random
from terreno import distribuir,terreno
from pathlib import Path
import json,struct,numpy as np
from PIL import Image, ImageDraw, ImageFilter
rng=Random(802); R=rng.uniform; pick=rng.choice
data=bytearray()
doc=dict(asset={'version':'2.0'},scenes=[dict(nodes=[])],scene=0,nodes=[],meshes=[],accessors=[],bufferViews=[])
def buf(v,typ='VEC3',fmt='f',normalized=False):
 a=np.asarray(v,dtype=fmt);i=len(doc['accessors'])
 while len(data)%4:data.append(0)
 doc['bufferViews'].append(dict(buffer=0,byteOffset=len(data),byteLength=a.nbytes));data.extend(a.tobytes())
 d=dict(bufferView=i,componentType={'f':5126,'I':5125,'B':5121}[fmt],type=typ,count=len(a))
 if typ=='VEC3' and fmt=='f':d.update(min=a.min(0).tolist(),max=a.max(0).tolist())
 if normalized:d['normalized']=True
 doc['accessors'].append(d);return i
def mesh(name,attr,idx):
 n=len(doc['nodes']);doc['scenes'][0]['nodes'].append(n)
 doc['nodes'].append(dict(name=name,mesh=n));doc['meshes'].append(dict(primitives=[dict(attributes=attr,indices=buf(idx,'SCALAR','I'))]))
def save():
 while len(data)%4:data.append(0)
 doc['buffers']=[dict(byteLength=len(data))]
 js=json.dumps(doc,separators=(',',':')).encode()
 js+=b' '*(-len(js)%4)
 Path('distrito.glb').write_bytes(struct.pack('<4s4I',b'glTF',2,28+len(js)+len(data),len(js),0x4e4f534a)+js+struct.pack('<I4s',len(data),b'BIN\0')+data)
# Asphalt folds at fault lines. The lip is followed by a shorter downhill face.
ramps=[(0,-96,0,1),(64,32,0,-1),(-64,96,0,1),(128,-32,0,1),(-128,-32,0,-1),(-32,0,1,1),(96,64,1,-1),(-96,-64,1,1),(32,128,1,-1)]
def height(x,z):
 for X,Z,ax,s in ramps:
  u,v=(z-Z,x-X) if ax else (x-X,z-Z)
  t=v*s
  if abs(u)<12 and -20<=t<=12:
   return [0,.15,.55,1.25,2.3,3.6,2.4,.76,0][(t+20)//4]*min(1,(12-abs(u))/8)
 return terreno(x,z,(-235,-235,235,235),amplitude=.6)
grid=range(-256,257,4);pts=[(x,height(x,z),z) for z in grid for x in grid]
flat=[];jumps=[]
for j in range(128):
 for i in range(128):
  k=j*129+i;idx=[k,k+129,k+1,k+1,k+129,k+130]
  (jumps if any(pts[m][1] for m in idx) else flat).extend(idx)
a=dict(POSITION=buf(pts),TEXCOORD_0=buf([((x+256)/512,(z+256)/512) for x,y,z in pts],'VEC2'))
mesh('Ground',a,flat);mesh('Jumps',a,jumps)
# Static shells, one draw per block. Each atlas tile has an inset for mip filtering.
verts=[];cols=[];idx=[];uv=[]
def batch(name):
 mesh(name,dict(POSITION=buf(verts),COLOR_0=buf(cols,'VEC3','B',True),TEXCOORD_0=buf(uv,'VEC2')),idx)
 verts.clear();cols.clear();idx.clear();uv.clear()
def face(points,tile,f=1,tex=None):
 n=len(verts);verts.extend(points)
 tint=tuple(max(1,min(255,int(253*c))) for c in (f if type(f)==tuple else (f,)*3))
 cols.extend([tint]*len(points))
 for a,b in (tex or [(0,1),(1,1),(1,0),(0,0)])[:len(points)]:
  uv.append(((tile%4*512+6+500*a)/2048,(tile//4*256+6+244*b)/2048))
 for i in range(2,len(points)):idx.extend([n,n+i-1,n+i])
def box(x,y,z,w,h,d,t,f=1,angle=0,slope=0):
 a,b=cos(angle),sin(angle)
 v=[(x+X*a+Z*b,y+Y+X*slope,z-X*b+Z*a) for X,Y,Z in [(-w/2,-h/2,d/2),(w/2,-h/2,d/2),(w/2,h/2,d/2),(-w/2,h/2,d/2),(-w/2,-h/2,-d/2),(w/2,-h/2,-d/2),(w/2,h/2,-d/2),(-w/2,h/2,-d/2)]]
 for ids,q in [([0,1,2,3],1),([5,4,7,6],1),([1,5,6,2],.76),([4,0,3,7],.76),([3,2,6,7],.94),([4,5,1,0],.33)]:face([v[i] for i in ids],t,f*q)
def drum(x,y,z,r,h,t,n=12,top=1):
 for k in range(n):
  a,b=k*2*pi/n,(k+1)*2*pi/n
  p=lambda a,v:(x+sin(a)*r*(top if v else 1),y+h*v,z+cos(a)*r*(top if v else 1))
  face([p(a,0),p(b,0),p(b,1),p(a,1)],t)
  face([p(a,1),p(b,1),(x,y+h,z)],6,.53)
solid=json.loads(Path('distrito.json').read_text())
# cinema, motor court, foundry, station, garage, financial tower, market, tenement
forms=[4,2,7,3,5,6,1,2,0,5,4,7,3,5,1,6,2,0,7,4,1,3,6]
for order,((x,_,z,W,H,D,_),kind) in enumerate(zip(solid,forms)):
 w=W-2;d=D-2
 floors=round(H/3.8)
 base=[2,0,1,3,4,6,2,1][kind]
 stripe=[5,4,6,5,7,4,5,6][kind]
 # Worn plinth, basement and exposed central service core
 box(x,.25,z,w+1.95,.49,d+1.95,31,.62)
 box(x,2,z,w-.7,3.94,d-.7,3,.44)
 box(x,H*.42,z,w*.47,H*.84,d*.48,3,.41)
 setback=kind in [0,1,5,7]
 # Split-level setbacks and stepped, partly sheared roofline
 for level in range(1,floors):
  y=level*3.8+.3
  inset=(1.6 if setback else .35)+(2.36 if level>floors*.67 else 0)
  A=w-2*inset;B=d-2*inset
  box(x,y,z,A+1,.42,B+1,0,.88)
  if level==floors-1:
   box(x,y+1.45,z,A*.51,2.9,B*.53,31,.7)
  for side in range(4):
   ang=side*pi/2;u,v=cos(ang),sin(ang)
   L,F=(A,B/2) if side%2==0 else (B,A/2)
   def panel(a,b,h,j,t,c=1,off=0):
    def P(r,Y):return (x+r*u+(F+off)*v,Y,z-r*v+(F+off)*u)
    flip=8<=t<16 and (int(a)+level+side)%2
    face([P(a,h),P(b,h),P(b,j),P(a,j)],t,c,[(1,1),(0,1),(0,0),(1,0)] if flip else None)
   def part(m,h,off,l,b,e,t,c=1,slope=0):
    box(x+m*u+(F+off)*v,h,z-m*v+(F+off)*u,l,b,e,t,c,ang,slope)
   count=3 if kind in [2,3,5] else 4
   span=L/count
   for j in range(count):
    l=-L/2+j*span;r=l+span;m=(l+r)/2
    collapsed=level>=floors-1 and (j+side+order)%3!=1 or level>1 and (side+order)%4==1 and j==0
    if collapsed:
     b=R(.45,2.05)
     part(l+.22,y+b/2,0,.4,b,.44,0)
     for h in [-.1,.1]:part(l+.22+h,y+b+.52,0,.049,R(1.1,1.75),.065,5,.55)
     if j==1:part(m,y+1.1,-1,span,.26,2.1,31,.75,.28)
     continue
    # Windows sit behind structural piers and sills. Vary lintels and bay proportions.
    sill=.38 if kind==5 else .91 if kind in (1,2,7) else 1.2
    pier=.32 if kind==5 else .65 if kind in (0,1,6) else 1.12
    t=pick([[8,10],[13,15],[9,12,14],[8,11],[9,15],[8,13,11],[10,15],[12,14]][kind])
    panel(l,r,y+.12,y+sill,base,.83)
    panel(l,r,y+3.43,y+3.68,stripe,.74)
    panel(l,r,y+sill,y+3.46,t,[.65,.9,.78,1][(level*7+side+j)%4],-.30)
    if t in (10,14,15) and (j+level+side)%4==0:
     part(m,y+2.06,-.05,span*.83,.25,.13,30,.51,.29)
     part(m,y+1.74,-.05,span*.83,.18,.14,5,.87,-.32)
    part(l+pier*.5,y+1.92,-.1,pier,3.55,.74,base)
    panel(r-pier*.36,r,y+.16,y+3.6,base,.68)
    part(m,y+sill,.02,span,.13,.85,31,.84)
    if kind in (1,7) and j%2==0 and level<floors-1:
     part(m,y+.26,.77,span,.25,1.65,0)
     for h in [.83,1.37]:part(m,y+h,1.53,span,.068,.065,5,.46)
     for k in range(5):part(l+k*span/4,y+.87,1.53,.068,1.06,.08,6,.45)
    if j==1 and kind in (4,7,3) and level<4:part(m,y+1.05,.29,1.6,.81,.61,28)
   if kind==5 and level<floors-2:
    part(0,y+.29,.22,L,.48,.82,4,.95)
    part(0,y+.12,.61,L,.12,.2,2)
   if kind in (0,3) and level==1:
    for h in [.54,.89]:part(0,y+h,.23,L,.16,.55,30)
 # Independent storefronts and readable navigation anchors.
 for side in range(4):
  ang=side*pi/2;u,v=cos(ang),sin(ang)
  L,F=(w,d/2) if side%2==0 else (d,w/2)
  for j in range(4):
   l=-L/2+L*j/4;r=l+L/4;m=(l+r)/2
   panel(l,r,.5,4.1,(16+(order+j)%4 if kind in (2,4,7) or j==0 else pick([8,13,15])),.91,-.29)
   part(l+.42,2.23,-.09,.92,3.8,1,base,.87)
   part(m,3.89,0,L/4,.62,1.1,base)
   if j==3:part(r-.35,2.25,0,.72,3.6,.8,3)
   if j==0 and (order+side*3)%7==0:panel(l+.92,r-.1,.54,3.48,29,1,.03)
  part(0,4.24,0,L+.28,.35,1.34,31)
  if kind in (1,6,7):
   for j in range(3):
    m=(j-1)*L/3
    part(m,3.75,1,L/3-.1,.18,2.49,stripe,1,.035)
    part(m,3.46,2.23,L/3,.52,.16,stripe)
   for j in [-1,1]:part(j*L*.44,2,2,.14,3.36,.14,6)
  if (side+order)%2==0 or (kind==0 and side==1):
   if kind==0:
    # Art deco marquee with a rounded nose, three brass bands, and a recessed sign.
    for j in range(12):
     def P(k,Y,off=0):
      a=pi*(k/12-.5);U=sin(a)*8;V=F+cos(a)*2.75+off
      return (x+U*u+V*v,Y,z-U*v+V*u)
     for low,high,t in [(3.61,3.8,30),(3.8,4.38,5),(4.38,4.56,30),(4.56,4.81,5)]:
      face([P(j,low),P(j+1,low),P(j+1,high),P(j,high)],t)
     for Y in [3.61,4.81]:face([P(j,Y),P(j+1,Y),(x+F*v,Y,z+F*u)],6,.6)
    for j in [-1,1]:
     for k in range(3):part(j*(5.65+k*.54),5.77,-.24,.43,5.6-k*.92,.61,30)
   part(0,6.5,.18,10.9,4.61,.48,6,.58)
   panel(-5.25,5.25,4.36,8.65,20+kind if kind<6 else (24 if kind==7 else 21),1,.44)
   for k in [-1,1]:part(4*k,5,-.64,.18,4.8,1.81,5,.6)
  elif kind in (2,4,3):
   part(0,4.52,.16,L,.73,.8,7)
   for m in [-L*.32,L*.32]:
    part(m,5.64,.21,3.15,1.53,.81,28)
  # The bank and station have deep pilasters and a weathered coping.
  if kind in (3,5):
   for j in [-1,1]:
    part(j*L*.43,4.12,.36,1.4,7.65,1.11,2)
    part(j*L*.43,1.07,.54,1.85,1.39,1.43,3)
    for h in [7.35,7.86]:part(j*L*.43,h,.42,1.96,.31,1.43,30)
  if kind in (0,1) and side in (1,3):
   # Vertical projecting blade sign, double sided with rusted brackets.
   M=L*.32
   for h in [5.7,10.9]:part(M,h,1.1,.24,.22,3.62,5,.57)
   part(M,8.4,2.1,.41,7.53,2.31,6)
   for sign in [-1,1]:
    def blade(zoff,Y):
     X=M+sign*.222
     return (x+X*u+(F+zoff)*v,Y,z-X*v+(F+zoff)*u)
    left,right=(3.15,1.05) if sign==1 else (1.05,3.15)
    face([blade(left,4.79),blade(right,4.79),blade(right,12),blade(left,12)],27 if kind==1 else 26)
  # Rusted downpipes and steel fire escapes
  if kind in (2,7,4) and side%2==0:
   for m in [-L*.41,-L*.37]:part(m,H*.37,.32,.19,H*.72,.21,5)
   for j in range(1,min(4,floors-1)):
    y=j*3.8+.4
    part(L*.27,y,.37,5,.21,1.8,6,.58)
    part(L*.27,y+1.9,.91,4.8,.24,.75,5,.7,.78*(-1)**j)
    part(L*.27,y+2.9,1.23,4.8,.09,.11,6,.54,.78*(-1)**j)
    for k in [-2,0,2]:part(L*.27+k,y+.58,1.22,.12,1.25,.1,5)
 # Sawtooth industrial roofs, elevated tanks, cooling stacks and radio mast.
 if kind in (2,4):
  for j in [-1,0,1]:
   box(x+6*j,H-1,z,6,.41,d*.63,5,1,0,.44)
   box(x+6*j+2.84,H-2.05,z,.3,4.8,d*.62,12,.8)
  for k in [-1,1]:
   for j in range(6):drum(x+5*k,H-4+3*j,z-4,1.98-.18*j,3.04,5 if j%2==0 else 0,10,.92)
 elif kind in (1,6,7):
  for i in [-2,2]:
   for j in [-2,2]:box(x+i,H-1,z+j,.26,8,.28,5)
  drum(x,H+2,z,3.73,5,5)
  for j in [2,4,6.9]:drum(x,H+j,z,3.9,.15,6)
  drum(x,H+7,z,4,1.15,6,12,.04)
 elif kind==5:
  for y in range(4):box(x,H-2+y*1.6,z,11-2*y,1.8,10-2*y,4)
  for k in [-1,1]:box(x+1.3*k,H+7,z,.18,11,.18,5,1,0)
  for k in range(6):box(x,H+3.5+1.6*k,z,2.71,.12,.2,6,.9,0,.54*(-1)**k)
  drum(x,H+11,z,.26,7,5,6,.13)
 # Exposed fragments, rubble, decomposed corners.
 for k in range(4):
  X=x+(-1 if k%2 else 1)*(w/2-.85);Z=z+(-1 if k//2 else 1)*(d/2-.85)
  for j in range(13):
   r=R(0,2.5);a=R(0,6.28);A=X+r*sin(a);B=Z+r*cos(a)
   b=R(.6,1.54);h=(2.8-r)*R(.43,1.25)
   bot=[(A+cos(t*1.57)*b,0,B+sin(t*1.57)*b) for t in range(4)]
   top=[(A+.69*(p-A),h*R(.68,1.03),B+.83*(q-B)) for p,_,q in bot]
   for t in range(4):face([bot[t],bot[t-1],top[t-1],top[t]],pick([0,3,31]),.55)
   face(top[::-1],0,.79)
  if k%2==1:
   for j in range(3):box(X,R(1,2),Z,R(3.2,5),.31,.39,5,.65,R(0,pi),R(-.69,.68))
  for j in range(7):
   a=R(0,pi*2);face([(X-1,.45,Z+1),(X+1,.45,Z+.75),(X+2*cos(a),R(1.4,3.5),Z+sin(a)*2)],30,(.41,.55,.18))
 if order%3==1 and H<42:
  def shear(p):
   X,Y,Z=p;k=max(0,Y-H*.36-2)
   return X+k*.09,Y-k*min(.56,max(0,(X-x)*.055+.14)),Z-k*.05
  verts[:]=[shear(q) for q in verts]
 # Street lights and hanging electrical lines stay on the kerb.
 if order%3!=0:
  X=x+w/2+.53;Z=z-d/2+.31
  drum(X,.2,Z,.26,1.1,6,6)
  drum(X,1,Z,.105,7.45,5,6)
  box(X+1.79,8.43,Z,3.95,.16,.16,6,.71,0,.09)
  box(X+3.74,8.49,Z,1.42,.35,.58,6,.72)
  box(X+3.74,8.30,Z,1.21,.07,.43,30)
  if order%2:
   drum(X,.2,Z+d,.13,8.29,6,6)
   for j in range(10):
    h=lambda t:8.27-1.63*sin(t*pi/10)
    box(X,(h(j)+h(j+1))/2,Z+d*(j+.5)/10,d/10+.05,.055,.052,6,.33,-pi/2,(h(j+1)-h(j))/(d/10))
 batch('Quadra_%s_%s'%(x,z))
for j in range(98):
 a=j*pi/49;r=R(282,345);h=R(16,85)
 box(r*sin(a),h/2,r*cos(a),R(16,34),h,22,3,.58,a)
 for k in range(3,round(h),8):box(r*sin(a),k,r*cos(a),16,3,22.25,12,.72,a)
 if j%3==0:box(r*sin(a),h,r*cos(a),9,17,10,6,.55,a)
batch('Skyline')
save()
import gzip
Path('distrito.bin').write_bytes(gzip.compress(Path('distrito.glb').read_bytes(),mtime=0))
