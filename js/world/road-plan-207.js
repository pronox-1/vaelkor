/* Purpose-first road tree. Routes minimize bends and never inherit arbitrary old road cells. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.VaelkorRoadPlan207=api;})(globalThis,function(){
 'use strict';const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
 class Heap{constructor(){this.a=[];}push(item){const a=this.a;a.push(item);let i=a.length-1;while(i){const p=(i-1)>>1;if(a[p].cost<=item.cost)break;a[i]=a[p];i=p;}a[i]=item;}pop(){const a=this.a,first=a[0],last=a.pop();if(a.length){let i=0;while(i*2+1<a.length){let n=i*2+1;if(n+1<a.length&&a[n+1].cost<a[n].cost)n++;if(a[n].cost>=last.cost)break;a[i]=a[n];i=n;}a[i]=last;}return first;}get length(){return this.a.length;}}
 function plan({width=30,height=38,blocked,targets,fixed=[],turnCost=7,natural=false,seed=0}){
  const key=(x,y)=>y*width+x,inside=(x,y)=>x>=0&&y>=0&&x<width&&y<height,can=(x,y)=>inside(x,y)&&!blocked[key(x,y)],network=new Set(),routes=[];
  function stem(t){const out=[[t.x,t.y]];if(!can(t.x,t.y))throw Error('Road target blocked: '+t.id);const[dx,dy]=t.direction||[0,0];if(dx||dy)for(let d=1;d<=(t.kind==='exit'?3:1);d++){const x=t.x+dx*d,y=t.y+dy*d;if(!can(x,y))break;out.push([x,y]);}return out;}
  function add(path){for(const[x,y]of path)network.add(key(x,y));routes.push(path);}
  if(fixed.length)add(fixed.filter(([x,y])=>can(x,y)));
  let remaining=targets.slice();if(!network.size&&remaining.length)add(stem(remaining.shift()));
  function route(start,heading){const n=width*height*5,dist=new Float64Array(n).fill(Infinity),prev=new Int32Array(n).fill(-1),heap=new Heap(),d=heading?dirs.findIndex(v=>v[0]===heading[0]&&v[1]===heading[1]):4,initial=key(...start)*5+(d<0?4:d);dist[initial]=0;heap.push({state:initial,cost:0});let end=-1;
   while(heap.length){const a=heap.pop();if(a.cost!==dist[a.state])continue;const k=Math.floor(a.state/5),dir=a.state%5,x=k%width,y=Math.floor(k/width);if(network.has(k)){end=a.state;break;}for(let nd=0;nd<4;nd++){const[dx,dy]=dirs[nd],nx=x+dx,ny=y+dy;if(!can(nx,ny))continue;const state=key(nx,ny)*5+nd,cost=a.cost+1+(dir!==4&&dir!==nd?turnCost:0);if(cost<dist[state]){dist[state]=cost;prev[state]=a.state;heap.push({state,cost});}}}
   if(end<0)return null;const out=[];for(let s=end;s>=0;s=prev[s]){const k=Math.floor(s/5);out.push([k%width,Math.floor(k/width)]);}return out.reverse();
  }
  for(const t of remaining){if(network.has(key(t.x,t.y)))continue;const head=stem(t),hit=head.findIndex(([x,y])=>network.has(key(x,y)));if(hit>=0){add(head.slice(0,hit+1));continue;}const start=head[head.length-1],path=route(start,t.direction);if(!path)throw Error('Road target has no dry connection: '+t.id);add(head);add(path);}
  // A few one-cell deviations soften long lanes; endpoints, junctions and bridges stay fixed.
  let naturalBends209=0;
  if(natural){
   const fixedKeys=new Set(fixed.map(p=>key(...p))),goals=targets.map(t=>[t.x,t.y]);
   const occupied=new Set(routes.flatMap(path=>path.map(p=>key(...p)))),degree=new Map();
   for(const path of routes)for(let i=1;i<path.length;i++){const a=key(...path[i-1]),b=key(...path[i]);if(!degree.has(a))degree.set(a,new Set());if(!degree.has(b))degree.set(b,new Set());degree.get(a).add(b);degree.get(b).add(a);}
   for(const path of routes){if(naturalBends209>=2)break;for(let start=0;start<path.length-12;start++){
    const dx=path[start+1][0]-path[start][0],dy=path[start+1][1]-path[start][1];if(Math.abs(dx)+Math.abs(dy)!==1)continue;
    let end=start+1;while(end+1<path.length&&path[end+1][0]-path[end][0]===dx&&path[end+1][1]-path[end][1]===dy)end++;
    if(end-start<12){start=end-1;continue;}
    const a=start+3,b=end-3,old=path.slice(a,b+1),oldKeys=new Set(old.map(p=>key(...p)));
    if(old.slice(1,-1).some(p=>fixedKeys.has(key(...p))||(degree.get(key(...p))?.size||0)!==2)||old.some(p=>goals.some(g=>Math.hypot(g[0]-p[0],g[1]-p[1])<3))){start=end-1;continue;}
    const side=((seed+path[a][0]*13+path[a][1]*7)&1)?1:-1;let replacement=null;
    for(const sign of[side,-side]){const px=-dy*sign,py=dx*sign,candidate=[old[0],...old.map(([x,y])=>[x+px,y+py]),old.at(-1)];
     if(candidate.some(([x,y],i)=>!can(x,y)||(i>0&&i<candidate.length-1&&(occupied.has(key(x,y))&&!oldKeys.has(key(x,y))||dirs.some(([ox,oy])=>occupied.has(key(x+ox,y+oy))&&!oldKeys.has(key(x+ox,y+oy)))))))continue;
     replacement=candidate;break;
    }
    if(replacement){for(const p of old.slice(1,-1))occupied.delete(key(...p));for(const p of replacement)occupied.add(key(...p));path.splice(a,b-a+1,...replacement);naturalBends209++;break;}
    start=end-1;
   }}
   network.clear();for(const path of routes)for(const p of path)network.add(key(...p));
  }
  // Edges are explicit route edges, not incidental adjacency in broad gate tiles.
  const edges=new Set(),lines=[];for(const path of routes)for(let i=1;i<path.length;i++){const a=key(...path[i-1]),b=key(...path[i]);if(a===b)continue;const k=Math.min(a,b)+':'+Math.max(a,b);if(!edges.has(k)){edges.add(k);lines.push([path[i-1][0]+.5,path[i-1][1]+.5,path[i][0]+.5,path[i][1]+.5]);}}
  for(const t of targets)if(t.kind==='exit'){const[dx,dy]=t.direction;let x=t.x,y=t.y;while(inside(x-dx,y-dy)){const nx=x-dx,ny=y-dy;if(!can(nx,ny))break;network.add(key(nx,ny));lines.push([x+.5,y+.5,nx+.5,ny+.5]);x=nx;y=ny;}lines.push([x+.5,y+.5,x+.5-dx*.5,y+.5-dy*.5]);}
  return{version:207,naturalBends209,cells:[...network].sort((a,b)=>a-b),lines,targets:targets.map(t=>({...t})),turnCost};
 }
 function valid(s,id,w=30,h=38){return !!s&&s.version===207&&s.mapId===id&&typeof s.signature==='string'&&s.signature.length<40000&&Array.isArray(s.cells)&&s.cells.length>0&&s.cells.length<=w*h&&s.cells.every(k=>Number.isInteger(k)&&k>=0&&k<w*h)&&Array.isArray(s.lines)&&s.lines.length>0&&s.lines.length<=w*h*4&&s.lines.every(l=>Array.isArray(l)&&l.length===4&&l.every((v,i)=>Number.isFinite(v)&&v>=0&&v<=(i%2?h:w)))&&Array.isArray(s.targets)&&s.targets.length>0&&s.targets.length<=80&&s.targets.every(t=>t&&Number.isInteger(t.x)&&Number.isInteger(t.y)&&t.x>=0&&t.y>=0&&t.x<w&&t.y<h);}
 return Object.freeze({version:207,plan,valid});
});
