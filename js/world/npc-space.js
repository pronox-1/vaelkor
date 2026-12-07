/* Shared foot-space reservations. Movement and interaction read the same resolved roster. */
(function(r,f){const a=f();if(typeof module==='object'&&module.exports)module.exports=a;else r.VaelkorNPCSpace175=a;})(globalThis,()=>{
 function create(){const tracks=new Map();let context='',last=-Infinity,cached=null,cachedRows=null;
  function reset(){tracks.clear();last=-Infinity;cached=cachedRows=null;}
  function sample(rows,{key,now,pass,gap=1.25,speed=2.1}={}){
   if(context!==key){reset();context=key;}if(last===now&&cachedRows===rows)return cached;
   const dt=Math.max(0,Math.min(1,(now-last)/1000)),jump=!Number.isFinite(last)||now<last||now-last>1500;if(jump)tracks.clear();
   const ids=new Set(rows.map(n=>n.id));for(const id of tracks.keys())if(!ids.has(id))tracks.delete(id);
   const ordered=[...rows].sort((a,b)=>(!!b.merchant-!!a.merchant)||String(a.id).localeCompare(String(b.id))),occupied=new Map();
   const free=(q,ignore,padding=0)=>{if(!pass(q.x,q.y))return false;for(const[id,p]of occupied)if(id!==ignore&&Math.hypot(q.x-p.x,q.y-p.y)<gap+padding-1e-6)return false;return true;};
   const clear=(a,b)=>[.25,.5,.75,1].every(t=>pass(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t));
   const clearMove=(a,b)=>{if(!clear(a,b))return false;const dx=b.x-a.x,dy=b.y-a.y,length=dx*dx+dy*dy;for(const p of occupied.values()){const t=length?Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/length)):0;if(Math.hypot(a.x+dx*t-p.x,a.y+dy*t-p.y)<gap-1e-6)return false;}return true;};
   function spawn(n){if(free(n,n.id))return{x:n.x,y:n.y};for(let ring=1;ring<=6;ring++)for(let i=0;i<16;i++){const angle=i*Math.PI/8,q={x:n.x+Math.cos(angle)*gap*.55*ring,y:n.y+Math.sin(angle)*gap*.55*ring};if(free(q,n.id)&&(!pass(n.x,n.y)||clear(n,q)))return q;}return{x:n.x,y:n.y};}
   // Existing bodies reserve their current space before anyone advances.
   for(const n of ordered){const t=tracks.get(n.id);if(t&&pass(t.x,t.y))occupied.set(n.id,t);}
   for(const n of ordered)if(!occupied.has(n.id)){const q=spawn(n);tracks.set(n.id,{...q,travel:0});occupied.set(n.id,tracks.get(n.id));}
   const result=new Map();
   for(const n of ordered){const previous=tracks.get(n.id);occupied.delete(n.id);let q={x:previous.x,y:previous.y};const dx=n.x-q.x,dy=n.y-q.y,d=Math.hypot(dx,dy),step=Math.min(d,dt*speed),angle=Math.atan2(dy,dx);
    let avoidSign=previous.avoidSign||1,avoidUntil=previous.avoidUntil||0,avoidHeading=previous.avoidHeading,waitingFor=null;
    // Never orbit an occupied destination. Approach politely, then wait with a still pose.
    const held=occupied.get(previous.waitingFor);if(held&&Math.hypot(n.x-held.x,n.y-held.y)<gap+.15)waitingFor=previous.waitingFor;
    if(!waitingFor)for(const[id,p]of occupied)if(Math.hypot(n.x-p.x,n.y-p.y)<gap-.02){waitingFor=id;break;}
    if(!n.moving){avoidUntil=0;avoidHeading=undefined;}
    if(n.moving&&step>1e-6){
     const advance=(heading,padding=0)=>{const candidate={x:q.x+Math.cos(heading)*step,y:q.y+Math.sin(heading)*step};if(!free(candidate,n.id,padding)||!clearMove(q,candidate))return false;q=candidate;return true;};
     if(waitingFor){advance(angle,.1);avoidUntil=0;avoidHeading=undefined;}
     else{
      // A chosen bypass keeps one world heading briefly instead of toggling every frame.
      let advanced=false;if(now<avoidUntil&&Number.isFinite(avoidHeading)&&d>gap*.35)advanced=advance(avoidHeading);
      if(!advanced&&advance(angle)){advanced=true;avoidUntil=0;avoidHeading=undefined;}
      if(!advanced)for(const turn of[avoidSign*Math.PI/4,avoidSign*Math.PI/2,-avoidSign*Math.PI/4,-avoidSign*Math.PI/2])if(advance(angle+turn)){avoidSign=Math.sign(turn);avoidHeading=angle+turn;avoidUntil=now+450;break;}
     }
    }

    // Resolve invalid starting reservations only into verified free floor.
    if(!free(q,n.id)){const candidate=spawn({...n,x:q.x,y:q.y});if(free(candidate,n.id))q=candidate;}
    const moved=Math.hypot(q.x-previous.x,q.y-previous.y),sourceSame=n.x===previous.sourceX&&n.y===previous.sourceY,sourceAt=sourceSame?previous.sourceAt:now,hold=!waitingFor&&!!n.moving&&sourceSame&&now-sourceAt<40&&previous.moving,moving=jump?!!n.moving:moved>1e-5||!!hold;
    let look=n.moving&&previous.facing?previous.facing:n.facing;
    if(moved>1e-5&&!jump){const x=q.x-previous.x,y=q.y-previous.y,horizontal=x<0?'left':'right',vertical=y<0?'up':'down';look=Math.abs(x)>Math.abs(y)*1.3?horizontal:Math.abs(y)>Math.abs(x)*1.3?vertical:[horizontal,vertical].includes(previous.facing)?previous.facing:Math.abs(x)>=Math.abs(y)?horizontal:vertical;}

    const t={...q,travel:(previous.travel||0)+moved,sourceX:n.x,sourceY:n.y,sourceAt,moving,facing:look,avoidSign,avoidUntil,avoidHeading,waitingFor};tracks.set(n.id,t);occupied.set(n.id,t);result.set(n.id,{...n,...q,moving,facing:look,gaitDistance:t.travel});
   }
   while(tracks.size>128)tracks.delete(tracks.keys().next().value);last=now;cachedRows=rows;cached=rows.map(n=>result.get(n.id)||n);return cached;
  }return{sample,reset,size:()=>tracks.size};
 }return{create};
});
