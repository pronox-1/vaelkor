"""Import reviewed six-sheet positions without resizing, replacing IDs or touching originals."""
from pathlib import Path
import json,colorsys
import numpy as np
from scipy import ndimage as ndi
from PIL import Image,ImageDraw,ImageFont
R=Path(__file__).resolve().parents[1];rows=json.loads((R/'reports/kreaturen-template-import.json').read_text());out=R/'assets/creatures-228';out.mkdir(exist_ok=True);data=[]
for page in range(1,7):
 rgb=np.array(Image.open(R/f'assets/source-228/Templates/Seite_{page:02d}.png').convert('RGB'));labels,_=ndi.label(rgb.max(2)>12);counts=np.bincount(labels.ravel());slices=ndi.find_objects(labels)
 for x in [v for v in rows if v['sheet']==page and v['action']in['ADD_NEW','REPLACE_ART']]:
  target=((x['col']-.5)*1536/5,(x['row']-.5)*1024/3)
  candidates=[(i,b)for i,b in enumerate(slices,1)if counts[i]>4000 and int(((b[0].start+b[0].stop)/2)//(1024/3))+1==x['row']]
  i,b=min(candidates,key=lambda v:(((v[1][1].start+v[1][1].stop)/2-target[0])**2))
  mask=labels==i
  if page==1 and x['row']==3 and x['col']in[3,4]:
   # Two original oval bases touch. Reviewed gap between bodies at x=895.
   mask &= np.indices(mask.shape)[1]<(895) if x['col']==3 else np.indices(mask.shape)[1]>=895
   local,_=ndi.label(mask);sizes=np.bincount(local.ravel());sizes[0]=0;mask=local==sizes.argmax()
  mask=ndi.binary_fill_holes(mask);mask=ndi.binary_dilation(mask,iterations=1)
  ys,xs=np.where(mask);left,top,right,bottom=max(0,xs.min()-6),max(0,ys.min()-6),min(1536,xs.max()+7),min(1024,ys.max()+7)
  a=np.dstack([rgb[ top:bottom,left:right],mask[top:bottom,left:right].astype('uint8')*255]);h,w=a.shape[:2]
  if page==1 and x['row']==3 and x['col']==3:
   polygons={3:[(884,840),(902,835),(902,933),(893,925),(888,901)],4:[(888,707),(930,707),(930,770),(916,810),(908,840),(888,840)]}
   cut=Image.new('L',(w,h),0);ImageDraw.Draw(cut).polygon([(xx-left,yy-top)for xx,yy in polygons[x['col']]],fill=255);a[np.array(cut)>0,3]=0
  red,green,blue=[a[:,:,i].astype('int16')for i in range(3)];navy=(red<25)&(green<70)&(blue>35)&(blue<170)&(blue>red*1.8)&(blue>green*1.25)&(np.indices((h,w))[0]>h*.76)&(a[:,:,3]>0)
  scan=navy.sum(1);groundY=int(scan.argmax());gx=float(np.where(navy[groundY])[0].mean()) if scan.max() else w*.5
  normal=out/f"{x['id']}-normal.webp";Image.fromarray(a).save(normal,'WEBP',lossless=True,method=6)
  # Battle-only alpha derivative keeps identical canvas/anchor and preserves menu pedestal.
  battle=a.copy();battle[navy,3]=0;Image.fromarray(battle).save(out/f"{x['id']}-battle.webp",'WEBP',lossless=True,method=6)
  shiny=None
  if x['action']=='ADD_NEW':
   hsv=np.array(Image.fromarray(a[:,:,:3]).convert('HSV'));subject=(a[:,:,3]>0)&~navy&(hsv[:,:,1]>24);hsv[:,:,0][subject]=(hsv[:,:,0][subject].astype('int16')+65)%256;sa=np.dstack([np.array(Image.fromarray(hsv,'HSV').convert('RGB')),a[:,:,3]]);shiny=out/f"{x['id']}-shiny.webp";Image.fromarray(sa).save(shiny,'WEBP',lossless=True,method=6);sa[navy,3]=0;Image.fromarray(sa).save(out/f"{x['id']}-shiny-battle.webp",'WEBP',lossless=True,method=6)
  rec={'id':x['id'],'name':x['name'],'type':x['element'],'action':x['action'],'positionKey':x['positionKey'],'normal':normal.relative_to(R).as_posix(),'battle':f"assets/creatures-228/{x['id']}-battle.webp",'width':w,'height':h,'groundX':round(gx/w,5),'groundY':round(groundY/h,5),'crop':[int(v)for v in [left,top,right,bottom]],'sourceFacesLeft':False,'shiny':shiny.relative_to(R).as_posix() if shiny else None,'shinyBattle':f"assets/creatures-228/{x['id']}-shiny-battle.webp" if shiny else None,'shinyOrigin':'derived hue variant; original normal template unaltered'if shiny else 'existing shiny artwork retained'}
  data.append(rec);x['check']=f"Originalmaß {w}×{h}; transparenter Rand, Sockel in Menü erhalten; Kampfableitung mit gleichen Abmessungen"
(R/'reports/creature-assets-228.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n');(R/'reports/kreaturen-template-import.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
# Labelled native overview for visual crop/neighbor/ground inspection.
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',14);canvas=Image.new('RGB',(1000,((len(data)+4)//5)*235),'#172b39');draw=ImageDraw.Draw(canvas)
for i,x in enumerate(data):
 im=Image.open(R/x['normal']).convert('RGBA');im.thumbnail((188,195));xx=(i%5)*200+(200-im.width)//2;yy=(i//5)*235;canvas.paste(im,(xx,yy),im);draw.text(((i%5)*200+5,yy+197),x['name'],font=font,fill='white');draw.text(((i%5)*200+5,yy+216),x['positionKey']+' · '+x['type'],font=font,fill='#b9daef')
canvas.save(R/'reports/creature-import-228.jpg',quality=90)
print('Imported',len(data),'unique images; no originals overwritten')
