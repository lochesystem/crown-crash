"""blender -b -t 4 -P tools/distrito/blender.py"""
import bpy,os
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.abspath('distrito.glb'))
scene=bpy.context.scene
assert len(scene.objects)==26
road=bpy.data.images.load(os.path.abspath('distrito.webp'));road.pack()
for name in ('Ground','Jumps'):
 obj=bpy.data.objects[name]
 mat=bpy.data.materials.new(name+' | Asfalto')
 mat.use_nodes=True
 t=mat.node_tree.nodes.new('ShaderNodeTexImage');t.image=road
 mat.node_tree.links.new(t.outputs['Color'],mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
 obj.data.materials.clear();obj.data.materials.append(mat)
bpy.ops.object.camera_add(location=(0,151,2.1),rotation=(1.53,0,0))
scene.camera=bpy.context.object;scene.camera.data.lens=19;scene.camera.data.clip_end=850
bpy.ops.object.light_add(type='SUN',rotation=(.2,-.83,.31))
bpy.context.object.data.energy=3.5
scene.world=bpy.data.worlds.new('Distrito');scene.world.color=(.45,.39,.3)
print('CHECK',len(scene.objects),sum(len(o.data.polygons) for o in scene.objects if o.type=='MESH'))
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('Distrito-Zero.blend'),compress=True)
