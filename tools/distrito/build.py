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
verts=[];cols=[];idx=[]
def batch(name):
 mesh(name,dict(POSITION=buf(verts),COLOR_0=buf(cols,'VEC3','B',True)),idx)
 verts.clear();cols.clear();idx.clear()
def col(rgb,f):
 return tuple(min(255,int(((rgb>>k&255)/255)**2.2*255*f)) for k in (16,8,0))
def face(v,c,f=1):
 n=len(verts);verts.extend(v);cols.extend([col(c,f)]*len(v));idx.extend([n,n+1,n+2])
 if len(v)==4:idx.extend([n,n+2,n+3])
def box(x,y,z,w,h,d,c,yaw=0,tilt=0):
 co,si=cos(yaw),sin(yaw); v=[]
 for i,j,k in [(-1,-1,-1),(1,-1,-1),(1,-1,1),(-1,-1,1),(-1,1,-1),(1,1,-1),(1,1,1),(-1,1,1)]:
  X=i*w*.5;Z=k*d*.5
  v.append((x+X*co+Z*si,y+j*h*.5+X*tilt,z+Z*co-X*si))
 for ids,f in [((0,1,2,3),.46),((4,7,6,5),1),((0,4,5,1),.84),((1,5,6,2),.87),((2,6,7,3),.84),((3,7,4,0),.92)]:face([v[i] for i in ids],c,f)
def cylinder(x,y,z,r,h,c):
 for k in range(12):
  a=k*pi/6;b=a+pi/6
  p,q=[(x+cos(t)*r,y,z+sin(t)*r) for t in (a,b)]
  u,v=[(X,y+h,Z) for X,_,Z in (p,q)]
  face([p,u,v,q],c,R(.65,1));face([u,(x,y+h,z),v],c)
wall=0xbba68b;dark=0x342e31;steel=0x554843;rust=0xa54d2a
solid=[];pads=[(206*sin(radians(i)),16+206*cos(radians(i))) for i in [174,232,292,349,74,134]]
for x in range(-160,161,64):
 for z in range(-160,161,64):
  if hypot(x,z)>184 or min(hypot(x-X,z-Z) for X,Z in pads)<38:continue
  w,d=pick([26,30,32]),pick([26,30,32]);floors=rng.randint(3,10)
  if x==32 and z==-32:floors=15
  tone=pick([0xc4b5a2,0x8f8b84,0x99776a,0xb3a295,0x848886]);paint=pick([0xde7430,0xb53928,0x317975,0xc79236])
  if floors==15:paint=0x297e83
  solid.append([x,floors*1.9,z,w+2,floors*3.8,d+2,0])
  box(x,.33,z,w+1,.7,d+1,steel)
  # A fractured core, exposed slabs and broken perimeter columns.
  box(x,1.82*floors,z,w*.61,3.64*floors,d*.61,dark)
  for level in range(floors):
   y=.55+level*3.8
   loss=max(0,level-floors+4)
   size=w-loss*R(1.3,3.1)
   box(x-(w-size)/2,y,z,size,.48,d, tone)
   for side in range(4):
    a=side*pi/2;u=cos(a);v=sin(a);L,D=(w,d) if side%2==0 else (d,w)
    def part(shift,off,H,W,B,T,C,tilt=0):
     box(x+shift*u+off*v,H,z+off*u-shift*v,W,B,T,C,a,tilt)
    outside=D/2-.52
    if (loss and (side==1 or R(0,1)<.32*loss)) or (level>=1 and (side+len(solid))%4==0):
     for i in [-1,1]:
      t=R(.35,2.4) if level==floors-1 else 3.85
      if side==1 and loss:outside=D/2-(w-size)-.55
      if side in (0,2) and i*u>0 and loss:outside=D/2-.62
      part(i*(L*.32)-(w-size)*u*.81,outside,y+t/2,.54,t,.62,tone)
      for j in [-.13,.13]:part(i*L*.32+j-(w-size)*u*.81,outside,y+t+.43,.07,1.05,.07,rust)
     if R(0,1)<.6:part(-3,outside-1,y+.9,L*.53,.41,3.7,tone,R(-.23,.23))
     continue
    part(0,outside-1,y+1.8,L-1,3.5,.35,0x262930)
    part(0,outside,y+.76,L-.5,1.14,.7,paint if level%5==1 else tone)
    for j in range(7):
     off=(j-3)*(L-1)/6
     if loss and R(0,1)<.25:continue
     part(off,outside,y+2,.63,3.58,.72,tone)
     if j<6 and R(0,1)<.51:
      t=pick([0x4c5960,0x293038,0x64747b,0x615b53])
      O=off+(L-1)/12
      # soot streaks and surviving panes
      part(O,outside-.46,y+2.46,(L-1)/6-.7,2.13,.08,t)
      if j%2==0:part(O,outside+.37,y+.78,R(.1,.6),.94,.05,0x66574b)
    if level==0:
     part(0,outside+.45,2.02,L*.62,3.1,.45,steel)
     for j in range(4):part(0,outside+.7,.88+j*.72,L*.61,.1,.1,dark)
     part(0,outside+.75,3.7,L*.7,.37,1.8,paint)
  H=floors*3.8
  if floors==15 or floors%4==0:
   box(x,H+1,z,4,6,5,tone)
   for j in range(6):box(x,H+4+j*2,z,.68-j*.09,2,.68-j*.09,0xe0522a if j%2==0 else wall)
   for j in range(3):box(x,H+5+j*3,z,7-2*j,.21,.28,rust)
  elif floors%2:
   for i in [-2,2]:
    for j in [-2,2]:box(x+i,H,z+j,.32,7,.32,steel)
   cylinder(x,H+3,z,3.8,5.3,rust)
   for a in [3.1,5.2,8.2]:cylinder(x,H+a,z,3.91,.21,steel)
  # A corner of a collapsed storey and its exposed steel cage.
  order=len(solid)
  if order%3!=1:
   side=1 if x<0 else -1
   bx=x+side*(w*.5-d*.36+1.3)
   for j in range(4):
    box(bx,1.5+j*1.35,z,14,.65,d*.72,tone,pi/2,.22+j*.06)
   for i in range(8):
    box(bx+R(-4,4),3.4,z+R(-6,5),.23,R(6,11),.29,rust)
  if order%4==1:
   # industrial cooling stacks
   for u in [-5,5]:
    for k in range(6):
     cylinder(x+u,H-2+k*2.7,z+4,1.65-k*.1,2.74,0xbd4525 if k%2 else 0xc3b59b)
  if order%3==0:
   # Faded tower markers above the storefronts
   for side in [-1,1]:
    X=x+side*(w/2+.08)
    box(X,7,z,.38,6,7,paint)
    for j in range(3):
     box(X+side*.23,7,z-2+j*2,.09,3.4,.72,0xffce72)
  for sign in [-1,1]:
   # Deep piles of jagged spall at the base, rusted beams and fallen poles
   X=x+sign*w*.45;Z=z+sign*d*.45
   for i in range(19):
    a=R(0,6.28);r=R(0,2.85)
    A=X+cos(a)*r;B=Z+sin(a)*r
    ht=max(.35,3.5-r)+R(.05,.4)
    v=[(A+cos(q*1.257)*1.73,-.1,B+sin(q*1.257)*1.52) for q in range(5)]
    top=[(A+(px-A)*.67+.26,ht*(.75+.18*cos(k+i)),B+(pz-B)*.69-.37) for k,(px,_,pz) in enumerate(v)]
    C=[tone,steel,0x706153,0x625953,0x554940][i%5]
    for k in range(5):
     face([v[k-1],top[k-1],top[k],v[k]],C,.69)
     face([top[k-1],(A+.31,ht,B-.34),top[k]],C)
   box(X,2.1,Z,6,.46,.37,rust,R(0,pi),R(-.77,.77))
   if order%2:
    box(X,4,Z,.18,8,.24,steel)
    box(X+sign*1.95,8,Z,4,.18,.21,steel,0,-.11)
    box(X+sign*3.75,8-sign*.2,Z,1.3,.31,.57,steel)
  # Rubble concentrated at the foot of each broken facade.
  for j in range(36):
   side=pick([-1,1]);X,Z=(side*(w/2+R(-.8,1.2)),R(-d/2,d/2)) if j%2 else (R(-w/2,w/2),side*(d/2+R(-.8,1.2)))
   box(x+X,.38,z+Z,R(.6,3.4),R(.35,1.45),R(.5,2),pick([tone,steel,rust,dark]),R(0,pi),R(-.64,.64))
  for X,Z in distribuir((x-w/2,z+d/2,x+w/2,z+d/2+2.4),[],6,.65,rng.randrange(999)):
   for k in range(9):
    a=k*2.4;face([(X-.31,.06,Z),(X+.31,.06,Z+.17),(X+cos(a),R(.45,1.65),Z+sin(a))],pick([0x978747,0x696334,0xb39759]))
  # Shift whole upper floors around a fracture line. The lower storey stays square.
  if order%4 in (0,2,3):
   def buckle(v):
    X,Y,Z=v
    k=max(0,Y-H*.23)
    dip=max(0,(X-x)*.044+.36) if order%4==0 else max(0,(Z-z)*.045+.38)
    return (X+k*.085,Y-k*dip*.59,Z-k*.075)
   verts[:]=[buckle(v) for v in verts]
  batch('Quadra_%s_%s'%(x,z))
for j in range(124):
 a=j*pi/62;r=R(275,355);h=R(16,85)
 box(r*sin(a),h/2,r*cos(a),R(16,34),h,22,0x75635d,a)
 for k in range(3,round(h),7):box(r*sin(a),k,r*cos(a),16,2,22.2,0x39363b,a)
 if j%3==0:box(r*sin(a),h,r*cos(a),9,17,10,steel,a)
batch('Skyline')
Path('distrito.json').write_text(json.dumps(solid));save()
print('Blocks',len(solid),len(data))
# Baked road wear, faded lane paint, footprints and projected shadows.
S=2048
def pt(x,z):return round(1024+x*4),round(1024+z*4)
im=Image.new('RGB',(S,S),(87,85,83));g=ImageDraw.Draw(im)
def line(points,c,w):g.line([pt(*p) for p in points],c,w)
for x in range(-192,193,64):
 for a in [0,1]:
  def stripe(u,v,t,w,c,s):
   p=[(x+u,v),(x+t,w)]
   line([(Z,X) if a else (X,Z) for X,Z in p],c,s)
  for z in range(-192,192,64):
   for i in [-1,1]:
    stripe(.45*i,z+12,.45*i,z+52,(225,161,53),2)
    stripe(13*i,z+14,13*i,z+50,(179,164,137),2)
    for j in range(5):stripe(7*i,z+15+j*8,7*i,z+18+j*8,(202,195,168),2)
    for j in range(7):stripe(i*(2+j*1.65),z+11,i*(2+j*1.65),z+14,(171,165,142),4)
for x,z,ax,s in ramps:
 for j in range(4):
  v=-s*(5+j*4)
  line([(x+v+t*s,z+u) if ax else (x+u,z+v+t*s) for u,t in [(-5,0),(0,2),(5,0)]],(247,175,48),4)
for _ in range(2900):
 x,z=R(-229,229),R(-229,229);a=R(0,6.28)
 for j in range(6):
  u,v=x+cos(a)*R(.3,2),z+sin(a)*R(.3,2)
  line([(x,z),(u,v)],(45,41,39),pick([1,1,2]));x,z=u,v;a+=R(-.8,.8)
shadow=Image.new('L',im.size,255);g=ImageDraw.Draw(shadow)
for x,y,z,w,h,d,_ in solid:
 a,b=w/2,d/2;dx,dz=1.35*h,-.59*h
 g.polygon([pt(x+X,z+Z) for X,Z in [(-a,-b),(-a+dx,-b+dz),(a+dx,-b+dz),(a+dx,b+dz),(a,b),(-a,b)]],108)
for x,y,z,w,h,d,_ in solid:
 a,b=w/2,d/2
 g.rectangle([pt(x-a-2,z-b-2),pt(x+a+2,z+b+2)],fill=79)
light=np.array(shadow.filter(ImageFilter.GaussianBlur(4)),dtype=np.float32)/255
r=np.random.default_rng(783)
def noise(n):return np.array(Image.fromarray(r.normal(0,1,(n,n)).astype('f')).resize(im.size,Image.Resampling.BICUBIC))
grit=noise(46)*9+noise(200)*6+noise(900)*6+noise(S)*8
rgb=np.asarray(im).astype('f')
dust=np.clip(noise(23)*.25+noise(110)*.07-.03,0,.8)[:,:,None]
rgb=(rgb*(1-dust)+dust*[197,141,95]+grit[:,:,None])*light[:,:,None]
Image.fromarray(np.clip(rgb,0,255).astype('uint8')).save('distrito.webp',quality=82)
import gzip
Path('distrito.bin').write_bytes(gzip.compress(Path('distrito.glb').read_bytes(),mtime=0))
