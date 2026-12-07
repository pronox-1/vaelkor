/* Run resets transform a copy. Collection identity and the verified old save remain intact. */
(function(r,f){const a=f();if(typeof module==='object'&&module.exports)module.exports=a;else r.VaelkorProgressRules217=a;})(globalThis,()=>{
 const clone=v=>JSON.parse(JSON.stringify(v)),num=(v,f=0)=>Number.isFinite(Number(v))?Number(v):f;
 const xpNeed=level=>{const n=Math.max(1,Math.floor(num(level,1)));return Math.ceil(20*n+n*Math.max(0,n-10)/2);};
 function highest(d){let result=1;const take=v=>{const n=Math.floor(num(v));if(Number.isSafeInteger(n)&&n>result)result=n;};take(d.zone);take(d.maxZone);for(const[k,v]of Object.entries(d.clearedZones||{}))if(v)take(k);for(const[id,record]of Object.entries(d.mapRegistry?.maps||{})){const m=/^main:([1-9][0-9]*)$/.exec(id);if(m&&record?.state?.scene)take(m[1]);}return result;}
 function mean(d,zone=highest(d)){const z=Math.max(1,Math.floor(num(zone,1))),offset=d.progress217?.version===1?Math.max(0,num(d.progress217.startLevel,1)-1):Math.max(0,num(d.prestige))*8;return Math.max(1,z-1)+offset;}
 function encounter(d,zone,kind='wild',roll=1){const base=mean(d,zone);if(kind==='legendary')return Math.max(1,base+5);if(kind==='trainer')return Math.max(1,base+2);return Math.max(1,base+(num(roll,1)===0?-1:num(roll,1)===4?1:0));}
 function gold(d,amount){return Math.max(0,Math.floor(Math.max(0,num(amount))*(1+Math.max(0,num(d.progress217?.goldBonusPct))/100)));}
 function preview(d,mode='normal',options={}){if(!['normal','legendary'].includes(mode))throw Error('Invalid prestige mode');const old=d.progress217||{},lastMean=mean(d),award=mode==='legendary'?Math.round(lastMean*50)/100:0,pct=options.stack==='highest'?Math.max(num(old.goldBonusPct),award):num(old.goldBonusPct)+award;return{mode,highest:highest(d),lastMean,startLevel:mode==='legendary'?1:lastMean,legendary:Math.max(0,Math.floor(num(old.legendary)))+(mode==='legendary'?1:0),bonusAward:award,goldBonusPct:Math.round(pct*100)/100,loseGold:mode==='legendary'&&!!options.loseGold,loseMounts:mode==='legendary'&&options.loseMounts!==false};}
 const transient=['shield','status','ward','speedBonus','rallyBonus','energyBonus','spBonus','hkBonus','renew','dot','dodge','stun','rooted','rootTurns','rootGuard','stunGuard','reflect','weakened','vulnerable','moonshineUntil134'];
 function reset(d,mode,options={}){const p=preview(d,mode,options),w=clone(d),seed=Number(options.seed);if(!Number.isInteger(seed)||seed<0||seed>0xffffffff||seed===(d.mapRegistry?.worldSeed??1042))throw Error('A fresh world seed is required');
  w.progress217={version:1,generation:Math.max(0,Math.floor(num(d.progress217?.generation)))+1,startLevel:p.startLevel,legendary:p.legendary,goldBonusPct:p.goldBonusPct,previousHighest:p.highest,previousMean:p.lastMean};w.prestige=Math.max(0,Math.floor(num(d.prestige)))+(mode==='normal'?1:0);w.zone=w.maxZone=1;w.trainerCleared=false;w.clearedZones={};w.legendCleared={};w.openedChests={};w.adventureChests102={};w.questsClaimed={};w.arena140=null;delete w.arenaRecovery145;
  for(const k of ['wildWins','trainerWins','legendWins','catches','bossWins','statusCures','breedCount','chests','steps','arenaWins140'])w[k]=0;
  w.mapRegistry={version:1,worldSeed:seed,maps:{}};w.wildlandsLegacyFrontier=0;w.vkMapId='main:1';w.vkWorldX=15.5;w.vkWorldY=26.5;w.vkWorldFromTop=false;w.x=12;w.y=26;w.fountainCities104={'1':true};w.fountainTravelVersion104=104;delete w.lastHeal188;
  w.npc134=w.npc134||{};w.npc134.quests={};w.npc134.harvested={};w.npc149={version:1,quests:{},duels:{},guests:[],duelWins:0,revision:0};
  if(mode==='legendary'){
   w.equipment245={rod:false};
   if(w.playerHome234)w.playerHome234={version:1,items:{}};
   const parents=(w.breedingJob?.parents||[]).map(x=>x.monster||x).filter(x=>x?.uid&&x.id);w.team=w.team||[];w.storage=w.storage||[];for(const m of parents)if(![...w.team,...w.storage].some(x=>String(x.uid)===String(m.uid)))(w.team.length<4?w.team:w.storage).push(m);w.breedingJob=null;w.lastBreed='';
   for(const m of [...w.team,...w.storage]){m.lv=1;m.xp=0;for(const k of transient)delete m[k];m.hp=1;if(typeof options.maxhp==='function')m.hp=Math.max(1,options.maxhp(m));}
   for(const k of ['spheres','megaSpheres','hyperSpheres','potions','premium','megaPotions','teamPotions','teleporters'])w[k]=0;w.stones={};w.expPotions={small:0,medium:0,large:0};w.npc134.items={berries:0,stones:0,moonshine:0,discounts:0};w.npc134.minerals210={};if(p.loseGold)w.coins=0;if(p.loseMounts)w.mounts150={version:153,owned:{},active:null,selected:null,riding:false};
  }
  if(w.mounts150&&(!p.loseMounts)){w.mounts150.active=null;w.mounts150.selected=null;w.mounts150.riding=false;for(const a of Object.values(w.mounts150.owned||{})){a.mode='vendor';a.location=null;}}
  return{world:w,preview:p};
 }
 return{version:1,xpNeed,highest,mean,encounter,gold,preview,reset};
});
