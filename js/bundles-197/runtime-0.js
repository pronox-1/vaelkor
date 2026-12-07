;
/* js/runtime/save-journal.js */
/* Versioned local snapshots; the previous verified save survives interrupted writes. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else{root.VaelkorSaveJournal147=api;root.VaelkorSave147=api.create({storage:{getItem:k=>root.localStorage.getItem(k),setItem:(k,v)=>root.localStorage.setItem(k,v),removeItem:k=>root.localStorage.removeItem(k)},onSaved:()=>root.document.getElementById('vkSaveStatus147')?.remove(),notify:message=>{root.console?.warn(message);const show=()=>{let e=root.document.getElementById('vkSaveStatus147');if(!e){e=root.document.createElement('div');e.id='vkSaveStatus147';e.setAttribute('role','alert');e.style.cssText='position:fixed;top:8px;left:5%;width:90%;z-index:100000;background:#482e24;color:#fff1cb;padding:12px;border:1px solid #d5ab66;border-radius:10px;box-sizing:border-box';root.document.body.appendChild(e);}e.textContent=message;};if(root.document.body)show();else root.document.addEventListener('DOMContentLoaded',show,{once:true});}});root.addEventListener('pagehide',()=>root.VaelkorSave147.flush());root.document.addEventListener('visibilitychange',()=>{if(root.document.hidden)root.VaelkorSave147.flush();});root.addEventListener('storage',e=>{if(e.key==='vaelkor-save-v2')root.VaelkorSave147.externalChange();});}})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const KEY='vaelkor-save-v2',BACKUP=KEY+'-checkpoint';
 function valid(v){return !!v&&v.version===2&&v.world&&typeof v.world==='object'&&!Array.isArray(v.world)&&v.fusion&&typeof v.fusion==='object'&&Array.isArray(v.fusion.deck);}
 function checksum(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(16);}
 function parse(raw){try{const v=JSON.parse(raw);if(!valid(v))return null;if(v.journal147){const {journal147,...payload}=v;if(journal147.version!==1||!Number.isSafeInteger(journal147.revision)||journal147.checksum!==checksum(JSON.stringify(payload)))return null;}return v;}catch(_){return null;}}
 function create({storage,notify=()=>{},onSaved=()=>{},schedule=setTimeout,cancel=clearTimeout}){let revision=0,lastRaw=null,lastPayload=null,pending=null,timer=null,blocked=false,status='idle',initialized=false,verifiedPrimary=false;
  const get=k=>{try{return storage.getItem(k);}catch(_){return null;}};
  function load(){initialized=true;const primary=get(KEY),backup=get(BACKUP),p=parse(primary),b=parse(backup),v=p||b;lastRaw=primary;verifiedPrimary=!!p;if(v){revision=v.journal147?.revision||0;lastRaw=primary;const {journal147,...payload}=v;lastPayload=JSON.stringify(payload);status=p?'loaded':'recovered';if(!p)notify('Spielstand aus dem letzten geprüften Sicherungspunkt wiederhergestellt.');}else if(primary||backup){blocked=true;status='invalid';notify('Vorhandener Spielstand ist nicht lesbar. Bitte eine Sicherung importieren oder bewusst ein neues Spiel starten. Er wird nicht überschrieben.');}return v;}
  function externalChange(){if(get(KEY)!==lastRaw){blocked=true;status='conflict';notify('Dieser Spielstand wurde in einem anderen Tab geändert. Bitte hier neu laden, bevor du weiterspielst.');}}
  function commit(payload){if(!valid(payload))return false;if(!initialized)load();if(blocked)return false;const {journal147,...clean}=payload;payload=clean;const current=get(KEY);if(current!==lastRaw){externalChange();return false;}let raw,body;try{body=JSON.stringify(payload);if(body===lastPayload&&verifiedPrimary){status='saved';onSaved();return true;}raw=JSON.stringify({...payload,journal147:{version:1,revision:revision+1,checksum:checksum(body)}});
    // Write/verify the backup first. Failure never removes the existing primary.
    if(verifiedPrimary||parse(current)){storage.setItem(BACKUP,current);if(storage.getItem(BACKUP)!==current)throw Error('checkpoint verification');}
    storage.setItem(KEY,raw);if(storage.getItem(KEY)!==raw)throw Error('save verification');revision++;verifiedPrimary=true;lastRaw=raw;lastPayload=body;status='saved';onSaved();return true;
   }catch(_){status='failed';notify('Spielstand konnte nicht gespeichert werden. Bitte Speicherplatz freigeben und das Spiel geöffnet lassen. Der letzte Sicherungspunkt bleibt erhalten.');return false;}}
  function flush(){if(timer!==null){cancel(timer);timer=null;}if(!pending)return true;const build=pending;pending=null;try{return commit(build());}catch(_){status='failed';return false;}}
  return{load,importSnapshot(payload){if(!valid(payload))return false;blocked=false;lastRaw=get(KEY);const current=parse(lastRaw);verifiedPrimary=!!current;revision=Math.max(revision,current?.journal147?.revision||0);initialized=true;return this.commit(payload);},commit(payload){pending=null;if(timer!==null){cancel(timer);timer=null;}return commit(payload);},queue(build){pending=build;if(timer===null)timer=schedule(flush,150);},flush,externalChange,reset(){pending=null;if(timer!==null)cancel(timer);timer=null;storage.removeItem(KEY);storage.removeItem(BACKUP);revision=0;verifiedPrimary=false;lastRaw=lastPayload=null;blocked=false;status='idle';},stats:()=>({revision,status,pending:!!pending,conflict:blocked})};
 }
 return{create,valid,parse,checksum,keys:[KEY,BACKUP]};
});

;
;
/* js/runtime/graphics-budget.js */
/* Shared estimated decoded-resource budget. Never deletes source assets. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else{root.VaelkorGraphicsBudget147=api;root.VaelkorGraphics147=api.create({limit:(root.navigator?.deviceMemory<=2?48:root.navigator?.deviceMemory<=4?80:128)*1024*1024,now:()=>root.performance.now()});}})(typeof globalThis!=='undefined'?globalThis:this,function(){
 function create({limit=80*1024*1024,now=()=>Date.now()}={}){const rows=new Map();let evictions=0,peak=0,epoch=0,optional=false;
  function bytes(r){return Math.max(0,Number(typeof r.bytes==='function'?r.bytes():r.bytes)||0);}
  function total(){let n=0;const seen=new Set();for(const r of rows.values()){if(r.resource&&seen.has(r.resource))continue;if(r.resource)seen.add(r.resource);n+=bytes(r);}return n;}
  function trim(){let used=total();peak=Math.max(peak,used);if(used<=limit)return;const protectedResources=new Set([...rows.values()].filter(r=>(typeof r.pinned==='function'?r.pinned():r.pinned)||r.scene&&r.epoch===epoch).map(r=>r.resource).filter(Boolean));const candidates=[...rows].filter(([,r])=>!protectedResources.has(r.resource)&&!(typeof r.pinned==='function'?r.pinned():r.pinned)&&!(r.scene&&r.epoch===epoch)&&now()-r.used>1000).sort((a,b)=>(a[1].priority||0)-(b[1].priority||0)||a[1].used-b[1].used);for(const[k,r]of candidates){if(used<=limit)break;const size=bytes(r);rows.delete(k);try{r.release?.();if(r.resource?.getContext&&![...rows.values()].some(other=>other.resource===r.resource)){r.resource.width=0;r.resource.height=0;}}catch(_){}used=total();evictions++;}}
  return{track(key,record){const old=rows.get(key);rows.set(key,{...record,used:now(),epoch:optional?-1:epoch});},touch(key){const r=rows.get(key);if(r){r.used=now();if(!optional)r.epoch=epoch;}},forget:key=>rows.delete(key),trim,beginScene(){epoch++;},optional(work){const before=optional;optional=true;try{return work();}finally{optional=before;}},nextScene(){trim();},stats(){const used=total();return{limit,estimatedBytes:used,overBudget:Math.max(0,used-limit),entries:rows.size,evictions,peakBytes:peak};}};
 }
 function observeMap(map,budget,prefix,{canvas=false,onDelete=()=>{}}={}){const original={get:map.get.bind(map),set:map.set.bind(map),delete:map.delete.bind(map),clear:map.clear.bind(map)};const key=k=>prefix+':'+String(k);map.get=function(k){budget.touch(key(k));return original.get(k);};map.set=function(k,v){const resource=v?.canvas||v?.image||v;const isCanvas=!!resource?.getContext;original.set(k,v);budget.track(key(k),{resource,bytes:()=>4*(isCanvas?resource.width:resource?.naturalWidth||0)*(isCanvas?resource.height:resource?.naturalHeight||0),priority:isCanvas?1:0,scene:true,release(){if(original.get(k)!==v)return;original.delete(k);onDelete(v);}});return map;};map.delete=function(k){budget.forget(key(k));return original.delete(k);};map.clear=function(){for(const k of map.keys())budget.forget(key(k));original.clear();};for(const[k,v]of [...map])map.set(k,v);return map;}
 return{create,observeMap};
});

;
;
/* js/progression/prestige-rules.js */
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

;
;
/* js/progression/home-rules.js */
/* One persistent account wardrobe and one run-aware home chest; no second inventory. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.VaelkorHomeRules234=api;})(globalThis,function(){
 const FREE=Object.freeze(['adventurer','scout']),SKINS=Object.freeze(['adventurer','scout','brawler','knight','mage','ranger','scholar','engineer','chef','witch','monk','prince']),PRICE=1000;
 const base=[['premium','Premium-Sphäre'],['spheres','Monstersphäre'],['megaSpheres','Mega-Seelenstein'],['hyperSpheres','Hyper-Seelenstein'],['potions','Heiltrank'],['megaPotions','Mega-Heiltrank'],['teamPotions','Team-Heiltrank'],['teleporters','Teleportstein'],['expPotions.small','EXP-Trank · klein'],['expPotions.medium','EXP-Trank · mittel'],['expPotions.large','EXP-Trank · groß'],['npc134.items.berries','Beere'],['npc134.items.stones','Gesammelter Stein'],['npc134.items.moonshine','Moonshine'],['npc134.items.discounts','Zucht-Rabattkarte']];
 const elements=['Feuer','Wasser','Natur','Blitz','Eis','Dunkel','Licht','Geist','Stein','Luft','Gift','Stahl','Drache','Psycho','Neutral'];
 const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 function init(d,options={}){if(!d.account234||d.account234.version!==1){const skins=Object.fromEntries(FREE.map(id=>[id,true]));if(SKINS.includes(d.heroStyle)){const old=options.legacyPolicy==='current'?[d.heroStyle]:SKINS;for(const id of old)skins[id]=true;}d.account234={version:1,skins};}if(!d.account234.skins||typeof d.account234.skins!=='object'||Array.isArray(d.account234.skins))d.account234.skins={};for(const id of FREE)d.account234.skins[id]=true;if(!d.playerHome234||typeof d.playerHome234!=='object'||Array.isArray(d.playerHome234))d.playerHome234={version:1,items:{}};if(!d.playerHome234.items||typeof d.playerHome234.items!=='object'||Array.isArray(d.playerHome234.items))d.playerHome234.items={};return d.account234;}
 function owns(d,id){init(d);return SKINS.includes(id)&&d.account234.skins[id]===true;}
 function buy(d,id,price=PRICE){init(d);if(!SKINS.includes(id))return{ok:false,reason:'unknown'};if(owns(d,id))return{ok:true,paid:0};if(!Number.isSafeInteger(price)||price<0||!Number.isSafeInteger(d.coins)||d.coins<price)return{ok:false,reason:'gold'};d.coins-=price;d.account234.skins[id]=true;return{ok:true,paid:price};}
 function catalog(minerals={}){return [...base,...elements.map(e=>['stones.'+e,e+'-Evolutionsstein']),...Object.entries(minerals).filter(([id])=>/^[a-zA-Z0-9_-]+$/.test(id)).map(([id,m])=>['npc134.minerals210.'+id,m.name||m.label||id])].map(([key,name])=>({key,name}));}
 function read(d,key){const path=key.split('.');let v=d;for(const k of path)v=v?.[k];return count(v);}
 function write(d,key,n){const parts=key.split('.');let o=d;for(const k of parts.slice(0,-1)){if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={};o=o[k];}o[parts.at(-1)]=n;}
 function transfer(d,key,n,direction,minerals={}){init(d);if(!catalog(minerals).some(c=>c.key===key)||!Number.isSafeInteger(n)||n<=0||!['deposit','withdraw'].includes(direction))return false;const carried=read(d,key),stored=count(d.playerHome234.items[key]);if(direction==='deposit'){if(carried<n||!Number.isSafeInteger(stored+n))return false;write(d,key,carried-n);d.playerHome234.items[key]=stored+n;}else{if(stored<n||!Number.isSafeInteger(carried+n))return false;write(d,key,carried+n);if(stored===n)delete d.playerHome234.items[key];else d.playerHome234.items[key]=stored-n;}return true;}
 function brew(d,n=1){init(d);if(!Number.isSafeInteger(n)||n<1||n>Math.floor(Number.MAX_SAFE_INTEGER/10))return false;const berries=read(d,'npc134.items.berries'),potions=read(d,'potions');if(berries<10*n||!Number.isSafeInteger(potions+n))return false;write(d,'npc134.items.berries',berries-10*n);write(d,'potions',potions+n);return true;}
 return Object.freeze({FREE,SKINS,PRICE,init,owns,buy,catalog,read,transfer,brew});
});

;