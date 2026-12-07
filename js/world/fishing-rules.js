/* One reusable rod; fishing uses existing wild fights and their ordinary level scaling. */
(function(r,f){const a=f();if(typeof module==='object'&&module.exports)module.exports=a;else r.VaelkorFishingRules245=a;})(globalThis,()=>{
 const PRICE=500;
 function owned(d){return d?.equipment245?.rod===true;}
 function buy(d){if(owned(d)||!Number.isFinite(d.coins)||d.coins<PRICE)return false;d.coins-=PRICE;d.equipment245={...d.equipment245,rod:true};return true;}
 function land(rows,type){const water=rows.filter(r=>type(r.id)==='Wasser'),others=rows.filter(r=>!['Wasser','Neutral'].includes(type(r.id))),neutral=rows.filter(r=>type(r.id)==='Neutral'),sum=a=>a.reduce((n,r)=>n+r.probability,0),w=sum(water),o=sum(others);if(!w||!o)return rows;const target=Math.min(w,(w+o)*.01);return [...others.map(r=>({...r,probability:r.probability*(o+w-target)/o})),...water.map(r=>({...r,probability:r.probability*target/w})),...neutral];}
 function pool(species,kind,region){const type=kind==='lava'?'Feuer':kind==='water'?'Wasser':null;if(!type)return[];const weight={common:60,uncommon:25,rare:10,epic:4,legendary:.5},rows=species.filter(s=>s.type===type).map(s=>({id:s.id,tier:s.rarityTier,weight:(weight[s.rarityTier]||1)*(s.habitats?.includes(region)?1.5:1)})),total=rows.reduce((n,r)=>n+r.weight,0);return rows.map(r=>({id:r.id,tier:r.tier,probability:r.weight/total}));}
 function roll(rows,random=Math.random){if(!rows.length)return null;let n=Math.max(0,Math.min(.999999999,Number(random())||0));return(rows.find(r=>(n-=r.probability)<=0)||rows.at(-1)).id;}
 return{version:245,PRICE,owned,buy,land,pool,roll};
});
