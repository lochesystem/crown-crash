"""Make a portable copy with embedded PBR maps. Keep the physics GLB texture-free."""
from pathlib import Path
from PIL import Image
from io import BytesIO
import json,struct
src=Path('distrito.glb').read_bytes()
n=struct.unpack_from('<I',src,12)[0]
doc=json.loads(src[20:20+n]);b=bytearray(src[28+n:])
doc.update(images=[],textures=[])
for i,key in enumerate(['distrito','quadras-cor','quadras-normal','quadras-orm']):
 out=BytesIO()
 Image.open(key+'.webp').convert('RGB').save(out,'PNG')
 pixels=out.getvalue()
 doc['images'].append(dict(name=key,bufferView=len(doc['bufferViews']),mimeType='image/png'))
 doc['bufferViews'].append(dict(buffer=0,byteOffset=len(b),byteLength=len(pixels)))
 doc['textures'].append(dict(source=i))
 b.extend(pixels);b.extend(b'\0'*(-len(b)%4))
doc['materials']=[
 dict(name='Asfalto',pbrMetallicRoughness=dict(baseColorTexture=dict(index=0),metallicFactor=0,roughnessFactor=.92)),
 dict(name='Distrito | Fachadas',doubleSided=True,pbrMetallicRoughness=dict(baseColorTexture=dict(index=1),metallicRoughnessTexture=dict(index=3)),normalTexture=dict(index=2,scale=.74),occlusionTexture=dict(index=3,strength=.68))]
for node in doc['nodes']:
 prim=doc['meshes'][node['mesh']]['primitives'][0]
 prim['material']=0 if node['name'] in ('Ground','Jumps') else 1
doc['buffers'][0]['byteLength']=len(b)
j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
Path('Distrito-Zero-PBR.glb').write_bytes(struct.pack('<4s4I',b'glTF',2,28+len(j)+len(b),len(j),0x4e4f534a)+j+struct.pack('<I4s',len(b),b'BIN\0')+b)
