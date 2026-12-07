/* Bounded deterministic channels. Terminating side maps alone contain edge lakes. */
(function(r,f){const a=f();if(typeof module==='object'&&module.exports)module.exports=a;else r.VaelkorWater245=a;})(globalThis,()=>{
 const hash=(a,b)=>{let n=Math.imul(a|0,374761393)^Math.imul(b|0,668265263);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296;};
 function route(a,b,w,h,blocked,stepCost=()=>1){
  const key=p=>p[1]*w+p[0],root=key(a),goal=key(b),prev=new Int32Array(w*h).fill(-2),dist=new Float64Array(w*h).fill(Infinity),heap=[];
  const push=(k,c)=>{let i=heap.length;heap.push([k,c]);while(i){const p=(i-1)>>1;if(heap[p][1]<=c)break;heap[i]=heap[p];i=p;}heap[i]=[k,c];};
  const pop=()=>{const first=heap[0],last=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let n=i*2+1;if(n+1<heap.length&&heap[n+1][1]<heap[n][1])n++;if(heap[n][1]>=last[1])break;heap[i]=heap[n];i=n;}heap[i]=last;}return first;};
  if(blocked(...a)||blocked(...b))return null;prev[root]=-1;dist[root]=0;push(root,0);
  while(heap.length){const[k,cost]=pop();if(cost!==dist[k])continue;const x=k%w,y=Math.floor(k/w);if(k===goal){const path=[];for(let t=k;t!==-1;t=prev[t])path.push(t);return path.reverse();}const sx=Math.sign(b[0]-x)||1,sy=Math.sign(b[1]-y)||1;for(const[dx,dy]of[[sx,0],[0,sy],[0,-sy],[-sx,0]]){const nx=x+dx,ny=y+dy,n=ny*w+nx;if(nx<0||nx>=w||ny<0||ny>=h||blocked(nx,ny))continue;const next=cost+Math.max(1,Number(stepCost(nx,ny))||1);if(next>=dist[n])continue;dist[n]=next;prev[n]=k;push(n,next);}}
  return null;
 }
 function plan({spec,worldSeed=1042,width=30,height=38,blocked=()=>false,primary=null,stepCost=()=>1}){if(!spec||spec.isTown||!['main','side'].includes(spec.type))return null;const w=width,h=height,water=new Set(),lake=new Set(),sources=[],put=k=>{if(k>=0&&k<w*h&&!blocked(k%w,Math.floor(k/w)))water.add(k);},line=(a,b)=>{const path=route(a,b,w,h,blocked,(x,y)=>Math.max(stepCost(x,y),y<h-1?stepCost(x,y+1):1));if(!path)return false;for(const k of path){put(k);if(Math.floor(k/w)<h-1)put(k+w);}return true;};let centers=null;
  if(spec.type==='main'){
   if(primary?.centers){centers=primary.centers;for(let y=0;y<h;y++){const[l,r]=primary.spans?.[y]||[centers[y]-1,centers[y]];for(let x=l;x<=r;x++)water.add(y*w+x);}}
   else{const level=spec.level,top=16+Math.floor(hash(worldSeed,level)*2),bottom=16+Math.floor(hash(worldSeed,level-1)*2),path=route([top,0],[bottom,h-1],w,h,blocked,(x,y)=>Math.max(stepCost(x,y),x>0?stepCost(x-1,y):1));if(!path)return null;centers=Array(h).fill(top);for(const k of path){const x=k%w,y=Math.floor(k/w);put(k);if(x>0)put(y*w+x-1);centers[y]=x;}}
   for(const side of['left','right'])if(spec.exits?.[side]){if(!line([centers[2],2],[side==='left'?0:w-1,2]))return null;sources.push({edge:side,y:2});}
  }else{
   const b=spec.branch;if(!b)return null;const left=b.side==='left',incoming=left?w-1:0,terminal=b.index===b.length;sources.push({edge:left?'right':'left',y:2});
   if(terminal){const cx=left?1:w-2,cy=5;for(let y=0;y<12;y++)for(let x=0;x<w;x++){const edge=1+.09*(hash(x+worldSeed,y+spec.level)-.5);if(((x-cx)/4.3)**2+((y-cy)/4.8)**2<edge&&!blocked(x,y))lake.add(y*w+x);}if(!lake.size)return null;const goals=[...lake].sort((a,b)=>Math.abs(a%w-incoming)-Math.abs(b%w-incoming)),goal=goals.find(k=>line([incoming,2],[k%w,Math.floor(k/w)]));if(goal===undefined)return null;for(const k of lake)put(k);
   }else{if(!line([incoming,2],[left?0:w-1,2]))return null;sources.push({edge:left?'left':'right',y:2});}
  }
  // Discard isolated lake fragments around protected structures.
  const root=water.values().next().value,connected=new Set(root===undefined?[]:[root]),q=[...connected];for(let i=0;i<q.length;i++){const k=q[i],x=k%w,y=Math.floor(k/w);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,n=ny*w+nx;if(nx>=0&&nx<w&&ny>=0&&ny<h&&water.has(n)&&!connected.has(n)){connected.add(n);q.push(n);}}}const banks=new Set();for(const k of connected){const x=k%w,y=Math.floor(k/w);for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const xx=x+dx,yy=y+dy,n=yy*w+xx;if(xx>=0&&xx<w&&yy>=0&&yy<h&&!connected.has(n)&&!blocked(xx,yy))banks.add(n);}}
  return{version:245,mapId:spec.id,kind:null,water:[...connected].sort((a,b)=>a-b),banks:[...banks].sort((a,b)=>a-b),lake:[...lake].filter(k=>connected.has(k)).sort((a,b)=>a-b),sources};
 }
 function valid(s,id,w=30,h=38){return s?.version===245&&s.mapId===id&&['water','lava'].includes(s.kind)&&['water','banks','lake'].every(a=>Array.isArray(s[a])&&s[a].length<=w*h&&new Set(s[a]).size===s[a].length&&s[a].every(k=>Number.isInteger(k)&&k>=0&&k<w*h));}
 return{version:245,hash,route,plan,valid};
});
