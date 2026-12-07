/* Variant B: compact, self-contained vector glyphs; one identity for every menu and card. */
(function(root,f){const api=f();if(typeof module==='object'&&module.exports)module.exports=api;else root.VaelkorElementSymbols221=api;})(globalThis,()=>{
 const glyphs={
 Feuer:['#ff6506','<path d="M33 8c9 10 10 19 5 27 7-2 10-7 10-12 10 14 7 26-2 32-4 3-9 5-14 6-16-5-23-13-21-25 1-5 4-10 9-15-3 10-2 15 3 19-1-12 17-18 10-32Z"/><path d="M35 28c-8 5-10 11-6 18-4 0-6-3-6-6-6 9-2 15 9 21 13-7 14-15 7-22-4-4-5-7-4-11Z" fill="#ffda39"/>'],
 Wasser:['#34cce9','<path d="M32 12C28 21 18 30 18 39a14 14 0 0 0 28 0c0-9-10-18-14-27Z"/>'],
 Natur:['#8bec50','<path d="M48 15C25 16 15 23 17 37c1 4 3 6 6 7 4-9 11-16 20-22-7 7-13 15-17 25 19 3 24-12 22-32Z"/>'],
 Blitz:['#ffe253','<path d="m36 11-20 25h14l-3 18 23-28H35l1-15Z"/>'],
 Stein:['#b5c0ce','<path d="m12 46 10-22 7 14 9-22 15 30H12Z"/><path d="m22 24 7 14-4 8h-5l5-9Z" fill="#8191a3"/>'],
 Eis:['#adf0ff','<g fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M32 12v40M15 22l34 20M15 42l34-20M26 16l6 5 6-5M26 48l6-5 6 5M15 29l8-1-1-8M42 44l-1-8 8-1M15 35l8 1-1 8M42 20l-1 8 8 1"/></g>'],
 Luft:['#a6f1f1','<path d="M9 35c11-16 24 5 36-6 6-5 4-12-1-14-6-2-12 4-8 9-9-4-4-15 5-15 16-1 22 19 8 28-15 10-27-8-40-2Zm4 9c13-12 26 7 39-5-7 18-25 2-39 8Zm6 9c8-10 17 1 26-2-7 11-19-2-26 5Z"/>'],
 Gift:['#ba6cea','<path d="M32 12c-4 8-16 19-16 28 0 6 4 9 8 10v4h5v-6h2v6h4v-6h2v6h4v-5c5-2 7-5 7-10 0-9-12-20-16-27Z"/><ellipse cx="25" cy="39" rx="4" ry="5" fill="#091323"/><ellipse cx="39" cy="39" rx="4" ry="5" fill="#091323"/>'],
 Stahl:['#c5cfdb','<path fill-rule="evenodd" d="m21 15-10 17 10 17h22l10-17-10-17H21Zm11 9a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"/>'],
 Licht:['#ffe05a','<path d="m32 10 6 16 17 6-17 6-6 17-6-17-17-6 17-6 6-16Z"/>'],
 Dunkel:['#b770f5','<path d="M43 14a21 21 0 1 0 2 36c-22 3-29-23-2-36Z"/>'],
 Geist:['#a6eadd','<path d="M46 35c3-18-7-25-18-20-11 5-8 19-10 24-2 5-5 8-6 12 9-1 14-5 16-8-1 5-2 8-1 12 7-4 19-9 19-20Z"/><ellipse cx="29" cy="28" rx="3" ry="5" fill="#091323"/><ellipse cx="39" cy="28" rx="3" ry="5" fill="#091323"/>'],
 Drache:['#ff574d','<path d="M17 9c3 6 11 5 16 9l6 4-1-5c7 3 9 9 13 11h4c6 4 3 10 0 12l-3-3-3 3c-1 5-5 7-9 8l5-6c-7-2-9-7-12-7-4 9-1 16 6 22-15-5-21-10-21-18l-4 2 4-10-5 1c4-7 11-8 14-8-3-5-9-5-10-15Z"/><path d="m40 27 7 3-4 2Z M40 35q8-2 14 1l-4 7q-7-3-10-8Z" fill="#091323"/><path d="m50 35 1 4 2-4Z"/>'],
 Psycho:['#e955bf','<path fill-rule="evenodd" d="M9 32c8-11 16-17 23-17s16 6 23 17c-8 11-16 17-23 17S16 43 9 32Zm8 0c5 6 10 11 15 11s10-5 15-11c-5-6-10-11-15-11s-10 5-15 11Z"/><circle cx="32" cy="32" r="8"/>'],
 Neutral:['#d8dfe6','<path d="m32 12 18 20-18 20-18-20 18-20Z"/>']
 };
 const types=Object.freeze(Object.keys(glyphs)),normalize=t=>['Erde','Fels','Sand','Erde/Sand','Stein/Fels'].includes(t)?'Stein':t==='Normal'||!glyphs[t]?'Neutral':t,escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function svg(t,card=false){const [color,shape]=glyphs[normalize(t)];return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(card?'2 2 60 60':'0 0 64 64')+'"><defs><linearGradient id="rim" x2=".8" y2="1"><stop stop-color="#fff0bd"/><stop offset=".35" stop-color="#bb8d49"/><stop offset=".65" stop-color="#76582e"/><stop offset="1" stop-color="#e4bc77"/></linearGradient></defs><circle cx="32" cy="32" r="30" fill="#091323" stroke="url(#rim)" stroke-width="1.5"/><circle cx="32" cy="32" r="28.8" fill="none" stroke="'+color+'" stroke-opacity=".12"/><g color="'+color+'" fill="'+color+'"'+(normalize(t)==='Feuer'?' transform="translate(32 32) scale(.8) translate(-32 -34.5)"':'')+'>'+shape+'</g></svg>';}
 const urls=Object.freeze(Object.fromEntries([...types,'Normal'].map(t=>[t,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(t))])));
 const cardURLs=Object.freeze(Object.fromEntries([...types,'Normal'].map(t=>[t,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(t,true))])));
 function html(t){const e=normalize(t);return '<img class="vkElementIcon221" data-element-symbol221="'+e+'" src="'+urls[e]+'" alt="" aria-hidden="true" width="24" height="24" decoding="async">';}
 return Object.freeze({types,normalize,svg,urls,cardURLs,url:t=>urls[normalize(t)],cardURL:t=>cardURLs[normalize(t)],html});
});
