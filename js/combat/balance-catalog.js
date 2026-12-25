/* Register extensions before existing deck/save migration; use the shared registry. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.VaelkorBalanceCatalog=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const tiers=['common','uncommon','rare','epic','legendary'];
 const preferences={Feuer:['dot','rally'],Wasser:['renew','ward'],Natur:['mend','root'],Blitz:['stun','weave'],Erde:['root','ward'],Eis:['stun','ward'],Dunkel:['dot','drain'],Licht:['mend','cleanse'],Geist:['drain','weaken'],Stein:['root','ward'],Luft:['dodge','draw'],Gift:['dot','weaken'],Stahl:['ward','pierce'],Drache:['rally','strike'],Psycho:['stun','draw']};
 const labels={strike:'Angriff',dot:'Nachwirkung',rally:'Stärkung',renew:'Regeneration',ward:'Schutz',mend:'Heilung',root:'Festsetzen',stun:'Betäubung',weave:'Energie',drain:'Lebensentzug',cleanse:'Reinigung',weaken:'Schwächung',dodge:'Ausweichen',draw:'Nachziehen',pierce:'Durchdringung'};
 function register(DD,normalizer,ELEMENTS,synCatalog){if(DD.BYID['bal2-0-0-attack-1'])return{added:DD.CARDS.filter(c=>c.id.startsWith('bal2-')).length,addedSynchro:DD.CARDS.filter(c=>c.id.startsWith('syn-bal2-')).length};
 // Starter-friendly existing IDs retain their ownership; their free versions are low rarity.
 for(const c of DD.CARDS){if(c.kind!=='spell'||c.teamAttack)continue;if(/^spell-neutral-(?:[0-9]|1[01])$/.test(c.id)||/^spell-\d+-[01]$/.test(c.id))c.rarity=c.cost===1?'common':'uncommon';c.balanceVersion=2;}
 // A low-rarity starter thrust supplies a shield counter instead of another identical strike.
 const jab=DD.BYID['spell-neutral-2'];if(jab){jab.effect='pierce';jab.power=3;jab.desc='Ignoriert 80 % Schild; geringere Kartenbasis.';}
 const cards=[];
 for(const [i,element]of ELEMENTS.entries())for(const [t,rarity]of tiers.entries()){
  for(const cost of[1,2,3])cards.push({id:`bal2-${i}-${t}-attack-${cost}`,name:element+' · Angriff '+cost,kind:'spell',element,rarity,cost,power:5*cost-1,effect:'strike'});
  for(const[j,effect]of preferences[element].entries()){
   const cost=['root','weave','dodge'].includes(effect)?2:1+(i+j+t)%3,c={id:`bal2-${i}-${t}-${effect}`,name:element+' · '+(element==='Eis'&&effect==='stun'?'Einfrieren':labels[effect]),kind:'spell',element,rarity,cost,power:1,effect};
   if(effect!=='root'){normalizer.normalize(c);c.cost=cost;const normalized={...c,cost};normalizer.normalize(normalized);c.power=normalized.power;if(effect==='weave')c.power=1;if(effect==='dodge')c.power=1;}else{c.power=1;c.desc='Festsetzen: 1 eigene Runde keine Angriffe; Heilung und Schutz bleiben möglich. Danach eine Runde Kettenschutz.';}
   cards.push(c);
  }
 }
 for(const[i,element]of ELEMENTS.entries())if(!['Natur','Erde','Stein'].includes(element))for(const rarity of ['rare','epic'])cards.push({id:`bal2-${i}-${rarity}-binding`,name:element+' · Festsetzen',kind:'spell',element,rarity,cost:2,power:1,effect:'root',desc:'Festsetzen mit verringerter Chance; Schutz und Heilung bleiben möglich.'});
 for(const element of ['Blitz','Dunkel','Psycho'])for(const rarity of ['uncommon','rare','epic','legendary'])cards.push({id:'energy136-'+element+'-'+rarity,name:element+' · Energieentzug',kind:'spell',element,rarity,cost:2,power:1,effect:'energy_down',balanceVersion:81,desc:'Senkt gegnerische Energie für diesen Kampf um 1; mindestens 1 Energie bleibt.'});
 DD.register(cards);
 // Universal neutral tactics use the same normalized budgets and existing effect engine.
 const neutral230=[{"id":"neutral230-pressure","name":"Druckpunkt","kind":"spell","element":null,"rarity":"common","cost":1,"power":1,"effect":"weaken","order":"thorn"},{"id":"neutral230-sidestep","name":"Seitenschritt","kind":"spell","element":null,"rarity":"common","cost":2,"power":1,"effect":"dodge","order":"thorn"},{"id":"neutral230-counter","name":"Konterhaltung","kind":"spell","element":null,"rarity":"uncommon","cost":2,"power":1,"effect":"reflect","order":"thorn"},{"id":"neutral230-headbutt","name":"Kopfnuss","kind":"spell","element":null,"rarity":"uncommon","cost":2,"power":1,"effect":"stun","order":"thorn"},{"id":"neutral230-resolve","name":"Zäher Wille","kind":"spell","element":null,"rarity":"uncommon","cost":2,"power":1,"effect":"drain","order":"thorn"},{"id":"neutral230-attrition","name":"Zermürbung","kind":"spell","element":null,"rarity":"rare","cost":2,"power":1,"effect":"weaken","order":"thorn"},{"id":"neutral230-nimble","name":"Flinke Füße","kind":"spell","element":null,"rarity":"rare","cost":3,"power":1,"effect":"dodge","order":"thorn"},{"id":"neutral230-plan","name":"Vorausplanen","kind":"spell","element":null,"rarity":"rare","cost":1,"power":1,"effect":"draw","order":"thorn"},{"id":"neutral230-mirror","name":"Spiegelpanzer","kind":"spell","element":null,"rarity":"epic","cost":3,"power":1,"effect":"reflect","order":"thorn"},{"id":"neutral230-breath","name":"Zweiter Atem","kind":"spell","element":null,"rarity":"epic","cost":3,"power":1,"effect":"renew","order":"thorn"},{"id":"neutral230-feint","name":"Meisterfinte","kind":"spell","element":null,"rarity":"legendary","cost":3,"power":1,"effect":"stun","order":"thorn"},{"id":"neutral230-survive","name":"Überlebenswille","kind":"spell","element":null,"rarity":"legendary","cost":3,"power":1,"effect":"drain","order":"thorn"}];
 for(const c of neutral230)normalizer.normalize(c);DD.register(neutral230);
 const syn=[];const syneffect={dot:'dot',rally:'expose',renew:'renew',ward:'ward',mend:'mend',root:'root',stun:'shock',weave:'cleanse',drain:'drain',cleanse:'cleanse',weaken:'weaken',dodge:'dodge',draw:'expose',pierce:'pierce',strike:'pierce'};
 for(const[i,element]of ELEMENTS.entries())for(const[t,rarity]of tiers.entries()){
  const partner=({Feuer:'Erde',Gift:'Natur',Dunkel:'Geist',Natur:'Wasser',Licht:'Natur',Stein:'Natur',Erde:'Stein',Eis:'Wasser',Blitz:'Luft'})[element]||ELEMENTS[(i+1)%ELEMENTS.length],n=(i+t)%2?3:2,e=preferences[element][0];
  const requirements=[{types:[element],count:n-1},{types:[partner],count:1}],effect=e==='stun'&&element==='Eis'?'freeze':syneffect[e];
  syn.push({id:`syn-bal2-${i}-${t}`,name:element+' · Elementarbund',kind:'synergy',effect:'synergy',element,rarity,cost:n,power:1,requirements,synergyEffects:[effect],desc:'Elementarsynchro · '+n+' Opfer · '+n+' Energie.'});
 }
 DD.register(syn);synCatalog.push(...syn);
 // Existing plant/rock combinations gain the same root identity. Existing saves keep IDs.
 for(const c of synCatalog)if(['syn87-021','syn87-022','syn87-048'].includes(c.id))c.synergyEffects=['root'];
 for(const c of DD.CARDS)if(c.effect==='draw')c.desc='Zu Beginn deines nächsten Zuges '+c.power+' zusätzliche Karte(n) ziehen (max. 10 Handkarten).';
 // A small additional high-energy selection; existing cards and ownership IDs stay intact.
 const highNames={Feuer:['Inferno','Phönix'],Wasser:['Tiefsee','Ozean'],Natur:['Urwald','Weltenbaum'],Blitz:['Gewitter','Himmelsblitz'],Stein:['Gebirge','Titan'],Eis:['Polar','Ewigeis'],Dunkel:['Abgrund','Finsternis'],Licht:['Prisma','Firmament'],Geist:['Ahnen','Jenseits'],Luft:['Orkan','Himmelswind'],Gift:['Miasma','Toxin'],Stahl:['Mithril','Adamant'],Drache:['Urdrachen','Sternwyrm'],Psycho:['Astral','Kosmos'],Neutral:['Helden','Legenden']};
 const highEffects={Feuer:'dot',Wasser:'drain',Natur:'pierce',Blitz:'stun',Stein:'pierce',Eis:'stun',Dunkel:'drain',Licht:'drain',Geist:'drain',Luft:'pierce',Gift:'dot',Stahl:'pierce',Drache:'pierce',Psycho:'stun',Neutral:'pierce'}; const highCards=[],highSyn=[];
 for(const element of [null,...new Set(ELEMENTS.map(e=>e==='Erde'?'Stein':e).filter(e=>e!=='Neutral'))])for(const [i,rarity]of ['epic','legendary'].entries()){
  const key=element||'Neutral',cost=4+i,prefix=highNames[key][i],card={id:`high265-${key}-${rarity}`,name:prefix+'-Fanal',kind:'spell',element,rarity,cost,power:5*cost-1,effect:highEffects[key],highEnergy265:true};
  normalizer.normalize(card);highCards.push(card);
  if(element){const source=synCatalog.find(c=>c.id===`syn-bal2-${ELEMENTS.indexOf(element)}-${3+i}`);if(source)highSyn.push({...source,id:`syn-high265-${key}-${rarity}`,name:prefix+'-Bund',cost,requirements:source.requirements.map(r=>({...r,types:r.types.slice()})),synergyEffects:source.synergyEffects.slice(),highEnergy265:true,desc:'Elementarsynchro · '+source.requirements.reduce((n,r)=>n+r.count,0)+' Opfer · '+cost+' Energie.'});}
 }
 DD.register(highCards);DD.register(highSyn);synCatalog.push(...highSyn);
 globalThis.VaelkorEffectCatalog262?.register(DD,ELEMENTS);
 return{added:cards.length,addedSynchro:syn.length};}
 return{register,preferences,labels};});
