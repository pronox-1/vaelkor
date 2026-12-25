/* Warm only the equipped decks and visible hand, sharing URLs across card layers. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.VaelkorCardWarm191=api.install(root);})(globalThis,function(){
function urls(cards,assets,icons={}){const paths=new Set(),add=url=>{if(typeof url==='string'&&!url.startsWith('data:'))paths.add(url);};add(assets.statusAtlas?.url);for(const c of cards.filter(Boolean)){add(c.kind==='synergy'?assets.synchroAtlas.url:assets.frame(c.rarity));add(assets.backgroundFor(c));add(icons[c.element]);for(const req of c.requirements||[])for(const type of req.types)add(icons[type]);for(const key of assets.effectKeys(c))add(assets.effectSource(key)?.url);}return [...paths];}
function install(root){if(!root.VaelkorImageLoader155)return null;const loader=root.VaelkorImageLoader155.create({Image:root.Image,setTimeout:root.setTimeout.bind(root),clearTimeout:root.clearTimeout.bind(root),now:()=>root.performance.now(),limit:2,optionalLimit:1,maxRows:24,maxQueue:24,decodedLimit:24*1024*1024,timeout:8000});let key='',timer=null,attempts=0;const deferred=new Map();let handKey257='';
 function retry(){if(timer!==null||!deferred.size||attempts>=20||root.document.hidden)return;timer=root.setTimeout(()=>{timer=null;drain();},Math.min(1000,100+attempts*100));}
 function ready(){if(deferred.size){attempts=0;retry();}}
 function drain(){if(root.document.hidden)return;attempts++;for(const[url,priority]of deferred){if(loader.get(url,{priority,onReady:ready}))deferred.delete(url);}retry();}
 function warm(cards,priority='low'){const paths=urls(cards,root.VaelkorCardAssets,VK_ATLAS_ICONS),signature=paths.join('|');if(priority==='high'&&handKey257===signature&&typeof loader.status==='function'&&paths.every(u=>loader.status(u)==='ready'))return;if(priority==='high')handKey257=signature;for(const url of paths){if(loader.get(url,{priority,onReady:ready}))deferred.delete(url);else deferred.set(url,priority==='high'||deferred.get(url)==='high'?'high':'low');}retry();}
 function deck(){if(root.document.hidden||root.navigator?.connection?.saveData||/^(slow-)?2g$/.test(root.navigator?.connection?.effectiveType||''))return;const ids=[...fusion.deck,...(fusion.synergyDeck||[])],next=ids.join('|')+'|'+data.team.map(m=>m.id).join('|');if(key===next){if(deferred.size)drain();return;}key=next;deferred.clear();attempts=0;warm(ids.map(id=>DD.BYID[id]).concat(fusionTeamAttackCards(data.team)));}
 const beforeRender=render;render=function(...args){const result=beforeRender.apply(this,args);deck();return result;};
 const beforeBattle=renderFusionBattle;renderFusionBattle=function(...args){if(fusionBattle)warm(fusionBattle.hand.map(id=>DD.BYID[id]),'high');return beforeBattle.apply(this,args);};
 const beforeBegin=beginFusionFight;beginFusionFight=function(...args){deck();return beforeBegin.apply(this,args);};
 root.document.addEventListener('visibilitychange',deck);deck();return Object.freeze({warm,deck,snapshot:()=>({...loader.snapshot(),deferred:deferred.size,retryAttempts:attempts})});
}
return Object.freeze({urls,install});
});
