import bpy, math, os
from mathutils import Vector
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
def mat(name,color):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);return m
terrain=mat('Sage terrain',(.40,.47,.27));blue=mat('Judah blue',(.15,.65,.95));gold=mat('Seleucid gold',(.98,.64,.18));linen=mat('Linen',(.77,.68,.49));wood=mat('Wood',(.22,.12,.06))
def height(x,y): return 1+5*math.exp(-((x-22)**2+(y-8)**2)/500)+1.3*math.sin(x*.08)*math.cos(y*.1)
verts=[];faces=[];nx,ny=70,50
for j in range(ny+1):
 for i in range(nx+1):
  x=-45+90*i/nx;y=-32.5+65*j/ny;verts.append((x,y,height(x,y)))
for j in range(ny):
 for i in range(nx):
  a=j*(nx+1)+i;faces.append((a,a+1,a+nx+2,a+nx+1))
mesh=bpy.data.meshes.new('Schematic relief');mesh.from_pydata(verts,[],faces);mesh.update();obj=bpy.data.objects.new('Terrain — illustrative, no geographic scale',mesh);bpy.context.collection.objects.link(obj);obj.data.materials.append(terrain)
for x,y,side in [(-26,-10,'Seleucid'),(24,15,'Judah')]:
 for i in range(6):
  xx=x+(i%3-1)*3.5;yy=y+(i//3)*4
  bpy.ops.mesh.primitive_cone_add(vertices=4,radius1=1.7,depth=2.5,location=(xx,yy,height(xx,yy)+1.25),rotation=(0,0,math.pi/4));o=bpy.context.object;o.name=side+' tent '+str(i+1);o.data.materials.append(linen)
for name,color,x,y,cone in [('Judah',blue,22,15,False),('Gorgias',gold,-25,-10,True)]:
 parent=bpy.data.objects.new(name,None);bpy.context.collection.objects.link(parent)
 for i in range(9):
  dx=(i%3-1)*2;dy=(i//3-1)*2
  if cone:bpy.ops.mesh.primitive_cone_add(vertices=4,radius1=.8,depth=2.7)
  else:bpy.ops.mesh.primitive_cylinder_add(vertices=12,radius=.7,depth=2)
  o=bpy.context.object;o.name=name+' unit '+str(i+1);o.data.materials.append(color);o.parent=parent;o.location=(dx,dy,1)
 positions=[(22,15),(2,19),(-22,0),(-18,-2)] if name=='Judah' else [(-25,-10),(20,13),(25,5),(5,-17)]
 for frame,(xx,yy) in zip([1,61,121,181],positions):
  parent.location=(xx,yy,height(xx,yy)+1);parent.keyframe_insert(data_path='location',frame=frame)
 if parent.animation_data and parent.animation_data.action:
  parent.animation_data.action.name=name+' — four narrative stages'
scene=bpy.context.scene;scene.frame_end=181;scene.frame_set(1)
scene['historical_source']='1 Maccabees 4:1–25, NRSVUE; paraphrase only'
scene['reliability']='Draft teaching model. Relief, camps and routes invented for illustration. No geographic scale or north. Course Drive not checked.'
scene['stages']='1: departure; 61: Judas changes target; 121: dawn battle against remaining troops; 181: Gorgias returns and flees'
bpy.ops.object.camera_add(location=(66,-76,78));camera=bpy.context.object;camera.name='Overview';camera.rotation_euler=(Vector((0,0,0))-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.type='ORTHO';camera.data.ortho_scale=112;scene.camera=camera
bpy.ops.object.light_add(type='AREA',location=(0,-10,60));bpy.context.object.data.energy=1800;bpy.context.object.data.shape='DISK';bpy.context.object.data.size=60
scene.world.color=(.35,.35,.35)
scene.render.engine='BLENDER_EEVEE_NEXT';scene.render.resolution_x=1200;scene.render.resolution_y=850;scene.render.resolution_percentage=100
bpy.ops.wm.save_as_mainfile(filepath=ROOT+'/blender/Emmaus.blend')
bpy.ops.export_scene.gltf(filepath=ROOT+'/public/models/emmaus.glb',export_format='GLB',export_animations=True)
print('BLENDER_FILES_READY')
