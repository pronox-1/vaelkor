const{test}=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas'),{fixture,embedded}=require('./helpers/embedded-world.cjs');
test('decoded molten texture clears fallback once, joins mirrored sheet borders and remains cached during movement',async()=>{
 const raw=fs.readFileSync('assets/lava-267/molten.webp'),native=new Image();native.src=raw;await native.decode();
 function canvas(){const c=createCanvas(1,1),g=c.getContext('2d'),draw=g.drawImage.bind(g);g.drawImage=(im,...args)=>draw(im?.src?.startsWith('data:image/webp')?native:im,...args);return c;}
 const instrument=`window.__lava267={image:vkLavaImage267,sheet:()=>vkLavaSheet267,revision:()=>vkLavaTextureRevision267,cache:()=>vkLavaCache265,water:()=>vkWaterState245.water.slice(),paint:(c,x,y)=>vkPaintLava265(c,x,y),draw:(x,y)=>terrainWater(x,y)};`;
 const e=embedded(fixture({zone:21,maxZone:30}),false,{instrument,canvasFactory:canvas}),a=e.context.__lava267,before=JSON.stringify(e.scene.capture()),k=a.water()[0],x=k%30,y=Math.floor(k/30);
 a.draw(x,y);assert.ok(a.cache().size);a.image.naturalWidth=256;a.image.onload();assert.equal(a.revision(),1);assert.equal(a.cache().size,0);
 const s=a.sheet(),g=s.getContext('2d');assert.equal(s.width,192);for(let n=0;n<192;n++){assert.deepEqual(g.getImageData(n,0,1,1).data,g.getImageData(n,191,1,1).data);assert.deepEqual(g.getImageData(0,n,1,1).data,g.getImageData(191,n,1,1).data);}
 a.draw(x,y);const tile=[...a.cache().values()][0],bytes=tile.toBuffer('image/png');for(let n=0;n<100;n++)a.draw(x,y);assert.equal(a.cache().size,1);assert.deepEqual(tile.toBuffer('image/png'),bytes);assert.equal(JSON.stringify(e.scene.capture()),before);
 const c=createCanvas(16,16),cg=c.getContext('2d');a.paint(cg,x,y);assert.deepEqual(c.toBuffer('image/png'),bytes);assert.equal(cg.globalAlpha,1);
});
