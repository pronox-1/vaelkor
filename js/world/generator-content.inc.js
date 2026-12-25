// BEGIN VAELKOR GENERATOR CONTENT v133
const vkGeneratorCatalog133=window.parent.VaelkorGeneratorCatalog133;
if(vkGeneratorCatalog133)for(const [id,a]of Object.entries(vkGeneratorCatalog133.assets)){
 VK_INTERIOR_LIBRARY91.assets[id]={...a,anchor:'bottom-center'};VK_INTERIOR_LIBRARY91.keys[id]=id;
 if(a.view==='outdoor')Object.defineProperty(vkNewAtlasImages,id,{configurable:true,get:()=>vkRoomImage91(id)});
}
const vkRoomBefore133=vkGenerateInterior91;
vkGenerateInterior91=function(kind,roomSeed){const plan=vkRoomBefore133(kind,roomSeed);if(!vkGeneratorCatalog133||!plan?.items||plan.generator133)return plan;
 const floorIds=new Set(['house.floor','shop.floor','armory.floor'].map(k=>VK_INTERIOR_LIBRARY91.keys[k]));
 const candidates=Object.values(vkGeneratorCatalog133.assets).filter(a=>a.view==='indoor'&&a.contexts.includes(kind)&&(!a.biome268||a.biome268===vkWorldBiome().key)),slots=[12,15,18,21,24,27].flatMap(y=>[3.4,6.3,9.3,20.5,23.8].map(x=>[x,y]));let count=0;
 for(let n=0;n<slots.length&&count<2;n++){if(!candidates.length)break;const themed=candidates.filter(a=>a.biome268===vkWorldBiome().key),pool=themed.length?themed:candidates,a=pool[((roomSeed>>>0)+n)%pool.length],[x,y]=slots[n],standard=window.parent.VaelkorGeneratorStandards248?.dimensions(a.id,a.size,'indoor'),w=standard?.w||2.1,h=standard?.h||w*a.size[1]/a.size[0];
  if(plan.items.some(o=>!o.roomFloor&&!floorIds.has(o.id)&&!/floor|rug|medallion|stairs|steps/.test(o.id)&&(o.solid||o.w<8)&&x<o.x+o.w+.25&&x+w+.25>o.x&&y<o.y+o.h+.25&&y+h+.25>o.y))continue;
  plan.items.push({id:a.id,x,y,w,h,solid:true,generator133:true});plan.blockers.push({x:x+.12,y:y+h*.6,w:w-.24,h:h*.4});count++;
 }plan.generator133=true;return plan;};
if(window.VaelkorInteriors91)Object.assign(window.VaelkorInteriors91,{generate:vkGenerateInterior91,assetCount:Object.keys(VK_INTERIOR_LIBRARY91.assets).length,generatorCatalog:vkGeneratorCatalog133});
function vkGeneratorDecor133(plan){if(typeof vkSpotIndex145!=='undefined')vkSpotIndex145=null;if(!vkGeneratorCatalog133||objects.some(o=>o.generator133))return;
 const biome=vkWorldBiome().key,property=plan.type==='property',context=townMode?'town':biome;
 const assets=Object.values(vkGeneratorCatalog133.assets).filter(a=>a.view==='outdoor'&&a.kind==='prop'&&a.id!=='gen133-town-stone-wall'&&a.id!=='gen133-town-palisade'&&(a.contexts.includes(context)||property&&(a.contexts.includes('property')||a.contexts.includes('forest'))));
 if(!assets.length)return;const choices=[];for(let y=4;y<H-3;y++)for(let x=2;x<W-2;x++)if(vkQualitySpot130(x+.5,y+.5,1.25))choices.push({x:x+.5,y:y+.5,score:hash(x,y,1339)});choices.sort((a,b)=>a.score-b.score);
 let n=0;for(const q of choices){if(n>=(property?3:townMode?5:3))break;if(!vkQualitySpot130(q.x,q.y,1.25)||objects.some(o=>o.wallRun130&&Math.abs(o.x-q.x)<o.w/2+1.2&&Math.abs(o.y-q.y)<1.5))continue;const a=assets[Math.floor(hash(n,seed,1337)*assets.length)],dimensions=window.parent.VaelkorGeneratorStandards248?.dimensions(a.id,a.size,'outdoor'),w=dimensions?.w||1.3,h=dimensions?.h||1.3,radius=Math.max(1.25,w*.5,h*.45);if(!vkQualitySpot130(q.x,q.y,radius))continue;let clear=true;for(let yy=Math.floor(q.y-Math.max(.5,h*.45));yy<=Math.floor(q.y+.3);yy++)for(let xx=Math.floor(q.x-w/2-.2);xx<=Math.floor(q.x+w/2+.2);xx++)if(cell(xx,yy)!==types.GRASS)clear=false;if(!clear)continue;
  objects.push({type:'vkDecor',asset:a.id,x:q.x,y:q.y,w,block:true,generator133:true,transitionFootprint:{rx:w*.32,ry:.18,cy:q.y-.1}});vkSpotIndex145=null;n++;
 }vkWildReachCache=null;
}
// Saved map geometry and loot remain owned by the registry; only scenery skins migrate.
function vkBiomeRefresh268(plan){
 const biome=vkWorldBiome(),pack=VK_EXPANSION_LIBRARY[biome.key];if(!pack)return;
 for(const o of objects){if(o.type!=='biomeDecor')continue;const old=o.asset||'';o.biome=biome.key;if(vkExpansionAsset(biome.key,old))continue;
 const keys=/tree|pine|oak|palm|acacia/.test(old)?biome.trees:/bush|berries|shrub/.test(old)?biome.bushes:/rock|crystal|spire/.test(old)?['rock']: /grass|fern|flower|mushroom/.test(old)?biome.flowers:/tent|hut/.test(old)?['house','hut','tent']:['monument','rune_stone','sign'];
 o.asset=vkBiomePick(keys,Math.floor(hash(o.x,o.y,268)*1000))||old;
 }
 if(!window.parent.VaelkorBiomes268?.packs[biome.key])return;
 if(townMode&&townBuildings.length){for(const b of townBuildings){if(!['house','shop','forge','church','natureTemple'].includes(b.kind))continue;const q=vkDoorPoint101(b),width=b.kind==='house'?5.2:5.8,kind=['church','natureTemple'].includes(b.kind)?'church':b.kind,id=plan.id+':converted268:'+b.kind+':'+q.x;
 const o={type:'vkDecor',asset:'biome268-'+biome.key+'-'+kind,x:q.x,y:q.y-.1,w:width,block:true,wildHouse102:true,settlement149:id};objects.push(o);wildBuildings102.push({...b,wild102:true,object102:o,settlement149:id,x:q.x-width/2,y:q.y-5,w:width,h:5,doorPoint102:{...q},returnPoint102:{x:q.x,y:q.y+1},lootId102:id});}townBuildings=townBuildings.filter(b=>!['house','shop','forge','church','natureTemple'].includes(b.kind));}

 for(const b of wildBuildings102){const o=b.object102;if(!o||b.cave208||b.stable150||b.nursery134||b.propertyArena126||!['house','tent','shop','forge','church','natureTemple'].includes(b.kind))continue;
 const kind=b.kind==='shop'?'shop':b.kind==='forge'?'forge':['church','natureTemple'].includes(b.kind)?'church':'house';o.type='vkDecor';o.asset='biome268-'+biome.key+'-'+kind;o.biome=biome.key;
 }
}
// END VAELKOR GENERATOR CONTENT v133
