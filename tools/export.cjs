// Run from the project root. This exports an independent, script-free SVG.
const { createCanvas } = require('@napi-rs/canvas');
const fs = require('node:fs');
global.document = { createElement: () => createCanvas(1, 1) };
require('../src/prism-pals.js');
const canvas = createCanvas(1, 1);
const player = PrismPals.create(canvas, { autoplay: false });
const sheet = createCanvas(136 * 30, 86 * 12);
const ctx = sheet.getContext('2d');
ctx.imageSmoothingQuality = 'high';
for (let i = 0; i < 360; i++) {
  player.seek(.35 + i / 30);
  ctx.drawImage(canvas, i % 30 * 136, Math.floor(i / 30) * 86, 136, 86);
}
const atlas = sheet.toBuffer('image/png').toString('base64');
fs.mkdirSync('assets', { recursive: true });
fs.writeFileSync('assets/prism-pals.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="136" height="86" viewBox="0 0 136 86" overflow="hidden">
<title>Prism Pals</title>
<style>
@keyframes cols { to { transform:translateX(-4080px) } }
@keyframes rows { to { transform:translateY(-1032px) } }
@media (prefers-reduced-motion:no-preference) {
  g { animation:rows 12s steps(12,end) infinite }
  image { animation:cols 1s steps(30,end) infinite }
}
</style>
<g><image width="4080" height="1032" href="data:image/png;base64,${atlas}"/></g>
</svg>\n`);
