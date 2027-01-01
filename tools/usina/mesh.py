"""Run from the repository root. +Y up, metres. Fixed seed, one mesh per industrial sector."""
from math import *
from random import Random

from pathlib import Path
import json,struct,numpy as np
from PIL import Image, ImageDraw, ImageFilter
rng=Random(903); R=rng.uniform; pick=rng.choice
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
 Path('usina.glb').write_bytes(struct.pack('<4s4I',b'glTF',2,28+len(js)+len(data),len(js),0x4e4f534a)+js+struct.pack('<I4s',len(data),b'BIN\0')+data)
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
