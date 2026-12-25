/* The existing team array is the only persistent order. Reordering is not a combat switch. */
(function(root){'use strict';
const doc=root.document,en=()=>root.VaelkorLanguage?.get?.()==='en';
function allowed(where='menu'){const b=fusionBattle;if(where!=='battle')return !battle&&!b;if(!b||b.winner||fusionContext?.training||fusionContext?.tutorial)return false;return !root.VaelkorRoundCombat186?.busy(b)&&(!b.lan235||root.VaelkorMultiplayer235?.canReorder272?.()===true);}
function controls(uid,index,total,where='menu'){const enabled=allowed(where),label=en()?'Team order':'Teamreihenfolge',up=en()?'Move earlier':'Weiter nach vorn',down=en()?'Move later':'Weiter nach hinten',esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));return '<div class="vkTeamOrder191" role="group" aria-label="'+label+'" title="'+(en()?'Order for automatic replacements; the active creature still starts.':'Reihenfolge für automatisches Nachrücken; das aktive Monster beginnt.')+'"><span>'+String(index+1)+' / '+total+'</span><button type="button" data-team-order191="-1" data-team-uid191="'+esc(uid)+'" data-team-where191="'+where+'" aria-label="'+up+'" title="'+up+'" '+(!enabled||index===0?'disabled':'')+'>↑</button><button type="button" data-team-order191="1" data-team-uid191="'+esc(uid)+'" data-team-where191="'+where+'" aria-label="'+down+'" title="'+down+'" '+(!enabled||index===total-1?'disabled':'')+'>↓</button></div>';}
function reorderUnits272(b,side,index,target){const a=b?.[side],team=a?.team;if(!team||!Number.isInteger(index)||!Number.isInteger(target)||index<0||target<0||index>=team.length||target>=team.length||index===target)return false;const activeUid=team[a.active]?.uid,switches=(b.turn186?.[side+'Queue']||[]).filter(q=>q.kind==='switch').map(q=>({q,uid:team[q.target]?.uid}));[team[index],team[target]]=[team[target],team[index]];a.active=team.findIndex(m=>m.uid===activeUid);for(const row of switches)if(row.uid!==undefined)row.q.target=team.findIndex(m=>m.uid===row.uid);return true;}
function move(uid,delta,where='menu'){if(!allowed(where)||![1,-1].includes(delta))return false;const b=where==='battle'?fusionBattle:null,team=b?b.hero.team:data.team,index=team.findIndex(m=>String(m.uid)===String(uid)),target=index+delta;if(index<0||target<0||target>=team.length)return false;
 if(b?.lan235)return root.VaelkorMultiplayer235?.reorder272?.(uid,delta)===true;
 const permanent=data.team.findIndex(m=>String(m.uid)===String(uid)),adjacent=data.team.findIndex(m=>String(m.uid)===String(team[target].uid));if(permanent<0||adjacent<0)return false;
 if(b&&!reorderUnits272(b,'hero',index,target))return false;
 [data.team[permanent],data.team[adjacent]]=[data.team[adjacent],data.team[permanent]];save();if(b)renderFusionBattle();return true;
}
doc.addEventListener('click',event=>{const button=event.target.closest?.('[data-team-order191]');if(!button)return;event.preventDefault();event.stopImmediatePropagation();if(button.disabled)return;move(button.dataset.teamUid191,Number(button.dataset.teamOrder191),button.dataset.teamWhere191);},true);
root.VaelkorTeamOrder191=Object.freeze({allowed,controls,move,reorderUnits272});
// The initial render ran before this late module was installed.
if(typeof render==='function')render();
})(globalThis);
