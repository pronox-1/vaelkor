;
/* js/world/map-registry.js */
/* VAELKOR map identity foundation. Metadata only: no terrain generation or navigation. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.VaelkorMapData = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const VERSION = 1;
  const opposites = Object.freeze({ left: 'right', right: 'left', north: 'south', south: 'north', next: 'previous', previous: 'next' });
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const plain = value => value !== null && typeof value === 'object' && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
  function fail(message) { throw new Error('Map registry: ' + message); }
  function ordinal(value) {
    if (typeof value === 'number') { if (!Number.isSafeInteger(value) || value < 1) fail('invalid ordinal'); value = String(value); }
    if (typeof value !== 'string' || !/^[1-9][0-9]{0,127}$/.test(value)) fail('invalid ordinal');
    return value;
  }
  function mainId(index) { return 'main:' + ordinal(index); }
  function component(text) {
    if (typeof text !== 'string' || !text.length || text.length > 256) fail('invalid anchor');
    return encodeURIComponent(text);
  }
  function parseId(id) {
    if (typeof id !== 'string' || id.length > 2048) fail('invalid id');
    let m = /^main:([1-9][0-9]{0,127})$/.exec(id);
    if (m) return { type: 'main', ordinal: m[1] };
    m = /^property:([a-z][a-z0-9-]{0,63})$/.exec(id);
    if (m) return { type: 'property', settlement: m[1] };
    m = /^side:([1-9][0-9]{0,127}):(left|right):([1-3])$/.exec(id);
    if (m) return { type: 'side', mainId: mainId(m[1]), side: m[2], index: Number(m[3]) };
    m = /^inside:([^:]+):([^:]+)$/.exec(id);
    if (m) {
      let parentId, anchor;
      try { parentId = decodeURIComponent(m[1]); anchor = decodeURIComponent(m[2]); } catch (_) { fail('invalid encoded id'); }
      if (encodeURIComponent(parentId) !== m[1] || component(anchor) !== m[2]) fail('noncanonical id');
      parseId(parentId);
      return { type: 'interior', parentId, anchor };
    }
    fail('invalid id');
  }
  function sideId(parent, side, index) {
    const info = parseId(parent);
    if (info.type !== 'main' || !['left', 'right'].includes(side) || ![1, 2, 3].includes(index)) fail('invalid side identity');
    return 'side:' + info.ordinal + ':' + side + ':' + index;
  }
  function interiorId(parent, anchor) {
    parseId(parent);
    const id = 'inside:' + encodeURIComponent(parent) + ':' + component(anchor);
    parseId(id); return id;
  }
  function port(value) {
    if (typeof value !== 'string' || (!own(opposites, value) && value !== 'exit' && !/^enter:[^:]+$/.test(value))) fail('invalid port');
    if (value.startsWith('enter:')) {
      let anchor; try { anchor = decodeURIComponent(value.slice(6)); } catch (_) { fail('invalid entry anchor'); }
      if (component(anchor) !== value.slice(6)) fail('noncanonical entry anchor');
    }
    return value;
  }
  function entryPort(anchor) { return 'enter:' + component(anchor); }
  function opposite(value) { port(value); return opposites[value] || (value.startsWith('enter:') ? 'exit' : null); }
  function checkPair(a, b) {
    port(a); port(b);
    if (own(opposites, a) ? opposites[a] !== b : a === 'exit' ? !b.startsWith('enter:') : b !== 'exit') fail('ports are not reciprocal');
  }
  function jsonCopy(value) {
    const seen = new Set(); let nodes = 0;
    function copy(v, depth) {
      if (++nodes > 20000 || depth > 40) fail('state too large or too deep');
      if (v === null || typeof v === 'string' || typeof v === 'boolean') return v;
      if (typeof v === 'number' && Number.isFinite(v)) return v;
      if (!Array.isArray(v) && !plain(v)) fail('state must be JSON data');
      if (seen.has(v)) fail('cyclic state'); seen.add(v);
      let result;
      if (Array.isArray(v)) result = Array.from(v, item => copy(item, depth + 1));
      else {
        result = {};
        for (const key of Object.keys(v)) {
          if (['__proto__', 'prototype', 'constructor'].includes(key)) fail('unsafe state key');
          result[key] = copy(v[key], depth + 1);
        }
        if (Object.getOwnPropertySymbols(v).length) fail('symbol state key');
      }
      seen.delete(v); return result;
    }
    return copy(value, 0);
  }
  function seedFor(worldSeed, id) {
    parseId(id);
    if (!Number.isInteger(worldSeed) || worldSeed < 0 || worldSeed > 0xffffffff) fail('invalid world seed');
    let hash = 2166136261;
    for (const char of String(worldSeed) + '|' + id) { hash ^= char.charCodeAt(0); hash = Math.imul(hash, 16777619); }
    return hash >>> 0;
  }
  function open(raw, options = {}) {
    if (raw != null && (!plain(raw) || raw.version !== VERSION)) fail('unsupported schema; existing data must be preserved');
    const worldSeed = raw?.worldSeed ?? options.worldSeed ?? 1042;
    seedFor(worldSeed, 'main:1');
    const document = { version: VERSION, worldSeed, maps: {} };
    function record(input) {
      if (!plain(input)) fail('invalid record');
      const info = parseId(input.id);
      if (input.type !== info.type) fail('id/type mismatch');
      const seed = input.seed ?? seedFor(worldSeed, input.id);
      if (!Number.isSafeInteger(seed)) fail('invalid seed');
      if (input.templateId != null && (typeof input.templateId !== 'string' || !input.templateId.length)) fail('invalid template');
      const state = input.state == null ? {} : jsonCopy(input.state);
      if (!plain(state)) fail('map state must be an object');
      const result = { id: input.id, type: info.type, seed, templateId: input.templateId ?? null, links: {}, state };
      if (input.legacy != null) result.legacy = jsonCopy(input.legacy);
      return result;
    }
    if (raw?.maps != null && !plain(raw.maps)) fail('invalid maps');
    for (const [id, value] of Object.entries(raw?.maps || {})) {
      if (value?.id !== id) fail('record key/id mismatch');
      document.maps[id] = record(value);
    }
    for (const [id, value] of Object.entries(raw?.maps || {})) {
      if (value.links != null && !plain(value.links)) fail('invalid links');
      for (const [fromPort, link] of Object.entries(value.links || {})) {
        if (!plain(link) || !own(document.maps, link.mapId)) fail('dangling link');
        checkPair(fromPort, link.entry);
        if (id === link.mapId) fail('self connection');
        document.maps[id].links[fromPort] = { mapId: link.mapId, entry: link.entry };
      }
    }
    for (const map of Object.values(document.maps)) for (const [fromPort, link] of Object.entries(map.links)) {
      const reverse = document.maps[link.mapId].links[link.entry];
      if (!reverse || reverse.mapId !== map.id || reverse.entry !== fromPort) fail('asymmetric saved connection');
    }
    function required(id) { parseId(id); if (!own(document.maps, id)) fail('unknown map ' + id); return document.maps[id]; }
    function changed() { if (typeof options.onChange === 'function') options.onChange(); }
    const api = {
      create(input) {
        const next = record(input), previous = document.maps[next.id];
        if (input.links != null && Object.keys(input.links).length) fail('use connect to create links');
        if (previous) {
          if (previous.seed !== next.seed || previous.templateId !== next.templateId) fail('identity metadata conflict');
          return jsonCopy(previous);
        }
        document.maps[next.id] = next; changed(); return jsonCopy(next);
      },
      setTemplate(id, templateId) {
        const map = required(id);
        if (typeof templateId !== 'string' || !templateId.length) fail('invalid template');
        if (map.templateId !== null && map.templateId !== templateId) fail('template identity conflict');
        if (map.templateId === templateId) return false;
        map.templateId = templateId; changed(); return true;
      },
      has(id) { parseId(id); return own(document.maps, id); },
      get(id) { return jsonCopy(required(id)); },
      connect(fromId, fromPort, toId, toPort = opposite(fromPort)) {
        const from = required(fromId), to = required(toId); checkPair(fromPort, toPort);
        if (fromId === toId) fail('self connection');
        const a = from.links[fromPort], b = to.links[toPort];
        if (a && (a.mapId !== toId || a.entry !== toPort) || b && (b.mapId !== fromId || b.entry !== fromPort)) fail('occupied port');
        if (a && b) return false;
        from.links[fromPort] = { mapId: toId, entry: toPort }; to.links[toPort] = { mapId: fromId, entry: fromPort };
        changed(); return true;
      },
      resolve(id, fromPort) { const map = required(id); port(fromPort); return map.links[fromPort] ? { ...map.links[fromPort] } : null; },
      disconnect(id, fromPort) {
        const from = required(id); port(fromPort); const link = from.links[fromPort]; if (!link) return false;
        const to = required(link.mapId), reverse = to.links[link.entry];
        if (!reverse || reverse.mapId !== id || reverse.entry !== fromPort) fail('asymmetric connection');
        delete from.links[fromPort]; delete to.links[link.entry]; changed(); return true;
      },
      getState(id) { return jsonCopy(required(id).state); },
      patchState(id, patch) {
        const map = required(id), clean = jsonCopy(patch); if (!plain(clean)) fail('state patch must be an object');
        const next = { ...map.state, ...clean };
        if (JSON.stringify(next) === JSON.stringify(map.state)) return false;
        map.state = next; changed(); return true;
      },
      snapshot() { return JSON.parse(JSON.stringify(document)); },
      attach(world) { if (!plain(world)) fail('invalid save owner'); world.mapRegistry = document; },
      size() { return Object.keys(document.maps).length; }
    };
    return api;
  }
  return Object.freeze({ version: VERSION, mainId, sideId, interiorId, parseId, entryPort, opposite, seedFor, open });
});

;
;
/* js/world/legacy-map-adapter.js */
/* Bridge to the existing numeric wilderness and unified save. No map switching. */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./map-registry.js'));
  else {
    const adapter = factory(root.VaelkorMapData);
    try {
      root.VaelkorWorldMaps = adapter.install({
        getWorld: () => data,
        persist: () => vkPersistUnified(),
        getFrame: () => document.getElementById('vkIntegratedWorld'),
        listen: handler => root.addEventListener('message', handler),
        report: error => console.warn('VAELKOR: Kartenmetadaten bleiben erhalten; bisherige Wildnis bleibt aktiv.', error.message)
      });
    } catch (error) {
      // Never replace an unreadable/newer registry, or prevent the old game starting.
      console.warn('VAELKOR: Kartenregister nicht aktiviert; Spielstand unverändert.', error.message);
      root.VaelkorWorldMaps = { available: false, error: error.message };
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (maps) {
  'use strict';
  function legacyZone(value) {
    if (!Number.isSafeInteger(value) || value < 1 || value > Number.MAX_SAFE_INTEGER - 1041) throw new Error('Invalid legacy zone');
    return value;
  }
  function install(options) {
    let owner = null, registry = null, pending = false, lastLevel = null;
    const queue = options.queue || (callback => queueMicrotask(callback));
    function persistSoon() {
      if (pending) return; pending = true;
      queue(() => { pending = false; try { options.persist(); } catch (error) { options.report?.(error); } });
    }
    function store() {
      const world = options.getWorld();
      if (world !== owner) {
        // Opening is transactional: on failure the original save field is untouched.
        const next = maps.open(world.mapRegistry, { onChange: persistSoon });
        next.attach(world); owner = world; registry = next; lastLevel = null;
      }
      return registry;
    }
    function ensureMain(zone) {
      legacyZone(zone); const graph = store(), id = maps.mainId(zone);
      if (!graph.has(id)) graph.create({ id, type: 'main', seed: options.getWorld().progress217?.generation ? maps.seedFor(options.getWorld().mapRegistry.worldSeed,id) : 1041 + zone, legacy: { zone }, state: {} });
      return id;
    }
    function capture(zone = options.getWorld().zone) {
      const graph = store(), previous = lastLevel, id = ensureMain(zone);
      // Semantic progression ports, not screen directions: town exits differ from wilderness exits.
      if (previous !== null && Math.abs(previous - zone) === 1) {
        const low = Math.min(previous, zone), high = Math.max(previous, zone);
        graph.connect(ensureMain(low), 'next', ensureMain(high), 'previous');
      }
      lastLevel = zone;
      return id;
    }
    const api = {
      available: true,
      ids: Object.freeze({ main: maps.mainId, side: maps.sideId, interior: maps.interiorId }),
      currentMainId() { return maps.mainId(legacyZone(options.getWorld().zone)); },
      ensureMain,
      ensureInterior(zone, kind, anchor, templateId = null, chestId = null) {
        if (typeof kind !== 'string' || !kind) throw new Error('Invalid interior kind');
        const parentId = ensureMain(zone), id = maps.interiorId(parentId, anchor), graph = store();
        if (!graph.has(id)) graph.create({ id, type: 'interior', templateId, legacy: { zone, kind, anchor, chestId }, state: {} });
        graph.connect(parentId, maps.entryPort(anchor), id, 'exit'); return id;
      },
      create(record) { return store().create(record); },
      has(id) { return store().has(id); },
      setTemplate(...args) { return store().setTemplate(...args); },
      get(id) { return store().get(id); },
      connect(...args) { return store().connect(...args); },
      disconnect(...args) { return store().disconnect(...args); },
      resolve(...args) { return store().resolve(...args); },
      getState(id) { return store().getState(id); },
      patchState(id, patch) { return store().patchState(id, patch); },
      snapshot() { return store().snapshot(); },
      // Existing rewards retain their single, original owner. No duplicate chest flags.
      isLegacyChestOpened(chestId) { return options.getWorld().adventureChests102?.[chestId] === true; },
      captureLegacy: capture
    };
    store(); capture();
    if (options.listen) options.listen(event => {
      const message = event.data, frame = options.getFrame?.();
      if (!frame || event.source !== frame.contentWindow || message?.vkWorld !== 'ready' || message.interior || message.mapId && message.mapId !== maps.mainId(message.level)) return;
      const actual = frame.contentWindow?.VaelkorAdventure102?.snapshot();
      if (!actual || actual.level !== message.level || options.getWorld().zone !== message.level) return;
      try { capture(message.level); } catch (error) { options.report?.(error); }
    });
    return api;
  }
  return Object.freeze({ install });
});

;
;
/* js/world/transition-templates.js */
/* Natural trail endpoints. Appearance only; the existing Wildlands registry owns every connection. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.VaelkorTransitionTemplates=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const palettes=Object.freeze({
  machine:{mid:'#8c8a77',light:'#a39d85',dark:'#6d7268',accent:'#c9b68a'},
  crystal:{mid:'#b4a9ba',light:'#ccc2d1',dark:'#8f879f',accent:'#d9c9ed'},
  mist:{mid:'#839488',light:'#a4b1a3',dark:'#627970',accent:'#c0d0c7'},
  forest:{mid:'#bb9e69',light:'#c5ab79',dark:'#aa8d5e',accent:'#d9bd89'},
  desert:{mid:'#d2ad70',light:'#e1c18c',dark:'#bc985e',accent:'#eed7a5'},
  jungle:{mid:'#a48c57',light:'#b8a068',dark:'#8c7c4e',accent:'#c6b37a'},
  snow:{mid:'#b7cbd7',light:'#dce8ed',dark:'#9db4c4',accent:'#f2f8fa'},
  volcano:{mid:'#65545a',light:'#7b6669',dark:'#51434c',accent:'#a48270'},
  swamp:{mid:'#8c8158',light:'#a09769',dark:'#727349',accent:'#b2a774'},
  mushroom:{mid:'#96816e',light:'#ad957c',dark:'#7e6e69',accent:'#c7b18c'}
 });
 function hash(text){let h=2166136261;for(const c of text){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}h^=h>>>16;h=Math.imul(h,0x7feb352d);h^=h>>>15;return h>>>0;}
 function choose({mapId,targetId,worldSeed=1042,biome='forest',targetBiome=biome,isTown=false,targetTown=false,axis='vertical'}){
  const edge=[mapId,targetId].sort().join('|'),roll=hash(worldSeed+'|'+edge)/4294967296;
  const rocky=[biome,targetBiome].some(b=>['desert','volcano','snow','crystal'].includes(b));
  let variant=isTown||targetTown?(roll<.55?'plain':roll<.84?'sign':'arch'):rocky?(roll<.48?'plain':roll<.68?'sign':roll<.96?'rocks':'arch'):(roll<.59?'plain':roll<.84?'sign':roll<.96?'rocks':'arch');
  if(variant==='arch'&&axis==='horizontal')variant='sign';
  return {version:1,edge,variant,biome,axis};
 }
 function message({port,targetId,targetTown,targetLabel,biome,returning=false}){
  if(targetId==='main:1')return 'Zurück nach Grünwald';
  if(targetTown)return (port==='previous'||returning?'Zurück nach ':'Zum nächsten Dorf: ')+(targetLabel||'Dorf');
  if(returning)return 'Zurück zum Hauptpfad';
  if(port==='previous')return 'Zurück zum vorherigen Abschnitt';
  return biome==='volcano'?'Gebirgspass · Weiter in die Wildnis':biome==='forest'?'Waldpfad · Weiter in die Wildnis':'Weiter in die Wildnis';
 }
 function junction(mask){const count=[1,2,4,8].filter(n=>mask&n).length;if(count===4)return'cross';if(count===3)return't';if(count===2)return mask===5||mask===10?'straight':'corner';return count===1?'end':'isolated';}
 return Object.freeze({version:1,palette:b=>palettes[b]||palettes.forest,choose,message,junction,arch:{asset:'trail_wood_arch',rect:[154,170,1006,818]}});
});

;
;
/* js/world/wildlands.js */
/* Persistent, lazy map expansion on the existing registry and scene generator. */
(function(root,factory){
 'use strict';
 const library=factory(typeof module==='object'&&module.exports?require('./map-registry.js'):root.VaelkorMapData);
 if(typeof module==='object'&&module.exports)module.exports=library;
 else {root.VaelkorWildlandsCore=library;try{root.VaelkorWildlands=library.install({maps:root.VaelkorWorldMaps,getWorld:()=>data,persist:()=>vkPersistUnified()});const frame=root.document.getElementById('vkIntegratedWorld');const attach=()=>frame?.contentWindow?.VaelkorWildScene?.attach();frame?.addEventListener('load',attach);root.addEventListener('pagehide',()=>root.VaelkorWildlands.flushPositions());root.document.addEventListener('visibilitychange',()=>{if(root.document.hidden)root.VaelkorWildlands.flushPositions();});attach();}catch(error){console.warn('VAELKOR Wildlands bleibt deaktiviert:',error.message);root.VaelkorWildlands={available:false};}}
})(typeof globalThis!=='undefined'?globalThis:this,function(identity){
 'use strict';
 const VERSION=1;
 const templates=Object.freeze([
  {id:'wildlands-v1/edge-river',waterKind:0,density:.9,patchScale:1},
  {id:'wildlands-v1/river-crossing',waterKind:1,density:.85,patchScale:.9},
  {id:'wildlands-v1/lake-trail',waterKind:2,density:1,patchScale:1.1},
  {id:'wildlands-v1/dry-trail',waterKind:3,density:1.05,patchScale:1}
 ].map(t=>Object.freeze({...t,terrain:'existing-biome-grass',walkable:'existing-north-south-spine',obstacles:'off-road-with-existing-collision-buffer',objectPositions:'grass-away-from-road-and-buildings',exits:'plan-defined-with-validated-connectors'})));
 const defaults=Object.freeze({branchProbability:.5,bothProbability:.16,maxBranchLength:2});
 function increment(text,delta=1){let n=BigInt(text)+BigInt(delta);if(n<1n)throw Error('No previous main map');return n.toString();}
 function info(id){const p=identity.parseId(id);if(p.type==='property')return {...p,ordinal:'1',level:1,wildLevel:0,isTown:false};const ordinal=p.type==='main'?p.ordinal:p.type==='side'?identity.parseId(p.mainId).ordinal:null;if(!ordinal)throw Error('Interior generation is reserved for a later update');return {...p,ordinal,wildLevel:Math.max(0,Math.min(Number(ordinal)-1,Number.MAX_SAFE_INTEGER-1043)),level:Math.min(Number(ordinal),Number.MAX_SAFE_INTEGER-1042),isTown:p.type==='main'&&(ordinal==='1'||ordinal.endsWith('0'))};}
 function config(raw={}){const c={...defaults,...raw};if(c.maxBranchLength===3)c.maxBranchLength=2;for(const k of ['branchProbability','bothProbability'])if(!Number.isFinite(c[k])||c[k]<0||c[k]>1)throw Error('Invalid '+k);if(!Number.isInteger(c.maxBranchLength)||c.maxBranchLength<1||c.maxBranchLength>3)throw Error('Invalid branch length');return c;}
 function plan(id,worldSeed,settings={}){
  const c=config(settings),m=info(id),random=tag=>identity.seedFor(worldSeed,identity.interiorId(id,tag))/4294967296;
  const exits={},branches={};
  if(m.type==='main'){
   exits.next={mapId:identity.mainId(increment(m.ordinal)),entry:'previous'};
   if(m.ordinal!=='1')exits.previous={mapId:identity.mainId(increment(m.ordinal,-1)),entry:'next'};
   if(random('branch')<c.branchProbability){
    const sides=random('both')<c.bothProbability?['left','right']:[random('side')<.5?'left':'right'];
    for(const side of sides){branches[side]=1+Math.floor(random('length-'+side)*c.maxBranchLength);exits[side]={mapId:identity.sideId(id,side,1),entry:identity.opposite(side)};}
   }
  }
  if(id==='main:1')exits.south={mapId:'property:gruenwald',entry:'north'};
  if(m.type==='property')exits.north={mapId:'main:1',entry:'south'};
  const template=m.type==='property'?{id:'property-v1/plain-grass',waterKind:3,density:0,patchScale:0}:m.isTown?{id:'legacy-v104/hub',waterKind:null}:templates[Math.floor(random('template')*templates.length)];
  return {version:VERSION,id,level:m.level,wildLevel:m.wildLevel,isTown:m.isTown,type:m.type,templateId:template.id,waterKind:template.waterKind,density:template.density??1,patchScale:template.patchScale??1,branches,exits};
 }
 function install(options){
  if(!options.maps?.available)throw Error('Existing map registry is unavailable');
  const travelStats197={attempts:0,succeeded:0,failed:0,busyRejected:0,failures:[]};
  const maps=options.maps;let owner=null,activeId=null,busy=false,positionTimer=null;
  const schedule=options.schedule||setTimeout,cancel=options.cancel||clearTimeout;
  function cancelPosition(){if(positionTimer!==null){cancel(positionTimer);positionTimer=null;}}
  function flushPositions(){if(positionTimer===null)return true;cancelPosition();return options.persist();}
  function world(){const w=options.getWorld();if(w!==owner){cancelPosition();owner=w;activeId=null;}return w;}
  function seed(){return world().mapRegistry?.worldSeed??1042;}
  function ensure(id){
   const w=world(),m=info(id);
   if(!maps.has(id)){
    const safe=m.type==='main'&&Number.isSafeInteger(Number(m.ordinal))&&Number(m.ordinal)<=Number.MAX_SAFE_INTEGER-1042;
    maps.create({id,type:m.type,seed:safe&&!w.progress217?.generation?1041+m.level:identity.seedFor(seed(),id),templateId:null,legacy:{zone:m.level}});
   }
   let state=maps.getState(id);
   if(!state.wildlands){
    const p=plan(id,seed(),w.wildlandsConfig||options.config);
    // Preserve the original seed-based layout of already reached legacy main maps.
    const frontier=Number(w.wildlandsLegacyFrontier??Math.max(w.zone||1,w.maxZone||1));
    if(m.type==='main'&&m.level<=frontier){p.templateId='legacy-v104/existing';p.waterKind=null;p.density=1;p.patchScale=1;}
    if(m.type==='side'){
     const parent=ensure(m.mainId).plan,length=parent.branches[m.side];
     if(!length||m.index>length)throw Error('Side map is outside its saved branch');
     p.branch={side:m.side,index:m.index,length,parentId:m.mainId};
     const back=identity.opposite(m.side);
     p.exits[back]={mapId:m.index===1?m.mainId:identity.sideId(m.mainId,m.side,m.index-1),entry:m.side};
     if(m.index<length)p.exits[m.side]={mapId:identity.sideId(m.mainId,m.side,m.index+1),entry:back};
    }
    maps.setTemplate(id,p.templateId);maps.patchState(id,{wildlands:p});state=maps.getState(id);
   }
   if(m.type==='main'&&Object.values(state.wildlands.branches||{}).some(n=>n>2)){const p={...state.wildlands,branches:{...state.wildlands.branches}};for(const side of Object.keys(p.branches))p.branches[side]=Math.min(2,p.branches[side]);maps.patchState(id,{wildlands:p});state=maps.getState(id);}
   if(m.type==='side'&&state.wildlands.branch?.length>2){const p={...state.wildlands,branch:{...state.wildlands.branch,length:2},exits:{...state.wildlands.exits}};delete p.exits[m.side];if(m.index<2)p.exits[m.side]={mapId:identity.sideId(m.mainId,m.side,m.index+1),entry:identity.opposite(m.side)};maps.patchState(id,{wildlands:p});state=maps.getState(id);}
   if(state.wildlands.version!==VERSION)throw Error('Unknown Wildlands plan version');
   if(state.wildlands.wildLevel==null||id==='main:1'&&!state.wildlands.exits.south){const p={...state.wildlands,wildLevel:m.wildLevel,exits:{...state.wildlands.exits}};if(id==='main:1')p.exits.south={mapId:'property:gruenwald',entry:'north'};maps.patchState(id,{wildlands:p});state=maps.getState(id);}
   if(m.type==='property'&&!state.construction){maps.patchState(id,{construction:{version:1,reservedAreas:[{kind:'entrance',x:14,y:0,width:3,height:7}],buildableBounds:{x:3,y:6,width:24,height:28},buildings:[],decorations:[],paths:[],plants:[]}});state=maps.getState(id);}

   return {id,record:maps.get(id),plan:state.wildlands,scene:state.scene||null};
  }
  const clone=value=>JSON.parse(JSON.stringify(value)); // also normalizes iframe objects into the save's realm
  function remember(engine){if(!activeId)return;const scene=clone(engine.capture());scene.level=info(activeId).level;maps.patchState(activeId,{scene});}
  function open(id,engine,entry=null,position=null){
   world();if(busy){travelStats197.busyRejected++;return false;}travelStats197.attempts++;cancelPosition();busy=true;
   const previousId=activeId,previous=previousId?clone(engine.capture()):null;
   if(previous)previous.level=info(previousId).level;
   const w=world(),before={zone:w.zone,vkMapId:w.vkMapId,vkWorldX:w.vkWorldX,vkWorldY:w.vkWorldY,trainerCleared:w.trainerCleared,vkWorldFromTop:w.vkWorldFromTop};
   try{
    if(w.wildlandsLegacyFrontier==null)w.wildlandsLegacyFrontier=Math.max(w.zone||1,w.maxZone||1);
    remember(engine);const destination=ensure(id);
    const scenePlan={...destination.plan,cleared:destination.plan.type==='main'&&!!w.clearedZones?.[destination.plan.level]};
    if(destination.scene){engine.restore(clone(destination.scene),scenePlan);engine.upgrade?.(scenePlan);}
    else {engine.generate({...scenePlan,seed:destination.record.seed});engine.prepare(scenePlan);}
    engine.validate(destination.plan);
    engine.place(entry,position,destination.plan);
    const scene=clone(engine.capture());maps.patchState(id,{scene});
    activeId=id;w.vkMapId=id;w.zone=destination.plan.level;w.vkWorldFromTop=false;
    w.trainerCleared=!!scene.guardian?.defeated;const point=engine.position();w.vkWorldX=point.x;w.vkWorldY=point.y;
    if(options.persist()===false)throw Error('Spielstand konnte nicht gespeichert werden (Speicher voll?).');
    travelStats197.succeeded++;return true;
   }catch(error){
    travelStats197.failed++;travelStats197.failures.push({from:previousId,to:id,message:String(error.message)});if(travelStats197.failures.length>16)travelStats197.failures.shift();
    activeId=previousId;Object.assign(w,before);
    if(previous)engine.restore(previous,maps.getState(previousId).wildlands);
    engine.report?.(error);return false;
   }finally{busy=false;}
  }
  async function openAsync(id,engine,entry=null,position=null){
   world();if(busy){travelStats197.busyRejected++;return false;}travelStats197.attempts++;cancelPosition();busy=true;
   const previousId=activeId,previous=previousId?clone(engine.capture()):null;
   if(previous)previous.level=info(previousId).level;
   const w=world(),before={zone:w.zone,vkMapId:w.vkMapId,vkWorldX:w.vkWorldX,vkWorldY:w.vkWorldY,trainerCleared:w.trainerCleared,vkWorldFromTop:w.vkWorldFromTop};
   engine.beginAsync?.();
   try{
    await engine.yieldAsync?.();
    if(w.wildlandsLegacyFrontier==null)w.wildlandsLegacyFrontier=Math.max(w.zone||1,w.maxZone||1);
    remember(engine);const destination=ensure(id);
    const scenePlan={...destination.plan,cleared:destination.plan.type==='main'&&!!w.clearedZones?.[destination.plan.level]};
    if(destination.scene){engine.restore(clone(destination.scene),scenePlan);await (engine.upgradeAsync?engine.upgradeAsync(scenePlan):engine.upgrade?.(scenePlan));}
    else {await (engine.generateAsync?engine.generateAsync({...scenePlan,seed:destination.record.seed}):engine.generate({...scenePlan,seed:destination.record.seed}));await (engine.prepareAsync?engine.prepareAsync(scenePlan):engine.prepare(scenePlan));}
    engine.validate(destination.plan);
    engine.place(entry,position,destination.plan);
    await engine.renderAsync?.();
    const scene=clone(engine.capture());maps.patchState(id,{scene});
    activeId=id;w.vkMapId=id;w.zone=destination.plan.level;w.vkWorldFromTop=false;
    w.trainerCleared=!!scene.guardian?.defeated;const point=engine.position();w.vkWorldX=point.x;w.vkWorldY=point.y;
    if(options.persist()===false)throw Error('Spielstand konnte nicht gespeichert werden (Speicher voll?).');
    travelStats197.succeeded++;return true;
   }catch(error){
    travelStats197.failed++;travelStats197.failures.push({from:previousId,to:id,message:String(error.message)});if(travelStats197.failures.length>16)travelStats197.failures.shift();
    activeId=previousId;Object.assign(w,before);
    if(previous)engine.restore(previous,maps.getState(previousId).wildlands);
    engine.report?.(error);return false;
   }finally{busy=false;engine.endAsync?.();}
  }
  function travel(port,engine){
   world();if(busy||!activeId)return false;const source=ensure(activeId),link=source.plan.exits[port];if(!link)return false;
   const target=ensure(link.mapId),back=target.plan.exits[link.entry];
   if(!back||back.mapId!==activeId||back.entry!==port)throw Error('Planned exit has no matching return');
   maps.connect(activeId,port,link.mapId,link.entry);return open(link.mapId,engine,link.entry);
  }
  function travelAsync(port,engine){
   world();if(busy||!activeId)return false;const source=ensure(activeId),link=source.plan.exits[port];if(!link)return false;
   const target=ensure(link.mapId),back=target.plan.exits[link.entry];
   if(!back||back.mapId!==activeId||back.entry!==port)throw Error('Planned exit has no matching return');
   maps.connect(activeId,port,link.mapId,link.entry);return openAsync(link.mapId,engine,link.entry);
  }
  return Object.freeze({available:true,templates,ensure,open,openAsync,travel,travelAsync,flushPositions,transitionStats:()=>({...travelStats197,failures:travelStats197.failures.map(r=>({...r}))}),
   persistPosition(){world();if(positionTimer===null)positionTimer=schedule(()=>{positionTimer=null;options.persist();},750);},
   openLegacy(level,engine,fromTop=false,requestedId=null,requestedPosition=null){
    const w=world(),saved=w.vkMapId;let id=identity.mainId(level);
    if(requestedId&&info(requestedId).level===level)id=requestedId;
    else if(activeId&&info(activeId).level===level)id=activeId;
    else if(!activeId&&saved){try{if(info(saved).level===level)id=saved;}catch(_){}}
    const position=requestedPosition&&Number.isFinite(requestedPosition.x)&&Number.isFinite(requestedPosition.y)?requestedPosition:!activeId&&Number.isFinite(w.vkWorldX)&&Number.isFinite(w.vkWorldY)?{x:w.vkWorldX,y:w.vkWorldY}:null;
    return open(id,engine,position?null:fromTop?'next':null,position);
   },
   saveCurrent(engine){world();if(busy)return false;remember(engine);return options.persist();},
   get worldSeed(){return seed();},get currentId(){world();return activeId;},get busy(){return busy;}
  });
 }
 return Object.freeze({version:VERSION,templates,defaults,info,increment,plan,install});
});

;