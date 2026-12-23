const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
const W=1536,H=1024,C=()=>createCanvas(W,H),out=C(),c=out.getContext('2d'),T=Math.PI*2;
const {sin,cos,exp}=Math;
function poly(g,p){
  g.beginPath();
  for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
  g.closePath()}
function pix(g,x,y,k,col){
  g.fillStyle=col;
  g.fillRect(x-k,y-1,2*k,2);
  g.fillRect(x-1,y-k,2,2*k);
  g.fillRect(x-2,y-2,4,4)}
(async()=>{
  // Load the sprite sheet and remove its navy backdrop.
  const raw=C(),r=raw.getContext('2d');
  r.drawImage(await loadImage(require('node:path').join(__dirname,'source.png')),0,0);
  const data=r.getImageData(0,0,W,H),p=data.data;
  for(let i=0;i<p.length;i+=4){
    if(p[i]<24&&p[i+1]<26&&p[i+2]>37&&p[i+2]<100)p[i+3]=0}
  r.putImageData(data,0,0);
  for(let [x,y,w,h] of [[660,180,42,60],[126,277,22,22],[65,83,23,23],[679,272,22,20],[80,253,22,21]])r.clearRect(2*x,2*y,2*w,2*h);
  function layer(path){
    let v=C(),g=v.getContext('2d');
    g.scale(2,2);
    poly(g,path);
    g.clip();
    g.drawImage(raw,0,0,768,512);
    return v}
  // Polygon coordinates use a 768 × 512 grid at half resolution.
  const leftHead=[80,0,367,0,367,211,339,209,324,198,314,205,315,244,308,256,287,259,277,265,233,265,208,260,209,281,166,281,148,267,80,250];
  const rightHead=[370,0,659,0,662,213,619,203,610,210,591,264,573,268,571,282,545,281,545,260,516,269,479,268,429,272,368,235];
  const objs=[];
  for(let side=0;side<=1;side++){
    let head=layer(side?rightHead:leftHead);
    let tailPath=side?[589,366,619,360,620,315,704,310,707,412,610,411,601,399,601,389,589,380]:[63,304,160,301,161,369,172,373,164,391,153,407,73,415];
    let armPath=side?[552,323,571,295,582,292,590,270,591,269,604,235,617,205,695,218,662,264,630,307,614,358,575,359]:[306,278,310,262,316,244,318,219,313,209,324,201,356,220,360,290,338,336,314,330,304,316];
    let arm=layer(armPath),tail=layer(tailPath);
    let body=layer(side?[397,225,621,228,623,462,397,462]:[138,224,355,224,357,461,142,461]);
    let b=body.getContext("2d");
    for(let path of [side?rightHead:leftHead,tailPath,armPath]){b.save();
      poly(b,path);
      b.clip();
      b.clearRect(0,0,768,512);
      b.restore()}
    let boots=layer(side?[442,443,580,443,580,502,442,502]:[185,443,311,443,312,502,185,502]);
    objs.push({head,body,arm,tail,boots})
  }
  // Static stage and foot shadows.
  let bg=C(),g=bg.getContext('2d');
  g.scale(2,2);
  let grd=g.createRadialGradient(390,212,34,390,240,458);
  grd.addColorStop(0,'#141745');
  grd.addColorStop(1,'#060b35');
  g.fillStyle=grd;
  g.fillRect(0,0,768,512);
  for(let x of [245,512]){
    g.fillStyle='#384d9a';
    for(let y=-14;y<=14;y+=2){
      let w=4*Math.round(23*Math.sqrt(1-y*y/220));
      g.fillRect(x-w,483+y,2*w,2)}}
  c.scale(2,2);
  function draw(v){
    c.drawImage(v,0,0,768,512)}
  function pivot(x,y,a){
    c.translate(x,y);
    c.rotate(a);
    c.translate(-x,-y)}
  function pulse(x,w){
    return exp(-(x*x)/(w*w))}
  function wink(){
    const v=[500,197,507,196,544,201,557,206,556,215,542,227,524,225,505,222,504,208,499,207];
    poly(c,v);
    c.fillStyle='#ffdbd5';
    c.fill();
    for(let [x,y,w,h] of [[499,213,5,3],[502,211,6,4],[507,208,7,5],[514,206,15,5],[528,208,9,5],[537,211,12,5],[547,209,6,4],[551,206,5,4]]){
      c.fillStyle='#301536';
      c.fillRect(x,y,w,h)}
    c.fillStyle='#ff9f9f';
    for(let i=0;i<4;i++)c.fillRect(527+5*i,221,2,3)
  }
  // t is measured in seconds. The two actors share a six-second cycle.
  function render(t){
    let u=t*T/6;
    draw(bg);
    for(let [x,y,d] of [[74,94,1],[91,265,2],[676,103,3],[690,287,4],[124,296,0],[656,74,5]]){
      c.save();
      c.globalAlpha=.65+.35*cos(u*2+d);
      pix(c,x,y+3*sin(u+d),4+Math.round(2*sin(2*u+d)),d%2?'#ffea94':'#b6e3ff');
      c.restore()
    }
    for(let i=0;i<2;i++){
      let {boots,tail,arm,head,body}=objs[i],x=i?509:247;
      const lift=pulse(t-2.25,.52),dip=pulse(t-1.46,.34),notice=pulse(t-3.45,.42);
      let bob=1.6*sin(u*2+i*2)+(i?4*dip-5*lift:2.6*pulse(t-1,.65)-2*notice);
      c.save();
      pivot(i?609:155,395,(i?-1:1)*(.145*sin(3*u+i*2)+.036*cos(6*u+i)+.16*lift));
      draw(tail);
      c.restore();
      draw(boots);
      c.save();
      c.translate(0,bob);
      c.fillStyle='#302043';
      c.fillRect(x-26,246,51,46);
      c.fillStyle='#efdaec';
      c.fillRect(i?548:302,i?313:280,19,25);
      draw(body);
      c.save();
      pivot(x,263,(i?1:-1)*(.015*sin(2*u+i)+.053*lift-.03*dip+.038*notice));
      draw(head);
      if(i&&t>2&&t<2.65)wink();
      if(!i&&t>3.28&&t<3.95){
        const k=(t-3.28)/.67;
        c.globalAlpha=sin(k*Math.PI);
        pix(c,237+k*35,233-15*k,7,'#ffffff');
        c.globalAlpha=1}
      c.restore();
      c.save();
      if(i){pivot(569,338,-.07*cos(u*2)-.29*dip+.0*lift+.17*notice);
        c.translate(3*lift,-10*lift)}else{pivot(321,291,.053*sin(2*u)+.12*dip-.13*notice);
        c.translate(0,2-6*notice)}
      draw(arm);
      if(i){
        c.globalAlpha=lift;
        c.fillStyle="#ffe98f";
        for(let j=0;j<3;j++){
          c.save();
          c.translate(665,204);
          c.rotate(-.95+.51*j);
          c.fillRect(4,-2,13,5);
          c.restore()}pix(c,654,224,9,'#fff1a9');
        pix(c,618,206,7,'#ebfdff');
        pix(c,666,246,5,'#fff');
        c.globalAlpha=1}
      c.restore();
      c.restore()
    }
  }
  for(let n=0;n<180;n++){
    if(!process.argv[2] && ![0,44,68,103].includes(n)) continue;
    render(n/30);
    if(!process.argv[2]){
      fs.writeFileSync('frame-'+n+'.png',out.toBuffer('image/png'));
    }else{
      const buf=out.data();
      let o=0;
      while(o<buf.length) o+=fs.writeSync(1,buf,o,buf.length-o);
    }
  }
})().catch(error=>{
  console.error(error);process.exitCode=1;});
