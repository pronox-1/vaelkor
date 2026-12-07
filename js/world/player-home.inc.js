// BEGIN VAELKOR PLAYER HOME v234
function vkPlayerHouse234(){return level===1&&vkWildCurrentId==='main:1'&&interior?.kind==='house'&&interior.name==='Wohnhaus Ost';}
const vkBedBefore234=vkNearBed91;
vkNearBed91=function(){return vkPlayerHouse234()&&vkBedBefore234();};
function vkHomeRectNear234(rect){const scale=28/1199,x=(p.x-1)/scale,y=(p.y-2)/scale,dx=Math.max(rect[0]-x,0,x-rect[0]-rect[2]),dy=Math.max(rect[1]-y,0,y-rect[1]-rect[3]);return Math.hypot(dx,dy)*scale<1.3;}
function vkHomeAction234(){if(!vkPlayerHouse234()||vkTransitionBusy100())return null;if(vkNearBed91())return'bed';if(vkHomeRectNear234([890,815,100,95]))return'chest';if(vkHomeRectNear234([155,150,340,330]))return'kitchen';return null;}
const vkHomeInteract234=document.querySelector('#interact').onclick;
document.querySelector('#interact').onclick=()=>{if(vkTransitionBusy100()||battleActive)return;const action=vkHomeAction234();if(action){releaseInput();battleActive=true;wardrobeLatch88=action==='bed';window.parent.postMessage(action==='bed'?{vkWorld:'wardrobe'}:{vkWorld:'home234',action},'*');return;}return vkHomeInteract234();};
const vkHomeEnter234=enterBuilding;
enterBuilding=function(b){const out=vkHomeEnter234(b);if(vkPlayerHouse234())status.textContent='Spielerhaus · Bett: Aussehen · Truhe: Items lagern · Küche: Tränke brauen';return out;};
const vkHomeDraw234=draw;
draw=function(){const out=vkHomeDraw234();if(vkPlayerHouse234()){pos.textContent='Spielerhaus · Innenraum';ctx.save();ctx.fillStyle='#13121a';ctx.fillRect(0,0,W*T,26);ctx.textAlign='center';ctx.fillStyle='#ffe4b0';ctx.font='bold 12px system-ui';ctx.fillText('Spielerhaus',15*T,18);ctx.font='bold 9px system-ui';ctx.lineWidth=3;ctx.strokeStyle='#102333';ctx.fillStyle='#ffe5ac';for(const[text,x,y]of[['Küche',370,390],['Lagertruhe',940,808]]){const X=(1+x*28/1199)*T,Y=(2+y*28/1199)*T;ctx.strokeText(text,X,Y);ctx.fillText(text,X,Y);}ctx.restore();}else if(!interior&&level===1&&vkWildCurrentId==='main:1'){const b=townBuildings.find(b=>b.name==='Wohnhaus Ost');if(b){ctx.save();ctx.textAlign='center';ctx.font='bold 9px system-ui';ctx.lineWidth=3;ctx.strokeStyle='#102333';ctx.fillStyle='#ffe5ac';ctx.strokeText('Spielerhaus',(b.x+b.w/2)*T,(b.y+b.h-1)*T);ctx.fillText('Spielerhaus',(b.x+b.w/2)*T,(b.y+b.h-1)*T);ctx.restore();}}return out;};
addEventListener('message',event=>{if(event.source!==window.parent||event.data?.vkCommand!=='homeClose234')return;releaseInput();wardrobeLatch88=false;battleActive=false;requestWorldDraw96();});
window.VaelkorPlayerHome234={context:()=>({home:vkPlayerHouse234(),action:vkHomeAction234(),mapId:vkWildCurrentId,level}),points:()=>({bed:vkInteriorPlan91()?.bed,chest:{x:1+850*28/1199,y:2+850*28/1199},kitchen:{x:1+370*28/1199,y:2+425*28/1199}})};
// END VAELKOR PLAYER HOME v234
