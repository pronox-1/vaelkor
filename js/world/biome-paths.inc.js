// BEGIN VAELKOR BIOME PATHS v191
// Appearance only. Road cells, exits, collisions and encounter rates stay unchanged.
const vkPathProfiles191={
 machine:{mid:'#8c8a77',light:'#a39d85',dark:'#6d7268',shoulder:'#61716a',pave:'#8a9188',joint:'#566761',paveLight:'#a3a99a'},
 crystal:{mid:'#b4a9ba',light:'#ccc2d1',dark:'#8f879f',shoulder:'#a2abb2',pave:'#b3afc6',joint:'#83829d',paveLight:'#d4d0de'},
 mist:{mid:'#839488',light:'#a4b1a3',dark:'#627970',shoulder:'#4f716b',pave:'#819d95',joint:'#536f6d',paveLight:'#aec0b3'},
 snow:{mid:'#b1c7d9',light:'#c6dbe8',dark:'#9fb8ce',shoulder:'#d8e7f3',pave:'#aebfcc',joint:'#8da3b4',paveLight:'#c8d8e3'},
 volcano:{mid:'#71646a',light:'#807077',dark:'#62545e',shoulder:'#59464e',pave:'#726770',joint:'#50454e',paveLight:'#887b83'},
 jungle:{mid:'#9d8b5c',light:'#ad9c6b',dark:'#897b50',shoulder:'#6e8748',pave:'#a5a386',joint:'#777f61',paveLight:'#bbbaa0'},
 mushroom:{mid:'#9b8299',light:'#ad95a9',dark:'#866e86',shoulder:'#82648b',pave:'#a393a8',joint:'#796b83',paveLight:'#baacbf'},
 swamp:{mid:'#817b62',light:'#938c72',dark:'#6d6e56',shoulder:'#667048',pave:'#959b87',joint:'#686f5b',paveLight:'#a9b09a'}
};
const vkTerrainPathBefore191=terrainPath;
terrainPath=function(x,y){const biome=vkWorldBiome().key,colors=vkPathProfiles191[biome];if(!colors)return vkTerrainPathBefore191(x,y);const X=x*T,Y=y*T;
 if(townMode){ctx.save();ctx.fillStyle=colors.pave;ctx.fillRect(X,Y,T,T);
  for(let j=0;j<T;j+=2)for(let i=0;i<T;i+=2){const wx=X+i,wy=Y+j,row=Math.floor(wy/8),offset=(row%2)*12,column=Math.floor((wx+offset)/24),grain=hash(column,row,1911);ctx.fillStyle=wy%8===0||(wx+offset)%24===0?colors.joint:grain>.65?colors.paveLight:colors.pave;ctx.fillRect(wx,wy,2,2);}
  if(biome==='snow'){ctx.globalAlpha=.52;ctx.fillStyle=colors.shoulder;if(!roadAt(x-1,y))ctx.fillRect(X,Y,2,T);if(!roadAt(x+1,y))ctx.fillRect(X+T-2,Y,2,T);if(!roadAt(x,y-1))ctx.fillRect(X,Y,T,2);if(!roadAt(x,y+1))ctx.fillRect(X,Y+T-2,T,2);}ctx.restore();return;
 }
 ctx.save();const alpha=ctx.globalAlpha;
 for(let j=0;j<T;j+=2)for(let i=0;i<T;i+=2){const wx=X+i+1,wy=Y+j+1,d=trailField(wx,wy),width=6.7+(noise2(wx/29,wy/29,1912)-.5)*1.5;if(d>width+2.2)continue;
  const grain=noise2(wx/14,wy/14,1913);ctx.globalAlpha=alpha*Math.max(0,Math.min(1,(width+2.2-d)/2.2));ctx.fillStyle=d>width?colors.shoulder:grain>.66?colors.light:grain<.30?colors.dark:colors.mid;ctx.fillRect(X+i,Y+j,2,2);
 }
 ctx.restore();
};
// END VAELKOR BIOME PATHS v191
