// BEGIN VAELKOR CONNECTED RIVER v203
const vkRiverKit203=window.parent.VaelkorRiver203;let vkRiverState203=null,vkRiverTiles203=new Map();
function vkRiverEligible203(){return !!vkRiverKit203&&!townMode&&!interior&&vkWildSpec?.type==='main'&&level>=2&&level<10;}
function vkRiverReindex203(){vkRiverTiles203=new Map();if(!vkRiverState203)return;for(const t of vkRiverState203.banks||[])if([types.TALL,types.PATH].includes(cell(t.x,t.y)))vkRiverTiles203.set(t.y*W+t.x,t);}
// Encounter flags follow visible, pass-through reeds, including restored banks.
function vkRiverHasReeds218(t){return !!vkRiverKit203&&!!t&&t.style==='reeds'&&cell(t.x,t.y)===types.TALL&&vkRiverKit203.hash(t.x,Math.floor(t.y/2),seed+206)>.35&&![[0,-1],[1,0],[-1,0]].some(([dx,dy])=>roadAt(t.x+dx,t.y+dy));}
function vkEncounterSurface218(x,y){if(cell(x,y)!==types.TALL)return false;const bank=vkRiverTiles203.get(y*W+x);return !bank||vkRiverHasReeds218(bank);}
// Connect only genuinely unreachable land. Road-only components incorrectly requested extra river crossings.
function vkRiverConnect205(goal,start){
 const key=(x,y)=>y*W+x,gx=Math.floor(goal.x),gy=Math.floor(goal.y),reachable=vkWildReach(start);if(reachable.has(key(gx,gy)))return;
 const q=[[gx,gy]],prev=new Map([[key(gx,gy),null]]);let end=null;
 for(let i=0;i<q.length;i++){const[x,y]=q[i],k=key(x,y);if(reachable.has(k)){end=k;break;}for(const[dx,dy]of[[0,1],[0,-1],[1,0],[-1,0]]){const nx=x+dx,ny=y+dy,nk=key(nx,ny);if(nx<0||ny<0||nx>=W||ny>=H||prev.has(nk)||vkWildHard(nx+.5,ny+.5)||cell(nx,ny)===types.WATER)continue;prev.set(nk,k);q.push([nx,ny]);}}
 if(end===null)throw Error('Kein trockener Zugang');for(let k=end;k!==null;k=prev.get(k)){const x=k%W,y=Math.floor(k/W);if(cell(x,y)!==types.BRIDGE)map[y][x]=types.PATH;objects=objects.filter(o=>{if(!o.block||o.wildHouse102||o.chest102||o.moonshine134)return true;const f=collisionFootprint(o);return Math.abs(o.x-x-.5)>f.rx+.8||Math.abs(f.cy-y-.5)>f.ry+.8;});}vkWildReachCache=null;if(!vkWildReach(start).has(key(gx,gy)))throw Error('Zugang blockiert');
}
// The road graph has its own owner: walkable sand never replaces a path.
function vkLegacyRiverRoads206(){
 if(!vkRiverState203||vkRiverState203.pathVersion===206)return;
 const snapshot=map.map(r=>r.slice()),objectSnapshot=objects,r=vkRiverState203,y=r.bridgeY,l=r.centers[y]-1,h=l+1,key=(x,y)=>y*W+x;
 try{
  // Apply the existing road-clearance rule before routing: tiny gate-edge road
  // pockets must not be sealed off by optional trees, stones or signposts.
  objects=objects.filter(o=>{if(!o.block||o.wildHouse102||o.chest102||o.poi||o.playerPlaced||o.moonshine134||healPoints102.some(h=>Math.hypot(h.x-o.x,h.y-o.y)<.6))return true;const f=collisionFootprint(o);for(let yy=Math.floor(f.cy-f.ry-.4);yy<=Math.ceil(f.cy+f.ry+.4);yy++)for(let xx=Math.floor(o.x-f.rx-.4);xx<=Math.ceil(o.x+f.rx+.4);xx++)if(roadAt(xx,yy)&&Math.abs(xx+.5-o.x)<f.rx+.55&&Math.abs(yy+.5-f.cy)<f.ry+.55)return false;return true;});vkSpotIndex145=null;vkWildReachCache=null;
  for(const[edge,dx]of[[l,-1],[h,1]])for(let d=1;d<=3;d++){const x=edge+dx*d;if(x<0||x>=W||cell(x,y)===types.WATER||!pass(x+.5,y+.5))break;map[y][x]=types.PATH;}
  const allowed=new Map(),edges=new Map(),can=(x,y)=>{const k=key(x,y);if(!allowed.has(k))allowed.set(k,x>=0&&x<W&&y>=0&&y<H&&cell(x,y)!==types.WATER&&pass(x+.5,y+.5));return allowed.get(k);};
  const adjacent=k=>{if(edges.has(k))return edges.get(k);const x=k%W,y=Math.floor(k/W),out=[];for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(can(nx,ny)&&[.25,.5,.75].every(f=>pass(x+.5+dx*f,y+.5+dy*f)))out.push(key(nx,ny));}edges.set(k,out);return out;};
  function component(){const root=key(l,y),seen=new Set([root]),q=[root];for(let i=0;i<q.length;i++)for(const k of adjacent(q[i]))if(!seen.has(k)&&[types.PATH,types.BRIDGE].includes(cell(k%W,Math.floor(k/W)))){seen.add(k);q.push(k);}return seen;}
  let connected=component(),joins=0,unreachable=0;const ignored=new Set();
  for(let round=0;round<W*H;round++){
   let goal=null;for(let yy=0;yy<H&&goal===null;yy++)for(let xx=0;xx<W;xx++){const k=key(xx,yy);if(cell(xx,yy)===types.PATH&&can(xx,yy)&&!connected.has(k)&&!ignored.has(k)){goal=k;break;}}
   if(goal===null)break;const q=[goal],prev=new Map([[goal,null]]);let end=null;
   for(let i=0;i<q.length;i++){const k=q[i];if(connected.has(k)){end=k;break;}for(const nk of adjacent(k))if(!prev.has(nk)){prev.set(nk,k);q.push(nk);}}
   if(end===null){ignored.add(goal);unreachable++;continue;}
   for(let k=end;k!==null;k=prev.get(k)){const x=k%W,y=Math.floor(k/W);if(cell(x,y)!==types.BRIDGE)map[y][x]=types.PATH;}
   joins++;connected=component();
  }
  r.pathVersion=206;r.pathJoins206=joins;r.unreachableRoads206=unreachable;vkWildReachCache=null;vkTrailGeometry145.clear();vkRiverReindex203();vkNPCPaths127.clear();if(typeof vkWanderPaths149!=='undefined')vkWanderPaths149.clear();invalidateScene();
 }catch(error){map=snapshot;objects=objectSnapshot;vkSpotIndex145=null;vkWildReachCache=null;window.__river206Failure=String(error?.message||error);}
}
function vkRiverRoads206(){if(typeof vkPurposeRoads207==='function'&&vkPurposeRoads207())return;return vkLegacyRiverRoads206();}
let vkRiverReedImage206=null;
function vkRiverWarm206(){if(vkRiverReedImage206)return vkRiverReedImage206;const url=vkRiverKit203?.reeds?.image;if(!url)return null;const ready=()=>{vkGroundCache137=null;invalidateScene();requestWorldDraw96();},loader=window.parent.VaelkorImages155;
 if(loader)vkRiverReedImage206=loader.get(url,{priority:'high',onReady:ready});else{vkRiverReedImage206=new Image();vkRiverReedImage206.onload=ready;vkRiverReedImage206.decoding='async';vkRiverReedImage206.fetchPriority='high';vkRiverReedImage206.src=url;}return vkRiverReedImage206;}
// One shared optional sheet covers cold and muted biomes. It is loaded once,
// never by proximity to a plant, and only invalidates the static terrain once ready.
let vkRiverReedImage270=null;
function vkRiverWarm270(){if(vkRiverReedImage270)return vkRiverReedImage270;const url=vkRiverKit203?.reedVariants270?.image;if(!url)return null;const ready=()=>{vkGroundCache137=null;invalidateScene();requestWorldDraw96();},loader=window.parent.VaelkorImages155;
 if(loader)vkRiverReedImage270=loader.get(url,{priority:'low',onReady:ready});else{vkRiverReedImage270=new Image();vkRiverReedImage270.onload=ready;vkRiverReedImage270.decoding='async';vkRiverReedImage270.fetchPriority='low';vkRiverReedImage270.src=url;}return vkRiverReedImage270;}
function vkRiverReedPalette270(){const row=vkRiverKit203?.reedVariants270?.rows[vkWorldBiome().key],image=vkRiverWarm270();return row!==undefined&&image?.complete&&image.naturalWidth?{image,row}:{image:vkRiverWarm206(),row:0};}
vkRiverWarm270();
// One small shared sheet is requested while the start town is loading.
vkRiverWarm206();
function vkRiverPrepare203(){
 if(!vkRiverEligible203()){vkRiverState203=null;vkRiverTiles203.clear();return;}
 if(vkRiverState203?.mapId===vkWildCurrentId&&vkRiverState203.layoutVersion===205){vkRiverRoads206();vkRiverReindex203();return;}
 const kit=vkRiverKit203,worldSeed=window.parent.VaelkorWildlands?.worldSeed??1042,protectedObjects=objects.filter(o=>o.wildHouse102||o.chest102||o.poi||o.playerPlaced||o.moonshine134||healPoints102.some(h=>Math.hypot(h.x-o.x,h.y-o.y)<.6)),blocked=(x,y)=>protectedObjects.some(o=>{const b=wildBuildings102.find(b=>b.object102===o);if(b){const w=vkExteriorWidth200(o),a=o.type==='biomeDecor'?vkExpansionAsset(o.biome||vkWorldBiome().key,o.asset):null,record=window.parent.VaelkorGeneratorCatalog133?.assets[o.asset],im=o.type==='vkDecor'?vkNewAtlasImages[o.asset]:null,h=a?w*(a.rect[3]-4)/(a.rect[2]-4):record?.size?w*record.size[1]/record.size[0]:im?.naturalWidth?w*im.naturalHeight/im.naturalWidth:Math.min(6,w);return x+.5>o.x-w/2-.3&&x+.5<o.x+w/2+.3&&y+.5>o.y-h-.3&&y+.5<o.y+.7;}return Math.hypot(x+.5-o.x,y+.5-o.y)<1.25;});
 const course=kit.widePlan({worldSeed,level,width:W,height:H,blocked,waterBlocked:(x,y)=>(p.y>2&&p.y<H-2&&Math.hypot(x+.5-p.x,y+.5-p.y)<.85)});
 // A failed optional terrain upgrade must never abort a map transition.
 if(!course){window.__river205Failure="corridor";vkRiverReindex203();return;}
 const before={map:map.map(r=>r.slice()),objects:objects.slice(),p:{...p},entryX,exitX,guardian:guardian?{...guardian}:null,exits:JSON.parse(JSON.stringify(vkWildExits))},desired=vkWildExits.left?Math.floor(vkWildExits.left.y):16+Math.floor(kit.hash(worldSeed,level,17)*8),rows=Array.from({length:H-10},(_,i)=>i+5).filter(y=>course.spans[y][1]-course.spans[y][0]===1&&[-2,-1,0,1].every(dx=>!blocked(course.centers[y]+dx,y))).sort((a,b)=>Math.abs(a-desired)-Math.abs(b-desired)||a-b);let lastError;
 for(const bridgeY of rows.slice(0,8))try{
  map=before.map.map(r=>r.map(t=>t===types.WATER?types.GRASS:t===types.BRIDGE?types.PATH:t));objects=before.objects.slice();p={...before.p};target={...p};animFrom=null;
  for(let y=0;y<H;y++)for(let x=course.spans[y][0];x<=course.spans[y][1];x++)map[y][x]=y===bridgeY?types.BRIDGE:types.WATER;
  vkWildExits=JSON.parse(JSON.stringify(before.exits));for(const q of Object.values(vkWildExits)){const dry=x=>[-3,-2,-1,0,1,2,3].every(d=>[-1,0,1].every(off=>{const xx=Math.floor(x+q.dx*d+q.dy*off),yy=Math.floor(q.y+q.dy*d-q.dx*off);return xx<0||xx>=W||yy<0||yy>=H||cell(xx,yy)!==types.WATER&&!vkWildHard(xx+.5,yy+.5);}));if(dry(q.x))continue;const y=Math.floor(q.y),choices=[];for(let x=2;x<W-2;x++)if(dry(x+.5))choices.push(x+.5);choices.sort((a,b)=>Math.abs(a-q.x)-Math.abs(b-q.x));if(!choices.length)throw Error('Kein trockener Teleporter');q.x=choices[0];}for(const[port,q]of Object.entries(vkWildExits)){const delta=q.x-before.exits[port].x;if(delta)objects=objects.map(o=>o.transitionPort===port?{...o,x:o.x+delta}:o);if(port==='next')exitX=Math.floor(q.x);if(port==='previous')entryX=Math.floor(q.x);}
  for(const x of[course.centers[bridgeY]-2,course.centers[bridgeY]+1])map[bridgeY][x]=types.PATH;
  const shore=new Set();for(let yy=0;yy<H;yy++)for(let xx=course.spans[yy][0];xx<=course.spans[yy][1];xx++)for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const x=xx+dx,y=yy+dy;if(x>=0&&x<W&&y>=0&&y<H)shore.add(y*W+x);}
  objects=objects.filter(o=>{if(protectedObjects.includes(o)||o.transitionEdgeFrame)return true;const b=vkBounds96(o);return ![...shore].some(k=>{const x=k%W,y=Math.floor(k/W);return b.l<(x+1)*T&&b.r>x*T&&b.t<(y+1)*T&&b.b>y*T;});});
  guardian=before.guardian?{...before.guardian}:null;if(guardian?.present&&cell(Math.floor(guardian.x),Math.floor(guardian.y))===types.WATER){const candidates=[];for(let yy=1;yy<H-1;yy++)for(let xx=1;xx<W-1;xx++)if(pass(xx+.5,yy+.5))candidates.push({x:xx+.5,y:yy+.5});candidates.sort((a,b)=>Math.hypot(a.x-guardian.x,a.y-guardian.y)-Math.hypot(b.x-guardian.x,b.y-guardian.y));if(candidates[0])Object.assign(guardian,candidates[0]);}
  vkWildReachCache=null;vkSpotIndex145=null;if(!pass(p.x,p.y)){const candidates=[];for(let yy=1;yy<H-1;yy++)for(let xx=1;xx<W-1;xx++)if(cell(xx,yy)!==types.WATER&&pass(xx+.5,yy+.5))candidates.push({x:xx+.5,y:yy+.5});candidates.sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y)||a.y-b.y||a.x-b.x);if(!candidates.length)throw Error('Kein sicheres Flussufer');p={...candidates[0]};target={...p};animFrom=null;}const anchor=Object.values(vkWildExits).find(q=>!q.dx)||p;
  for(const q of Object.values(vkWildExits))vkRiverConnect205(q,anchor);
  for(const b of wildBuildings102){vkRiverConnect205(vkDoorPoint101(b),anchor);if(b.returnPoint102)vkRiverConnect205(b.returnPoint102,anchor);}
  for(const o of protectedObjects.filter(o=>o.chest102||o.moonshine134)){if(![...vkWildReach(anchor)].some(k=>Math.hypot(k%W+.5-o.x,Math.floor(k/W)+.5-o.y)<1.8)){const choices=[[0,1],[1,0],[-1,0],[0,-1]].map(([dx,dy])=>({x:Math.floor(o.x)+.5+dx,y:Math.floor(o.y)+.5+dy}));const q=choices.find(q=>q.x>0&&q.x<W-1&&q.y>0&&q.y<H-1&&cell(Math.floor(q.x),Math.floor(q.y))!==types.WATER&&!vkWildHard(q.x,q.y));if(q)vkRiverConnect205(q,anchor);}}
  // No second crossing may be introduced by a connector.
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(cell(x,y)===types.BRIDGE&&!(y===bridgeY&&[course.centers[y]-1,course.centers[y]].includes(x)))throw Error('Zusätzliche Flussbrücke vermieden');
  const gateTiles=new Set();for(const q of Object.values(vkWildExits))for(let d=-3;d<4;d++)for(let off=-1;off<=1;off++){const x=Math.floor(q.x+q.dx*d+q.dy*off),y=Math.floor(q.y+q.dy*d-q.dx*off);if(x>=0&&x<W&&y>=0&&y<H){gateTiles.add(y*W+x);if(cell(x,y)!==types.WATER&&cell(x,y)!==types.BRIDGE)map[y][x]=types.PATH;}}
  const banks=[];for(const k of shore){const x=k%W,y=Math.floor(k/W);if([types.WATER,types.BRIDGE].includes(cell(x,y)))continue;let mask=0;for(const[dx,dy,bit]of[[0,-1,1],[1,0,2],[0,1,4],[-1,0,8]])if(cell(x+dx,y+dy)===types.WATER)mask|=bit;map[y][x]=gateTiles.has(k)||cell(x,y)===types.PATH?types.PATH:types.TALL;banks.push({x,y,mask,style:kit.hash(Math.floor(y/3),level,worldSeed)>.45?'reeds':'sand',variant:Math.floor(kit.hash(x,y,seed)*4)});}
  vkWildReachCache=null;vkWildEngine.validate(vkWildSpec);const nextRiver203={...course,mapId:vkWildCurrentId,bridgeY,banks};vkRiverState203=nextRiver203;vkRiverRoads206();vkWildEngine.validate(vkWildSpec);vkRiverReindex203();vkNPCPaths127.clear();if(typeof vkWanderPaths149!=='undefined')vkWanderPaths149.clear();invalidateScene();return;
 }catch(error){lastError=error;}
 map=before.map;objects=before.objects;p=before.p;guardian=before.guardian;entryX=before.entryX;exitX=before.exitX;vkWildExits=before.exits;vkWildReachCache=null;vkSpotIndex145=null;target={...p};animFrom=null;window.__river205Failure=lastError?.message;vkRiverReindex203();
}
const vkRiverGrassBefore203=vkDrawEncounterGrass;vkDrawEncounterGrass=function(){
 vkRiverGrassBefore203();if(!vkRiverEligible203()||!vkRiverState203)return;const kit=vkRiverKit203,river=vkRiverState203,bank=vkRiverTiles203,fringe=new Map();
 for(let y=0;y<H;y++){const[l,h]=river.spans?.[y]||[river.centers[y]-1,river.centers[y]];for(let x=l;x<=h;x++)if(cell(x,y)===types.WATER){ctx.save();ctx.beginPath();ctx.rect(x*T,y*T,T,T);ctx.clip();terrainWater(x,y);ctx.restore();}}
 // Sand and its meadow shoulders are laid first. No reeds are drawn on a road.
 for(const t of bank.values()){terrainGrass(t.x,t.y);kit.paint(ctx,t.x,t.y,t.mask,'sand',t.variant,true,vkWorldBiome().key);for(const[dx,dy,bit]of[[0,-1,4],[1,0,8],[0,1,1],[-1,0,2]]){const x=t.x+dx,y=t.y+dy,k=y*W+x;if(x>=0&&x<W&&y>=0&&y<H&&!bank.has(k)&&![types.WATER,types.BRIDGE].includes(cell(x,y)))fringe.set(k,(fringe.get(k)||0)|bit);}}
 for(const[k,mask]of fringe){const x=k%W,y=Math.floor(k/W);kit.fringe(ctx,x,y,mask,seed,vkWorldBiome().key);}
 // Restore the same native path surface, including its shoulders, OVER the sand.
 for(const k of new Set([...bank.keys(),...fringe.keys()])){const x=k%W,y=Math.floor(k/W);let near=false;for(let dy=-1;dy<=1&&!near;dy++)for(let dx=-1;dx<=1;dx++)if(roadAt(x+dx,y+dy)){near=true;break;}if(near)terrainPath(x,y);}
 const y=river.bridgeY,l=river.centers[y]-1;for(let x=l-1;x<=l+2;x++)kit.bridge(ctx,x,y,x===l-1?'left':x===l+2?'right':'middle');
 const {image,row}=vkRiverReedPalette270();for(const t of bank.values())if(vkRiverHasReeds218(t))kit.reed(ctx,image,t.x+(kit.hash(t.x,t.y,seed+506)-.5)*.24,t.y+(kit.hash(t.x,t.y,seed+606)-.5)*.18,Math.floor(kit.hash(t.x,t.y,seed+306)*5),.9+kit.hash(t.x,t.y,seed+406)*.2,row);
};
// Public read-only context: no copied world state or alternate encounter owner.
if(window.VaelkorAdventure102)window.VaelkorAdventure102.habitat=()=>{
 if(interior)return{key:interior.kind==='cave'?'cave':'neutral'};
 if(townMode&&level===1||vkWildCurrentId==='property:gruenwald')return{key:'start'};
 const biome=vkWorldBiome().key,x=Math.floor(p.x),y=Math.floor(p.y);
 if(vkRiverTiles203.has(y*W+x))return{key:'waterside'};
 if(biome!=='volcano'&&!townMode)for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(cell(x+dx,y+dy)===types.WATER&&cell(x,y)!==types.BRIDGE)return{key:'waterside'};
 return{key:biome};
};
// END VAELKOR CONNECTED RIVER v203
