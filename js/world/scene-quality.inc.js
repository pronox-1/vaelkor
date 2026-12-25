// BEGIN VAELKOR SCENE QUALITY v130
let vkQualityVersion130=0;
// Reviewed sheet-edge debris only; never apply component pruning to arbitrary art.
const vkFragmentSources199=new Set(['0dccb6716e42b6f9fd57.png','9fa6ad74f6f4d7837ea4.png','b3be74b893d85b7ef320.png','016accb8b18da6d9f32f.png','d71d41ce8337fe6a65eb.png','2a4d287b8ada878a9822.png','c61bbd78a408aaa03926.png','bf102537199de425c8e1.png']);
const vkFragmentSources200=new Set(['e30e165120062adf3c1b.png','b36bfcd53a168129d2dc.png']);
function vkRemoveSheetFragments199(data,w,h,source){
 const file=String(source||'').split('?')[0].split('/').pop();if(!vkFragmentSources199.has(file)&&!vkFragmentSources200.has(file))return data;
 const labels=new Int32Array(w*h),queue=new Int32Array(w*h);let label=0,best=0,bestSize=0;
 for(let start=0;start<labels.length;start++){if(labels[start]||!data[start*4+3])continue;label++;let head=0,tail=1;queue[0]=start;labels[start]=label;
  while(head<tail){const n=queue[head++],x=n%w,y=Math.floor(n/w);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx<0||xx>=w||yy<0||yy>=h)continue;const k=yy*w+xx;if(!labels[k]&&data[k*4+3]){labels[k]=label;queue[tail++]=k;}}}
  if(tail>bestSize){bestSize=tail;best=label;}
 }
 for(let n=0;n<labels.length;n++)if(labels[n]&&labels[n]!==best)data[n*4+3]=0;return data;
}

const vkOutlineKernel137=[];for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)vkOutlineKernel137.push([dx,dy,Math.max(0,1-Math.hypot(dx,dy)/2.6)*.38]);
const vkArtPolish130=window.parent.VaelkorArtPolish130,vkPrepared130=new Map(),vkDenied130=new WeakSet();let vkPreparedPixels130=0;
function vkQualitySprite130(image,rect,dw,dh,key){
 if(!image?.complete||!image.naturalWidth)return null;const rw=Math.max(1,Math.round(dw)),rh=Math.max(1,Math.round(dh)),id=[key,typeof vkBerryDrawing136!=='undefined'&&vkBerryDrawing136?'picked':'ripe',rect.join(','),Math.round(rw/2)*2,Math.round(rh/2)*2,vkWorldBiome().key].join('|');if(vkPrepared130.has(id)){const v=vkPrepared130.get(id);vkPrepared130.delete(id);vkPrepared130.set(id,v);return v;}
 if(vkDenied130.has(image)||!vkArtPolish130)return{image,rect,pad:0};
 try{
  const max=Math.max(rect[2],rect[3]),scale=Math.min(1,(key.startsWith('room:')?1536:512)/max),w=Math.max(1,Math.round(rect[2]*scale)),h=Math.max(1,Math.round(rect[3]*scale)),clean=document.createElement('canvas');clean.width=w;clean.height=h;const g=clean.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(image,...rect,0,0,w,h);const px=g.getImageData(0,0,w,h);px.data.set(vkArtPolish130.clean(px.data,w,h));vkRemoveSheetFragments199(px.data,w,h,image.src);if(typeof vkBerryDrawing136!=='undefined'&&vkBerryDrawing136)for(let i=0;i<px.data.length;i+=4){const d=px.data;if(d[i]>d[i+1]*1.35&&d[i]>d[i+2]*1.4&&d[i]>65){d[i]=Math.round(d[i]*.35);d[i+1]=Math.max(50,Math.round(d[i+1]*1.5));d[i+2]=Math.round(d[i+2]*.5);}}g.putImageData(px,0,0);
  // Two samples per displayed pixel soften silhouettes without blurring the world.
  const factor=Math.min(2,512/Math.max(rw,rh)),iw=Math.max(1,Math.round(rw*factor)),ih=Math.max(1,Math.round(rh*factor)),pad=3,cv=document.createElement('canvas');cv.width=iw+pad*2;cv.height=ih+pad*2;const oc=cv.getContext('2d',{willReadFrequently:true});oc.imageSmoothingEnabled=true;oc.imageSmoothingQuality='high';oc.drawImage(clean,pad,pad,iw,ih);const rgba=oc.getImageData(0,0,cv.width,cv.height),d=rgba.data,alpha=new Uint8Array(cv.width*cv.height);for(let n=0;n<alpha.length;n++)alpha[n]=d[n*4+3];const tint=[10,12,15];
  for(let y=1;y<cv.height-1;y++)for(let x=1;x<cv.width-1;x++){const n=y*cv.width+x;if(alpha[n]>20)continue;let a=0;for(const[dx,dy,weight]of vkOutlineKernel137){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=cv.width||yy>=cv.height)continue;a=Math.max(a,alpha[yy*cv.width+xx]*weight);}if(a>0){const i=n*4;d[i]=tint[0];d[i+1]=tint[1];d[i+2]=tint[2];d[i+3]=Math.round(a);}}
  oc.putImageData(rgba,0,0);cv.vkArtKey130=key;const entry={image:cv,rect:[0,0,cv.width,cv.height],pad:pad/factor,pixels:cv.width*cv.height};vkPrepared130.set(id,entry);vkPreparedPixels130+=entry.pixels;while(vkPrepared130.size>96||vkPreparedPixels130>2_000_000){const first=vkPrepared130.keys().next().value,value=vkPrepared130.get(first);vkPreparedPixels130-=value.pixels;vkPrepared130.delete(first);}return entry;
 }catch(_){vkDenied130.add(image);return{image,rect,pad:0};}
}
// Clip reviewed primary objects even when a cached/raw fallback bypasses pixel preparation.
function vkPrimaryRegion200(image,key){
 const file=String(image?.src||'').split('?')[0].split('/').pop();
 if(file==='0dccb6716e42b6f9fd57.png'||key==='town:lamp'||key==='decor:abenteuer_laterne')return[22/80,0,58/80,169/210];
 if(file==='e30e165120062adf3c1b.png'||key==='town:board')return[35/176,0,141/176,161/202];
 if(file==='b36bfcd53a168129d2dc.png'||key==='town:market')return[0,0,193/200,161/203];
 return null;
}
function vkQualityDraw130(image,rect,x,y,w,h,key){const v=vkQualitySprite130(image,rect,w,h,key);if(!v)return false;ctx.save();const region=vkPrimaryRegion200(image,key);if(region){ctx.beginPath();ctx.rect(x+region[0]*w-1,y+region[1]*h-1,region[2]*w+2,region[3]*h+2);ctx.clip();}ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(v.image,...v.rect,Math.round(x-v.pad),Math.round(y-v.pad),Math.round(w+v.pad*2),Math.round(h+v.pad*2));ctx.restore();return true;}
// Shared exterior scale: decorative props retain their scale; shelter bodies have a minimum.
function vkExteriorWidth200(o){
 const asset=o.asset||'',berry=typeof vkBerryObject264==='function'&&vkBerryObject264(o),requested=berry?Math.max(1.8,Number(o.w)||1):Number(o.w)||1,factor=!townMode&&vkWildSpec?.type!=='property'?.9:1;
 if(!interior&&['biomeDecor','vkDecor'].includes(o.type)&&/tree|palm|pine|oak|acacia|bush|shrub|berries/.test(asset))return requested*1.15;
 if(/obelisk/i.test(asset))return requested*.5;
 if(o.type==='biomeDecor'&&asset==='tent')return 4.8*(townMode?1.1:factor);
 if(o.type==='biomeDecor'&&asset==='hut')return Math.max(5,requested)*factor;
 const record=window.parent.VaelkorGeneratorCatalog133?.assets[asset];
 if(record?.kind==='building')return Math.max(6,requested)*factor;
 if(!townMode&&/^(abenteuer_haus_)/.test(asset))return Math.max(6,requested)*factor;
 if(o.wildHouse102)return requested*factor;
 return requested;
}
const vkExpansionAddBefore200=vkExpansionAdd;
vkExpansionAdd=function(asset,x,y,w,block=false,poi=null){return vkExpansionAddBefore200(asset,x,y,asset==='tent'?Math.max(5.5,w):asset==='hut'?Math.max(5,w):w,block,poi);};
const vkBoundsBefore200=vkBounds96,vkScaledBounds200=new WeakMap(),vkVegetationBounds226=new WeakSet();
vkBounds96=function(o){const w=vkExteriorWidth200(o);if(w===(Number(o.w)||1)){const b=vkBoundsBefore200(o);if(!interior&&['tree','pine','bush'].includes(o.type)&&!vkVegetationBounds226.has(b)){const x=o.x*T,y=o.y*T;b.l=x+(b.l-x+5)*1.15-5;b.r=x+(b.r-x-5)*1.15+5;b.t=y+(b.t-y+5)*1.15-5;vkVegetationBounds226.add(b);}return b;}let entry=vkScaledBounds200.get(o);if(!entry||entry.w!==w||entry.x!==o.x||entry.y!==o.y){entry={...o,w};vkScaledBounds200.set(o,entry);}return vkBoundsBefore200(entry);};

const vkOldExpansionDraw130=vkExpansionDraw;
vkExpansionDraw=function(o){const biome=o.biome||vkWorldBiome().key,a=vkExpansionAsset(biome,o.asset),im=vkExpansionEnsure(biome);if(!a||!im?.complete||!im.naturalWidth)return false;const[x,y,w,h]=a.rect,pad=a.tile?0:2,width=vkExteriorWidth200(o)*T,height=width*(h-pad*2)/(w-pad*2);return vkQualityDraw130(im,[x+pad,y+pad,w-pad*2,h-pad*2],o.x*T-width/2,o.y*T-height,width,height,'exp:'+biome+':'+o.asset);};
const vkWallImages130=new Map();
const vkOldNewDecor130=vkNewDecor;
vkNewDecor=function(o){if(o.chest102&&lootOpened102[o.chest102])return;let im=o.wallRun130?vkRoomImage91('gen133-town-stone-wall'):/laterne|lantern/.test(o.asset||'')?townImages.lamp:vkNewAtlasImages[o.asset];if(!im?.complete||!im.naturalWidth)return;if(o.transitionSign&&o.transitionBiome==='snow')im=vkTrailSnowSign(im);const rect=o.transitionRect||[0,0,im.naturalWidth,im.naturalHeight],width=(/laterne|lantern/.test(o.asset||'')?18:vkExteriorWidth200(o)*T),height=width*rect[3]/rect[2];ctx.save();
 if(o.wallRun130){const stone=vkRoomImage91('gen133-town-stone-wall');if(stone?.complete&&stone.naturalWidth)im=stone;
 // Repeat whole, naturally proportioned stone segments at 2x backing resolution.
 const segment=2.8*T,h=segment*im.naturalHeight/im.naturalWidth,key='uniform135:'+o.asset+':'+width+':'+im.src;let cv=vkWallImages130.get(key);
 if(!cv){cv=document.createElement('canvas');cv.width=Math.ceil(width*2);cv.height=Math.ceil(h*2);const g=cv.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';const sw=im.naturalWidth,sh=im.naturalHeight,cap=segment*.22,middle=segment*.56;g.drawImage(im,0,0,sw*.22,sh,0,0,cap*2,h*2);for(let x=cap;x<width-cap;x+=middle){const piece=Math.min(middle,width-cap-x);g.drawImage(im,sw*.22,0,sw*.56*piece/middle,sh,x*2,0,piece*2,h*2);}g.drawImage(im,sw*.78,0,sw*.22,sh,(width-cap)*2,0,cap*2,h*2);cv.complete=true;cv.naturalWidth=cv.width;cv.naturalHeight=cv.height;vkWallImages130.set(key,cv);while(vkWallImages130.size>12)vkWallImages130.delete(vkWallImages130.keys().next().value);}
 vkQualityDraw130(cv,[0,0,cv.width,cv.height],(o.x-o.w/2)*T,o.y*T-h,width,h,'wallrun:'+key);}


 else vkQualityDraw130(im,rect,o.x*T-width/2,o.y*T-height+(/laterne|lantern/.test(o.asset||'')?7:0),width,height,'decor:'+o.asset);ctx.restore();};
const vkOldArtProp130=artProp;
artProp=function(name,x,y,w,h){const im=ART[name];if(!im?.complete||!im.naturalWidth)return false;if(!interior&&/^(tree|forest_oak|pine|bush)$/.test(name)){if(name==='bush'&&w<T*1.8){h*=T*1.8/w;w=T*1.8;}w*=1.15;h*=1.15;}const b=name==='pine'?PINE_BOUNDS:[0,0,im.naturalWidth,im.naturalHeight];return vkQualityDraw130(im,[b[0],b[1],b[2]-b[0],b[3]-b[1]],x-w/2,y-h,w,h,'art:'+name);};
const vkOldPart130=vkDrawPart127;
vkDrawPart127=function(id,x,y,w,h){const a=vkRecords127.get(id);if(!a)return;const sprite=vkCut127(a.set,a.rect,id);if(!sprite)return;const cv=sprite.canvas;cv.complete=true;cv.naturalWidth=cv.width;cv.naturalHeight=cv.height;if(a.category==='floor')ctx.drawImage(cv,Math.round(x*T),Math.round(y*T),Math.round(w*T),Math.round(h*T));else vkQualityDraw130(cv,[0,0,cv.width,cv.height],x*T,y*T,w*T,h*T,'part:'+id);};
function vkDesertPath130(x,y){const X=x*T,Y=y*T;if(townMode){ctx.save();const pave=(a,b)=>cell(a,b)===types.PATH;ctx.beginPath();ctx.roundRect?ctx.roundRect(X,Y,T,T,(!pave(x-1,y)&&!pave(x,y-1))?2:0):ctx.rect(X,Y,T,T);ctx.clip();ctx.fillStyle='#cfad76';ctx.fillRect(X,Y,T,T);for(let j=0;j<T;j++){const gy=Y+j,row=Math.floor(gy/8);if(gy%8===7){ctx.fillStyle='#b99a67';ctx.fillRect(X,Y+j,T,1);continue;}for(let i=0;i<T;i++){const gx=X+i,offset=row%2?12:0,joint=(gx+offset)%24===23,n=hash(Math.floor((gx+offset)/24),row,1301);ctx.fillStyle=joint?'#b99a67':n>.6?'#d7b780':n<.25?'#ccaa74':'#d1b17a';ctx.fillRect(X+i,Y+j,1,1);}}ctx.restore();return;}
 const base='#d2ac68';for(let j=0;j<T;j+=2)for(let i=0;i<T;i+=2){const wx=X+i+1,wy=Y+j+1,d=trailField(wx,wy),width=6.9+(noise2(wx/25,wy/25,1302)-.5)*1.5;if(d>width+1.8)continue;ctx.save();ctx.globalAlpha=Math.min(1,(width+1.8-d)/2);const n=noise2(wx/13,wy/13,1303);ctx.fillStyle=n>.7?'#d9b878':n<.25?'#c6a363':base;ctx.fillRect(X+i,Y+j,2,2);ctx.restore();}}
const vkOldTerrainPath130=terrainPath;terrainPath=function(x,y){return vkWorldBiome().key==='desert'?vkDesertPath130(x,y):vkOldTerrainPath130(x,y);};
const vkOldGrass130=vkDrawEncounterGrass;vkDrawEncounterGrass=function(){if(vkWorldBiome().key!=='desert')return vkOldGrass130();ctx.save();for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(cell(x,y)===types.TALL){ctx.fillStyle='rgba(169,124,57,.15)';ctx.fillRect(x*T,y*T,T,T);for(let k=0;k<4;k++){const xx=x*T+2+hash(x,y,1310+k)*12,yy=y*T+5+hash(x,y,1320+k)*9;ctx.strokeStyle=k%2?'#8f8650':'#b5a162';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(xx,yy+2);ctx.lineTo(xx-1.5,yy-4-hash(x,y,1330+k)*3);ctx.moveTo(xx,yy+2);ctx.lineTo(xx+2,yy-3);ctx.stroke();ctx.fillStyle='#c9b77b';ctx.fillRect(xx-2,yy-6,2,1);}}ctx.restore();};
// The read-only candidate sweep uses spatial buckets; rebuild after each mutation.
let vkSpotIndex145=null;
function vkSpotBuckets145(){if(vkSpotIndex145?.objects===objects&&vkSpotIndex145.count===objects.length)return vkSpotIndex145;const buckets=new Map(),protectedObjects=[];for(const o of objects){const y=collisionFootprint(o).cy,key=Math.floor(o.x/2)+':'+Math.floor(y/2);if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push({o,y});if(o.chest102||o.wildHouse102||o.poi||o.playerPlaced)protectedObjects.push(o);}return vkSpotIndex145={objects,count:objects.length,buckets,protectedObjects};}
function vkQualityProtected130(x,y,radius=.8){if(Math.hypot(x-p.x,y-p.y)<radius+1.2)return true;if(Object.values(vkWildExits).some(q=>Math.hypot(x-q.x,y-q.y)<radius+2))return true;
 if([...townBuildings,...wildBuildings102].some(b=>{const q=vkDoorPoint101(b);return Math.hypot(x-q.x,y-q.y)<radius+1.5||x>=b.x-radius&&x<=b.x+b.w+radius&&y>=b.y-radius&&y<=b.y+b.h+radius;}))return true;
 if(townMode&&townProps.some(o=>Math.hypot(x-o.x,y-o.y)<radius+(o.rx||.5)+.6))return true;return vkSpotBuckets145().protectedObjects.some(o=>Math.hypot(x-o.x,y-o.y)<radius+(o.w||1)/2+1);}
function vkQualitySpot130(x,y,radius=.7){if(cell(Math.floor(x),Math.floor(y))!==types.GRASS||vkQualityProtected130(x,y,radius))return false;const {buckets}=vkSpotBuckets145(),r=radius+.65;for(let yy=Math.floor((y-r)/2);yy<=Math.floor((y+r)/2);yy++)for(let xx=Math.floor((x-r)/2);xx<=Math.floor((x+r)/2);xx++)for(const {o,y:oy}of buckets.get(xx+':'+yy)||[])if(Math.hypot(x-o.x,y-oy)<=radius+(o.block?.65:.25))return false;return true;}
function vkNatureObject130(o){return ['tree','pine','bush','flower','rock'].includes(o.type)||o.type==='biomeDecor'&&/tree|palm|pine|oak|acacia|fern|flower|grass|bush|shrub|plant|orchid|agave|cactus|mushroom|rock|spire|stump|log|berries/.test(o.asset||'');}
function vkQualityPopulation130(plan,softOnly=false){const biome=vkWorldBiome(),property=plan.type==='property',target=property?65:townMode?26:64,candidates=[];
 for(let y=3;y<H-2;y++)for(let x=1;x<W-1;x++)if(vkQualitySpot130(x+.5,y+.5))candidates.push({x:x+.5,y:y+.5,order:hash(x,y,1340)});candidates.sort((a,b)=>a.order-b.order);
 let nature=objects.filter(vkNatureObject130).length;const perSector=property?4:townMode?1:4,counts=Array(9).fill(0),sector=q=>Math.min(2,Math.floor(q.y/(H/3)))*3+Math.min(2,Math.floor(q.x/(W/3)));for(const o of objects.filter(vkNatureObject130))counts[sector(o)]++;
 for(const q of candidates){if(nature>=target&&counts.every(n=>n>=perSector))break;if(nature>=target&&counts[sector(q)]>=perSector)continue;if(!vkQualitySpot130(q.x,q.y))continue;const tree=!softOnly&&nature%4===0&&[-1,0,1].every(dx=>[-1,0,1].every(dy=>cell(Math.floor(q.x)+dx,Math.floor(q.y)+dy)===types.GRASS)),asset=vkBiomePick(tree?biome.trees:!townMode&&nature%3===0&&biome.bushes?.length?biome.bushes:!townMode&&nature%3===1&&vkExpansionAsset(biome.key,biome.grass)?[biome.grass]:biome.flowers,nature+130);if(!asset)continue;const width=tree?1.8:asset==='fern'||asset==='agave'?1:.75;objects.push({type:'biomeDecor',biome:biome.key,asset,...q,w:width,block:tree,rx:tree?.22:0,ry:tree?.18:0,quality130:true,natural130:true});nature++;counts[sector(q)]++;}
 const canopy=o=>['tree','pine'].includes(o.type)||o.type==='biomeDecor'&&/tree|palm|pine|oak|acacia/.test(o.asset||'');let trees=objects.filter(canopy).length;
 if(!softOnly)for(const q of candidates){if(trees>=(property?7:townMode?8:14))break;if(!vkQualitySpot130(q.x,q.y,1.15)||![-1,0,1].every(dx=>[-1,0,1].every(dy=>cell(Math.floor(q.x)+dx,Math.floor(q.y)+dy)===types.GRASS)))continue;const asset=vkBiomePick(biome.trees,trees+130);if(!asset)continue;objects.push({type:'biomeDecor',biome:biome.key,asset,x:q.x,y:q.y,w:2,block:true,rx:.22,ry:.18,quality130:true,natural130:true});trees++;}
 const decor=o=>!vkNatureObject130(o)&&!o.wildHouse102&&!o.transitionPort;let have=objects.filter(decor).length;const minimum=property?1:townMode?8:2,assets=['lantern','barrel','bench','rune_stone','obelisk','bones','altar','sign'].filter(a=>vkExpansionAsset(biome.key,a));for(const q of candidates){if(have>=minimum||!assets.length)break;if(!vkQualitySpot130(q.x,q.y,1))continue;objects.push({type:'biomeDecor',biome:biome.key,asset:assets[have%assets.length],x:q.x,y:q.y,w:1.1,block:false,quality130:true,ambient130:true});have++;}
}
function vkQualityLamps130(){if(!townMode)return;const existing=[...townProps.filter(o=>o.kind==='lamp'),...objects.filter(o=>/laterne|lantern/.test(o.asset||''))],candidates=[];for(let y=3;y<H-3;y++)for(let x=1;x<W-1;x++){const q={x:x+.5,y:y+.5};if(!vkQualitySpot130(q.x,q.y,.55))continue;const adjacent=[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>cell(x+dx,y+dy)===types.PATH&&(cell(x+dx*2,y+dy*2)===types.PATH||cell(x+dx+dy,y+dy+dx)===types.PATH));if(adjacent)candidates.push(q);}
 while(existing.length<10&&candidates.length){candidates.sort((a,b)=>Math.min(...existing.map(o=>Math.hypot(b.x-o.x,b.y-o.y)))-Math.min(...existing.map(o=>Math.hypot(a.x-o.x,a.y-o.y))));const q=candidates.shift();if(existing.some(o=>Math.hypot(q.x-o.x,q.y-o.y)<4.8))continue;const lamp={type:'vkDecor',asset:'abenteuer_laterne',...q,w:.75,block:true,quality130:true,streetLamp130:true};objects.push(lamp);existing.push(lamp);}}
function vkQualityWalls130(){if(!townMode)return;const original=objects.filter(o=>/dorf_zaun/.test(o.asset||'')&&!o.playerPlaced&&!o.poi),runs=[];if(original.some(o=>o.wallRun130))return;
 for(let y=4;y<H-3;y++)for(const side of[-1,1]){let row=[];const flush=()=>{if(row.length>=4)runs.push({x:(row[0]+row[row.length-1]+1)/2,y:y+.5,w:Math.min(7,row.length),score:hash(row[0],y,1350)});row=[];};for(let x=2;x<W-2;x++){if(cell(x,y)===types.GRASS&&cell(x,y+side)===types.PATH&&!vkQualityProtected130(x+.5,y+.5,.6)&&objects.every(o=>original.includes(o)||!o.block||Math.hypot(x+.5-o.x,y+.5-o.y)>1))row.push(x);else flush();}flush();}
 runs.sort((a,b)=>a.score-b.score);objects=objects.filter(o=>!original.includes(o));const used=[];for(const q of runs){if(used.length>=3)break;if(used.some(o=>Math.hypot(o.x-q.x,o.y-q.y)<q.w+1))continue;const wall={type:'vkDecor',asset:'dorf_zaun_oben',x:q.x,y:q.y,w:q.w,block:true,quality130:true,wallRun130:true,transitionFootprint:{rx:q.w/2-.1,ry:.12,cy:q.y-.1}};objects.push(wall);used.push(wall);}}
// Only retire disposable procedural props, never structures, loot, resources or player objects.
function vkTrimMeadowDecor141(plan){if(townMode)return;const cap=3,ambient=plan.type==='property'?1:2;let generated=0,extra=0;objects=objects.filter(o=>{if(o.playerPlaced||o.chest102||o.moonshine134||o.poi||o.wildHouse102||o.transitionPort||o.wallRun130||o.streetLamp130||typeof vkResource134==='function'&&vkResource134(o))return true;if(o.generator133)return generated++<cap;if(o.ambient130)return extra++<ambient;return true;});}
function vkLivingPlant141(o){return ['tree','pine','bush','flower'].includes(o.type)||['biomeDecor','vkDecor'].includes(o.type)&&/tree|palm|pine|oak|acacia|fern|flower|grass|bush|shrub|plant|orchid|agave|cactus|berries|mushroom/.test(o.asset||'');}
function vkMeadowPlants141(plan){if(townMode)return;const biome=vkWorldBiome(),plants=objects.filter(vkLivingPlant141),assets=[...(biome.bushes||[]),biome.grass,...biome.flowers].filter((a,i,rows)=>a&&rows.indexOf(a)===i&&vkExpansionAsset(biome.key,a));if(!assets.length)return;let added=0;
 for(let top=2;top<H-2;top+=6)for(let left=1;left<W-1;left+=6){const choices=[];let grass=0;for(let y=top;y<Math.min(top+6,H-2);y++)for(let x=left;x<Math.min(left+6,W-1);x++)if(cell(x,y)===types.GRASS){grass++;if(vkQualitySpot130(x+.5,y+.5,.38))choices.push({x:x+.5,y:y+.5,order:hash(x,y,1411)});}if(grass<14)continue;let have=plants.filter(o=>o.x>=left&&o.x<left+6&&o.y>=top&&o.y<top+6).length;const minimum=plan.type==='property'?4:3;choices.sort((a,b)=>a.order-b.order);for(const q of choices){if(have>=minimum||added>=70)break;if(!vkQualitySpot130(q.x,q.y,.38))continue;const asset=assets[Math.floor(hash(Math.floor(q.x),Math.floor(q.y),1412)*assets.length)],o={type:'biomeDecor',biome:biome.key,asset,x:q.x,y:q.y,w:(biome.bushes||[]).includes(asset)?1.05:asset===biome.grass?.92:.75,block:false,rx:0,ry:0,quality130:true,natural130:true,meadow141:true};objects.push(o);plants.push(o);have++;added++;}}
}
// Small, saved-map-safe southern meadow enrichment; never alter roads or collisions.
function vkSouthMeadow180(plan){if(plan.id!=='property:gruenwald')return;const biome=vkWorldBiome(),assets=[biome.grass,...biome.flowers].filter(a=>a&&vkExpansionAsset(biome.key,a));if(!assets.length)return;let count=objects.filter(o=>o.southMeadow180).length;if(count>=16)return;const choices=[];for(let y=26;y<H-2;y++)for(let x=2;x<W-2;x++)if(vkQualitySpot130(x+.5,y+.5,.5)&&!nearRoad(x,y))choices.push({x:x+.5,y:y+.5,order:hash(x,y,1801)});choices.sort((a,b)=>a.order-b.order);for(const q of choices){if(count>=16)break;if(!vkQualitySpot130(q.x,q.y,.5))continue;objects.push({type:'biomeDecor',biome:biome.key,asset:assets[count%assets.length],x:q.x,y:q.y,w:.85,block:false,rx:0,ry:0,quality130:true,natural130:true,southMeadow180:true});count++;}if(count){vkSpotIndex145=null;invalidateScene();}}
function* vkWorldQualitySteps197(plan){vkSpotIndex145=null;if(vkQualityVersion130===4)return;vkTrimMeadowDecor141(plan);yield;
 const valid=()=>{vkWildReachCache=null;try{vkWildEngine.validate(plan);return true;}catch(_){return false;}};
 vkQualityPopulation130(plan);if(objects.some(o=>o.quality130&&o.natural130&&o.block)&&!valid()){objects=objects.filter(o=>!(o.quality130&&o.natural130&&o.block));vkQualityPopulation130(plan,true);}
 yield;vkGeneratorDecor133(plan);if(objects.some(o=>o.generator133&&o.block)&&!valid())objects=objects.filter(o=>!o.generator133);
 yield;vkQualityWalls130();if(objects.some(o=>o.wallRun130)&&!valid())objects=objects.filter(o=>!o.wallRun130);
 yield;vkQualityLamps130();if(objects.some(o=>o.streetLamp130)&&!valid())objects=objects.filter(o=>!o.streetLamp130);
 yield;vkTownClearRoadPlants();vkQualityPopulation130(plan,true);yield;vkMeadowPlants141(plan);vkWildReachCache=null;vkNPCPaths127.clear();vkQualityVersion130=4;invalidateScene();}

function vkWorldQuality130(plan){for(const _ of vkWorldQualitySteps197(plan)){};}
window.VaelkorSceneQuality130={version:130,populate:vkWorldQuality130,prepare:vkQualitySprite130,cache:()=>({entries:vkPrepared130.size,pixels:vkPreparedPixels130}),counts:()=>({nature:objects.filter(vkNatureObject130).length,lamps:objects.filter(o=>o.streetLamp130).length,walls:objects.filter(o=>o.wallRun130).length}),desert:()=>vkWorldBiome().key==='desert'};
// END VAELKOR SCENE QUALITY v130
