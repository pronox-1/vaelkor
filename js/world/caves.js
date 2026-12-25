/* Seeded cave topology. Each exterior door owns one stable connected interior. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.VaelkorCaves208=api;})(globalThis,function(){
 'use strict';
 const assets=Object.freeze(Object.fromEntries(['entrance','floor','wall','crystals','stalagmites','rock','torch','barrel','crate','chest','cart','mushrooms','bones','beam','lamp','water'].map(k=>[k,'assets/caves-208/'+k+'.png'])));
 function hash(s){let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;}
 function random(seed){let n=seed>>>0;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
 function generateLegacy208(key){const seed=hash(key),r=random(seed),w=30,h=38,cells=Array(w*h).fill(0),rooms=[],props=[],carve=(x,y,ww,hh)=>{for(let yy=y;yy<y+hh;yy++)for(let xx=x;xx<x+ww;xx++)if(xx>1&&xx<w-2&&yy>3&&yy<h-2)cells[yy*w+xx]=1;};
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
 const themes271=Object.freeze({
  stone:{name:'Tropfsteinhöhle',types:['Stein','Dunkel'],tint:'#a3917c',props:['stalagmites','rock','bones']},
  mine:{name:'Verlassene Mine',types:['Stein','Stahl','Blitz'],tint:'#b29469',props:['cart','barrel','beam','crate']},
  ruins:{name:'Überwucherte Ruinen',types:['Natur','Gift','Geist'],tint:'#658367',props:['mushrooms','bones','rock']},
  ember:{name:'Glutkammern',types:['Feuer','Stein','Drache'],tint:'#b35939',props:['rock','bones','stalagmites']},
  ice:{name:'Frostgrotte',types:['Eis','Stein'],tint:'#8ebdce',props:['crystals','stalagmites','rock']},
  spore:{name:'Pilzkatakomben',types:['Gift','Natur','Geist'],tint:'#92709d',props:['mushrooms','bones','crystals']},
  sunken:{name:'Versunkenes Gewölbe',types:['Gift','Geist','Stein'],tint:'#639c92',props:['water','bones','mushrooms']},
  lab:{name:'Verlassenes Labor',types:['Stahl','Blitz','Psycho'],tint:'#7b999d',props:['lamp','barrel','crate','beam']},
  crystal:{name:'Kristallgewölbe',types:['Stein','Psycho','Blitz'],tint:'#b39eca',props:['crystals','rock','stalagmites']},
  crypt:{name:'Nebelgruft',types:['Geist','Dunkel','Psycho'],tint:'#798eaa',props:['bones','crystals','rock']}
 });
 const biomeThemes271={forest:['stone','mine','ruins'],desert:['mine','stone'],volcano:['ember'],snow:['ice'],jungle:['ruins'],mushroom:['spore'],swamp:['sunken'],machine:['lab'],crystal:['crystal'],mist:['crypt']};
 function theme271(biome,key){const list=biomeThemes271[biome]||['stone'];return list[hash(key+':theme271')%list.length];}
 function generate271(key,options){const theme=Object.hasOwn(themes271,options.theme)?options.theme:theme271(options.biome,key),profile=themes271[theme],floors=2+hash(key+':floors271')%2,floor=Math.max(0,Math.min(floors-1,Math.floor(options.floor)||0)),id=key+'|floor271:'+floor,r=random(hash(id)),w=30,h=38,cells=Array(w*h).fill(0),rooms=[],props=[],links=[];
  const carve=(x,y,ww,hh)=>{for(let yy=y;yy<y+hh;yy++)for(let xx=x;xx<x+ww;xx++)if(xx>1&&xx<w-2&&yy>3&&yy<h-2)cells[yy*w+xx]=1;};
  // A connected spanning tree plus optional loops: every room has a return route.
  const slots=[7],visited=new Set([7]),count=6+hash(id+':count')%4;
  while(slots.length<count){const frontier=slots.flatMap(source=>[source-3,source+3,...(source%3?[source-1]:[]),...(source%3<2?[source+1]:[])].filter(n=>n>=0&&n<9&&!visited.has(n)).map(n=>[source,n]));const[source,n]=frontier[Math.floor(r()*frontier.length)];visited.add(n);slots.push(n);links.push([source,n]);}
  for(const slot of slots){const col=slot%3,row=Math.floor(slot/3),ww=5+Math.floor(r()*2),hh=5+Math.floor(r()*2),x=3+col*8,y=5+row*9,room={id:slot,x,y,w:ww,h:hh,cx:x+2,cy:y+2};carve(x,y,ww,hh);rooms.push(room);}
  const byId=new Map(rooms.map(q=>[q.id,q]));function connect(a,b){let x=a.cx,y=a.cy;carve(x-1,y-1,3,3);for(const axis of(r()<.5?['x','y']:['y','x'])){const end=axis==='x'?b.cx:b.cy;while((axis==='x'?x:y)!==end){if(axis==='x')x+=Math.sign(end-x);else y+=Math.sign(end-y);carve(x-1,y-1,3,3);}}}
  for(const[a,b]of links)connect(byId.get(a),byId.get(b));for(const q of rooms)for(const step of[1,3]){const n=byId.get(q.id+step);if(n&&(step!==1||q.id%3<2)&&r()<.23){connect(q,n);links.push([q.id,n.id]);}}
  const exit={x:15.5,y:34.5},spawn={x:15.5,y:32.5};carve(14,29,3,7);connect({cx:15,cy:31},byId.get(7));
  const distance=new Map([[7,0]]),queue=[7];for(let i=0;i<queue.length;i++)for(const[a,b]of links){const n=a===queue[i]?b:b===queue[i]?a:null;if(n!==null&&!distance.has(n)){distance.set(n,distance.get(queue[i])+1);queue.push(n);}}
  const ranked=rooms.filter(q=>q.id!==7).sort((a,b)=>distance.get(b.id)-distance.get(a.id)||a.id-b.id);const far=ranked[0];
  for(const q of rooms){q.role=q.id===7?'entry':q===far?'depths':['ore','nest','treasury'][hash(id+':role:'+q.id)%3];q.name={entry:'Eingangskammer',depths:'Tiefenkammer',ore:'Erzkammer',nest:'Monsterrevier',treasury:'Vorratskammer'}[q.role];props.push({id:'torch-'+q.id,asset:'torch',x:q.x+.7,y:q.y+1,w:.7,h:1.4,solid:false,light:true});const asset=profile.props[hash(id+':prop:'+q.id)%profile.props.length];props.push({id:'detail-'+q.id,asset,x:q.x+q.w-.7,y:q.y+q.h-.6,w:1.4,h:1.5,solid:false});}
  const chests=ranked.slice(0,2+(floor===floors-1?1:0)).map((q,i)=>({id:'chest-'+q.id,asset:'chest',x:q.x+1.5,y:q.y+q.h-1.6,w:1.6,h:1.4,solid:false,chest271:true,primary271:i===0,room271:q.id}));props.push(...chests);
  if(!props.some(o=>o.asset==='crystals'))props.push({id:'crystal-vein',asset:'crystals',x:far.x+far.w-.7,y:far.y+1.6,w:1.3,h:1.5,solid:false});
  for(const o of props)if(o.asset==='crystals'){o.id='cave210|'+id+'|cluster242|'+o.id;o.mineral210='blueCrystal';o.caveKey210=id;o.crystalCluster242=true;}
  const stairsDown=floor<floors-1?{x:far.cx+.5,y:far.cy+.5}:null;
  return{version:271,key:id,rootKey271:key,seed:hash(id),theme271:theme,profile271:profile,floor271:floor,floors271:floors,w,h,cells,rooms,links271:links,props,chest:chests[0],chests271:chests,stairsDown271:stairsDown,spawn,exit,kind:'cave',items:[],blockers:[],lights:props.filter(p=>p.light).map(p=>({x:p.x,y:p.y}))};
 }
 function generate(key,options){return options?.version271===true?generate271(key,options):generateLegacy208(key);}
 function room271(plan,x,y){return plan?.rooms.find(q=>x>=q.x&&x<q.x+q.w&&y>=q.y&&y<q.y+q.h)||null;}

 function pass(plan,x,y){if(!plan)return false;return[[-.21,-.17],[.21,-.17],[-.21,.17],[.21,.17]].every(([dx,dy])=>plan.cells[Math.floor(y+dy)*plan.w+Math.floor(x+dx)]===1&&x+dx>=0&&x+dx<plan.w&&y+dy>=0&&y+dy<plan.h);}
 function reachable(plan){const seen=new Set(),q=[Math.floor(plan.spawn.y)*plan.w+Math.floor(plan.spawn.x)];while(q.length){const k=q.pop();if(seen.has(k)||plan.cells[k]!==1)continue;seen.add(k);const x=k%plan.w,y=Math.floor(k/plan.w);for(const[dx,dy]of[[0,1],[0,-1],[1,0],[-1,0]])if(x+dx>=0&&x+dx<plan.w&&y+dy>=0&&y+dy<plan.h)q.push(k+dx+dy*plan.w);}return seen;}
 return Object.freeze({version:208,assets,hash,random,generate,pass,reachable,themes271,theme271,room271,probability:.42});
});
