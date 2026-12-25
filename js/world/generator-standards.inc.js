// BEGIN VAELKOR GENERATOR STANDARDS v248
const vkPropStandards248=window.parent.VaelkorGeneratorStandards248;
function vkPropDimensions248(id,view='indoor'){const a=VK_INTERIOR_LIBRARY91.assets[id];return vkPropStandards248?.dimensions(id,a?.size,view);}
const vkRoomNormalization251=new WeakMap();
function vkNormalizeRoomProps248(plan){if(!plan?.items)return plan;const cached=vkRoomNormalization251.get(plan);if(plan.sizes248&&cached?.items===plan.items&&cached.count===plan.items.length)return plan;let changed=false;for(const o of plan.items){if(!o.generator133||o.sizes248)continue;const d=vkPropDimensions248(o.id);if(!d)continue;const bottom=o.y+o.h,center=o.x+o.w/2;o.w=d.w;o.h=d.h;o.x=center-o.w/2;o.y=bottom-o.h;o.sizes248=true;changed=true;}if(changed)plan.blockers=plan.items.filter(o=>o.solid).map(o=>({x:o.x+.12,y:o.y+o.h*.6,w:Math.max(.25,o.w-.24),h:o.h*.4}));plan.sizes248=true;vkRoomNormalization251.set(plan,{items:plan.items,count:plan.items.length});return plan;}
function vkTentLayout248(plan,roomSeed){const group=plan.generatorSet,items=plan.items.filter(o=>o.roomFloor||/\.(wall|wall-strip|canopy|banner|rope)$/.test(o.id)),theme=(roomSeed>>>0)%6,mirror=((roomSeed>>>8)&1)===1,assets=VK_INTERIOR_LIBRARY91.assets;
 const put=(name,x,y,w=2,h=null,solid=true)=>{const id=group+'.'+name,a=assets[id];if(!a)return null;const d=vkPropDimensions248(id),o={id,x,y,w:d?.w||w,h:d?.h||h||w*a.size[1]/a.size[0],solid};if(mirror)o.x=30-o.x-o.w;items.push(o);return o;};
 const bed=put('bed',4,11),chest=put('chest',13.9,10.5),table=put(theme===2?'reading-table':theme===1?'table-cloth':'table',20,23);
 if(theme===3)put('bed',22.4,11);else put(theme===2?'bookshelf2':'cupboard',21.7,10);
 put('nightstand',7.4,12,1.6);put('stool',19.1,25.9);put('stool',24.3,26.1);
 put('rug',10.8,16.9,8.4,6.1,false);if(theme%3===0)put('rug-runner',4.2,20,2.4,5,false);if(theme%3===1)put('rug-small',20.5,17.4,3.4,2.6,false);
 if(theme===4){for(const[x,y]of[[4,23],[6.3,23],[4,26],[6.3,26]])put('barrel',x,y);put('sack',8.4,25);}
 else if(theme===2){put('bookshelf',4.1,23);put('shelf',7.6,23);}
 else{put('barrel',4.2,24);put(theme===5?'bedroll':'sack',7,24);put('plant-small',24.1,18.3,1.5,null,false);}
 for(const name of[theme===2?'book':'map','mug','lantern']){const d=vkPropDimensions248(group+'.'+name);if(!table||!d)continue;const index=name==='mug'?1:name==='lantern'?2:0;const o=put(name,0,0,1,null,false);o.x=table.x+table.w*(.14+index*.32)-o.w*.2;o.y=table.y+.15;o.mountedOn=table.id;}
 const blockers=items.filter(o=>o.solid).map(o=>({x:o.x+.12,y:o.y+o.h*.6,w:Math.max(.25,o.w-.24),h:o.h*.4}));return{...plan,items,blockers,chest,bed:{x:bed.x+(bed.x<15?bed.w+1:-1),y:bed.y+bed.h-.6},layout248:theme,mirror248:mirror,layoutName248:vkPropStandards248.themes[theme],sizes248:true};
}
const vkGenerateRoomBefore248=vkGenerateNewRoom;vkGenerateNewRoom=function(kind,roomSeed){const plan=vkGenerateRoomBefore248(kind,roomSeed);return vkPropStandards248&&['tent','ruined'].includes(plan.generatorSet)?vkTentLayout248(plan,roomSeed):plan;};
const vkInteriorBefore248=vkGenerateInterior91;vkGenerateInterior91=function(...args){return vkNormalizeRoomProps248(vkInteriorBefore248(...args));};
const vkPlanBefore248=vkInteriorPlan91;vkInteriorPlan91=function(){const plan=vkNormalizeRoomProps248(vkPlanBefore248());if(vkRoomPlans91.size>32)for(const[key,value]of vkRoomPlans91){if(vkRoomPlans91.size<=32)break;if(value!==plan)vkRoomPlans91.delete(key);}return plan;};
const vkOutsideWidthBefore248=vkExteriorWidth200;vkExteriorWidth200=function(o){if(o.generator133){const d=vkPropDimensions248(o.asset,'outdoor');if(d)return d.kind==='berries'?Math.max(1.8,d.w)*1.15:d.w;}return vkOutsideWidthBefore248(o);};
const vkDecorBefore248=vkGeneratorDecor133;vkGeneratorDecor133=function(plan){vkDecorBefore248(plan);for(const o of objects)if(o.generator133){const d=vkPropDimensions248(o.asset,'outdoor');if(d){o.w=d.w;o.transitionFootprint={rx:Math.min(.7,d.w*.32),ry:.18,cy:o.y-.1};o.sizes248=true;}}vkSpotIndex145=null;vkWildReachCache=null;};
const vkNormalizeBefore248=vkNormalize136;vkNormalize136=function(){let changed=false;for(const o of objects)if(o.generator133&&!o.sizes248){const d=vkPropDimensions248(o.asset,'outdoor');if(d){o.w=d.w;o.transitionFootprint={rx:Math.min(.7,d.w*.32),ry:.18,cy:o.y-.1};o.sizes248=true;changed=true;}}if(changed){vkSpotIndex145=null;vkWildReachCache=null;}vkNormalizeBefore248();if(changed)try{vkWildEngine.validate(vkWildSpec);}catch(error){objects=objects.filter(o=>!o.generator133||o.playerPlaced||o.chest102||o.poi||o.wildHouse102||o.moonshine134||o.transitionPort);vkSpotIndex145=null;vkWildReachCache=null;}};
if(window.VaelkorInteriors91)window.VaelkorInteriors91.generate=vkGenerateInterior91;
// END VAELKOR GENERATOR STANDARDS v248
