"""Albedo, normal +Y and packed occlusion/roughness/metalness for a single VR draw per block."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from random import Random
from scipy.ndimage import gaussian_filter
import math
r=Random(1943); ri=r.randint; pick=r.choice
rng=np.random.default_rng(724)
def noise(n,m=None):
 return np.array(Image.fromarray(rng.standard_normal((m or n,n)).astype('f')).resize((512,256),Image.Resampling.BICUBIC))
def sat(a):return np.clip(a,0,255).astype('uint8')
def plate(i):
 im=Image.new('RGB',(512,256),'#c0b7ab');g=ImageDraw.Draw(im)
 def rect(x,y,w,h,c):g.rectangle((x,y,x+w-1,y+h-1),c)
 def line(a,c,w=2):g.line(a,c,w)
 def label(t,x,y,w,h,c):
  f=ImageFont.truetype('DejaVuSansCondensed-Bold.ttf',110)
  box=f.getbbox(t);mask=Image.new('L',(box[2]-box[0],box[3]-box[1]))
  ImageDraw.Draw(mask).text((-box[0],-box[1]),t,font=f,fill=255)
  im.paste(c,(x,y,x+w,y+h),mask.resize((w,h),Image.Resampling.LANCZOS))
 def bolt(x,y):
  g.ellipse((x-4,y-4,x+4,y+4),'#423b33');g.ellipse((x-3,y-3,x+2,y+1),'#b9ab93')
 glazing=Image.new('L',im.size);gg=ImageDraw.Draw(glazing)
 if i in (1,2,3):
  rect(0,0,512,256,'#514740')
  base=[0,148,186,105][i]
  for row in range(14):
   for x in range(-22*(row%2),512,44):
    b=base+ri(-29,23)
    rect(x,19*row,42,17,(b,int(b*[0,.52,.92,.83][i]),int(b*[0,.37,.78,.72][i])))
    rect(x,row*19,42,1,'#baa891')
 elif i in [4,5,6,7]:
  rect(0,0,512,256,['#658286','#a34a2a','#626060','#b5a690'][i-4])
  for k in range(0,512,32 if i!=6 else 128):
   rect(k,0,4,256,'#353339');rect(k+4,0,2,256,'#d6cab9')
   for j in [13,241]:bolt(k+12,j)
  if i==7:
   for x in range(-180,540,100):g.polygon([(x,0),(x+50,0),(x+185,256),(x+135,256)],'#28272a')
   for y in [0,236]:rect(0,y,512,20,'#393335')
 elif 8<=i<16:
  rect(0,0,512,256,pick(['#26252a','#2f2928','#182429']))
  n=[4,6,3,6,8,4,5,4][i-8];rows=3 if i in [9,12,14] else 2
  W=496//n;H=240//rows
  for a in range(n):
   for b in range(rows):
    x=8+a*W;y=8+b*H
    rect(x,y,W-1,H-1,'#77695a');rect(x+2,y+2,W-3,H-3,'#27262b')
    if r.random()<(.62 if i in (10,14) else .17):continue
    color=pick(['#466271','#3b535c','#294354','#618591','#243444','#394b51','#763d22' if i==11 else '#182630'])
    rect(x+5,y+5,W-10,H-10,color);gg.rectangle((x+5,y+5,x+W-5,y+H-5),255)
    if r.random()<.38:
     g.polygon([(x+6,y+6),(x+W*.55,y+6),(x+6,y+H*.55)],'#7795a1')
    if r.random()<.38:
     pts=[(x+5,y+5),(x+W-5,y+5)]+[(x+W*k/9,y+ri(8,H-6)) for k in range(8,0,-1)]
     g.polygon(pts,'#1a1a20');line(pts[2:],'#a8b9b5',1);gg.polygon(pts,0)
  for y in [0,250]:rect(0,y,512,6,'#c0ada0')
  if i==15:
   for j in range(4):
    y=ri(5,248);v=ri(0,255);line([(5,y),(506,v)],'#241f20',30);line([(5,y),(506,v)],'#966b46',21)
 elif i in (16,17,18,19,28):
  rect(0,0,512,256,['#6d7777','#a14125','#848078','#325e61'][i%4])
  for y in range(4,256,11):
   rect(0,y,512,4,'#242428');rect(0,y+5,512,1,'#d1ba95')
  for x in [0,481]:rect(x,0,31,256,'#464343')
  if i!=28:
   label(['07','X','03','04'][i-16],159,73,190,110,'#e1cbaa')
   for y in [38,206]:rect(39,y,435,6,'#e9ac37')
 elif 20<=i<=27:
  name,sub,bg,ink=[('ROXY','C I N E M A','#862522','#ffe1a4'),('OASIS','M O T E L','#175658','#ffbd5a'),('FERRUM','F U N D I Ç Ã O','#433732','#eca638'),('NORTE','E S T A Ç Ã O','#18444a','#fce7bc'),('GAS • 07','S E R V I Ç O','#b64221','#fff2bb'),('HORIZON','B A N C O','#223441','#b9e2dc'),('MERCADO','C E N T R A L','#526334','#fff7c0'),('GARAGEM','D I S T R I T O  0','#1c3139','#ffd165')][i-20]
  rect(0,0,512,256,bg)
  g.rounded_rectangle((10,10,501,245),radius=16,outline=ink,width=5)
  if i>=26:
   for j,ch in enumerate(['ROXY','HOTEL'][i-26]):
    label(ch,144,20+j*(54 if i==26 else 44),222,42 if i==26 else 34,ink)
  else:label(name,31,44,450,109,ink);label(sub,85,180,342,33,ink)
  for x in [24,487]:
   for y in [24,230]:bolt(x,y)
 elif i==29:
  rect(0,0,512,256,'#22272b')
  for j in range(65):
   x=ri(8,488);y=ri(15,226);w=ri(6,23)
   g.polygon([(x,y),(x+w,y+6),(x+w//2,y+ri(18,40))],pick(['#df642d','#e6c050','#58b2b4','#c8bfad']))
  label('ZERO',69,59,379,145,'#ede0c4')
 else:
  rect(0,0,512,256,['#b6ab98','#b08863','#928f86'][0 if i==0 else i-29])
  for x in [0,255,510]:
   rect(x,0,3,256,'#716a61')
   for y in [26,222]:bolt(x+21,y);bolt(x-21,y)
 for j in range(5 if i<4 or i>29 else 1):
  x=ri(0,511);y=ri(-20,60)
  for k in range(24):
   a,b=x+ri(-14,14),y+ri(3,12)
   line([(x,y),(a,b)],'#38312d',ri(1,3))
   if k%6==0:line([(a,b),(a+24,b+8),(a+31,b+22)],'#4d443b',1)
   x,y=a,b
 A=np.array(im).astype('f')
 y,x=np.ogrid[:256,:512]
 grit=noise(512,256);large=noise(10,5)
 streak=np.maximum(0,noise(97,3)+noise(188,3)*.4-.5)*np.exp(-y/142)
 patina=noise(16,9)+noise(49,24)*.6+grit*.35
 metal=i in (4,5,6,7,16,17,18,19,28)
 glass=np.array(glazing)/255
 rust=np.clip((patina+streak*1.9-1.2)*.93,0,1) if metal else np.zeros_like(glass)
 A=A*(1-rust[:,:,None])+rust[:,:,None]*[142,64,32]
 A+=((large*9+grit*10+noise(89,43)*5)*(1-.68*glass))[:,:,None]
 if i<4 or i>29:
  mask=np.clip((patina-1)*1.7,0,1)[:,:,None]
  A=A*(1-mask)+mask*[88,73,63]
 shade=np.clip(1-.24*streak-.43*np.exp(-y/21)-.33*np.exp((y-256)/10),.24,1)
 A*=shade[:,:,None]
 h=gaussian_filter(A.mean(2),1.1)+grit*1.6
 dy,dx=np.gradient(h);norm=np.stack([-dx,dy,np.full_like(dx,23)],2)
 norm=norm/np.linalg.norm(norm,axis=2)[:,:,None]*127+128
 orm=np.stack([shade*255,(137 if metal else 217)+rust*91-149*glass+large*8,((1-rust)*172 if metal else 37*glass)],2)
 return [Image.fromarray(sat(v)) for v in [A,norm,orm]]
def make():
 out=[Image.new('RGB',(2048,2048)) for _ in range(3)]
 for i in range(32):
  for img,t in zip(out,plate(i)):img.paste(t,((i%4)*512,(i//4)*256))
 for im,n,q in zip(out,['cor','normal','orm'],[87,78,75]):
  if n!='cor':im=im.resize((1024,1024),Image.Resampling.LANCZOS)
  im.save('quadras-'+n+'.webp',quality=q)
if __name__=='__main__':make()
