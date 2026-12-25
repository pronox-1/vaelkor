/* Deterministic 16px river/bank kit; course endpoints use world boundaries, not scene seeds. */
(function(r,f){const a=f();if(typeof module==='object'&&module.exports)module.exports=a;else r.VaelkorRiver203=a;})(globalThis,()=>{
 const tileSize=16,hash=(a,b,c=0)=>{let n=(Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,1274126177))>>>0;n=Math.imul(n^(n>>>13),1274126177)>>>0;return((n^(n>>>16))>>>0)/4294967296;};
 const boundary=(seed,edge)=>16+Math.floor(hash(seed,edge,203)*2);
 function plan({worldSeed=1042,level,width=30,height=38,blocked=()=>false}){const top=boundary(worldSeed,level),bottom=boundary(worldSeed,level-1),cost=Array.from({length:height},()=>Array(width).fill(Infinity)),prev=Array.from({length:height},()=>Array(width).fill(-1));cost[0][top]=0;
  for(let y=1;y<height;y++)for(let x=3;x<width-2;x++){if(y===height-1&&x!==bottom||blocked(x-1,y)||blocked(x,y))continue;const desired=top+(bottom-top)*y/(height-1)+Math.sin(y*Math.PI/(height-1))*Math.sin(y*.14+hash(worldSeed,level,7)*6)*1.5;for(let p=Math.max(3,x-1);p<=Math.min(width-3,x+1);p++){const c=cost[y-1][p]+Math.abs(x-desired)*2+Math.abs(x-p)*.3+hash(x,y,worldSeed+level)*.1;if(c<cost[y][x]){cost[y][x]=c;prev[y][x]=p;}}}
  if(!Number.isFinite(cost[height-1][bottom]))return null;const centers=Array(height);let x=bottom;for(let y=height-1;y>=0;y--){centers[y]=x;x=prev[y][x];}return{version:203,level,worldSeed,width,height,centers};
 }
 // Reserve the complete water-and-bank corridor, including the first/last rows.
 function widePlan({worldSeed=1042,level,width=30,height=38,blocked=()=>false,waterBlocked=()=>false}){
  const top=boundary(worldSeed,level),bottom=boundary(worldSeed,level-1),cost=Array.from({length:height},()=>Array(width).fill(Infinity)),prev=Array.from({length:height},()=>Array(width).fill(-1));
  // Summed area queries keep corridor checks O(1); never rescan props inside the DP.
  const prefix=Array.from({length:height+1},()=>Array(width+1).fill(0)),water=Array.from({length:height},()=>Array(width+1).fill(0));
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){prefix[y+1][x+1]=Number(!!blocked(x,y))+prefix[y][x+1]+prefix[y+1][x]-prefix[y][x];water[y][x+1]=water[y][x]+Number(!!waterBlocked(x,y));}
  function clear(l,r,y){const a=Math.max(0,l-2),b=Math.min(width,r+3),t=Math.max(0,y-2),d=Math.min(height,y+3);return prefix[d][b]-prefix[t][b]-prefix[d][a]+prefix[t][a]===0&&water[y][r+1]===water[y][l];}
  if(!clear(top-1,top,0))return null;cost[0][top]=0;
  for(let y=1;y<height;y++)for(let x=3;x<width-2;x++){if(y===height-1&&x!==bottom)continue;const desired=top+(bottom-top)*y/(height-1)+Math.sin(y*.14+hash(worldSeed,level,7)*6)*1.5;
   for(let p=Math.max(3,x-3);p<=Math.min(width-3,x+3);p++){if(!Number.isFinite(cost[y-1][p])||y===height-1&&p!==x||!clear(Math.min(p,x)-1,Math.max(p,x),y))continue;const c=cost[y-1][p]+Math.abs(x-desired)*2+Math.abs(x-p)*8+hash(x,y,worldSeed+level)*.1;if(c<cost[y][x]){cost[y][x]=c;prev[y][x]=p;}}}
  if(!Number.isFinite(cost[height-1][bottom]))return null;const centers=Array(height);let x=bottom;for(let y=height-1;y>=0;y--){centers[y]=x;x=prev[y][x];}const spans=centers.map((x,y)=>[Math.min(x,centers[Math.max(0,y-1)])-1,Math.max(x,centers[Math.max(0,y-1)])]);return{version:203,layoutVersion:205,bankWidth:2,level,worldSeed,width,height,centers,spans};
 }
 const bankPalettes270=Object.freeze({
  snow:{sand:['#9da9ad','#b4bec0','#e3e5dc','#ced4ce','#bcc6c3'],fringe:['#d4d9d0','#c9d1c9','#bdc8c0']},
  machine:{sand:['#878c78','#9fa28c','#d5cfaa','#bab99b','#a6a78e'],fringe:['#c1c0a3','#b2b69a','#a7ae92']},
  crystal:{sand:['#9b95aa','#b2a9c0','#dfd8df','#c9bdcb','#b7abbd'],fringe:['#d2cad5','#c6bdce','#b7b0c2']},
  mist:{sand:['#86978b','#9eb09e','#ced5b9','#b3c2a9','#a1b396'],fringe:['#becbb5','#adbea5','#9eb095']},
  swamp:{sand:['#8b8b65','#a09e75','#ceca9a','#b4b186','#a3a47a'],fringe:['#b8b58c','#a6ac80','#969e72']},
  mushroom:{sand:['#9b8995','#b2a0ad','#dfcbd2','#c9b3c1','#b9a2b3'],fringe:['#cfbeca','#beaabf','#b09bb3']}
 });
 const warmBank270={sand:['#b99c6b','#c6a774','#ebce98','#dfbd85','#d1ad74'],fringe:['#dfc392','#d9ba86','#d4b680']};
 const bankPalette270=biome=>bankPalettes270[biome]||warmBank270;
 const reedVariants270={image:'assets/world-270/reeds.webp',cell:96,count:5,rows:{snow:0,machine:1,crystal:2,mist:3,swamp:4,mushroom:5}};
 function paint(ctx,x,y,mask,style,variant=0,full=false,biome='forest'){const tones=bankPalette270(biome).sand,X=x*16,Y=y*16;ctx.save();ctx.beginPath();ctx.rect(X,Y,16,16);ctx.clip();for(let j=0;j<16;j+=2)for(let i=0;i<16;i+=2){const d=Math.min(mask&1?j:32,mask&2?14-i:32,mask&4?14-j:32,mask&8?i:32),n=hash(i+variant*19,j+mask*11,203);if(full||d<8||d<12&&n>.35){ctx.fillStyle=d<2?(n>.5?tones[0]:tones[1]):n>.72?tones[2]:n>.24?tones[3]:tones[4];ctx.fillRect(X+i,Y+j,2,2);}}
  if(!full&&style==='reeds'&&hash(x,Math.floor(y/2),variant+204)>.32)for(let k=0;k<3;k++){const px=2+Math.floor(hash(variant,k,mask)*6)*2,py=6+Math.floor(hash(mask,k,variant)*4)*2,h=4+(k%3)*2;ctx.fillStyle='#48682f';ctx.fillRect(X+px,Y+py-h,2,h+2);ctx.fillStyle='#9eb65e';ctx.fillRect(X+px-2,Y+py-4,2,2);ctx.fillRect(X+px+2,Y+py-6,2,2);ctx.fillStyle=variant===0?'#8da35c':variant===3?'#bd78ac':k%2?'#b09a65':'#89734c';ctx.fillRect(X+px,Y+py-h-2,2,variant===0?2:4);if(variant===3&&k===0){ctx.fillStyle='#df9ac8';ctx.fillRect(X+px-2,Y+py-h,2,2);}}
 ctx.restore();}
 // Outer sand shoulders blend into the existing meadow in the same two-pixel raster.
 function fringe(ctx,x,y,mask,variant=0,biome='forest'){if(!mask)return;const tones=bankPalette270(biome).fringe,X=x*16,Y=y*16;ctx.save();for(let j=0;j<16;j+=2)for(let i=0;i<16;i+=2){const d=Math.min(mask&1?j:32,mask&2?14-i:32,mask&4?14-j:32,mask&8?i:32),n=hash(x*8+i/2,y*8+j/2,206+variant),edge=9+n*6,a=Math.max(0,Math.min(1,1-(d-1)/edge));if(a<=0)continue;ctx.globalAlpha=a*a*(3-2*a);ctx.fillStyle=n>.70?tones[0]:n>.25?tones[1]:tones[2];ctx.fillRect(X+i,Y+j,2,2);}ctx.restore();}
 const reeds={image:'assets/river-206/reeds.webp',cell:96,count:5,passThrough:true};
 function reed(ctx,image,x,y,variant=0,scale=1,row=0){if(!image?.complete||!image.naturalWidth)return;const i=((variant%5)+5)%5,size=20*scale;ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(image,i*96,row*96,96,96,(x+.5)*16-size/2,(y+1)*16-size,size,size);ctx.restore();}
 function valid(r,mapId,width=30,height=38){const wide=r?.layoutVersion===205;return !!r&&r.version===203&&r.mapId===mapId&&Array.isArray(r.centers)&&r.centers.length===height&&r.centers.every((x,y)=>Number.isInteger(x)&&x>=3&&x<width-2&&(!y||Math.abs(x-r.centers[y-1])<=(wide?3:1)))&&(!wide||r.bankWidth===2&&Array.isArray(r.spans)&&r.spans.length===height&&r.spans.every((s,y)=>Array.isArray(s)&&s.length===2&&s[0]===Math.min(r.centers[y],r.centers[Math.max(0,y-1)])-1&&s[1]===Math.max(r.centers[y],r.centers[Math.max(0,y-1)])))&&Number.isInteger(r.bridgeY)&&r.bridgeY>=5&&r.bridgeY<height-5&&Array.isArray(r.banks)&&r.banks.length<=(wide?width*height:height*4)&&r.banks.every(t=>t&&Number.isInteger(t.x)&&t.x>=(wide?0:1)&&t.x<width-(wide?0:1)&&Number.isInteger(t.y)&&t.y>=(wide?0:1)&&t.y<height-(wide?0:1)&&['sand','reeds'].includes(t.style)&&Number.isInteger(t.mask)&&t.mask>=(wide?0:1)&&t.mask<16&&Number.isInteger(t.variant)&&t.variant>=0&&t.variant<4);}
 function bridge(ctx,x,y,role='middle'){const X=x*16,Y=y*16;ctx.save();ctx.fillStyle='#705239';ctx.fillRect(X,Y,16,16);for(let j=2;j<16;j+=4){ctx.fillStyle='#b09159';ctx.fillRect(X+j,Y,2,16);}ctx.fillStyle='#4d3b2c';ctx.fillRect(X,Y,16,2);ctx.fillRect(X,Y+14,16,2);if(role==='left'||role==='right'||role==='solo'){const px=role==='right'?12:2;ctx.fillStyle='#98734a';ctx.fillRect(X+px,Y,2,4);ctx.fillRect(X+px,Y+12,2,4);}ctx.restore();}
 const parts=Array.from({length:16},(_,mask)=>['sand','reeds'].flatMap(style=>Array.from({length:4},(_,variant)=>({id:'river203-'+style+'-'+mask+'-'+variant,mask,style,variant,view:'outdoor',context:'forest-riverbank',encounter:style==='reeds',size:[16,16]})))).flat();
 return{version:203,tileSize,hash,boundary,plan,widePlan,paint,fringe,reeds,reed,bridge,valid,bankPalette270,reedVariants270,parts:parts.concat(['left','middle','right','solo'].map(role=>({id:'river203-bridge-'+role,style:'bridge',role,view:'outdoor',context:'forest-river',size:[16,16]})))};
});
