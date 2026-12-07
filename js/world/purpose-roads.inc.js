// BEGIN VAELKOR PURPOSE ROADS v207
const vkRoadKit207=window.parent.VaelkorRoadPlan207;let vkRoadState207=null,vkRoadBuckets207=null;
function vkRoadEligible207(){return !!vkRoadKit207&&!townMode&&!interior&&['main','side'].includes(vkWildSpec?.type);}
function vkRoadReindex207(){vkRoadBuckets207=null;if(!vkRoadState207||vkRoadState207.mapId!==vkWildCurrentId)return;const buckets=Array.from({length:W*H},()=>[]);for(const line of vkRoadState207.lines){const[x1,y1,x2,y2]=line;for(let y=Math.max(0,Math.floor(Math.min(y1,y2))-1);y<=Math.min(H-1,Math.floor(Math.max(y1,y2))+1);y++)for(let x=Math.max(0,Math.floor(Math.min(x1,x2))-1);x<=Math.min(W-1,Math.floor(Math.max(x1,x2))+1);x++)buckets[y*W+x].push(line);}vkRoadBuckets207=buckets;}
function vkPurposeRoads207(){
 if(!vkRoadEligible207())return false;
 // Completed water migrations own their existing road graph; adding bridge targets on reload would reroute it.
 if(vkWaterKit245?.valid(vkWaterState245,vkWildCurrentId,W,H)&&vkRoadState207?.mapId===vkWildCurrentId){if(!vkRoadBuckets207)vkRoadReindex207();return true;}
 const protectedObjects=objects.filter(o=>o.wildHouse102||o.chest102||o.poi||o.playerPlaced||o.moonshine134||healPoints102.some(h=>Math.hypot(h.x-o.x,h.y-o.y)<.6));
 const bodies=wildBuildings102.filter(b=>b.object102).map(b=>{const o=b.object102,w=vkExteriorWidth200(o),a=o.type==='biomeDecor'?vkExpansionAsset(o.biome||vkWorldBiome().key,o.asset):null,record=window.parent.VaelkorGeneratorCatalog133?.assets[o.asset],im=o.type==='vkDecor'?vkNewAtlasImages[o.asset]:null,h=a?w*(a.rect[3]-4)/(a.rect[2]-4):record?.size?w*record.size[1]/record.size[0]:im?.naturalWidth?w*im.naturalHeight/im.naturalWidth:Math.min(5,w);return{l:o.x-w/2+.15,r:o.x+w/2-.15,t:o.y-h+.2,b:o.y-.35};});
 const blocked=Array.from({length:W*H},(_,k)=>{const x=k%W+.5,y=Math.floor(k/W)+.5;return cell(Math.floor(x),Math.floor(y))===types.WATER||bodies.some(b=>x>b.l&&x<b.r&&y>b.t&&y<b.b)||protectedObjects.some(o=>{if(!o.block)return false;const f=collisionFootprint(o);return Math.abs(x-o.x)<f.rx+.29&&Math.abs(y-f.cy)<f.ry+.29;});});
 const can=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&!blocked[y*W+x],targets=[],key=(x,y)=>y*W+x;
 const near=(q,kind,id,direction=null,visual=null)=>{const choices=[];for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const x=Math.floor(q.x)+dx,y=Math.floor(q.y)+dy;if(can(x,y))choices.push({x,y,d:Math.hypot(x+.5-q.x,y+.5-q.y)});}choices.sort((a,b)=>a.d-b.d||a.y-b.y||a.x-b.x);const t=choices[0];if(!t)throw Error('Kein freier Weganschluss: '+id);if(kind!=='exit'&&targets.some(a=>Math.hypot(a.x-t.x,a.y-t.y)<1.2))return;targets.push({id,kind,x:t.x,y:t.y,...(direction?{direction}:{}),...(visual?{visual}:{})});};
 try{
  const order=['previous','next','north','south','left','right'];for(const port of order)if(vkWildExits[port]){const q=vkWildExits[port];near(q,'exit',port,[q.dx,q.dy]);if(targets.at(-1).x!==Math.floor(q.x)||targets.at(-1).y!==Math.floor(q.y))throw Error('Ausgang durch Gebäude verdeckt');}
  for(const b of wildBuildings102){const q=vkDoorPoint101(b);near(q,'building',b.lootId102||b.name,[0,1],{x:q.x,y:b.object102.y+.12});}
  for(let i=0;i<healPoints102.length;i++){const h=healPoints102[i];near({x:h.x,y:h.y+1.2},'heal','heal:'+i,[0,1],{x:h.x,y:h.y+.15});}
  for(const o of objects.slice().sort((a,b)=>a.y-b.y||a.x-b.x)){if(o.poi&&!['rune'].includes(o.poi)&&!wildBuildings102.some(b=>b.object102===o)&&!healPoints102.some(h=>Math.hypot(h.x-o.x,h.y-o.y)<2))near({x:o.x,y:o.y+1.15},'landmark','poi:'+o.asset+':'+o.x+':'+o.y,[0,1],{x:o.x,y:o.y+.15});}
  const fixed=[];if(vkRiverState203){const r=vkRiverState203,y=r.bridgeY,l=r.centers[y]-1;for(let x=l-2;x<=l+3;x++)if(can(x,y))fixed.push([x,y]);}
  else for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(cell(x,y)===types.BRIDGE)near({x:x+.5,y:y+.5},'bridge','bridge:'+x+':'+y);
  const rank={exit:0,building:1,heal:2,landmark:3,bridge:4};targets.sort((a,b)=>rank[a.kind]-rank[b.kind]||(a.kind==='exit'?order.indexOf(a.id)-order.indexOf(b.id):a.y-b.y||a.x-b.x)||(String(a.id)<String(b.id)?-1:1));
  const protectedSignature=protectedObjects.map(o=>[o.asset||o.type,o.x,o.y,o.block?1:0]).map(a=>JSON.stringify(a)).sort();
  const signature=JSON.stringify({style:209,id:vkWildCurrentId,seed,targets,fixed,protectedSignature});
  if(vkRoadState207?.version===207&&vkRoadState207.signature===signature){if(!vkRoadBuckets207)vkRoadReindex207();return true;}
  const planned=vkRoadKit207.plan({width:W,height:H,blocked,targets,fixed,turnCost:8,natural:true,seed});for(const t of targets)if(t.visual)planned.lines.push([t.x+.5,t.y+.5,t.visual.x,t.visual.y]);const before={map:map.map(r=>r.slice()),objects,state:vkRoadState207};
  try{
   const bank=new Set((vkRiverState203?.banks||[]).map(t=>key(t.x,t.y)));map=map.map((row,y)=>row.map((t,x)=>t===types.PATH?(bank.has(key(x,y))?types.TALL:types.GRASS):t));
   for(const k of planned.cells){const x=k%W,y=Math.floor(k/W);if(cell(x,y)!==types.BRIDGE)map[y][x]=types.PATH;}
   objects=objects.filter(o=>{if(protectedObjects.includes(o)||o.transitionPort&&!o.block)return true;const ground=cell(Math.floor(o.x),Math.floor(o.y));if(o.meadow141&&ground!==types.GRASS||[types.PATH,types.BRIDGE].includes(ground))return false;if(!o.block)return true;const f=collisionFootprint(o);for(let y=Math.floor(f.cy-f.ry-.5);y<=Math.ceil(f.cy+f.ry+.5);y++)for(let x=Math.floor(o.x-f.rx-.5);x<=Math.ceil(o.x+f.rx+.5);x++)if(roadAt(x,y)&&Math.abs(x+.5-o.x)<f.rx+.6&&Math.abs(y+.5-f.cy)<f.ry+.6)return false;return true;});
   vkWildReachCache=null;vkSpotIndex145=null;vkWildEngine.validate(vkWildSpec);
   vkRoadState207={...planned,mapId:vkWildCurrentId,signature};vkRoadReindex207();if(vkRiverState203){vkRiverState203.pathVersion=206;vkRiverState203.pathJoins206=0;vkRiverState203.unreachableRoads206=0;vkRiverReindex203();}vkTrailGeometry145.clear();vkNPCPaths127.clear();if(typeof vkWanderPaths149!=='undefined')vkWanderPaths149.clear();window.__road207Failure=null;invalidateScene();return true;
  }catch(error){map=before.map;objects=before.objects;vkRoadState207=before.state;vkRoadReindex207();vkWildReachCache=null;vkSpotIndex145=null;throw error;}
 }catch(error){window.__road207Failure=String(error?.message||error);return false;}
}
const vkTrailBefore207=trailField;trailField=function(wx,wy){if(!vkRoadEligible207()||!vkRoadState207)return vkTrailBefore207(wx,wy);if(!vkRoadBuckets207)vkRoadReindex207();let d=1e18;for(const[x1,y1,x2,y2]of vkRoadBuckets207?.[Math.floor(wy/T)*W+Math.floor(wx/T)]||[]){const x=wx/T,y=wy/T,dx=x2-x1,dy=y2-y1,t=Math.max(0,Math.min(1,((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy||1)));d=Math.min(d,(x-x1-t*dx)**2+(y-y1-t*dy)**2);}return Math.sqrt(d)*T;};
const vkRoadColors207={forest:['#a58b60','#af976e','#978157'],desert:['#b89158','#c49e65','#aa834d'],volcano:['#776c69','#817672','#6a605e'],snow:['#afc5d5','#bfd4e1','#a1b8cb'],jungle:['#968360','#a18e69','#887754'],mushroom:['#96828b','#a18d96','#897780'],swamp:['#817b64','#8d866e','#736e59']};
const vkPathBefore207=terrainPath;terrainPath=function(x,y){if(townMode)return vkPathBefore207(x,y);const colors=vkRoadColors207[vkWorldBiome().key]||vkRoadColors207.forest,X=x*T,Y=y*T;ctx.save();const alpha=ctx.globalAlpha;
 for(let j=0;j<T;j+=2)for(let i=0;i<T;i+=2){const wx=X+i+1,wy=Y+j+1,d=trailField(wx,wy),width=4.8+(noise2(wx/83,wy/83,2071)-.5)*.6;if(d>width+2)continue;const a=Math.max(0,Math.min(1,(width+2-d)/2.3)),n=hash(Math.floor(wx/2),Math.floor(wy/2),2072);ctx.globalAlpha=alpha*a*a*(3-2*a);ctx.fillStyle=n>.78?colors[1]:n<.20?colors[2]:colors[0];ctx.fillRect(X+i,Y+j,2,2);if(d<width-1&&n>.985){ctx.globalAlpha=alpha*.45;ctx.fillStyle=colors[1];ctx.fillRect(X+i,Y+j,1,1);}}
 ctx.restore();};
// Continuous world-aligned paving: stone rows no longer restart at each 16px tile.
terrainCobble=function(x,y){const X=x*T,Y=y*T,paved=(a,b)=>cell(a,b)===types.PATH,tl=!paved(x-1,y)&&!paved(x,y-1)?3:0,tr=!paved(x+1,y)&&!paved(x,y-1)?3:0,br=!paved(x+1,y)&&!paved(x,y+1)?3:0,bl=!paved(x-1,y)&&!paved(x,y+1)?3:0;
 ctx.save();ctx.beginPath();ctx.moveTo(X+tl,Y);ctx.lineTo(X+T-tr,Y);ctx.quadraticCurveTo(X+T,Y,X+T,Y+tr);ctx.lineTo(X+T,Y+T-br);ctx.quadraticCurveTo(X+T,Y+T,X+T-br,Y+T);ctx.lineTo(X+bl,Y+T);ctx.quadraticCurveTo(X,Y+T,X,Y+T-bl);ctx.lineTo(X,Y+tl);ctx.quadraticCurveTo(X,Y,X+tl,Y);ctx.closePath();ctx.clip();ctx.fillStyle='#7f7e71';ctx.fillRect(X,Y,T,T);
 for(let row=Math.floor(Y/6);row<=Math.floor((Y+T-1)/6);row++){const yy=row*6,offset=row%2*5;for(let column=Math.floor((X-offset)/10);column<=Math.floor((X+T-1-offset)/10);column++){const xx=column*10+offset,v=hash(column,row,2073);ctx.fillStyle=v>.65?'#b0a892':v<.25?'#a09b89':'#a8a18d';ctx.fillRect(xx+1,yy+1,8,4);ctx.fillStyle='#bdb5a1';ctx.fillRect(xx+1,yy+1,8,1);ctx.fillStyle='#8f8c7c';ctx.fillRect(xx+1,yy+4,8,1);}}
 ctx.restore();};
// END VAELKOR PURPOSE ROADS v207
