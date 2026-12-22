const assert=require('node:assert/strict'),fs=require('fs');
const {createCanvas}=require('@napi-rs/canvas');
const handlers={},store={};let time=0,tick,resize;
global.requestAnimationFrame=f=>{tick=f;return 1};global.cancelAnimationFrame=()=>{};
global.localStorage={getItem:k=>store[k],setItem:(k,v)=>store[k]=v};
global.ResizeObserver=class{constructor(f){resize=f} observe(){} disconnect(){}};
global.window={addEventListener(){},removeEventListener(){}};
global.document={...window,createElement(){
 const cv=createCanvas(1,1);return Object.assign(cv,{style:{},setPointerCapture(){},remove(){},addEventListener(k,f){handlers[k]=f},removeEventListener(){},
 getBoundingClientRect(){return {left:parseFloat(cv.style.left),top:0,width:parseFloat(cv.style.width),height:parseFloat(cv.style.height)}}})
}};
require('./pet.js');
const mount=Function(fs.readFileSync(__dirname+'/dock.js','utf8')+';return mountTide')();
const anchor={clientWidth:900,appendChild(){}};
let obj=mount(anchor);
function wait(n){for(let i=0;i<n;i++)tick(time+=16)}
function drag(dx,dy,cancel=false){
 wait(4);const r=obj.stage.getBoundingClientRect(),x=r.left+245*r.width/320,y=131*r.height/152;
 const pointer=(mode,clientX,clientY)=>handlers['pointer'+mode]({clientX,clientY,pointerId:8,button:0,preventDefault(){},timeStamp:time});
 pointer('down',x,y);wait(2);pointer('move',x+dx,y+dy);wait(6);assert.equal(obj.pet.state,'drag');
 pointer(cancel?'cancel':'up',x+dx,y+dy);wait(86)
}
drag(-1900,-600);assert.equal(obj.rail.get(),0);
drag(2000,400);assert.equal(obj.rail.get(),1);
drag(0,-420);assert.equal(obj.rail.get(),1);
drag(-300,0,true);assert.equal(obj.rail.get(),1);
drag(-200,0);const p=obj.rail.get();assert(p>0&&p<1);
anchor.clientWidth=330;resize();assert.equal(obj.rail.get(),p);
obj.destroy();obj=mount(anchor);assert.equal(obj.rail.get(),p);
obj.pet.seek(5.35);obj.setWorking(false);assert.equal(obj.pet.role,'work');
obj.setWorking(true);obj.pet.seek(5.9);obj.setWorking(false);assert.equal(obj.pet.role,'show');
obj.destroy();obj=mount(anchor);assert.equal(obj.pet.role,'show');
console.log('Rail bounds, vertical escape, cancellation, resize, handoff and persistence passed');
