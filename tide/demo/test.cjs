const assert = require('node:assert/strict');
const {createCanvas} = require('@napi-rs/canvas');
global.document = {createElement: () => createCanvas(1, 1)};
const canvas = createCanvas(1, 1);
const events = new Map();
global.window = {
  addEventListener: (name, fn) => events.set(name, fn),
  removeEventListener: (name, fn) => { if (events.get(name) === fn) events.delete(name); }
};
Object.assign(canvas, window, {
  style: {}, setPointerCapture() {},
  getBoundingClientRect: () => ({left: 0, top: 0, width: 320, height: 152})
});
let tick, n = 0;
global.requestAnimationFrame = fn => { tick = fn; return 1; };
global.cancelAnimationFrame = () => {};
require('./pet.js');
const pet = PrismPals.create(canvas, {interactive:true,rail:{get:()=>.5,slide(){},commit(){}}});
function wait(frames) {
  for (let i=0; i<frames; i++) tick(n++ * 1000 / 60);
}
function pointer(type, x=245, y=131) {
  events.get('pointer'+type)({
    clientX:x, clientY:y, pointerId:1, button:0, preventDefault(){}, timeStamp:n*1000/60
  });
}
for (const offset of [.85, 6.85]) {
  pet.seek(offset); wait(2);
  pointer('down'); wait(87); assert.equal(pet.state, 'hold');
  pointer('up'); assert.equal(pet.state, 'jump');
  wait(110); assert.equal(pet.state, 'idle');
  pet.seek(offset);
  pointer('down'); wait(27); pointer('move',20,-60); wait(10);
  assert.equal(pet.state, 'drag');
  pointer('up',20,-60); assert.equal(pet.state, 'return');
  wait(90); assert.equal(pet.state,'idle');
  pet.seek(offset);
  pointer('down'); pointer('move',22,22); wait(10); pointer('cancel'); wait(90);
  assert.equal(pet.state,'idle');
  pet.seek(offset);
  for (let i=1; i<=4; i++) {
    pointer('down'); wait(3); pointer('up'); wait(8);
    assert.equal(pet.state, i===4 ? 'duet' : 'idle');
  }
  wait(135); assert.equal(pet.state,'idle');
}
pet.seek(0);
for(let i=0;i<930;i++){
  wait(1);
  assert.notEqual(pet.state,'duet');
}
function tap(x=245,y=131){
  pointer('down',x,y);wait(3);pointer('up',x,y);wait(5)
}
pet.seek(.85);
for(let i=0;i<4;i++)tap(5,5);
assert.equal(pet.state,'idle');
tap();tap();tap();wait(80);tap();
assert.equal(pet.state,'idle');
pet.seek(.85);pointer('down');pointer('move',251,131);
assert.equal(pet.state,'idle');
pointer('move',252,131);
assert.equal(pet.state,'drag');
pointer('up',252,131);wait(90);
assert.equal(pet.state,'idle');
pet.seek(.85);wait(435);assert.equal(pet.role,'work');
pet.setWorking(true);wait(390);assert.equal(pet.role,'show');
pet.setWorking(false);wait(460);assert.equal(pet.role,'show');
pet.setWorking(true);wait(389);pet.setWorking(false);assert.equal(pet.role,'work');
pet.destroy();
assert.equal(events.size,0);
console.log('Both characters passed press, jump, drag, return, cancel, high five and cleanup.');
