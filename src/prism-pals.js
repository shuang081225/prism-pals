// MIT License • Copyright (c) 2026 shuang081225
(function (root) {
  'use strict';

  function create(cv, options = {}) {
    cv.width = 544;
    cv.height = 344;
    const screenCtx=cv.getContext('2d'),{sin, cos, PI, round: R}=Math;
    let c=screenCtx;
    const ink='#332d48',white='#fffefd',gold='#ffe4ac',bow=['#ffdfec','#fff7de','#e9defe','#dbf6ff','#c9e6ff','#e0daff','#ffeafa'];
    const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x));
    function box(x,y,w,h,k){
        c.fillStyle=k;
        c.fillRect(x,y,w,h)
    }

    // Pixel-art scanline fill.
    function poly(k,...p){
        let ys=p.filter((_,i)=>i%2);
        for(let y=Math.ceil(Math.min(...ys)); y<Math.max(...ys); y++){
            let a=[];
            for(let i=0,j=p.length-2; i<p.length; j=i,i+=2){
                let u=p[i+1],v=p[j+1];
                if((u>y)!=(v>y))a.push(R(p[i]+(y-u)*(p[j]-p[i])/(v-u)))
            }
            a.sort((a,b)=>a-b);
            for(let i=0; i<a.length; i+=2)box(a[i],y,a[i+1]-a[i],1,k)
        }
    }
    function oval(x,y,w,h,k){
        for(let j=-h; j<=h; j++){
            let a=R(w*Math.sqrt(1-j*j/(h+.35)**2));
            box(x-a,y+j,2*a+1,1,k)
        }
    }
    function spark(x,y,r,k){
        if(r<1)return;
        box(x-r,y,2*r+1,1,k);
        box(x,y-r,1,2*r+1,k);
        if(r>2)box(x-1,y-1,3,3,white)
    }
    const lil='#d6d3ed',shade='#b1afd4',ice='#c4e6ff',pink='#ffdbef',snow='#f7f6ff';
    function gem(x,y,r){
        poly(ice,x-r,y,x,y-r-1,x,y+r+1);
        poly(pink,x,y-r-1,x+r,y,x,y+r+1);
        poly('#dbd2fa',x-r,y,x,y,x,y+r+1);
        poly('#fff1cc',x,y,x+r,y,x,y+r+1);
        box(x,y,1,1,white)
    }

    // Four concave curves form the prismatic star.
    function badge(x,y,d,time){
        c.save();
        c.translate(x,y);
        c.scale(d,1);
        const r=6.75;
        c.beginPath();
        c.moveTo(0,-r);
        c.bezierCurveTo(.65,-2.75,2.75,-.65,r,0);
        c.bezierCurveTo(2.75,.65,.65,2.75,0,r);
        c.bezierCurveTo(-.65,2.75,-2.75,.65,-r,0);
        c.bezierCurveTo(-2.75,-.65,-.65,-2.75,0,-r);
        c.closePath();
        c.lineJoin="round";
        c.strokeStyle="#fffaf2";
        c.lineWidth=1.45;
        c.stroke();
        let g=c.createLinearGradient(-3.5,-4.5,3.5,3.8);
        ['#ff507a','#ff815a','#ffd353','#53d8ad','#39afff','#5862f8','#b16afa'].forEach((k,i)=>g.addColorStop(i/6,k));
        c.fillStyle=g;
        c.fill();
        c.lineWidth=.34;
        c.strokeStyle="#947ccc";
        c.stroke();
        c.clip();
        let a=-10+21*clamp((time-1.1)/.64);
        let l=c.createLinearGradient(a-1,-1,a+1,0);
        l.addColorStop(0,'#ffffff00');
        l.addColorStop(.5,'#ffffffbb');
        l.addColorStop(1,'#ffffff00');
        c.fillStyle=l;
        c.fillRect(-8,-8,16,16);
        c.restore()
    }

    // Draw one pearl mascot in local coordinates. Mirror it for the speaker.
    function fish(x,y,d,t,w,h,j,blink){
        let phase=t*2*PI,tail=R(2*sin(phase*.8)),tip=2*w*sin(phase*3),s=0,r=18-s,f=R(3*(1-j)),b=w*(1+sin(phase*2))-h*2;
        c.save();
        c.translate(R(x),R(y));
        c.scale(d,1);
        c.save();
        c.globalAlpha=1-smooth((j-.88)/.12);
        let v=0,o=0;
        c.translate(-12,11);
        c.rotate(-.105*sin(phase*.8)-.042*lag);
        c.translate(12,-11);
        poly(lil,-6,15,-14,15,-20,13,-24,10+o,-26,6+o,-27,1+v,-31,v,-34,-3+v,-35,-6+v,-30,-5+v,-27,-3+v,-26,-7+v,-22,-11+v,-22,-5+v,-24,v,-23,1+o,-21,1+o,-18,-1,-13,-5);
        poly(snow,-7,13,-14,13,-20,11,-23,9+o,-25,5+o,-26,v,-31,-1+v,-34,-5+v,-30,-4+v,-26,-2+v,-25,-7+v,-23,-9+v,-23,-5+v,-25,v,-23,2+o,-20,2+o,-14,-3);
        poly(white,-11,10,-18,10,-22,8+o,-24,5+o,-25,2+v,-22,3+o,-18,2,-12,-1);
        gem(-26,v,2);
        c.restore();
        c.translate(0,-s);
        let H=16+s;
        for(let k=-H; k<=H; k++){
            let width=R(r*Math.sqrt(1-(k/(H+.25))**2.0)*(1+k*.006));
            box(-width,k,2*width+1,1,k>H-2?shade:k>H-5?lil:k>H-8?'#e9e8f9':snow);
            if(k>-H&&k<H-2){
                let a=Math.max(0,width-2-R(4*Math.pow((k+H)/2/H,3)));
                box(-a+1,k,2*a,1,white)
            }
        }
        let z=-H;
        c.save();
        c.translate(0,z);
        c.rotate(.055*lag);
        c.translate(0,-z);
        poly(snow,-5,z+1,-6,z-2,-10,z-4,-6,z-5,-3,z-5,0,z-3,1,z+1);
        poly(lil,-7,z-4,-4,z-4,-1,z-2,0,z+1);
        c.restore();
        gem(11,H-6,2);
        if(stress>.001){
            c.save();
            c.globalCompositeOperation='source-atop';
            for(let i=-17; i<=4; i++){
                c.globalAlpha=stress*.82*clamp((5-i)/17);
                box(-19,i,39,1,'#6545a0')
            }
            c.globalAlpha=stress*.96;
            for(let i=0; i<6; i++){
                let len=[7,11,8,10,6,8][i];
                box(-14+i*2.5,-15,1.2,len*stress,'#6940a6')
            }
            c.restore()
        }
        badge(-6.25,-13.3,d,now);
        c.save();
        c.translate(f*(1-h)+look,b+stress*2-pride*2);
        for(let side of [-1,1]){
            let a=side*8; c.globalAlpha=1-w*.85; oval(a+side*2,4,3,1,'#ffd9e2');
            box(a+side*2,4,2,1,'#ffb5c9');
            c.globalAlpha=1;
            if(stress>.42){
                box(a-3,-1,7,1.5,ink);
                box(a-1,0,2,2,ink)
            } else if(w>.4){
                box(a-2+side,-4,4,1,ink);
                box(a-side*2-1,-3,3,1,ink);
                if(blink)box(a-2,1,5,1,ink); else oval(a,1,1,2,ink)
            } else if(pride>.48){
                box(a-3,-1,6,1.5,ink);
                box(a+side*3-1,-2,2,1.5,ink);
                box(a-1+side,-5,4,1,ink);
            } else if(blink){
                box(a-2,0,5,1,ink)
            } else {
                oval(a,-1,1,2,ink);
                box(a,-2,1,1,white);
                if(h>.5)box(a-2,-5+(side==1?1:0),4,1,ink)
            }
        }
        if(stress>.42){
            box(-3,3,6,1,ink)
        } else if(w>.4){
            box(-2,3,4,1,ink);
            for(let j of [-3,2])box(j,4,1,1,ink)
        } else if(pride>.4){
            box(-3,1,2,1,ink); box(-2,2,5,1.5,ink); box(3,1,2,1,ink);
            box(4,0,2,1,ink);
            box(5,-1,1,1,ink)
        } else if(h>.4){
            let talking=(now<1.43||now>1.63&&now<2.47)&&sin(25*now+sin(12*now))>-.28;
            box(-3,1,7,1,ink);
            box(3,0,2,1,ink);
            if(talking){
                box(-2,2,5,2,ink);
                box(-1,3,3,1,'#ff97ac')
            }
        } else{
            box(-3,1,1,1,ink);
            box(-2,2,2,1,ink);
            box(0,1,1,1,ink);
            box(1,2,2,1,ink);
            box(3,1,1,1,ink)
        }
        if(w>.01){
            c.globalAlpha=w;
            c.translate(0,-9*(1-w));
            box(-3,-2,7,1,ink);
            for(let v of [-8,8])for(let m=-6; m<=6; m++)for(let n=-6; n<=6; n++){
                let a=m*m+n*n;
                if(a>=26&&a<=40)box(v+m,n-1,1,1,ink)
            }
            c.globalAlpha=1
        }
        c.restore();
        for(let e of [-1,1]){
            let reach=h*(1-pride)*(.15+.85*(e===1?1-gesture:gesture)); let ax=e*(13-5*w+6*reach+4*pride)+w*4,ay=10+w*6+e*tip*(1-stress)*(1+.45*panic)-13*reach-6*pride-2*w+2*stress; oval(ax,ay,4,3,'#b9b7d4');
            oval(ax,ay-1,4,3,snow);
            oval(ax,ay-2,3,2,white);
            box(ax-1,ay+1,3,1,ice)
        }
        c.restore()
    }

    // The shared buffer is private to this player.
    const spr=document.createElement('canvas');
    spr.width=384;
    spr.height=320;
    const layer=spr.getContext('2d');
    layer.scale(4,4);
    screenCtx.scale(4,4);
    let lag=0,stress=0,panic=0,pride=0,look=0,now=0,gesture=0;

    // Move the high-resolution sprite with fractional coordinates to avoid jitter.
    function stamp(x,y,sx,sy,angle,alpha){
        c.save();
        c.globalAlpha=clamp(alpha);
        c.translate(x,y);
        c.rotate(angle);
        c.scale(sx,sy);
        c.imageSmoothingEnabled=true;
        c.drawImage(spr,-48,-40,96,80);
        c.restore()
    }

    // Expressions and props share a local clock, independent of the entrance motion.
    function actor(star,u,x,y,scale,angle,alpha,stretch){
        if(alpha<=0)return;
        let t=Math.min(4.45,u),work=star?0:smooth((u-.45)/.32)*(1-smooth((u-4)/.32)),show=star?smooth((u-.5)/.35)*(1-smooth((u-4)/.32)):0;
        now=u;
        stress=star?0:smooth((u-2.55)/.22)*(1-smooth((u-3.91)/.32));
        panic=work*smooth((u-.95)/1.36)*(1-smooth((u-2.42)/.16));
        pride=show*smooth((u-2.48)/.35);
        gesture=smooth((u-1.39)/.34);
        look=show*(1-pride)*3.4*(1-2*gesture);
        let tap=star?t:Math.min(2.56,t)+.65*Math.max(0,Math.min(2.56,t)-1.15)**2;
        x+=.52*sin(71*u)*panic;
        y+=1.35*pride*sin(7*u)+.62*sin(tap*19)*panic+1.5*stress-1.5*pride;
        if(show>0){
            for(let i of [-1,0,1]){
                let X=68+i*40+4*sin(t*3+i); c.globalAlpha=show*(.08+.11*pride); poly(i==0?gold:i<0?'#badfff':'#ffcfea',X-2,4,X+2,4,93+i*7,84,43+i*7,84);
                c.globalAlpha=show;
                box(X-4,2,9,3,'#727098');
                box(X-3,5,7,2,white)
            }
            c.globalAlpha=1;
            for(let i=0; i<9; i++)spark(68+34*cos(i*2.4),49+26*sin(i*2.4),R(pride*(2+sin(t*5+i*3))),i%2?gold:white)
        }
        layer.clearRect(0,0,96,80);
        c=layer;
        fish(48,40,star?-1:1,tap,work,show,0,(u>1.12&&u<1.23)||(u>4.41&&u<4.57));
        c=screenCtx;
        stamp(x,y-work*3-show*5,scale/(1+stretch),scale*(1+stretch),angle+.024*look+.155*pride+.035*pride*sin(7*u)+.055*stress,alpha);
        if(panic>.02){
            c.globalAlpha=panic;
            let Y=46+9*((u*1.65)%1);
            poly('#84dafa',86,Y-5,89,Y,88,Y+3,84,Y+3,83,Y);
            box(85,Y,1,2,white);
            for(let k=0; k<2; k++){
                let a=93+5*k;
                poly(gold,a,42-k*4,a+2,42-k*4,a+1,49-k*4,a-1,49-k*4);
                box(a-1,51-k*4,2,2,gold)
            }
            c.globalAlpha=1
        }
        if(show>.01){
            let l=show*(1-smooth((u-2.39)/.24));
            c.globalAlpha=l;
            let X=38+60*gesture,Y=32+1.3*sin(u*5);
            for(let i=0; i<2; i++){
                let k=i?'#302e4c':'#ede2ff';
                box(X-10,Y-6+i,21,13-2*i,k);
                box(X-12+i,Y-4,25-2*i,9,k)
            }
            poly('#ede2ff',X-4,Y+6,X+4,Y+6,X+(gesture>.5?-5:5),Y+10);
            if(gesture<.5){
                for(let i=0; i<3; i++)box(X-6+i*5,Y+3-i*2,3,2+i*2,[ice,lil,gold][i])
            } else{
                spark(X,Y,4,gold);
                box(X-7,Y,2,1,white);
                box(X+6,Y,2,1,white)
            }
            c.globalAlpha=1;
            for(let j=0; j<6; j++){
                let p=clamp((u-2.48-.165*j)/1.05);
                if(!p||p>=1)continue;
                let a=68+(j%2?-1:1)*(30+4*(j%3)+2*sin(p*6)),b=58-32*p;
                c.globalAlpha=sin(PI*p)**.5;
                let col=j%3?'#ffb2ca':'#ffdf9c';
                box(a-3,b-2,3,2,col);
                box(a+1,b-2,3,2,col);
                box(a-4,b,9,2,col);
                box(a-3,b+2,7,1,col);
                box(a-2,b+3,5,1,col);
                box(a-1,b+4,3,1,col);
                box(a,b+5,1,1,col);
                box(a-2,b-1,1,1,white);
                c.globalAlpha=1
            }
        }
        if(work>.02){
            c.globalAlpha=work;
            let z=85-work*7;
            box(55,z,34,5,'#52517c');
            box(56,z,32,3,'#b7c6eb');
            for(let i=0; i<8; i++)box(57+i*4,z+1,3,1,(i+Math.floor(tap*14))%4?'#45456e':white);
            box(57,z+4,30,1,'#8588af');
            if(stress>.1){
                c.globalAlpha=stress;
                for(let k=0; k<3; k++)if(t>2.66+.16*k)box(61+k*6,35,3,3,'#cab3ff')
            } else if(panic<.45){
                for(let i=0; i<3; i++)box(63+i*5,33+R(2*sin(t*6-i)),3,2,'#c8e4ff')
            }
            c.globalAlpha=1
        }
    }

    // Each performer has five seconds on stage and one second to hand over.
    function draw(t){
        c.clearRect(0,0,136,86);
        const star=t%12>=6,u=t%6;
        if(u<5){
            const prep=smooth((u-4.42)/.36),hold=smooth((u-4.21)/.21);
            const decay=Math.exp(-5.8*u),kick=decay*sin(14*u),hit=Math.exp(-9*u)*cos(25*u);
            const lift=smooth(u/.075)*(1-smooth((u-.075)/.15)),breath=sin(PI*1.6*u)*smooth(u/.8)*(1-hold);
            lag=6*Math.exp(-4.8*u)*sin(16*u-.75)+prep*1.5;
            let x=68+10*kick-6*prep,y=65+3.8*lift-4.4*Math.exp(-((u-.265)**2)/.006)+3*prep+.75*breath;
            let tilt=decay*(-.16*cos(14*u)+.38*sin(14*u))-.18*prep;
            let stretch=.11*hit-.18*lift+.07*Math.exp(-((u-.26)**2)/.006)-.16*prep-.021*breath;
            actor(star,u,x,y,1,tilt,1,stretch);
            return
        }
        const k=u-5,p=k*k*(1.61-.61*k),a=PI*p;
        const shift=sin(a),rush=sin(PI*Math.min(1,k/.45));
        function exitPose(){
            lag=1.5+4*rush;
            actor(star,5,62+36*shift,68-35*sin(a*.84),1-.42*p,-.18+.81*shift,1-smooth((p-.18)/.54),-.16+.16*smooth(k/.18)+.11*rush)
        }
        function arrival(){
            lag=-4.09*shift-4.09*p;
            actor(!star,0,68-32*shift,65-34*cos(a/2)-8*shift,.55+.45*smooth(p),-.16-.42*shift,smooth((p-.09)/.57),.11*p)
        }
        if(p<.46){
            arrival();
            exitPose()
        } else{
            exitPose();
            arrival()
        }
        for(let i=0; i<6; i++){
            let f=clamp((p-i*.022)*1.13);
            c.globalAlpha=sin(PI*f)**2*.84;
            spark(68+39*cos(PI*f+i*1.5),47+17*sin(PI*f+i*1.5),i%2?1:2,bow[i])
        }
        c.globalAlpha=1
    }

    let clock = 0.35, speed = 1, last = null, frame = null;
    function paint(time) {
      if (last !== null) clock = (clock + Math.min(0.08, (time - last) / 1000) * speed) % 12;
      last = time;
      draw(clock);
      frame = requestAnimationFrame(paint);
    }
    function pause() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      last = null;
    }
    function play() {
      if (frame === null) frame = requestAnimationFrame(paint);
    }
    function seek(seconds) {
      if (!Number.isFinite(seconds)) throw new TypeError('Expected seconds');
      clock = ((seconds % 12) + 12) % 12;
      last = null;
      draw(clock);
    }
    function setSpeed(rate) {
      if (!Number.isFinite(rate) || rate <= 0) throw new RangeError('Expected a positive speed');
      speed = rate;
    }
    draw(clock);
    if (options.autoplay !== false) play();
    return {
      play, pause, seek, setSpeed,
      get paused() { return frame === null; },
      get time() { return clock; },
      destroy() { pause(); screenCtx.clearRect(0, 0, 136, 86); }
    };
  }
  root.PrismPals = { create };
})(globalThis);
