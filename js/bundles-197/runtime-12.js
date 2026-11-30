;
/* js/combat/team-order.js */
/* The existing team array is the only persistent order. Reordering is not a combat switch. */
(function(root){'use strict';
const doc=root.document,en=()=>root.VaelkorLanguage?.get?.()==='en';
function allowed(where='menu'){const b=fusionBattle;if(where!=='battle')return !battle&&!b;if(!b||b.winner||fusionContext?.training||fusionContext?.tutorial)return false;return !root.VaelkorRoundCombat186?.busy(b);}
function controls(uid,index,total,where='menu'){const enabled=allowed(where),label=en()?'Team order':'Teamreihenfolge',up=en()?'Move earlier':'Weiter nach vorn',down=en()?'Move later':'Weiter nach hinten',esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));return '<div class="vkTeamOrder191" role="group" aria-label="'+label+'" title="'+(en()?'Order for automatic replacements; the active creature still starts.':'Reihenfolge für automatisches Nachrücken; das aktive Monster beginnt.')+'"><span>'+String(index+1)+' / '+total+'</span><button type="button" data-team-order191="-1" data-team-uid191="'+esc(uid)+'" data-team-where191="'+where+'" aria-label="'+up+'" title="'+up+'" '+(!enabled||index===0?'disabled':'')+'>↑</button><button type="button" data-team-order191="1" data-team-uid191="'+esc(uid)+'" data-team-where191="'+where+'" aria-label="'+down+'" title="'+down+'" '+(!enabled||index===total-1?'disabled':'')+'>↓</button></div>';}
function move(uid,delta,where='menu'){if(!allowed(where)||![1,-1].includes(delta))return false;const b=where==='battle'?fusionBattle:null,team=b?b.hero.team:data.team,index=team.findIndex(m=>String(m.uid)===String(uid)),target=index+delta;if(index<0||target<0||target>=team.length)return false;
 const permanent=data.team.findIndex(m=>String(m.uid)===String(uid)),adjacent=data.team.findIndex(m=>String(m.uid)===String(team[target].uid));if(permanent<0||adjacent<0)return false;
 if(b){const activeUid=b.hero.team[b.hero.active]?.uid;[team[index],team[target]]=[team[target],team[index]];b.hero.active=team.findIndex(m=>m.uid===activeUid);}
 [data.team[permanent],data.team[adjacent]]=[data.team[adjacent],data.team[permanent]];save();if(b)renderFusionBattle();return true;
}
doc.addEventListener('click',event=>{const button=event.target.closest?.('[data-team-order191]');if(!button)return;event.preventDefault();event.stopImmediatePropagation();if(button.disabled)return;move(button.dataset.teamUid191,Number(button.dataset.teamOrder191),button.dataset.teamWhere191);},true);
root.VaelkorTeamOrder191=Object.freeze({allowed,controls,move});
// The initial render ran before this late module was installed.
if(typeof render==='function')render();
})(globalThis);

;
;
/* js/interface/card-prewarm.js */
/* Warm only the equipped decks and visible hand, sharing URLs across card layers. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.VaelkorCardWarm191=api.install(root);})(globalThis,function(){
function urls(cards,assets,icons={}){const paths=new Set(),add=url=>{if(typeof url==='string'&&!url.startsWith('data:'))paths.add(url);};add(assets.statusAtlas?.url);for(const c of cards.filter(Boolean)){add(c.kind==='synergy'?assets.synchroAtlas.url:assets.frame(c.rarity));add(assets.backgroundFor(c));add(icons[c.element]);for(const req of c.requirements||[])for(const type of req.types)add(icons[type]);for(const key of assets.effectKeys(c))add(assets.effectSource(key)?.url);}return [...paths];}
function install(root){if(!root.VaelkorImageLoader155)return null;const loader=root.VaelkorImageLoader155.create({Image:root.Image,setTimeout:root.setTimeout.bind(root),clearTimeout:root.clearTimeout.bind(root),now:()=>root.performance.now(),limit:2,optionalLimit:1,maxRows:24,maxQueue:24,decodedLimit:24*1024*1024,timeout:8000});let key='',timer=null,attempts=0;const deferred=new Map();
 function retry(){if(timer!==null||!deferred.size||attempts>=20||root.document.hidden)return;timer=root.setTimeout(()=>{timer=null;drain();},Math.min(1000,100+attempts*100));}
 function ready(){if(deferred.size){attempts=0;retry();}}
 function drain(){if(root.document.hidden)return;attempts++;for(const[url,priority]of deferred){if(loader.get(url,{priority,onReady:ready}))deferred.delete(url);}retry();}
 function warm(cards,priority='low'){for(const url of urls(cards,root.VaelkorCardAssets,VK_ATLAS_ICONS)){if(loader.get(url,{priority,onReady:ready}))deferred.delete(url);else deferred.set(url,priority==='high'||deferred.get(url)==='high'?'high':'low');}retry();}
 function deck(){if(root.document.hidden||root.navigator?.connection?.saveData||/^(slow-)?2g$/.test(root.navigator?.connection?.effectiveType||''))return;const ids=[...fusion.deck,...(fusion.synergyDeck||[])],next=ids.join('|')+'|'+data.team.map(m=>m.id).join('|');if(key===next){if(deferred.size)drain();return;}key=next;deferred.clear();attempts=0;warm(ids.map(id=>DD.BYID[id]).concat(fusionTeamAttackCards(data.team)));}
 const beforeRender=render;render=function(...args){const result=beforeRender.apply(this,args);deck();return result;};
 const beforeBattle=renderFusionBattle;renderFusionBattle=function(...args){if(fusionBattle)warm(fusionBattle.hand.map(id=>DD.BYID[id]),'high');return beforeBattle.apply(this,args);};
 const beforeBegin=beginFusionFight;beginFusionFight=function(...args){deck();return beforeBegin.apply(this,args);};
 root.document.addEventListener('visibilitychange',deck);deck();return Object.freeze({warm,deck,snapshot:()=>({...loader.snapshot(),deferred:deferred.size,retryAttempts:attempts})});
}
return Object.freeze({urls,install});
});

;