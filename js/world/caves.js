/* Seeded cave topology. Each exterior door owns one stable connected interior. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.VaelkorCaves208=api;})(globalThis,function(){
 'use strict';
 const assets=Object.freeze(Object.fromEntries(['entrance','floor','wall','crystals','stalagmites','rock','torch','barrel','crate','chest','cart','mushrooms','bones','beam','lamp','water'].map(k=>[k,'assets/caves-208/'+k+'.png'])));
 function hash(s){let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;}
 function random(seed){let n=seed>>>0;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
 function generate(key){const seed=hash(key),r=random(seed),w=30,h=38,cells=Array(w*h).fill(0),rooms=[],props=[],carve=(x,y,ww,hh)=>{for(let yy=y;yy<y+hh;yy++)for(let xx=x;xx<x+ww;xx++)if(xx>1&&xx<w-2&&yy>3&&yy<h-2)cells[yy*w+xx]=1;};
  // Jittered room slots give broad chambers, connected by three-cell galleries.
  for(let row=0;row<3;row++)for(let col=0;col<2;col++){const ww=7+Math.floor(r()*3),hh=5+Math.floor(r()*3),x=3+col*12+Math.floor(r()*2),y=5+row*9+Math.floor(r()*2);const room={x,y,w:ww,h:hh,cx:x+Math.floor(ww/2),cy:y+Math.floor(hh/2)};carve(x,y,ww,hh);rooms.push(room);}
  function connect(a,b){let x=a.cx,y=a.cy;carve(x-1,y-1,3,3);const horizontal=r()<.5;for(const axis of(horizontal?['x','y']:['y','x'])){const end=axis==='x'?b.cx:b.cy;while((axis==='x'?x:y)!==end){if(axis==='x')x+=Math.sign(end-x);else y+=Math.sign(end-y);carve(x-1,y-1,3,3);}}}
  for(let i=1;i<rooms.length;i++)connect(rooms[i],rooms[i-1]);if(r()<.6)connect(rooms[0],rooms[3]);
  const exit={x:15.5,y:34.5},spawn={x:15.5,y:32.5};carve(14,30,3,6);connect({cx:15,cy:31},rooms[5]);
  const chestRoom=rooms[Math.floor(r()*3)],chest={id:'cave-chest',asset:'chest',x:chestRoom.cx+.5,y:chestRoom.y+2.1,w:1.8,h:1.7,solid:true};props.push(chest);
  for(let i=0;i<rooms.length;i++){const q=rooms[i];props.push({id:'torch-'+i,asset:'torch',x:q.x+1.5,y:q.y+1.4,w:.8,h:1.5,solid:false,light:true});for(let j=0;j<2;j++){const pool=['crystals','stalagmites','rock','barrel','crate','cart','mushrooms','bones'];props.push({id:'detail-'+i+'-'+j,asset:pool[Math.floor(r()*pool.length)],x:j?q.x+q.w-1.5:q.x+1.5,y:q.y+q.h-1.2,w:1.3+r()*.45,h:1.3+r()*.4,solid:false});}}
  // Visible blue crystal clusters are deposits too; stable keys reuse the existing harvest journal.
  for(const o of props)if(o.asset==='crystals'){o.id='cave210|'+key+'|cluster242|'+o.id;o.mineral210='blueCrystal';o.caveKey210=key;o.crystalCluster242=true;}
  return{version:208,key,seed,w,h,cells,rooms,props,chest,spawn,exit,kind:'cave',items:[],blockers:[],lights:props.filter(p=>p.light).map(p=>({x:p.x,y:p.y}))};
 }
 function pass(plan,x,y){if(!plan)return false;return[[-.21,-.17],[.21,-.17],[-.21,.17],[.21,.17]].every(([dx,dy])=>plan.cells[Math.floor(y+dy)*plan.w+Math.floor(x+dx)]===1&&x+dx>=0&&x+dx<plan.w&&y+dy>=0&&y+dy<plan.h);}
 function reachable(plan){const seen=new Set(),q=[Math.floor(plan.spawn.y)*plan.w+Math.floor(plan.spawn.x)];while(q.length){const k=q.pop();if(seen.has(k)||plan.cells[k]!==1)continue;seen.add(k);const x=k%plan.w,y=Math.floor(k/plan.w);for(const[dx,dy]of[[0,1],[0,-1],[1,0],[-1,0]])if(x+dx>=0&&x+dx<plan.w&&y+dy>=0&&y+dy<plan.h)q.push(k+dx+dy*plan.w);}return seen;}
 return Object.freeze({version:208,assets,hash,random,generate,pass,reachable,probability:.42});
});
