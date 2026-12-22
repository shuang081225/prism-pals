// Input bar wrapper must be positioned, with overflow visible.
function mountTide(anchor,key='prism.tide'){
 const stage=document.createElement('canvas');
 const read=(name,fallback)=>{try{return localStorage.getItem(key+name)??fallback}catch{return fallback}};
 const save=(name,value)=>{try{localStorage.setItem(key+name,value)}catch{}};
 let pos=Math.min(1,Math.max(0,Number(read('.offset',.9))||0)),span;
 Object.assign(stage.style,{position:'absolute',zIndex:'4',touchAction:'none',cursor:'grab',clipPath:'inset(0 0 0 52%)'});
 anchor.appendChild(stage);
 function sync(){
   const k=Math.min(1.72,anchor.clientWidth/195);
   span=Math.max(0,anchor.clientWidth-132*k);
   Object.assign(stage.style,{left:(66*k+pos*span-245*k)+'px',width:320*k+'px',height:152*k+'px',bottom:'calc(100% - '+(4*k)+'px)'});
 }
 const rail={get:()=>pos,slide(start,dx){pos=Math.min(1,Math.max(0,start+dx/Math.max(1,span)));sync()},
   commit(x){pos=x;sync();save('.offset',pos)}};
 const observer=new ResizeObserver(sync);observer.observe(anchor);sync();
 const pet=PrismPals.create(stage,{interactive:true,rail,initialRole:read('.role','work')});
 function setWorking(on){pet.setWorking(on);if(!on)save('.role',pet.role)}
 const visible=()=>document.hidden?pet.pause():pet.play();
 document.addEventListener('visibilitychange',visible);
 return {pet,rail,stage,setWorking,destroy(){observer.disconnect();document.removeEventListener('visibilitychange',visible);pet.destroy();stage.remove()}}
}
