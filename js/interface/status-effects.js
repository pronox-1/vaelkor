/* Battle-only state visuals. Bounded CSS layers, no frame loop or image downloads. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else{root.VaelkorStatusFX239=api;api.install(root);}})(globalThis,function(){
'use strict';
const active=a=>a?.team?.[a.active],uid=u=>String(u?.m?.uid??u?.uid??''),count=n=>Number.isFinite(Number(n))?Math.max(0,Number(n)):0;
function state(u,a){if(!u||u.hp<=0)return{burn:false,poison:false,freeze:false,stun:false,shield:false};const dot=u.dot?.turns>0?(u.dot.visual239||'burn'):null,control=a?.stun>0?(a.visualControl239?.uid===uid(u)?a.visualControl239.kind:'stun'):null;return{burn:dot==='burn',poison:dot==='poison'||dot==='dot',freeze:control==='freeze',stun:!!control&&control!=='freeze',shield:count(a?.ward)>0};}
function snapshot(u,a){return{...state(u,a),uid:uid(u)};}
function before(b){return Object.fromEntries(['hero','enemy'].map(s=>[s,{stun:b[s]?.stun||0,units:(b[s]?.team||[]).map(u=>({uid:uid(u),dot:u.dot}))}]));}
function tag(b,c,was){if(!b||!c||!was)return;for(const s of ['hero','enemy']){const a=b[s],u=active(a);if(!u)continue;const prior=was[s],old=prior.units.find(x=>x.uid===uid(u));if(u.dot?.turns>0&&u.dot!==old?.dot){const effects=(c.synergyEffects||[]).filter(e=>e==='burn'||e==='dot'),effect=effects[effects.length-1];u.dot.visual239=effect==='burn'?'burn':effect==='dot'||c.element==='Gift'?'poison':c.element==='Feuer'?'burn':'dot';}if(a.stun>prior.stun)a.visualControl239={uid:uid(u),kind:c.element==='Eis'||c.synergyEffects?.includes('freeze')?'freeze':'stun'};}}
const pieces={
 burn:'<span class="vkFire239"><i></i><i></i><i></i><b></b><b></b><b></b></span>',
 poison:'<span class="vkPoison239"><i></i><i></i><i></i><i></i></span>',
 freeze:'<span class="vkIce239"><i></i><i></i><b></b><b></b></span>',
 stun:'<span class="vkStun239"><i></i><b></b><b></b><b></b></span>',
 shield:'<span class="vkSphere239"><i></i></span>'
};
function markup(e){return Object.keys(pieces).filter(k=>e[k]).map(k=>pieces[k]).join('');}
function install(root){if(!root.document||typeof renderFusionBattle!=='function')return null;const doc=root.document,flashes=new WeakMap();
 function current(){return typeof fusionBattle!=='undefined'?fusionBattle:null;}
 function fighter(side){return doc.querySelector(side==='hero'?'.vkDuelStage184 .vaelkorHero':'.vkDuelStage184 .vkDuelFighter184:not(.vaelkorHero)');}
 function decorate(b,onlyCurrent=false){if(!b)return;for(const side of ['hero','enemy']){const a=b[side],u=active(a),f=fighter(side),box=f?.querySelector('.v9EncounterArt'),wrap=box?.querySelector('.vk-art-wrap');if(!wrap||!u)continue;const owner=box.getAttribute?.('data-status-owner239');if(onlyCurrent&&owner&&owner!==uid(u))continue;box.setAttribute?.('data-status-owner239',uid(u));box.classList?.add('vkFxReady239');const e=state(u,a),html=markup(e);wrap.classList?.toggle('vkFxWrap239',!!html);let layer=wrap.querySelector?.('.vkStateFX239');if(!html){layer?.remove();continue;}if(!layer){layer=doc.createElement('span');layer.className='vkStateFX239';layer.setAttribute('aria-hidden','true');wrap.appendChild(layer);}const key=Object.keys(e).filter(k=>e[k]).join(' ');if(layer.getAttribute('data-effects239')!==key){layer.innerHTML=html;layer.setAttribute('data-effects239',key);}const flash=flashes.get(b)?.[side];layer.classList?.toggle('vkShieldGain239',!!(e.shield&&flash?.until>Date.now()&&flash.kind==='gain'));layer.classList?.toggle('vkShieldHit239',!!(e.shield&&flash?.until>Date.now()&&flash.kind==='hit'));
  const en=root.VaelkorLanguage?.get?.()==='en',dot=f.querySelector('.vkStatBurn');if(dot&&u.dot?.turns>0){dot.classList?.toggle('vkStatPoison239',e.poison);const kind=u.dot.visual239;dot.title=kind==='poison'?(en?'Poison':'Gift'):kind==='burn'?(en?'Burn':'Brand'):(en?'Damage over time':'Schaden über Zeit');dot.innerHTML=(e.poison?'☠':'🔥')+' <b>'+count(u.dot.damage)+'</b><small>'+count(u.dot.turns)+' '+(en?'turns':'Runden')+'</small>';}
  const badge=f.querySelector('[data-control239]');if(badge&&a.stun>0){badge.classList?.toggle('vkFrozenBadge239',e.freeze);badge.innerHTML=(e.freeze?'❄':'⚡')+' <b>'+(e.freeze?(en?'Frozen':'Eingefroren'):(en?'Stunned':'Betäubt'))+'</b>';}
 }}
 function update(b,old){if(!b)return;const now={};for(const side of ['hero','enemy']){const ward=count(b[side]?.ward),prior=count(old?.[side]?.ward);if(ward>prior)now[side]={until:Date.now()+460,kind:'gain'};else if(ward>0&&ward<prior)now[side]={until:Date.now()+280,kind:'hit'};}if(Object.keys(now).length)flashes.set(b,{...flashes.get(b),...now});decorate(b,true);}
 function heal(node){if(!node||doc.hidden||root.VaelkorCombatFX186?.reduced?.())return Promise.resolve();const glow=doc.createElement('span');glow.className='vkHealAura239';glow.setAttribute('aria-hidden','true');(node.querySelector?.('.vk-art-wrap')||node).appendChild(glow);return root.VaelkorCombatFX186.tween(glow,[{opacity:0,transform:'scale(.7)'},{opacity:.8,transform:'scale(1)',offset:.3},{opacity:0,transform:'scale(1.16)'}],510,true);}
 const apply=vkApplyCard;vkApplyCard=function(b,c,...args){const prior=before(b),result=apply.call(this,b,c,...args);if(result!==false)tag(b,c,prior);return result;};
 const cast=root.VaelkorSynchro?.cast;if(cast)root.VaelkorSynchro.cast=function(b,id,...args){const prior=before(b),result=cast.call(this,b,id,...args);if(result!==false)tag(b,typeof DD!=='undefined'?DD.BYID[id]:null,prior);return result;};
 const render=renderFusionBattle;renderFusionBattle=function(...args){const result=render.apply(this,args);decorate(current());return result;};
 doc.addEventListener('visibilitychange',()=>doc.getElementById('fusionOverlay')?.classList?.toggle('vkStatusPaused239',!!doc.hidden));
 Object.assign(root.VaelkorStatusFX239,{decorate,update,heal});return{decorate,update,heal};
}
return{version:239,state,snapshot,before,tag,markup,install};
});
