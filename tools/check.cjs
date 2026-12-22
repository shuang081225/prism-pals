// Optional rendering test. No dependencies are needed by the browser demo.
const assert = require('node:assert/strict');
const {createCanvas} = require('@napi-rs/canvas');
global.document = {createElement: () => createCanvas(1, 1)};
require('../src/prism-pals.js');
const canvas = createCanvas(1, 1);
const player = PrismPals.create(canvas, {autoplay: false});
const ctx = canvas.getContext('2d');
const pixels = () => ctx.getImageData(0, 0, 544, 344).data;
assert(player.paused);
assert.throws(() => player.setSpeed(0), RangeError);
assert.throws(() => player.seek(NaN), TypeError);
player.seek(0);
const first = pixels();
player.seek(12);
assert.deepEqual(first, pixels());
for (let i = 0; i < 720; i++) {
  player.seek(i / 60);
  assert(pixels().some((value, n) => n % 4 === 3 && value > 100), 'Empty frame ' + i);
}
player.destroy();
assert(!pixels().some(Boolean));
console.log('720 frames OK. Loop boundary, validation and cleanup passed.');
