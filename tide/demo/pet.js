// MIT License • Copyright (c) 2026 shuang081225
(function (root) {
  'use strict';

  function create(stage, options = {}) {
    const interactive = options.interactive === true;
    const cv = interactive ? document.createElement('canvas') : stage;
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
    function fish(x,y,d,t,w,h,j,blink,duetFace=false){
        const glasses=duetFace&&d===1, cheeky=duetFace&&d===-1;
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
        c.translate(f*(1-h)+look-(duetFace?1:0),b+stress*2-pride*2);
        for(let side of [-1,1]){
            let a=side*8; c.globalAlpha=1-w*.85; oval(a+side*2,4,3,1,'#ffd9e2');
            box(a+side*2,4,2,1,'#ffb5c9');
            c.globalAlpha=1;
            if(cheeky){
                const brow=side===1?-6:-5;
                box(a-2,brow,4,1,ink);box(a+(side===1?2:-3),brow+1,2,1,ink);
                box(a-3,-1,6,1.6,ink);box(a+side*3-1,-2,2,1.4,ink);
                if(!(resting&&blink)&&!(side===-1 && t>1.02 && t<1.27)){
                    box(a,0,2.3,2,ink);box(a,1.4,2,.7,'#8159ac');
                }
            }else if(glasses){
                if(pressure>.35)box(a-3,0,6,2,ink);else if(blink)box(a-2,0,5,1,ink);
                else{oval(a+1,0,1,2,ink);box(a+1,-1,1,1,white)}
                box(a-2,-4,4,1,ink);
            }else if(joy){
                box(a-3,0,2,2,ink);box(a-2,-1,2,2,ink);box(a-1,-2,3,2,ink);box(a+1,-1,2,2,ink);box(a+2,0,2,2,ink)
            } else if(stress>.42){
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
        if(cheeky){
            box(-5,1,2,1.5,ink);box(-4,2,2,1.5,ink);box(-2,3,5,1.5,ink);
            box(2,2,3,1.5,ink);box(4,1,2,1.5,ink);box(5,0,1,1,ink);
            if(t>.55&&t<1.58){box(-3,4,5,1,ink);box(-3,3,1,1,white)}
        }else if(glasses){
            if(wind>.3){oval(0,5,2,2,ink);box(-1,6,3,1,pink)}else box(-2,3,5,1,ink);if(joy)box(2,2,1,1,ink)
        }else if(joy){
            box(-3,1,7,2,ink);box(-2,3,5,2,ink);box(-1,4,3,1,'#ff9cb1')
        } else if(stress>.42){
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
        if(glasses||w>.01){
            if(glasses)w=1;
            c.globalAlpha=w;
            c.translate(0,-2*adjust-9*(1-w)+wind*(3+sin(t*14)));c.rotate(.18*wind);
            box(-3,-2,7,1,ink);
            for(let v of [-8,8])for(let m=-6; m<=6; m++)for(let n=-6; n<=6; n++){
                let a=m*m+n*n;
                if(a>=26&&a<=40)box(v+m,n-1,1,1,ink)
            }
            c.globalAlpha=1
        }
        c.restore();
        if(glasses)w=0;
        for(let e of [-1,1]){
            let reach=h*(1-pride)*(.15+.85*(e===1?1-gesture:gesture)); let ax=e*(13-5*w+6*reach+4*pride)+w*4,ay=10+w*6+e*tip*(1-stress)*(1+.45*panic)-13*reach-6*pride-2*w+2*stress; if (reachUp && e===1) {
              ax+=11*reachUp;ay-=14*reachUp;
              poly(lil,12,6,ax-2,ay-2,ax+2,ay+2,15,10);
              poly(snow,12,5,ax-2,ay-2,ax+1,ay+1,14,8);
            }
            if(e===1&&adjust>0){ay-=10*adjust;ax-=adjust*2}
            if(wind){
              ax+=e*(cheeky?9:5)*wind;ay-=wind*(cheeky?13+2*sin(t*7):7+7*sin(t*29+e*1.57));
              poly(lil,e*11,5,ax-2*e,ay-2,ax+2*e,ay+2,e*13,10);
              poly(white,e*11,4,ax-2*e,ay-2,ax+2*e,ay+1,e*13,8)
            }
            oval(ax,ay,4,3,'#b9b7d4');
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

    // Task-driven mode. Only the work clock selects a new performer.
    const rail=options.rail;
    let working=false, idleTime=0, resting=false, adjust=0;
    const leadAt=t=>{
      const k=Math.max(0,t%6-5);
      return (t>=6)!==(k*k*(1.61-.61*k)>=.46)
    };
    function setWorking(on){
      if(working===!!on)return;
      const star=leadAt(clock);
      working=!!on;
      clock=(star?6:0)+(working?.34:.85);
      idleTime=0;
      if(!action && party<0){render();present()}
    }
    function idle(star,t){
      c.clearRect(0,0,136,86);
      const u=t%9,breath=sin(t*2.2), nod=pulse(u,6.1,.72);
      const tilt=star?.08*sin(t*1.8)-.22*nod:.15*nod;
      const y=65+.54*breath;
      look=star?sin(1.7*t):2.1*sin(.8*t);
      wind=panic=stress=gesture=pride=pressure=0;
      lag=sin(2*t);now=1.2+.58*sin(t*1.6);
      adjust=star?0:pulse(u,2.15,.28);
      resting=true;
      c=layer;c.clearRect(0,0,96,80);
      fish(48,40,star?-1:1,star?u%4:t*.38,0,0,0,u%3.75<.13||(!star&&nod>.62),true);
      resting=false;adjust=0;c=screenCtx;
      stamp(68,y,1-.016*breath,1+.016*breath,tilt,1);
      if(star){
        const glint=.5+.5*sin(t*3.7);
        spark(42,51+R(3*sin(t*2)),1+R(2*glint),gold);
        if(u>5.5&&u<7.2)spark(88,38,2,ice);
      }else if(nod>.55){
        box(88,43,5,1,lil);box(91,44,1,1,lil);box(90,45,1,1,lil);box(89,46,1,1,lil);box(88,47,5,1,lil)
      }
    }
    function basePose(t){if(working)ordinary(t);else idle(t>=6,idleTime)}
    function ordinary(t){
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


    let clock=options.initialRole==="show"?6.85:.85, speed=1, last=null, frame=null, count=0, since=99, party=-1;
    let reachUp=0, joy=false;
    const impact=.86;
    function poke(){
      if(party>=0 || action)return 0;
      count=since>1.25?1:count+1;
      since=0;
      if(count===4){party=0;count=0;return 4}
      return count;
    }
    const pulse=(t,center,width)=>Math.exp(-(((t-center)/width)**2));
    function duet(t){
      const mix=smooth(t/.23)*(1-smooth((t-1.81)/.35));
      if(mix<1){c.clearRect(0,0,136,86);c.save();c.globalAlpha=1-smooth(t/.13)*(1-smooth((t-2)/.16));c.drawImage(frozen,0,0,136,86);c.restore()}
      else c.clearRect(0,0,136,86);
      const a=clamp((t-.42)/.41), b=clamp((t-.94)/.41);
      const up=1-(1-a)**2-b*b, land=Math.max(0,t-1.35);
      const squeeze=smooth((t-.21)/.16)*(1-smooth((t-.37)/.13));
      const bounce=land>0?Math.exp(-8*land)*sin(23*land):0;
      const y=66-34*up+2.8*squeeze+6*bounce;
      const dx=31-8.4*smooth(a)+8.4*smooth(b);
      const stretch=-.16*squeeze+.105*sin(a*PI)+.09*sin(b*PI)-.27*bounce;
      reachUp=smooth((t-.5)/.30)*(1-smooth((t-1.02)/.29));
      joy=t>.65&&t<1.51;
      stress=panic=pride=look=gesture=0;now=t;
      lag=3*sin(PI*(a+b)) + 6*bounce;
      for(let d of [1,-1]){
        c=layer;layer.clearRect(0,0,96,80);
        fish(48,40,d,t,0,0,0,t>.29&&t<.43,true);
        c=screenCtx;
        let size=.8+.025*up;
        let lead=d===(clock<6?1:-1), move=lead?smooth(t/.32)*(1-smooth((t-1.64)/.41)):1;
        if(lead)size+=.2*(1-move);
        stamp(68-d*dx*move,y+(lead?0:13*(1-mix)),size/(1+stretch),size*(1+stretch),d*(.17*sin(PI*a)-.16*sin(PI*b)+.23*bounce),lead?smooth(t/.13)*(1-smooth((t-2)/.16)):mix);
      }
      reachUp=0;joy=false;
      const dt=t-impact;
      if(dt>=0&&dt<.84){
        const r=clamp(dt/.54), flash=pulse(dt,.065,.092);
        if(dt<.26){c.save();c.translate(68,27);c.scale(.18+flash,.18+flash);badge(0,0,1,0);c.restore()}
        for(let i=0;i<10;i++){
          let angle=i*PI/5+.18,dist=5+19*(1-(1-r)**3);
          c.globalAlpha=1-smooth(r);spark(68+cos(angle)*dist,25+sin(angle)*dist+6*r*r,i%2?1:2,i%2?gold:bow[i%7])
        }
        c.globalAlpha=1;
        if(dt>.14){
          let fade=smooth((dt-.14)/.12)*(1-smooth((dt-.59)/.24));
          c.save();c.translate(68,23-14*dt);c.scale(fade,fade);
          for(let [i,w] of [[0,3],[1,4],[2,4],[3,3],[4,2],[5,1],[6,0]])box(-w,i,2*w+1,1,'#ff9dbe');
          box(-1,0,3,1,'#09090b');box(-2,1,1,1,white);c.restore()
        }
      }
    }
    const frozen=document.createElement('canvas');
    frozen.width=544;frozen.height=344;
    function render(){
      if(party>=0){duet(party);return}
      if(!count){basePose(clock);return}
      const kick=(.8+count*.22)*Math.exp(-8*since)*sin(22*since);
      c.clearRect(0,0,136,86);c.save();c.translate(68,82-5*kick);c.scale(1-.07*kick,1+.05*kick);c.translate(-68,-82);
      basePose(clock);c.restore();
      c.globalAlpha=1-smooth((since-.9)/.35);
      for(let i=0;i<4;i++)spark(53+i*10,19-(i===count-1?4*kick:0),i<count?3:1,i<count?gold:'#8b88ad');
      c.globalAlpha=1;
    }
    const W=320,H=152,homeX=245,homeY=131;
    if (interactive) { stage.width=W*4; stage.height=H*4; }
    const scene=stage.getContext('2d');if (interactive) scene.scale(4,4);
    let hand=null,action=null,wind=0,pressure=0;
    const cap=(n,min,max)=>Math.max(min,Math.min(n,max));
    function point(e){
      const r=stage.getBoundingClientRect();
      return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}
    }
    function hit(p){
      if(party>=0||action)return false;
      const x=R((p.x-homeX+68)*4), y=R((p.y-homeY+65)*4);
      if(x<0||y<0||x>=544||y>=344)return false;
      const a=screenCtx.getImageData(Math.max(0,x-10),Math.max(0,y-10),20,20).data;
      for(let j=3;j<a.length;j+=4)if(a[j]>64)return true;
      return false
    }
    function down(e){
      if(hand||e.button!==0||e.isPrimary===false)return;
      const p=point(e);if(!hit(p))return;
      e.preventDefault(); stage.setPointerCapture(e.pointerId);
      hand={...p,id:e.pointerId,px:e.clientX,py:e.clientY,origin:rail?.get(),stamp:e.timeStamp,age:0};
      stage.style.cursor='grabbing';play()
    }
    function engage(kind){
      count=0;since=99;
      if(!action)action={star:leadAt(clock),x:homeX,y:homeY,vx:0,vy:0,tilt:0,q:0,t:0};
      Object.assign(action,{kind,tx:homeX,ty:homeY});
    }
    function move(e){
      if(!hand){stage.style.cursor=hit(point(e))?'grab':'default';return}
      if(e.pointerId!==hand.id)return;
      if(action?.kind!=='drag'&&Math.hypot(e.clientX-hand.px,e.clientY-hand.py)>=7)engage('drag');
      if(action?.kind==='drag'){
        if(rail){
          rail.slide(hand.origin,e.clientX-hand.px);
          action.tx=homeX;action.ty=homeY;return
        }
        let p=point(e);action.tx=cap(homeX+p.x-hand.x,38,W-38);
        action.ty=cap(homeY+p.y-hand.y,33,homeY);
      }
    }
    function end(e,cancel=false){
      if(!hand||e.pointerId!==hand.id)return;
      if(!cancel)move(e);
      const age=Math.max(hand.age,(e.timeStamp-hand.stamp)/1000);
      if(rail&&action?.kind==='drag')rail.commit(cancel?hand.origin:rail.get());
      hand=null;stage.style.cursor='grab';
      if(!action&&!cancel&&age>=.22){engage('hold');action.q=clamp((age-.2)/1.14)}
      if(!action){if(!cancel)poke();return}
      const a=action;
      Object.assign(a,{kind:a.kind==='drag'?'return':'jump',time:0,ox:a.x,oy:a.y,
        ax:cap(a.vx,-350,350),ay:cap(a.vy,-220,220),lean:a.tilt,power:a.q,
        duration:.44+.35*a.q});
    }
    const cleanups = [];
    function listen(target, name, handler) {
      target.addEventListener(name, handler);
      cleanups.push(() => target.removeEventListener(name, handler));
    }
    if (interactive) {
      const cursor = stage.style.cursor;
      cleanups.push(() => { stage.style.cursor = cursor; });
      listen(stage, 'pointerdown', down);
      listen(stage, 'pointermove', move);
      listen(stage, 'pointerup', e => end(e));
      for (const name of ['pointercancel', 'lostpointercapture']) {
        listen(stage, name, e => end(e, true));
      }
      listen(stage, 'contextmenu', e => e.preventDefault());
      listen(window, 'blur', () => {
        if (hand) end({pointerId: hand.id, timeStamp: performance.now()}, true);
      });
    }

    function animate(dt){
      if(hand){hand.age+=dt;if(!action&&hand.age>=.22)engage('hold')}
      const a=action;if(!a)return;
      a.t+=dt;
      if(a.kind==='hold'){
        a.q=.12*smooth((hand.age-.22)/.1)+.88*smooth((hand.age-.22)/1.1)
      }else if(a.kind==='drag'){
        a.q*=Math.exp(-16*dt);
        const ox=a.x,oy=a.y;
        a.x+=(a.tx-a.x)*(1-Math.exp(-31*dt));a.y+=(a.ty-a.y)*(1-Math.exp(-31*dt));
        a.vx=(a.x-ox)/Math.max(dt,.001);a.vy=(a.y-oy)/Math.max(dt,.001);
        a.tilt+=(cap(a.vx/800,-.49,.49)-a.tilt)*(1-Math.exp(-10*dt))
      }else{
        a.time+=dt*speed;
        if(a.time>(a.kind==='jump'?a.duration:.58)+.66)action=null
      }
    }
    function present(){
      if (!interactive) return;
      scene.clearRect(0,0,W,H);
      const a=action;
      if(!a){scene.drawImage(cv,homeX-68,homeY-65,136,86);return}
      let {x,y,q,tilt,t,star}=a, sx=1,sy=1,land=-1,flight=0;
      wind=0;pressure=0;
      if(a.kind==='jump'){
        const p=clamp(a.time/a.duration);
        q=a.power*(1-smooth(p/.105));land=a.time-a.duration;
        flight=sin(PI*p);
        y-=4*p*(1-p)*(33+61*a.power);
        x+=sin(PI*2*p)*5;
        tilt=(star?-1:1)*2*PI*smooth((p-.06)/.87);
        sy+=.2*pulse(p,.13,.085)+.1*pulse(p,.94,.08);
        sx=1/sy
      }else if(a.kind==='return'){
        const p=clamp(a.time/.58),blend=smooth(p),curve=.58*p*(1-p)**2;
        land=a.time-.58;
        x=cap(a.ox+(homeX-a.ox)*blend+a.ax*curve,36,W-36);
        y=cap(a.oy+(homeY-a.oy)*p*p+a.ay*curve-13*sin(PI*p),31,homeY);
        tilt=a.lean*(1-blend)+.24*sin(PI*p);
        wind=1-blend;q*=1-blend
      }else if(a.kind==='drag'){wind=1;tilt+=.09*sin(t*9)}
      if(land>=0){
        let bounce=Math.exp(-6.6*land)*sin(24*land);
        sy=1-.34*bounce;sx=1/sy;tilt=.19*bounce;
        y=homeY+16*(1-sy)-8*pulse(land,.20,.065)
      }
      pressure=q;
      sx*=1+.55*q;sy*=1-.66*q;y+=10.55*q;
      let fade=smooth(t/.12)*(1-smooth((land-.44)/.22));
      scene.globalAlpha=1-fade;scene.drawImage(cv,homeX-68,homeY-65,136,86);scene.globalAlpha=1;
      c=scene;
      c.globalAlpha=.23*fade;oval(x,149,Math.max(5,R(19*sx*(.5+.5*y/homeY))),1,'#ac96ff');c.globalAlpha=1;
      if(wind>.02){
        for(let i=0;i<4;i++){
          const z=(i*.27+t*1.5)%1;
          c.globalAlpha=wind*sin(PI*z)*.85;
          let X=x+(i%2?1:-1)*(24+z*12),Y=y-18+i*9;
          if(star)spark(X,Y,2,gold);else poly(ice,X,Y-4,X+2,Y,X,Y+2,X-2,Y)
        }c.globalAlpha=1
      }
      if(land>=0&&land<.36){for(let i of [-1,1]){spark(x+i*(21+land*42),141-10*sin(land*9),R(3*(1-land/.36)),gold)}}
      stress=star?0:q;pride=panic=look=gesture=0;now=t;lag=tilt*.5+sin(t*12)*wind+q*3;
      layer.clearRect(0,0,96,80);c=layer;
      fish(48,40,star?-1:1,t,0,0,0,false,true);
      c=scene;stamp(x,y,sx,sy,tilt,fade);
      c=screenCtx;wind=pressure=0;
    }

    function paint(time){
      const dt=last===null?0:Math.max(0,Math.min(.08,(time-last)/1000));
      last=time;
      animate(dt);
      if(action){present();frame=requestAnimationFrame(paint);return}
      if(party>=0){
        if(party===0){basePose(clock);const fc=frozen.getContext('2d');fc.clearRect(0,0,544,344);fc.drawImage(cv,0,0)}
        party+=dt*speed;
        if(party>=2.16){party=-1;since=99}
      }else{
        if(working)clock=(clock+dt*speed)%12;else idleTime+=dt;
        since+=dt;if(since>1.25)count=0
      }
      render();present();frame=requestAnimationFrame(paint)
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
      action=hand=null;last = null; party=-1;count=0;since=99;
      render();present();
    }
    function setSpeed(rate) {
      if (!Number.isFinite(rate) || rate <= 0) throw new RangeError('Expected a positive speed');
      speed = rate;
    }
    render();present();
    if (options.autoplay !== false) play();
    return {
      play, pause, seek, setSpeed, poke, setWorking, get working(){return working},get role(){return leadAt(clock)?"show":"work"}, get state(){return action?.kind||(party>=0?"duet":"idle")},
      get paused() { return frame === null; },
      get time() { return clock; },
      destroy() {
        pause();
        cleanups.splice(0).forEach(remove => remove());
        if (hand && stage.hasPointerCapture?.(hand.id)) stage.releasePointerCapture(hand.id);
        hand = action = null;
        screenCtx.clearRect(0, 0, 136, 86);
        if (interactive) scene.clearRect(0, 0, W, H);
      }
    };
  }
  root.PrismPals = { create };
})(globalThis);
