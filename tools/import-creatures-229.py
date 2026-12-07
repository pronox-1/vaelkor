"""Import user-supplied simplified redraws; preserve IDs and native source detail."""
from pathlib import Path
import json,sys,numpy as np
from scipy import ndimage as ndi
from PIL import Image,ImageDraw,ImageFont
R=Path(__file__).resolve().parents[1];plan=json.loads((R/'reports/kreaturen-template-import-229.json').read_text());before={x['id']:x for x in json.loads((R/'docs/creature-baseline-228-for-229.json').read_text())['species']};originals={x['id']:x for x in json.loads((R/'docs/creature-import-228-baseline.json').read_text())['species']};out=R/'assets/creatures-229';out.mkdir(exist_ok=True);wanted=set(sys.argv[1:]);data=[x for x in json.loads((R/'reports/creature-assets-229.json').read_text())if wanted and x['id']not in wanted]if wanted and(R/'reports/creature-assets-229.json').exists()else[]
def clear_background_pockets(a):
 rgb=a[:,:,:3];h,w=a.shape[:2];labels,_=ndi.label((rgb.max(2)<=8)&(a[:,:,3]>0));counts=np.bincount(labels.ravel())
 for i,box in enumerate(ndi.find_objects(labels),1):
  if counts[i]<40 or box[0].start<=h*.45 or box[0].stop>=h*.93:continue
  component=labels[box]==i;yy,_=np.where(component)
  if yy.mean()+box[0].start<=h*.65 or ndi.distance_transform_edt(component).max()<2.5:continue
  view=a[box];view[component,3]=0
 return a
def battle_cutout(a,navy):
 clean=a.copy();rgb=a[:,:,:3].astype('int16');clean[navy|(ndi.binary_dilation(navy,iterations=2)&(rgb.max(2)<45)),3]=0
 labels,_=ndi.label(clean[:,:,3]>0);counts=np.bincount(labels.ravel());counts[0]=0;main=counts.argmax()
 for i,box in enumerate(ndi.find_objects(labels),1):
  if i!=main and box[0].start>a.shape[0]*.7 and counts[i]<counts[main]*.05:
   view=clean[box];view[labels[box]==i,3]=0
 return clean
def shiny_shift(id):
 if id.startswith('template228-'):return 65,'228 derived palette retained'
 row=originals.get(id,before[id]);a=Image.open(R/row['image']).convert('RGBA');b=Image.open(R/row['shinyImage']).convert('RGBA')
 if a.size!=b.size:return 65,'fallback hue variant; old originals differ in geometry'
 aa=np.array(a.convert('HSV')).astype(float);bb=np.array(b.convert('HSV')).astype(float);alpha=np.array(a)[:,:,3];mask=(alpha>128)&(aa[:,:,1]>45)&(bb[:,:,1]>45)&(aa[:,:,2]>45);mask[int(a.height*.80):]=False
 if mask.sum()<100:return 65,'fallback hue variant; original palette mostly neutral'
 angles=(bb[:,:,0][mask]-aa[:,:,0][mask])*2*np.pi/256;weights=np.minimum(aa[:,:,1][mask],bb[:,:,1][mask]);v=np.sum(np.exp(1j*angles)*weights)/weights.sum();shift=int(round(np.angle(v)*256/(2*np.pi)))%256
 return (shift if abs(v)>.25 else 65),'old normal/Shiny palette inferred without altering old assets'
for page in range(1,8):
 rgb=np.array(Image.open(R/f'assets/source-229/Seite_{page}.png').convert('RGB'));H,W=rgb.shape[:2];cols,rr=(4,2)if page==7 else(5,3);labels,_=ndi.label(rgb.max(2)>12);counts=np.bincount(labels.ravel());slices=ndi.find_objects(labels)
 for x in [v for v in plan if v['sheet']==page and v['action']=='REPLACE_ART'and(not wanted or v['id']in wanted)]:
  target=((x['col']-.5)*W/cols,(x['row']-.5)*H/rr);candidates=[(i,b)for i,b in enumerate(slices,1)if counts[i]>4000 and int(((b[0].start+b[0].stop)/2)//(H/rr))+1==x['row']];i,b=min(candidates,key=lambda v:((v[1][1].start+v[1][1].stop)/2-target[0])**2);mask=labels==i
  if page==1 and x['row']==3 and x['col']in[3,4]:
   mask &=np.indices(mask.shape)[1]<895 if x['col']==3 else np.indices(mask.shape)[1]>=895;local,_=ndi.label(mask);sizes=np.bincount(local.ravel());sizes[0]=0;mask=local==sizes.argmax()
  mask=ndi.binary_dilation(ndi.binary_fill_holes(mask),iterations=1);ys,xs=np.where(mask);left,top,right,bottom=max(0,xs.min()-6),max(0,ys.min()-6),min(W,xs.max()+7),min(H,ys.max()+7);a=np.dstack([rgb[top:bottom,left:right],mask[top:bottom,left:right].astype('uint8')*255]);h,w=a.shape[:2]
  if page==1 and x['row']==3 and x['col']==3:
   cut=Image.new('L',(w,h),0);ImageDraw.Draw(cut).polygon([(xx-left,yy-top)for xx,yy in[(884,840),(902,835),(902,933),(893,925),(888,901)]],fill=255);a[np.array(cut)>0,3]=0
  a=clear_background_pockets(a)
  red,green,blue=[a[:,:,i].astype('int16')for i in range(3)];navy=(red<25)&(green<70)&(blue>35)&(blue<170)&(blue>red*1.8)&(blue>green*1.25)&(np.indices((h,w))[0]>h*.76)&(a[:,:,3]>0);scan=navy.sum(1);groundY=int(scan.argmax());gx=float(np.where(navy[groundY])[0].mean())if scan.max()else w*.5;prefix=out/x['id'];paths={k:str(prefix)+s for k,s in [('normal','-normal.webp'),('battle','-battle.webp'),('shiny','-shiny.webp'),('shinyBattle','-shiny-battle.webp')]}
  Image.fromarray(a).save(paths['normal'],'WEBP',lossless=True,method=6);battle=battle_cutout(a,navy);Image.fromarray(battle).save(paths['battle'],'WEBP',lossless=True,method=6)
  shift,origin=shiny_shift(x['id']);hsv=np.array(Image.fromarray(a[:,:,:3]).convert('HSV'));subject=(a[:,:,3]>0)&~navy&(hsv[:,:,1]>24);hsv[:,:,0][subject]=(hsv[:,:,0][subject].astype('int16')+shift)%256;sa=np.dstack([np.array(Image.fromarray(hsv,'HSV').convert('RGB')),a[:,:,3]]);Image.fromarray(sa).save(paths['shiny'],'WEBP',lossless=True,method=6);sa=battle_cutout(sa,navy);Image.fromarray(sa).save(paths['shinyBattle'],'WEBP',lossless=True,method=6)
  rec={'id':x['id'],'name':x.get('name')or before[x['id']]['name'],'type':before[x['id']]['type'],'action':'REPLACE_ART','sheet':page,'row':x['row'],'col':x['col'],'positionKey':x['positionKey'],'previousPositionKey':x.get('previousPositionKey'),'width':w,'height':h,'groundX':round(gx/w,5),'groundY':round(groundY/h,5),'crop':[int(v)for v in[left,top,right,bottom]],'sourceFacesLeft':False,'shinyHueShift':shift,'shinyOrigin':origin,**{k:Path(v).relative_to(R).as_posix()for k,v in paths.items()}};data.append(rec);x['check']=f"Originalmaß {w}×{h}; Menü mit Sockel; Kampfableitungen gleicher Geometrie; neue Shiny-Palette"
data.sort(key=lambda x:(x['sheet'],x['row'],x['col']));(R/'reports/creature-assets-229.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n');(R/'reports/kreaturen-template-import-229.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2)+'\n')
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',14);canvas=Image.new('RGB',(1000,((len(data)+4)//5)*235),'#172b39');draw=ImageDraw.Draw(canvas)
for i,x in enumerate(data):
 im=Image.open(R/x['normal']).convert('RGBA');im.thumbnail((188,195));xx=(i%5)*200+(200-im.width)//2;yy=(i//5)*235;canvas.paste(im,(xx,yy),im);draw.text(((i%5)*200+5,yy+197),x['name'],font=font,fill='white');draw.text(((i%5)*200+5,yy+216),x['positionKey']+' · '+x['type'],font=font,fill='#b9daef')
canvas.save(R/'reports/creature-import-229.jpg',quality=90);print('Imported',len(data),'updated identities, both color variants; no source overwritten')
