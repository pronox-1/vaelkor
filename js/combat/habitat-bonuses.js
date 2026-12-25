/* Location and daylight affect damage only. A battle owns one small, persistent snapshot. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else{root.VaelkorHabitat205=api;api.install(root);}})(globalThis,function(){
 'use strict';
 const labels=Object.freeze({start:'Startstadt',neutral:'Innenraum',forest:'Grünwald',jungle:'Dschungel',desert:'Wüste',volcano:'Vulkan',snow:'Schnee',swamp:'Sumpf',mushroom:'Pilzwald',cave:'Höhle',waterside:'Gewässerrand',machine:'Verlassene Maschinenstadt',crystal:'Kristallklippen',mist:'Nebelwald'});
 const table=Object.freeze(Object.fromEntries(Object.entries({
  machine:{Stahl:10,Blitz:5,Geist:5,Natur:-5,Wasser:-5},
  crystal:{Psycho:10,Stein:5,Luft:5,Feuer:-5,Stahl:-5},
  mist:{Geist:10,Luft:5,Natur:5,Blitz:-5,Feuer:-5},
  start:{},neutral:{},forest:{Natur:10,Stein:5,Luft:5,Stahl:-5},
  jungle:{Natur:10,Gift:5,Luft:5,Eis:-5,Stein:-5},
  desert:{Stein:10,Feuer:5,Stahl:5,Wasser:-5,Natur:-5,Gift:-5,Blitz:-5,Eis:-10},
  volcano:{Feuer:10,Drache:5,Natur:-5,Geist:-5,Wasser:-10,Gift:-10},
  snow:{Eis:10,Wasser:5,Natur:-5,Stein:-5,Drache:-5},
  swamp:{Gift:10,Wasser:5,Geist:5,Blitz:5,Feuer:-5,Stein:-5,Stahl:-5},
  mushroom:{Psycho:10,Geist:5,Gift:5,Drache:-5},
  cave:{Stein:10,Stahl:5,Drache:5,Natur:-5,Psycho:-5,Geist:-5,Luft:-10},
  waterside:{Wasser:10,Natur:5,Blitz:5,Eis:5,Stein:-5,Feuer:-10}
 }).map(([k,v])=>[k,Object.freeze(v)])));
 const element=e=>['Erde','Fels','Sand','Erde/Sand','Stein/Fels'].includes(e)?'Stein':e==='Normal'?'Neutral':e;
 function snapshot(location={},daylight=true,disabled=false){const key=Object.hasOwn(table,location.key)?location.key:'neutral';return{version:205,key,label:labels[key],daylight:key!=='cave'&&daylight!==false,disabled:!!disabled,...(key==='cave'?{visualDaylight246:daylight!==false}:{})};}
 function details(environment,type){const e=environment?.version===205?environment:null,t=element(type);if(!e||e.disabled||t==='Neutral')return{location:0,time:0,total:0,multiplier:1};const location=table[e.key]?.[t]||0,time=e.key==='cave'?0:t==='Licht'&&e.daylight?5:t==='Dunkel'&&!e.daylight?10:0,total=location+time;return{location,time,total,multiplier:1+total/100};}
 const percent=n=>(n>0?'+':n<0?'−':'±')+Math.abs(n)+' %';
 const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function markup(b,hero,enemy){const e=b?.environment205;if(!e)return '';const badge=(u,side)=>{const n=details(e,u?.element),text=(u?.element||'Neutral')+' '+percent(n.total),title='Standort '+percent(n.location)+' · Tageszeit '+percent(n.time)+' · Nur verursachter Schaden';return '<span class="vkHabitatBonus205 '+(n.total>0?'positive':n.total<0?'negative':'neutral')+'" data-side="'+side+'" title="'+safe(title)+'">'+safe(text)+'</span>';};return '<div class="vkHabitat205" aria-label="Standort- und Tageszeitboni"><div class="vkHabitatPlace205">'+safe(e.label)+' · '+(e.disabled?'Training ohne Boni':e.key==='cave'?'Unterirdisch':e.daylight?'Tag':'Nacht')+'</div><div class="vkHabitatSides205">'+badge(hero,'hero')+badge(enemy,'enemy')+'</div></div>';}
 function help(){return '<section class="panel vkHabitatHelp205"><h3>Standort und Tageszeit</h3><p>Standortboni gelten für das Element der kämpfenden Kreatur auf beiden Seiten. Sie verändern nur verursachten Schaden, auch bei Synchro und Nachwirkungen. LP, Heilung, Schild, Energie und Geschwindigkeit bleiben unverändert. Neutrale Kreaturen erhalten keine Orts- oder Tageszeitboni und keine entsprechenden Nachteile. Nicht aufgeführte Elemente erhalten keinen Ortsbonus.</p><div class="vkHabitatTable205"><table><thead><tr><th>Bereich</th><th>Vorteile</th><th>Nachteile</th></tr></thead><tbody>'+Object.keys(table).filter(k=>k!=='neutral').map(k=>'<tr><th>'+labels[k]+'</th>'+[true,false].map(positive=>'<td>'+Object.entries(table[k]).filter(([,v])=>positive?v>0:v<0).map(([t,v])=>safe(t)+' '+percent(v)).join(' · ')+(Object.values(table[k]).some(v=>positive?v>0:v<0)?'':'—')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p>Licht: tagsüber +5 %. Dunkel: nachts +10 %. Ein Tag dauert 12 Minuten, eine Nacht 6 Minuten. Licht erscheint nachts nicht wild; Dunkel tagsüber sehr selten. Gewässerrand ersetzt den Biomwert; Höhlen verwenden ihre eigenen Werte: keine Tageszeitboni und keine wilden Lichtkreaturen, unabhängig von der Uhrzeit draußen. Kampfbereich und Tageszeit werden beim Kampfbeginn festgehalten.</p></section>';}
 function capture(ctx={}){let location;try{location=document.getElementById('vkIntegratedWorld')?.contentWindow?.VaelkorAdventure102?.habitat?.();}catch(_){}if(!location){const id=globalThis.VaelkorWildlands?.currentId,region=typeof vkRegionForZone==='function'?vkRegionForZone(data.zone).key:'neutral';location={key:Number(data.zone)===1&&(!id||id==='main:1'||id==='property:gruenwald')?'start':region};}const time=globalThis.VaelkorClock?.state?.()||globalThis.VaelkorDayCycle?.state?.(data.worldClock127?.elapsedMs??120000);const result=snapshot(location,time?.daylight!==false,ctx.training||ctx.tutorial);if(ctx.arena140)result.arena253=true;return result;}
 function ensure(b,ctx){if(!b)return null;if(b.environment205?.version!==205)b.environment205=capture(ctx);if(ctx?.arena140)b.environment205.arena253=true;return b.environment205;}
 function install(root){root.document.getElementById('help')?.insertAdjacentHTML('beforeend',help());}
 return Object.freeze({version:205,labels,table,snapshot,details,percent,markup,help,capture,ensure,install});
});
