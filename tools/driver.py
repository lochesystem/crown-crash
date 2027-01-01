"""Right glove, deform rig and flight-jacket sleeve. Run blender -b -P tools/driver.py."""
import bpy as B, math, os, sys
race=True
from math import sin, cos, pi, tau
from mathutils import Vector
B.ops.wm.read_factory_settings(use_empty=True)
B.context.preferences.filepaths.save_version=0
# Author in cockpit millimetres, with the lever centre at the origin.
def xyz(v): return (v[0]*.001,-v[2]*.001,v[1]*.001)
def mat(name,col,rough,metal=0):
 m=B.data.materials.new(name); m.use_nodes=True
 b=m.node_tree.nodes.get('Principled BSDF')
 b.inputs['Base Color'].default_value=(*[(a/255)**2.2 for a in bytes.fromhex(col)],1)
 b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
 return m
hide=mat('FlightHide','502d24' if race else '34475a',.64)
rubber=mat('GripRubber','201a19' if race else '111d2c',.7)
guard=mat('Knuckle','a55531' if race else '7797ab',.42,.24)
gold=mat('Rescue','ffa323' if race else '35d8d3',.52)
thread=mat('Thread','ffe2ab' if race else 'e5ede8',.48)
fabric=mat('Nomex','433a37' if race else '334657',.89)
band=mat('Webbing','302527' if race else '192b39',.81)
steel=mat('Latch','83929e',.31,.73)
def reset():
 global vs,faces,mats,ws,uvs,ao
 vs=[];faces=[];mats=[];ws=[];uvs=[];ao=[]
reset()
def loft(rows,m,bone='Palm',loop=True):
 start=len(vs);n=len(rows[0])
 for j,row in enumerate(rows):
  for i,v in enumerate(row):
   vs.append(xyz(v))
   ws.append(bone(v) if callable(bone) else {bone:1})
   ao.append(.62 if j==0 or j==len(rows)-1 else 1)
   if i==0 or j==0:continue
   q=len(vs)-1
   faces.append((q-n-1,q-n,q,q-1));mats.append(m)
   uvs.append([(k/(n-1)*2,l/(len(rows)-1)*max(.35,len(rows)*.11)) for k,l in [(i-1,j-1),(i,j-1),(i,j),(i-1,j)]])
  if loop:
   # Stitch UV seam with shared normals via mesh cleanup below.
   pass
 for j in [0,len(rows)-1]:
  faces.append(tuple(range(start+n*j,start+n*(j+1)-1)));mats.append(m)
  uvs.append([(.5+cos(tau*i/(n-1))*.48,.5+sin(tau*i/(n-1))*.48) for i in range(n-1)])
def sp(v,p):return math.copysign(abs(v)**p,v)
def ring(x,y,z,w,h,p=.82,n=16):
 return [(x+w*sp(cos(i*tau/n),p),y+h*sp(sin(i*tau/n),p),z) for i in range(n+1)]
def pad(x,y,z,w,h,d,m,bone='Palm',p=.57):
 loft([ring(x,y,z+d*t,w*r,h*r,p,12) for t,r in [(-1,.68),(-.76,.95),(0,1),(.76,.95),(1,.68)]],m,bone)
def cord(points,r,m,bone='Palm'):
 rows=[]
 for i,a in enumerate(points):
  v=(Vector(points[min(i+1,len(points)-1)])-Vector(points[max(i-1,0)])).normalized()
  u=v.orthogonal().normalized();w=v.cross(u)
  rows.append([Vector(a)+r*(cos(k*tau/6)*u+sin(k*tau/6)*w) for k in range(7)])
 loft(rows,m,bone)
def finish(name,skin):
 mesh=B.data.meshes.new(name);mesh.from_pydata(vs,[],faces);mesh.update()
 obj=B.data.objects.new(name,mesh);B.context.collection.objects.link(obj)
 B.context.view_layer.objects.active=obj;obj.select_set(True)
 uv=mesh.uv_layers.new(name='Fabric')
 color=mesh.color_attributes.new(name='Ambient',type='FLOAT_COLOR',domain='POINT')
 for k,a in enumerate(ao):color.data[k].color=(a,a,a,1)
 used=list(dict.fromkeys(mats))
 for m in used:mesh.materials.append(m)
 for f,mt,coords in zip(mesh.polygons,mats,uvs):
  f.material_index=used.index(mt);f.use_smooth=True
  for k,co in zip(f.loop_indices,coords):uv.data[k].uv=co
 if skin:
  for k,d in enumerate(ws):
   for name,w in d.items():
    if w>0:(obj.vertex_groups.get(name) or obj.vertex_groups.new(name=name)).add([k],w,'REPLACE')
 B.ops.object.mode_set(mode='EDIT');B.ops.mesh.select_all(action='SELECT')
 B.ops.mesh.remove_doubles(threshold=.000001);B.ops.mesh.normals_make_consistent(inside=False)
 B.ops.object.mode_set(mode='OBJECT');obj.select_set(False)
 reset()
 return obj
bones=[('Palm',(45,0,78),None)]
# The central palm is arched. Four low metacarpal ridges blend into the finger roots.
loft([ring(*a,p=.78,n=22) for a in [
 (49,0,-32,5,26),(50,1,-27,10,38),(51,1,-19,14,44),(51,0,-8,16,46),
 (50,0,4,16,46),(49,1,18,16,44),(47,2,33,17,41),(44,2,48,18,38),
 (41,1,60,20,35),(39,-2,76,22,32),(38,-3,95,21,30)]],hide)
pad(37,12,38,10,23,21,rubber,p=.95)
pad(36,-18,33,7,15,19,rubber,p=.87)
# Floating dorsal segments and edge welts. Remain in the original material batches.
for i,y in enumerate([30,10,-10,-29]):
 length=24-abs(y)*.21
 pad(64-abs(y)*.11,y,13,4.4,9.2,length,rubber,p=.79)
 pad(66-abs(y)*.11,y,12,3.5,7.9,length-1,hide,p=.7)
 for z in [5,10,15]:
  pad(69-abs(y)*.11,y,z,1.25,5.6,1.2,guard if race else rubber,p=.8)
for s in [-1,1]:
 cord([(60,s*34,-13),(63,s*33,5),(62,s*32,24),(57,s*30,43),(54,s*29,60)],1.15,gold)
 for k in range(9):
  z=k*5-10
  x=64-max(0,z-7)*.14
  cord([(x,s*31,z),(x-.26,s*31,z+2.7)],.46,thread)
# Layered trapezoidal protector at the carpus with contrasting slashes.
pad(61,1,46,5,26,15,rubber)
pad(65,1,46,3,23,12,guard)
for j in [-1,0,1]:
 cord([(68.4,j*9-3,41),(68.7,j*9+2,49)],1.65,thread if j else gold)
for i,(y,L,r) in enumerate([(32.5,89,10.8),(10.8,95,11.2),(-10.7,88,10.4),(-30.4,75,9.3)]):
 z=-21+[0,-3,0,6][i];x=49-(i==3)*2
 names=['Digit%d_%d'%(i,j) for j in range(3)]
 for h,t in enumerate([0,.44,.75]):bones.append((names[h],(x,y,z-t*L),names[h-1] if h else 'Palm'))
 def weights(v):
  t=(z-v[2])/L
  for j,u in enumerate([0,.44,.75]):
   if t<u+.10:
    a=min(1,max(0,(t-u+.10)/.20));return {names[j]:a,names[j-1] if j else 'Palm':1-a}
  return {names[2]:1}
 # More loops at the creases keep a continuous silhouette under flexion.
 def profile(t):
  return x-1.6*t*t, y+(1.35-i)*.46*t
 loft([ring(*profile(t),z-t*L,r*w,r*w*.92,.78,14) for t,w in [
  (-.18,.74),(-.09,.99),(0,1.05),(.08,1.03),(.19,.98),(.31,.91),
  (.38,.94),(.415,.99),(.44,1),(.47,.98),(.52,.91),(.62,.86),
  (.69,.85),(.73,.89),(.75,.9),(.79,.86),(.85,.85),(.91,.82),
  (.95,.76),(.98,.6),(.996,.37),(1,.14)]],hide,weights)
 pad(x+10,y,z+4,5.6,r*.95,12,rubber,weights,.84)
 pad(x+12.9,y,z+4,4.2,r*.79,9,guard,weights,.85)
 for t,w,l in [(.225,.76,.105),(.59,.73,.075),(.89,.69,.081)]:
  a,b=profile(t)
  pad(a+r*(.79 if t<.3 else .69),b,z-t*L,2.8,r*w,L*l,rubber,weights,.72)
  pad(a-r*.71,b,z-t*L,2.25,r*w,L*l,rubber,weights,.84)
 for t in [.37,.425,.482,.715,.77]:
  pad(x+r*(.91 if t<.6 else .735),y,z-t*L,1.42,r*.67,1.25,guard if race else rubber,weights)
 for side in [-1,1]:
  cord([(profile(t)[0]+r*w*.56,profile(t)[1]+side*r*w*.78,z-t*L) for t,w in [
    (.045,1.04),(.25,.97),(.4,.98),(.44,1),(.49,.94),(.63,.88),(.75,.91),(.83,.87),(.94,.78),(.99,.42)]],.53,thread,weights)
 for t in [.18,.237] if race else [.19]:
  pad(x+r*.99,y,z-t*L,1.2,r*.61,1.17,gold if i==0 or race else thread,weights)
# Thumb wraps across the back of the grip. Its joints close independently.
bones.extend([('Thumb0',(38,18,58),'Palm'),('Thumb1',(12,42,63),'Thumb0'),('Thumb2',(-6,53,62),'Thumb1')])
def th(v):
 for i,p in enumerate([34,12,-6]):
  if v[0]>p-7:
   a=min(1,max(0,(p+7-v[0])/14))
   return {'Thumb%d'%i:a,'Thumb%d'%(i-1) if i else 'Palm':1-a}
 return {'Thumb2':1}
loft([[(x+sin(t*tau/14)*r*.45,y+sin(t*tau/14)*r,z+cos(t*tau/14)*r*.93) for t in range(15)] for x,y,z,r in [(48,10,52,12),(37,17,55,20),(26,30,59,17),(13,42,62,14),(5,47,63,13),(-5,53,63,12),(-14,56,62,12),(-22,58,61,10),(-27,59,60,4)]],hide,th)
pad(11,42,74,12,8,3,rubber,th,.83)
for x,y in [(19,36),(14,40),(9,44),(4,47)]:
 pad(x,y,76,1.5,5.6,1.3,guard,th)
cord([(29,29,69),(20,38,73),(9,46,75),(-5,55,74),(-15,58,72),(-22,59,69)],.85,gold,th)
pad(-14,55,52,9,7,3,rubber,th,.82)
pad(-12,55,72,9,7,3,guard,th,.8)
# Gauntlet, buckle, ribbed closure and double chevron.
loft([ring(38,-3,z,w,h) for z,w,h in [(63,25,34),(68,29,38),(82,32,39),(103,34,41),(111,31,38)]],rubber)
for z in [69,74,79,104,108]:
 loft([ring(38,-3,z+k,33+k*.2,40+k*.2) for k in [-1.6,0,1.6]],band)
pad(71,0,92,4,23,10,steel);pad(75,0,92,2,19,7,rubber)
for z in [87,94]:cord([(78,-10,z),(78,0,z+4),(78,10,z)],1.6,gold)
# Cuff facing the wearer, with a stitched pull tab.
for z in (81,101):
 loft([ring(38,-3,z+k,32.5,40.4,.8,24) for k in [-.85,.85]],gold if z==81 else thread)
for y in (-24,24):
 for z in (85,90,95):
  cord([(65.2,y,z),(65.5,y,z+2.7)],.55,thread)
glove=finish('Gauntlet',True)
# Sleeve longitudinal axis +Z, local origin inside cuff.
rows=[]
for i in range(49):
 t=i/48;z=t*268
 row=[]
 for k in range(29):
  a=tau*k/28
  q=sin(9*tau*t+.95*sin(a*2+5*t)+.4*cos(3*a-7*t))
  r=38+30*t**.72+3.1*q+1.7*sin(4*a+13*t)+1.7*sin(19*tau*t+cos(a))
  row.append((r*cos(a),1.06*r*sin(a),z))
 rows.append(row)
loft(rows,fabric)
for z,r,m in [(6,43,band),(12,44,band),(18,45,gold),(24,46,band),(254,71,band)]:
 loft([ring(0,0,z+k,r+e,(r+e)*1.06,1,24) for k,e in [(-3,-2),(-2,0),(2,0),(3,-2)]],m)
for s in [-1,1]:
 cord([(s*(47+t*.10),12,t) for t in range(33,242,8)],1.3,band)
pad(56,2,146,8,28,51,band)
pad(62,2,146,5,24,47,hide)
for y in [-11,11]:cord([(67,y,109),(68,y,184)],1.8,steel)
pad(68,11,129,2.8,4,12,gold)
sleeve=finish('Jacket',False)
arm=B.data.armatures.new('Pilot');rig=B.data.objects.new('Pilot',arm)
B.context.collection.objects.link(rig);B.context.view_layer.objects.active=rig;rig.select_set(True)
B.ops.object.mode_set(mode='EDIT')
for name,head,parent in bones:
 b=arm.edit_bones.new(name);b.head=xyz(head);b.tail=b.head+Vector((0,.016,0))
 if parent:b.parent=arm.edit_bones[parent]
B.ops.object.mode_set(mode='OBJECT')
glove.parent=rig;glove.modifiers.new('Finger motion','ARMATURE').object=rig
sleeve.location=xyz((38,-3,98))
out=os.path.abspath('driver' if race else 'assets/Pilot')
B.ops.wm.save_as_mainfile(filepath=out+'.blend',compress=True)
B.ops.export_scene.gltf(filepath=out+'.glb',export_format='GLB',export_animations=False,export_yup=True,export_vertex_color='ACTIVE')
