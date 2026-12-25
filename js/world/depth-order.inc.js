// BEGIN VAELKOR DEPTH ORDER v157
// Cached scenery remains intact. Repaint only opaque scenery overlapping an actor,
// with every actor and selected prop in one foot-depth queue; never redraw actors on top afterwards.
let vkDepthQueue157=[],vkDepthBase157=false;
function vkActorBounds157(x,y){return{l:x*T-70,r:x*T+70,t:y*T-(interior?140:100),b:y*T+12};}
function vkPaintRoomItem157(o){
 if(vkRecords127.has(o.id)){vkDrawPart127(o.id,o.x,o.y,o.w,o.h,o.flipX);return;}
 const rec=VK_INTERIOR_LIBRARY91.assets[o.id];if(!rec)return;const im=vkRoomImage91(rec.rect?'room-atlas:'+rec.set:o.id);if(!im?.complete||!im.naturalWidth)return;
 ctx.save();if(o.flipX){ctx.translate((o.x*2+o.w)*T,0);ctx.scale(-1,1);}vkQualityDraw130(im,rec.rect||[0,0,im.naturalWidth,im.naturalHeight],o.x*T,o.y*T,o.w*T,o.h*T,'room-depth157:'+o.id);ctx.restore();
}
const vkStableSlices157=[
 {id:'upper-left-panel',depth:17.5,polygon:[[94,465],[567,465],[567,535],[94,535]]},
 {id:'upper-right-panel',depth:17.5,polygon:[[970,465],[1435,465],[1435,535],[970,535]]},
 {id:'lower-left-panel',depth:22.5,polygon:[[94,683],[567,683],[567,758],[94,758]]},
 {id:'lower-right-panel',depth:22.5,polygon:[[970,683],[1435,683],[1435,758],[970,758]]},
 ...[82,558,939,1420].map((x,i)=>({id:'stall-post-'+i,depth:22.5,polygon:[[x,446],[x+40,446],[x+40,790],[x,790]]})),
 ...[594,934].flatMap((x,i)=>[410,622].map((y,j)=>({id:'stall-lantern-'+i+'-'+j,depth:22.5,polygon:[[x-8,y],[x+12,y+10],[x+12,y+53],[x,y+68],[x-16,y+52],[x-16,y+12]]})))
];
const vkNurserySlices157=[
 {id:'nursery-supply-awning',depth:18.05,polygon:[[104,340],[167,287],[277,332],[285,552],[106,552]]},
 {id:'nursery-shelter',depth:20.9,polygon:[[1255,540],[1353,483],[1434,532],[1434,708],[1255,708]]},
 ...[[350,673],[862,1184]].map(([x1,x2],i)=>({id:'nursery-back-rail-'+i,depth:14.65,polygon:[[x1,340],[x2,340],[x2,389],[x1,389]]})),
 {id:'nursery-counter',depth:17.8,polygon:[[120,484],[269,484],[269,545],[120,545]]},
 ...[[438,600],[916,1098]].flatMap(([x1,x2],i)=>[742,762].map((y,j)=>({id:'nursery-front-rail-'+i+'-'+j,depth:22.35,polygon:[[x1,y],[x2,y],[x2,y+10],[x1,y+10]]}))),
 ...[428,509,591,908,1008,1087].map((x,i)=>({id:'nursery-front-post-'+i,depth:22.35,polygon:[[x,727],[x+21,727],[x+21,782],[x,782]]})),
 ...[[79,614],[916,1445]].map(([x1,x2],i)=>({id:'nursery-front-wall-'+i,depth:25.5,polygon:[[x1,869],[x2,869],[x2,939],[x1,939]]}))
];
function vkTemplateSlices157(plan){if(!plan?.stable150&&!plan?.nursery134)return[];const scale=30/1536,slices=plan.stable150?vkStableSlices157:vkNurserySlices157,image=plan.stable150?'stable150':'nursery134';return slices.map(slice=>{
 const points=slice.polygon.map(([x,y])=>({x:x*scale*T,y:(7+y*scale)*T})),xs=points.map(p=>p.x),ys=points.map(p=>p.y),bounds={l:Math.min(...xs),r:Math.max(...xs),t:Math.min(...ys),b:Math.max(...ys)};
 return{id:slice.id,kind:'prop',depth:slice.depth,bounds,paint(){const im=vkRoomImage91(image);if(!im?.complete||!im.naturalWidth)return;ctx.save();ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.clip();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(im,0,7*T,30*T,20*T);ctx.restore();}};
 });}
function vkBuildOccluders157(){
 if(interior){const plan=vkInteriorPlan91();if(plan?.stable150||plan?.nursery134)return vkTemplateSlices157(plan);
  return(plan?.items||[]).filter(o=>o.solid&&!o.collected152).map(o=>({id:o.id,kind:'prop',depth:o.y+o.h,bounds:{l:o.x*T,r:(o.x+o.w)*T,t:o.y*T,b:(o.y+o.h)*T},paint(){vkPaintRoomItem157(o);for(const child of plan.items.filter(c=>c.mountedOn===o.id))vkPaintRoomItem157(child);}}));
 }
 const out=[];for(const o of objects)if(['tree','pine','bush','rock','vkDecor','biomeDecor'].includes(o.type)&&!o.moonshine134)out.push({id:o.asset||o.type,kind:'prop',depth:o.y,bounds:vkBounds96(o),paint:()=>o.type==='vkDecor'?vkNewDecor(o):o.type==='biomeDecor'?vkExpansionDraw(o):prop(o)});
 if(townMode){for(const b of townBuildings){const name=b.name==='Wohnhaus Ost'?'house3':({church:'church',shop:'shop',forge:'forge',house:'house1'}[b.kind]),im=townImages[name],width=b.w*T,height=im?.naturalWidth?width*im.naturalHeight/im.naturalWidth:b.h*T,x=b.x*T+(b.kind==='church'?T/2:0),bottom=(b.y+b.h)*T;out.push({id:'building:'+b.name,kind:'prop',depth:b.y+b.h,bounds:{l:x-2,r:x+width+2,t:bottom-height-2,b:bottom+2},paint(){if(im?.complete&&im.naturalWidth)vkQualityDraw130(im,[0,0,im.naturalWidth,im.naturalHeight],x,bottom-height,width,height,'town:'+name);}});}
  for(const o of townProps){const size={fountain:[74,58],board:[36,40],market:[53,40],lamp:[18,42]}[o.kind];if(!size)continue;const[w,h]=size,x=o.x*T-w/2,y=o.y*T-h+7;out.push({id:'town:'+o.kind,kind:'prop',depth:o.y,bounds:{l:x-2,r:x+w+2,t:y-2,b:y+h+2},paint(){const im=townImages[o.kind];if(im?.complete&&im.naturalWidth)vkQualityDraw130(im,[0,0,im.naturalWidth,im.naturalHeight],x,y,w,h,'town:'+o.kind);}});}
 }return out;
}
// One scene only: actors are still tested at their current position on every paint.
let vkOccluderCache178=null;const vkDepthCacheStats178={builds:0,hits:0};
function vkOccluders157(){
 const rawPlan=interior?vkInteriorPlan91():null,plan=rawPlan?.stable150?'stable150':rawPlan?.nursery134?'nursery134':rawPlan,old=vkOccluderCache178,revision=vkAssetRevision147;
 if(old&&old.revision===revision&&old.room===interior&&old.plan===plan&&old.items===plan?.items&&old.itemCount===(plan?.items?.length||0)&&old.objects===objects&&old.count===objects.length&&old.buildings===townBuildings&&old.buildingCount===townBuildings.length&&old.props===townProps&&old.propCount===townProps.length&&old.town===townMode&&old.seed===seed&&old.level===level){vkDepthCacheStats178.hits++;return old.rows;}
 const rows=vkBuildOccluders157();vkDepthCacheStats178.builds++;vkOccluderCache178={revision,room:interior,plan,items:plan?.items,itemCount:plan?.items?.length||0,objects,count:objects.length,buildings:townBuildings,buildingCount:townBuildings.length,props:townProps,propCount:townProps.length,town:townMode,seed,level,rows};return rows;
}
Object.assign(window.VaelkorPerformance137,{depthCache:()=>({...vkDepthCacheStats178,entries:vkOccluderCache178?.rows.length||0})});
// Actors live on a separate transparent layer. Foreground alpha removes only
// actor pixels: scenery is never painted twice over its cached translucent edge.
let vkActorLayer198=null;const vkLayerStats257={frames:0,compositedPixels:0,fullPixels:0,candidateChecks:0,fullCandidateChecks:0,indexBuilds:0};let vkDepthIndex257=null;
function vkNearbyOccluders257(rows,actors){let index=vkDepthIndex257;if(index?.rows!==rows){const buckets=new Map();rows.forEach((row,i)=>{const b=row.bounds;for(let y=Math.floor(b.t/128);y<=Math.floor(b.b/128);y++)for(let x=Math.floor(b.l/128);x<=Math.floor(b.r/128);x++){const key=x+':'+y;if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(i);}});index=vkDepthIndex257={rows,buckets};vkLayerStats257.indexBuilds++;}const selected=new Set();for(const a of actors){const b=a.bounds;for(let y=Math.floor(b.t/128);y<=Math.floor(b.b/128);y++)for(let x=Math.floor(b.l/128);x<=Math.floor(b.r/128);x++)for(const i of index.buckets.get(x+':'+y)||[])selected.add(i);}vkLayerStats257.fullCandidateChecks+=rows.length;return [...selected].sort((a,b)=>a-b).map(i=>rows[i]).filter(o=>{vkLayerStats257.candidateChecks++;return actors.some(a=>o.depth>a.depth&&vkOverlap96(o.bounds,a.bounds));});}
function vkActorCrop257(actors){const scale=vkRenderScale145,l=Math.max(0,Math.floor(Math.min(...actors.map(a=>a.bounds.l))*scale)),t=Math.max(0,Math.floor(Math.min(...actors.map(a=>a.bounds.t))*scale)),r=Math.min(c.width,Math.ceil(Math.max(...actors.map(a=>a.bounds.r))*scale)),b=Math.min(c.height,Math.ceil(Math.max(...actors.map(a=>a.bounds.b))*scale));return{x:l,y:t,w:Math.max(0,r-l),h:Math.max(0,b-t)};}
let vkActorCapacity266=null,vkActorFull266=false;
function vkDepthActorLayer198(crop={w:c.width,h:c.height},full=false){if(!vkActorLayer198){vkActorLayer198=document.createElement('canvas');window.parent.VaelkorGraphics147?.track('world:actor-layer198',{resource:vkActorLayer198,bytes:()=>vkActorLayer198.width*vkActorLayer198.height*4,pinned:true});}
 // Reuse a small rounded capacity while actors move; reset capacity on map/viewport changes.
 const key=vkWildCurrentId+':'+c.width+':'+c.height+':'+full,width=Math.min(c.width,Math.max(1,Math.ceil(crop.w/64)*64)),height=Math.min(c.height,Math.max(1,Math.ceil(crop.h/64)*64)),fresh=vkActorCapacity266!==key,shrink=vkActorLayer198.width*vkActorLayer198.height>Math.max(1,width*height)*4;
 if(fresh||shrink||crop.w>vkActorLayer198.width||crop.h>vkActorLayer198.height){const w=fresh||shrink?width:Math.max(width,vkActorLayer198.width),h=fresh||shrink?height:Math.max(height,vkActorLayer198.height);if(vkActorLayer198.width!==w)vkActorLayer198.width=w;if(vkActorLayer198.height!==h)vkActorLayer198.height=h;vkActorCapacity266=key;}
 return vkActorLayer198;
}
let vkPropMask266=null;
function vkPaintDepthMask266(entry,g,layer,crop){
 if(!vkPropMask266){vkPropMask266=document.createElement('canvas');window.parent.VaelkorGraphics147?.track('world:prop-mask266',{resource:vkPropMask266,bytes:()=>vkPropMask266.width*vkPropMask266.height*4,pinned:true});}
 if(vkPropMask266.width!==layer.width)vkPropMask266.width=layer.width;if(vkPropMask266.height!==layer.height)vkPropMask266.height=layer.height;
 const mask=vkPropMask266.getContext('2d');mask.setTransform(1,0,0,1,0,0);mask.clearRect(0,0,crop.w,crop.h);mask.save();mask.beginPath();mask.rect(0,0,crop.w,crop.h);mask.clip();mask.setTransform(vkRenderScale145,0,0,vkRenderScale145,-crop.x,-crop.y);mask.imageSmoothingEnabled=false;
 const output=ctx;ctx=mask;try{entry.paint();}finally{ctx=output;mask.restore();}
 // Composite in local pixel coordinates; translated destination-out paths can
 // otherwise be culled incorrectly by Canvas backends near the edge of a small surface.
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-out';g.drawImage(vkPropMask266,0,0,crop.w,crop.h,0,0,crop.w,crop.h);
}
// Disjoint actor groups share one reusable backing surface. Groups never overlap,
// so their independently masked pixels preserve the global foot-depth ordering.
function vkActorGroups270(actors){const groups=[];for(const actor of actors){let group={actors:[actor],bounds:{...actor.bounds}},again=true;while(again){again=false;for(let i=groups.length-1;i>=0;i--){const b=groups[i].bounds,a=group.bounds;if(a.l>b.r+2||a.r<b.l-2||a.t>b.b+2||a.b<b.t-2)continue;const other=groups.splice(i,1)[0];group.actors.push(...other.actors);group.bounds={l:Math.min(a.l,b.l),r:Math.max(a.r,b.r),t:Math.min(a.t,b.t),b:Math.max(a.b,b.b)};again=true;}}groups.push(group);}return groups;}
function vkPaintActorGroup270(entries,layer,crop,full,output){const ox=full?0:crop.x,oy=full?0:crop.y,g=layer.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(crop.x-ox,crop.y-oy,crop.w,crop.h);g.save();g.beginPath();g.rect(crop.x-ox,crop.y-oy,crop.w,crop.h);g.clip();g.setTransform(vkRenderScale145,0,0,vkRenderScale145,-ox,-oy);g.imageSmoothingEnabled=false;ctx=g;try{for(const entry of entries){g.save();try{if(entry.kind==='prop'&&!full)vkPaintDepthMask266(entry,g,layer,crop);else{g.globalCompositeOperation=entry.kind==='prop'?'destination-out':'source-over';entry.paint();}}finally{g.restore();}}}finally{ctx=output;g.restore();}output.drawImage(layer,crop.x-ox,crop.y-oy,crop.w,crop.h,crop.x/vkRenderScale145,crop.y/vkRenderScale145,crop.w/vkRenderScale145,crop.h/vkRenderScale145);}
Object.assign(vkLayerStats257,{paintGroups:0,maxGroups:0,lastGroups:0,lastCompositedPixels:0});
function vkDepthDraw157(base,npcs){
 const wasBase=vkDepthBase157,paintPlayer=player,paintNPC=vkDrawNPC127,paintGuardian=vkDrawGuardian87;vkDepthBase157=true;player=()=>{};vkDrawNPC127=()=>{};vkDrawGuardian87=()=>{};
 try{base();}finally{player=paintPlayer;vkDrawNPC127=paintNPC;vkDrawGuardian87=paintGuardian;vkDepthBase157=wasBase;}
 const actors=[{id:'player',kind:'actor',depth:p.y+.04,bounds:vkActorBounds157(p.x,p.y),paint:paintPlayer},...npcs.map(n=>({id:n.id,kind:'actor',depth:n.y+.04,bounds:vkActorBounds157(n.x,n.y),paint:()=>paintNPC(n)}))];
 if(!interior&&guardian?.present&&!guardian.defeated)actors.push({id:'guardian',kind:'actor',depth:guardian.y+.04,bounds:vkActorBounds157(guardian.x,guardian.y),paint:()=>paintGuardian(guardian.x*T,guardian.y*T)});
 const props=vkNearbyOccluders257(vkOccluders157(),actors);vkDepthQueue157=[...actors,...props].sort((a,b)=>a.depth-b.depth||(a.kind==='prop'?0:1)-(b.kind==='prop'?0:1));
 if(!interior&&actors.length===2){const union=vkActorCrop257(actors),groups=vkActorGroups270(actors).map(g=>({...g,crop:vkActorCrop257(g.actors)})).filter(g=>g.crop.w&&g.crop.h),total=groups.reduce((n,g)=>n+g.crop.w*g.crop.h,0),reserve={w:Math.max(1,...groups.map(g=>g.crop.w)),h:Math.max(1,...groups.map(g=>g.crop.h))};
  if(groups.length>1&&total<union.w*union.h*.8&&reserve.w*reserve.h<c.width*c.height*.4){const output=ctx,layer=vkDepthActorLayer198(reserve,false);vkActorFull266=false;vkLayerStats257.frames++;vkLayerStats257.fullPixels+=c.width*c.height;vkLayerStats257.compositedPixels+=total;vkLayerStats257.paintGroups+=groups.length;vkLayerStats257.maxGroups=Math.max(vkLayerStats257.maxGroups,groups.length);vkLayerStats257.lastGroups=groups.length;vkLayerStats257.lastCompositedPixels=total;
   for(const group of groups){const own=new Set(group.actors),entries=vkDepthQueue157.filter(e=>e.kind==='actor'?own.has(e):group.actors.some(a=>e.depth>a.depth&&vkOverlap96(e.bounds,a.bounds)));vkPaintActorGroup270(entries,layer,group.crop,false,output);}return;}}
 if(!interior){const output=ctx,crop=vkActorCrop257(actors);if(!crop.w||!crop.h)return;const area=crop.w*crop.h;vkActorFull266=area>c.width*c.height*(vkActorFull266?.30:.40);const full=vkActorFull266,ox=full?0:crop.x,oy=full?0:crop.y,layer=vkDepthActorLayer198(full?{w:c.width,h:c.height}:crop,full),g=layer.getContext('2d');if(full&&vkPropMask266&&vkPropMask266.width>1)vkPropMask266.width=vkPropMask266.height=1;vkLayerStats257.frames++;vkLayerStats257.fullPixels+=c.width*c.height;vkLayerStats257.compositedPixels+=area;vkLayerStats257.paintGroups++;vkLayerStats257.maxGroups=Math.max(vkLayerStats257.maxGroups,1);vkLayerStats257.lastGroups=1;vkLayerStats257.lastCompositedPixels=area;g.setTransform(1,0,0,1,0,0);g.clearRect(crop.x-ox,crop.y-oy,crop.w,crop.h);g.save();g.beginPath();g.rect(crop.x-ox,crop.y-oy,crop.w,crop.h);g.clip();g.setTransform(vkRenderScale145,0,0,vkRenderScale145,-ox,-oy);g.imageSmoothingEnabled=false;ctx=g;try{for(const entry of vkDepthQueue157){g.save();try{if(entry.kind==='prop'&&!full)vkPaintDepthMask266(entry,g,layer,crop);else{g.globalCompositeOperation=entry.kind==='prop'?'destination-out':'source-over';entry.paint();}}finally{g.restore();}}}finally{ctx=output;g.restore();}ctx.drawImage(layer,crop.x-ox,crop.y-oy,crop.w,crop.h,crop.x/vkRenderScale145,crop.y/vkRenderScale145,crop.w/vkRenderScale145,crop.h/vkRenderScale145);return;}
 ctx.save();ctx.beginPath();ctx.rect(0,0,W*T,H*T);ctx.clip();try{for(const entry of vkDepthQueue157)entry.paint();}finally{ctx.restore();}
}
Object.assign(window.VaelkorPerformance137,{actorLayer:()=>({...vkLayerStats257,bufferWidth:vkActorLayer198?.width||0,bufferHeight:vkActorLayer198?.height||0,bufferPixels:vkActorLayer198? vkActorLayer198.width*vkActorLayer198.height:0})});
window.VaelkorDepth157={snapshot:()=>vkDepthQueue157.map(({id,kind,depth})=>({id,kind,depth})),stableSlices:()=>vkStableSlices157.map(({id,depth})=>({id,depth}))};
// END VAELKOR DEPTH ORDER v157
