"""blender -b -t 4 -P tools/usina/blender.py"""
import bpy,os
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.abspath('Usina-09-PBR.glb'))
scene=bpy.context.scene
assert len(scene.objects)==35
for tex in bpy.data.images:
 if tex.type=='IMAGE' and not tex.packed_file:tex.pack()
bpy.ops.object.camera_add(location=(0,151,2.1),rotation=(1.53,0,0))
scene.camera=bpy.context.object;scene.camera.data.lens=19;scene.camera.data.clip_end=850
bpy.ops.object.light_add(type='SUN',rotation=(.2,-.83,.31))
bpy.context.object.data.energy=3.5
scene.world=bpy.data.worlds.new('Usina');scene.world.color=(.45,.39,.3)
print('CHECK',len(scene.objects),sum(len(o.data.polygons) for o in scene.objects if o.type=='MESH'))
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('Usina-09.blend'),compress=True)
