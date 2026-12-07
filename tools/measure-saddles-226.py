import json,numpy as np
from PIL import Image
# Match saddle texture patches between original poses; coordinates are visually reviewed.
import subprocess
art=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./js/world/mount-walk-art.js')))"]));result={}
points={'horse-brown':(137,94),'horse-white':(140,90),'bull':(150,92),'donkey':(140,98),'camel':(149,99),'zebra':(143,102)}
for name,p in art['profiles'].items():
 im=Image.open('assets/mount-pilot-176/horse-brown.webp' if name=='horse-brown' else 'assets/mount-trot-177/'+name+'.webp').convert('RGB');frames=[]
 for f in p['frames']+[p['idle']]:
  x,y,w,h=f['rect'];frames.append(np.array(im.crop((x,y,x+w,y+h)),dtype=np.float32))
 x,y=points[name];cx,cy=x,y+12;patch=frames[0][cy-9:cy+9,cx-13:cx+13];coords=[]
 for f in frames:
  best=(1e10,0,0)
  for dy in range(-16,17):
   for dx in range(-42,43):
    sample=f[cy+dy-9:cy+dy+9,cx+dx-13:cx+dx+13];score=np.mean((sample-patch)**2)
    if score<best[0]:best=(float(score),dx,dy)
  coords.append([x+best[1],y+best[2]])
 result[name]={'frames':coords[:4],'idle':coords[4]};print(name,coords)
open('reports/saddle-registration-226.json','w').write(json.dumps(result,indent=2)+'\n')
