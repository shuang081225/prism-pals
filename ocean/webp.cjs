const sharp=require('sharp'),fs=require('fs');
const int=(n,k=3)=>{let b=Buffer.alloc(k);b.writeUIntLE(n,0,k);return b};
function block(key,...parts){let b=Buffer.concat(parts);return Buffer.concat([Buffer.from(key),int(b.length,4),b,Buffer.alloc(b.length%2)])}
(async()=>{
 const src=fs.readFileSync('assets/chat.svg','utf8');
 const bg=await sharp(Buffer.from(src.split('<g transform="translate(1395')[0]+'</svg>')).removeAlpha().png().toBuffer();
 const patch=await sharp(bg).extract({left:1394,top:784,width:206,height:132}).png().toBuffer();
 let parts=[Buffer.from('WEBP'),block('VP8X',int(2,4),int(1623),int(1127)),block('ANIM',Buffer.alloc(6))];
 const raw=await sharp('.atlas.png').ensureAlpha().raw().toBuffer();
 for(let i=0;i<420;i++){
 let pixels=Buffer.alloc(204*129*4);
 for(let j=0;j<129;j++){let off=((Math.floor(i/30)*129+j)*6120+(i%30)*204)*4;raw.copy(pixels,j*816,off,off+816)}
 let x=i?1394:0,y=i?784:0,w=i?206:1624,h=i?132:1128;
 const shot=await sharp(i?patch:bg).composite([{input:pixels,raw:{width:204,height:129,channels:4},left:1395-x,top:785-y}]).webp({lossless:true,effort:1}).toBuffer();
 if(shot.toString('ascii',12,16)!=='VP8L')throw Error('unexpected encoding');
 parts.push(block('ANMF',int(x/2),int(y/2),int(w-1),int(h-1),int(i%3===1?34:33),int(2,1),shot.subarray(12)))
 }
 const out=block('RIFF',...parts);fs.writeFileSync('assets/chat.webp',out);
 const meta=await sharp(out).metadata(); if(meta.pages!==420 || meta.delay.reduce((a,b)=>a+b,0)!==14000) throw Error("Unexpected animation length");
})()
