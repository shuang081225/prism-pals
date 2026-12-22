from pathlib import Path
import base64, io, json, os
from PIL import Image
os.chdir(Path(__file__).resolve().parent)
cfg=json.loads(Path('layout.json').read_text())
raw=Path('../ocean/assets/chat.svg').read_text(encoding='utf8').split('base64,')[1].split('"')[0]
a=Image.open(io.BytesIO(base64.b64decode(raw))).convert('RGBA')
assert a.size==(6120,1806)
home=Path('plugin/assets/home.svg').read_text(encoding='utf8')
def part(x,y):return home[home.index(x):home.index(y)]
def enc(im,fmt,**kwargs):
 f=io.BytesIO();im.save(f,fmt,**kwargs);return base64.b64encode(f.getvalue()).decode()
bg=enc(Image.open('tide-bg.png').convert('RGB'),'WEBP',quality=90)
defs=part('<defs>','</defs>')+'</defs>'
ring=part('<g transform="translate(812','<g class="rear').replace('opacity="{}"'.format(cfg["homeOpacity"]),'opacity="{}"'.format(cfg["chatStarOpacity"]))+part('<g class="rotate','<g class="front')+'</g>'
svg='''<svg xmlns="http://www.w3.org/2000/svg" width="1624" height="1128" viewBox="0 0 1624 1128">
<style>
@keyframes cols{to{transform:translateX(-6120px)}}
@keyframes rows{to{transform:translateY(-1806px)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes arrive{from{opacity:0}to{opacity:1}}
@keyframes swimA{0%{transform:translate(443px,449px) scale(4);opacity:.85}35%{transform:translate(590px,623px) scale(4.3);opacity:.92}70%{transform:translate(991px,715px) scale(4)}90%{opacity:.94}100%{transform:translate(1285px,866px) scale(3.6);opacity:0}}
@keyframes swimB{0%{transform:translate(1180px,190px) scale(3.6);opacity:.85}48%{transform:translate(1450px,500px) scale(4);opacity:.95}80%{transform:translate(1360px,795px) scale(3.7);opacity:.8}100%{transform:translate(1285px,858px) scale(.7);opacity:0}}
.swimmer{opacity:0}
@media(prefers-reduced-motion:no-preference){
.a{animation:swimA 2.5s ease-in-out both}
.b{animation:swimB 2.25s ease-in-out both}
.dock{animation:arrive .32s 2.23s both}
.rows{animation:rows 14s steps(14,end) 2.35s infinite}
.cols{animation:cols 1s steps(30,end) 2.35s infinite}
.rotate{animation:spin 30s linear infinite}
}
</style>'''+defs+'<image width="1624" height="1128" href="data:image/webp;base64,'+bg+'"/>'+ring+'''
<g class="swimmer a"><use href="#work" transform="scale(-1 1)"/></g>
<g class="swimmer b"><use href="#show"/></g>
<defs><clipPath id="dockBox"><rect width="204" height="129"/></clipPath></defs>
<g class="dock" transform="translate(1042 634) scale(2.5)"><g clip-path="url(#dockBox)"><g class="rows"><image class="cols" width="6120" height="1806" style="image-rendering:pixelated" href="data:image/png;base64,ATLAS"/></g></g></g></svg>'''
k=cfg['dockScale']
x=cfg['dockCenterX']-102*k
y=cfg['dockBottom']-129*k
assert k>0 and x>=0 and y>=0 and x+204*k<=1624 and y+129*k<=1128
svg=svg.replace('translate(1042 634) scale(2.5)',f'translate({x:g} {y:g}) scale({k:g})')
svg=svg.replace('1285px,866px',f'{x+97.2*k:g}px,{y+92.8*k:g}px').replace('1285px,858px',f'{x+97.2*k:g}px,{y+89.6*k:g}px')
for c in [48,40,36,32]:
 v=svg.replace('ATLAS',enc(a.quantize(c),'PNG',optimize=True))
 print(c,len(v))
 if len(v.encode())<524288:break
assert len(v.encode())<524288
Path('plugin/assets/Ocean-Landing.svg').write_bytes(v.encode())
