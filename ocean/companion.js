// Use only in an owned HTML view or a supported web surface.
(function(root){
  root.mountPrismCompanion = function(anchor) {
    if (!anchor || getComputedStyle(anchor).position==='static')
      throw new Error('Supply a positioned wrapper around the composer');
    if(anchor.querySelector('[data-prism-pet]'))throw new Error('Already mounted');
    const canvas=document.createElement('canvas');
    canvas.dataset.prismPet='';
    canvas.setAttribute('aria-label','海豚搭档，可以连戳四次、长按或拖动');
    Object.assign(canvas.style,{position:'absolute',right:'0',bottom:'100%',
      width:'min(100%, 448px)',height:'auto',aspectRatio:'320 / 152',
      display:'block',touchAction:'none',userSelect:'none',zIndex:'2'});
    anchor.appendChild(canvas);
    const pet=root.PrismPals.create(canvas,{interactive:true});
    let frame=0, state="";
    function monitor(t){
      if(state!==pet.state){
        state=pet.state;
        canvas.dispatchEvent(new CustomEvent('prism-motion',{detail:state}));
      }
      frame=requestAnimationFrame(monitor)
    }
    function visibility(){
      cancelAnimationFrame(frame);
      if(document.hidden){pet.pause();return}
      pet.play();frame=requestAnimationFrame(monitor)
    }
    document.addEventListener('visibilitychange',visibility);visibility();
    return {canvas,pet,destroy(){
      document.removeEventListener('visibilitychange',visibility);
      cancelAnimationFrame(frame);pet.destroy();canvas.remove()
    }}
  };
})(globalThis);
