"""Usina 09. Run from repository root with python tools/usina/build.py."""
from mesh import *
import gzip
solid=[]; tunnels=[];Stacks=[];lights=[]
ramps=[(64,-32,0,1),(-64,96,0,-1),(0,96,0,1),(-128,-96,0,1),(96,-64,1,-1)]
def height(x,z):
 for X,Z,ax,s in ramps:
  u,v=(z-Z,x-X) if ax else (x-X,z-Z)
  t=v*s
  if abs(u)<12 and -20<=t<=12:
   return [0,.13,.5,1.14,2,3,2,.6,0][(t+20)//4]*min(1,(12-abs(u))/8)
 return 0
grid=range(-256,257,4);pts=[(x,height(x,z),z) for z in grid for x in grid]
flat=[];jumps=[]
for j in range(128):
 for i in range(128):
  k=j*129+i;tri=[k,k+129,k+1,k+1,k+129,k+130]
  (jumps if any(pts[m][1] for m in tri) else flat).extend(tri)
a=dict(POSITION=buf(pts),TEXCOORD_0=buf([((x+256)/512,(z+256)/512) for x,y,z in pts],'VEC2'))
mesh('Ground',a,flat);mesh('Jumps',a,jumps)
def collider(x,y,z,w,h,d):solid.append([x,y,z,w,h,d,0])
def steel(x,y,z,w,h,d,t=6):
 box(x,y,z,w,h,d,t);collider(x,y,z,w,h,d)
def pipe(a,b,r,t=5,n=8):
 p=np.array(a);q=np.array(b);v=q-p;v=v/np.linalg.norm(v)
 u=np.cross(v,[0,1,0] if abs(v[1])<.95 else [1,0,0]);u/=np.linalg.norm(u);w=np.cross(v,u)
 ring=[r*(u*cos(i*2*pi/n)+w*sin(i*2*pi/n)) for i in range(n)]
 for i in range(n):
  f,g=ring[i-1],ring[i];face([p+f,p+g,q+g,q+f],t)
def portal(x,z,length,axis,id):
 start=len(verts);first=len(solid)
 D=length/2
 # Colliders follow the clear inner faces. The roof is a separate body.
 for s in [-1,1]:
  steel(10*s,4,0,2,8,length,3)
  box(9.08*s,1.25,0,.48,2.5,length,0)
  for h in [2.98,3.55,6.86]:pipe((8.63*s,h,-D),(8.63*s,h,D),.19,5 if h<4 else 4)
  for k in range(-int(D),int(D),4):
   box(8.82*s,1.35,k+2,.11,.55,4,7)
   box(8.83*s,5.57,k+2,.13,2.43,3.94,4,.56)
   box(11.18*s,3.82,k+2,.38,7.4,3.96,0)
   box(11.63*s,4,k,.98,8,.8,6)
   if k%8==0:box(11.5*s,5,k+2,.4,2,3.5,28)
  for end in [-1,1]:
   box(s*10,4.1,end*D,3.5,8.2,1.2,7)
   box(s*10,4.2,end*(D+.69),2,8.3,.32,5)
   box(s*10,1.32,end*(D+.89),2.65,2.64,.33,7)
   box(s*10,4.6,end*(D+.9),.26,3.44,.26,26)
 steel(0,8.85,0,23,1.7,length,0)
 for k in np.linspace(-D,D,int(length/6)+1):
  for s in [-1,1]:
   box(8.68*s,4,k,.66,8,.51,6)
   box(7.38*s,6.86,k,2.81,.6,.6,5,1,0,s*-1)
   box(5.08*s,7.29,k,.64,.22,2.66,26)
   box(8.47*s,3.1,k,.46,1.7,.51,26)
  box(0,7.74,k,18,.44,.56,5)
 for end in [-1,1]:
  box(0,9.16,end*D,24.64,2.93,1.99,5)
  box(0,8.32,end*(D+1.04),23.8,.72,.2,7)
  box(0,9.92,end*(D+1.26),6.72,3.08,.47,[20,21,23][id])
  for s in [-1,1]:
   for j in range(3):
    for h in [-1,1]:box(s*(5+j*1.91),9.57+.34*h,end*(D+1.1),1,.29,.28,26,1,0,s*h*.74)
 for s in [-1,1]:
  pipe((s*5,11,-D),(s*5,11,D),1.18,4 if s<0 else 5,12)
  for k in range(-int(D),int(D)+1,8):pipe((s*5,11,k-.16),(s*5,11,k+.16),1.27,6,12)
  for e in [-1,1]:drum(s*5,11,e*(D-1),1.34,4,5)
 def transform(u,y,v):return (x+v,y,z-u) if axis else (x+u,y,z+v)
 for k in range(start,len(verts)):verts[k]=transform(*verts[k])
 for row in solid[first:]:
  row[:3]=transform(*row[:3])
  if axis:row[3],row[5]=row[5],row[3]
 tunnels.append([x,z,length,axis]);batch('Tunel_'+str(id+1))
portal(0,-92,64,0,0);portal(-96,0,52,1,1);portal(96,64,48,1,2)
def stack(x,z,h):
 for j in range(10):
  r=3.2-j*.19
  drum(x,h*j/10,z,r,h/10,5 if j%2==0 or j<4 else 0,14,(r-.19)/r)
  drum(x,h*j/10,z,r+.14,.31,6,14)
 drum(x,h,z,1.49,.61,6);Stacks.append([x,0,z,1,h-10,1])
def tank(x,z,r,h):
 drum(x,.25,z,r,h,4,20)
 for k in range(6):drum(x,h*k/5+.25,z,r+.12,.27,6,20)
 drum(x,h+.53,z,r,1.44,5,20,.22)
 for j in range(14):
  a=j*pi/7
  box(x+sin(a)*r,h+.91,z+cos(a)*r,.12,1.3,.12,30)
 for j in [-.56,.56]:box(x+j,h*.5,z+r+.33,.16,h+.6,.19,5)
 for y in range(1,int(h)):box(x,y,z+r+.33,1.32,.09,.12,6)
def cooler(x,z):
 # Continuous hyperbolic cooling shell with a flared rim and open throat.
 def rim(j,k):
  return (x+sin(k*pi/14)*radii[j],levels[j],z+cos(k*pi/14)*radii[j])
 levels=[2,7,13,19,26,34,39,42];radii=[14,11.4,9.3,8,7.65,8.1,8.95,9.6]
 for k in range(28):
  for j in range(7):face([rim(j,k),rim(j,k+1),rim(j+1,k+1),rim(j+1,k)],5 if j==5 else 0,.86 if k%2 else 1)
  p=rim(0,k);q=rim(0,k+1)
  pipe((p[0],.12,p[2]),q,.31,3,5)
 drum(x,0,z,14.8,.62,6,28)
 drum(x,41.7,z,9.83,.51,0,28)
 Stacks.append([x,0,z,1,31,1])
def shed(x,z,w,d,h):
 steel(x,h/2,z,w,h,d,1)
 for side in [-1,1]:
  for j in range(4):
   X=x+w*((j+.5)/4-.5);Z=z+side*d/2
   box(X,3,Z,w/4-.28,6,.34,16+j)
   box(X,h*.72,Z,w/4-.28,h*.33,.38,9)
   box(X-w/8,.5*h,Z,.55,h,.75,6)
   box(x+w/2*side,h*.6,z+d*((j+.5)/4-.5),.45,h*.6,d/4-.21,12)
  box(x,6,Z,w,.32,2,4)
  box(x,h*.45,Z,w,.72,.64,7)
  box(x,h*.61,Z+.48*side,9,3.87,.55,22)
 for j in range(4):
  X=x+w*((j+.5)/4-.5)
  box(X,h+1.62,z,w/4,.37,d+.91,4,1,0,12/w)
  box(X+w/8-.22,h+1.5,z,.56,3,d,9)
def containers(x,z):
 for j in [-1,0,1]:
  for k in range(1+(j!=0)):
   X=x+j*4.3
   steel(X,1.84+3.68*k,z,4.3,3.68,14,4 if (k+j)%2 else 5)
   for s in [-1,1]:
    box(X,1.84+3.68*k,z+s*7,3.99,3.47,.18,18 if j else 17)
    for c in [-1,1]:box(X+c*1.49,1.84+3.68*k,z+s*7.14,.15,3.58,.16,6)
for X,Z in [(-32,-96),(32,96)]:
 cooler(X,Z);collider(X,20,Z,22,40,22)
 for a in range(8):
  ang=a*pi/4
  solid.append([X+12*cos(ang),3,Z+12*sin(ang),5,6,10,-ang])
 batch('Torre_%s'%X)
for j,(x,z) in enumerate([(32,-96),(-96,96),(-32,32),(96,-32),(-96,-32),(32,32)]):
 shed(x,z,28,26,12+j%3*2)
 if j%2==0:
  for s in [-1,1]:stack(x+s*7,z-6,37+j*4)
 batch('Fundicao_%s'%j)
for i,(x,z) in enumerate([(-32,-32),(96,32),(-96,32),(96,96),(32,-32),(-32,96),(-160,-32),(160,32)]):
 steel(x,1.6,z,25,3.2,24,3)
 for s in [-1,1]:
  tank(x+6*s,z,5.8,14+i%3*4+s*2)
  collider(x+6*s,10,z,11.6,15+i%3*4+s*2,11.6)
  pipe((x+6*s,4,z+9),(x+6*s,9,z+9),.69)
  pipe((x+6*s,8.8,z+9),(x+6*s,8.8,z+5),.72)
 pipe((x-6,4,z+9),(x+6,4,z+9),.72)
 batch('Tanques_%s'%i)
for i,(x,z) in enumerate([(-96,-96),(96,-96),(-32,-156),(32,155),(-157,32),(156,-32),(-96,145),(112,141)]):
 containers(x,z);batch('Carga_%s'%i)
# Traversable gantries across the side avenues. Raised beams have their own hitbox.
for j,(x,z) in enumerate([(-64,-32),(64,98),(128,0),(-128,34),(0,44)]):
 for s in [-1,1]:
  steel(x+14*s,7,z,2,14,4,5)
  box(x+14*s,2,z,2.18,4,4.18,7)
  box(x,12+2*s,z,31,.74,3.15,6)
  for i in range(5):box(x+s*(1.5+i*3),12,z,3.56,.41,1,5,1,0,(-1)**i*1.09)
  pipe((x-15,15,z+s),(x+15,15,z+s),.88,4)
 collider(x,12.8,z,31,6.4,3.25)
 batch('Portico_%s'%j)
# Distant refinery belt
for k in range(48):
 a=k*pi/24;x=312*sin(a);z=312*cos(a);h=R(12,50)
 box(x,h/2,z,29,h,28,6,.69,a)
 for j in range(3):drum(x-10+j*10,h-2,z,3.5,R(8,38),5,7)
batch('Horizonte')
save()
Path('usina.bin').write_bytes(gzip.compress(Path('usina.glb').read_bytes(),mtime=0))
Path('usina.json').write_text(json.dumps(dict(blocks=solid,smoke=Stacks,tunnels=tunnels,ramps=ramps)))
# Signs and safety strips keep the UV layout of the existing rusted steel atlas.
from PIL import ImageFont
atlas=Image.open('quadras-cor.webp').convert('RGB')
for i,text,color in [(20,'A  01','#ac3914'),(21,'B  02','#146a70'),(23,'C  03','#805015'),(26,'','#ffeac0')]:
 tile=Image.new('RGB',(512,256),color);dr=ImageDraw.Draw(tile)
 if text:
  dr.rounded_rectangle((10,10,501,245),12,outline='#ffeabd',width=7)
  dr.text((256,119),text,font=ImageFont.truetype('DejaVuSansCondensed-Bold.ttf',163),anchor='mm',fill='#fff0ca')
  for _ in range(940):
   px=rng.randrange(512);py=rng.randrange(256);dr.line((px,py,px+1,py+R(0,9)),fill='#532a18')
 atlas.paste(tile,(512*(i%4),256*(i//4)))
atlas.resize((1536,1536),Image.Resampling.LANCZOS).save('usina-aco.webp',quality=86)
# Baked contact shadows, lane guides and traffic markings
size=2048
def pt(x,z):return round(1024+4*x),round(1024+4*z)
def stroke(points,c,w=1):g.line([pt(*p) for p in points],c,w)
im=Image.new('RGB',(size,size),(106,101,92));g=ImageDraw.Draw(im)
for x in range(-224,225,8):
 for k in (0,1):
  stroke([(x,-225),(x,225)] if k else [(-225,x),(225,x)],'#49443e')
for k in [0,1]:
 for x in range(-128,129,64):
  for s in [-1,1]:
   for y in range(-184,184,8):
    pts=[(x+s*.51,y),(x+s*.51,y+4.5)]
    stroke(pts if k else [p[::-1] for p in pts],'#efd6ac',2)
   pts=[(x+s*8,-184),(x+s*8,184)]
   stroke(pts if k else [p[::-1] for p in pts],'#ec9519',3)
for X,Z,ax,s in ramps:
 for j in range(4):
  stroke([(X+s*(-4*j+t),Z+u) if ax else (X+u,Z+s*(-4*j+t)) for u,t in [(-5,0),(0,2),(5,0)]],'#ffbc34',5)
for _ in range(800):
 x=R(-220,220);z=R(-220,220);a=R(0,pi)
 for j in range(8):
  u,v=x+cos(a)*R(.5,2),z+sin(a)*R(.5,2)
  stroke([(x,z),(u,v)],'#4c443b');x,z=u,v;a+=R(-1.1,1.1)
mask=Image.new('L',im.size,255);g=ImageDraw.Draw(mask)
for X,y,Z,w,h,d,ang in solid:
 if y>h/2+.1:continue
 a=w/2+.46;b=d/2+.46
 g.polygon([pt(X+u,Z+v) for u,v in [(-a,-b),(-a+h,-b-h*.46),(a+h,-b-h*.46),(a+h,b-h*.46),(a,b),(-a,b)]],135)
for X,Z,L,axis in tunnels:
 a,b=(L/2,10) if axis else (10,L/2)
 g.rectangle([pt(X-a,Z-b),pt(X+a,Z+b)],66)
 for k in range(-int(L/2),int(L/2),6):
  for side in [-1,1]:
   U,V=(k,side*6) if axis else (side*6,k)
   g.ellipse([pt(X+U-2,Z+V-2),pt(X+U+2,Z+V+2)],202)
def grain(n):return np.array(Image.fromarray(np.random.default_rng(n).normal(0,1,(n,n)).astype('f')).resize(im.size,Image.Resampling.BICUBIC))
grit=grain(2048)*10+grain(100)*8+grain(45)*9
rgb=(np.array(im,dtype='f')+grit[:,:,None])*(np.asarray(mask.filter(ImageFilter.GaussianBlur(6)))[:,:,None]/255)
Image.fromarray(np.clip(rgb,0,255).astype('uint8')).save('usina.webp',quality=78)
