import re,glob,os,html,sys,io
from playwright.sync_api import sync_playwright
from PIL import Image
import os as _o; ROOT=_o.path.dirname(_o.path.abspath(__file__)); OUT=ROOT+'/assets/og/p'
def cat(rel,title):
    r=rel.lower(); t=title.lower()
    if r.startswith('guides/'): return 'Guide','book'
    if 'word-problem' in r or 'culinary-math' in r or 'kitchen-math' in r or 'percentage' in r and 'word' in r: return 'Culinary math','calc'
    if 'cost' in r or 'budget' in r or 'price' in r or 'grocery' in r or 'meal-prep' in r: return 'Food costs','coin'
    if 'egg' in r: return 'Eggs','egg'
    if re.search(r'how-long|cook-time|cooking-time|roast|bake|grill|fry|reheat|timeline|temperature|temp|sit-out|altitude|pressure|slow-cooker|air-fryer|batch', r): return 'Cooking times & temps','thermo'
    if r.startswith('tools/') or 'calculator' in r or 'converter' in r: return 'Calculator','calc'
    return 'Conversions','cup'
ICON={
'thermo':'<rect x="60" y="0" width="44" height="230" rx="22" fill="none" stroke="#c0321c" stroke-width="7"/><rect x="74" y="80" width="16" height="150" fill="#e8412a"/><circle cx="82" cy="248" r="38" fill="#e8412a"/>',
'cup':'<path d="M0 20 L180 20 L162 260 L18 260 Z" fill="#fde8e5" stroke="#c0321c" stroke-width="7"/><path d="M180 70 Q240 75 238 150 Q236 215 170 215" fill="none" stroke="#c0321c" stroke-width="7"/><line x1="10" y1="80" x2="70" y2="80" stroke="#c0321c" stroke-width="5"/><line x1="14" y1="140" x2="60" y2="140" stroke="#c0321c" stroke-width="5"/><line x1="17" y1="200" x2="70" y2="200" stroke="#c0321c" stroke-width="5"/>',
'egg':'<ellipse cx="70" cy="170" rx="62" ry="82" fill="#fff" stroke="#c0321c" stroke-width="7"/><ellipse cx="190" cy="150" rx="70" ry="94" fill="#e8412a"/>',
'calc':'<rect x="10" y="0" width="190" height="270" rx="22" fill="#fff" stroke="#c0321c" stroke-width="7"/><rect x="34" y="26" width="142" height="56" rx="8" fill="#fde8e5"/>'+''.join(f'<rect x="{34+c*50}" y="{104+r*52}" width="40" height="38" rx="7" fill="{"#e8412a" if (r,c)==(2,2) else "#f3ddd8"}"/>' for r in range(3) for c in range(3)),
'coin':'<circle cx="120" cy="135" r="115" fill="#fde8e5" stroke="#c0321c" stroke-width="7"/><text x="120" y="182" text-anchor="middle" font-family="Gelasio" font-weight="700" font-size="140" fill="#c0321c">$</text>',
'book':'<path d="M0 30 Q60 10 120 30 L120 260 Q60 240 0 260 Z" fill="#fde8e5" stroke="#c0321c" stroke-width="7"/><path d="M120 30 Q180 10 240 30 L240 260 Q180 240 120 260 Z" fill="#fff" stroke="#c0321c" stroke-width="7"/>'+''.join(f'<line x1="{x}" y1="{y}" x2="{x+80}" y2="{y-6}" stroke="#e8a99c" stroke-width="5"/>' for x in (20,140) for y in (80,120,160,200)),
}
TPL='''<!doctype html><html><head><meta charset="utf-8"><style>
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1200px;height:630px;background:#faf6f1;font-family:Inter,sans-serif;position:relative;overflow:hidden}}
.bar{{position:absolute;left:0;top:0;bottom:0;width:24px;background:#e8412a}}
.logo{{position:absolute;left:96px;top:72px;display:flex;align-items:center;gap:18px;font-family:Gelasio,serif;font-size:38px;color:#2a2421}}
.mark{{width:58px;height:58px;border-radius:14px;background:#e8412a;display:flex;align-items:center;justify-content:center}}
.pill{{position:absolute;left:96px;top:170px;font-size:24px;font-weight:600;color:#c0321c;background:#fde8e5;border-radius:999px;padding:8px 22px;letter-spacing:.02em}}
h1{{position:absolute;left:96px;top:232px;width:{tw}px;font-family:Gelasio,serif;font-weight:700;color:#2a2421;line-height:1.12;font-size:{fs}px}}
.foot{{position:absolute;left:96px;bottom:56px;font-size:24px;color:#6b625c}} .foot b{{color:#c0321c;font-weight:700}}
.icon{{position:absolute;right:90px;top:170px;width:260px;height:300px}}
</style></head><body><div class="bar"></div>
<div class="logo"><div class="mark"><svg width="34" height="34" viewBox="0 0 34 34"><circle cx="14" cy="18" r="9" fill="none" stroke="#fff" stroke-width="4"/><line x1="21" y1="11" x2="30" y2="3" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg></div>CookingCalcs</div>
<div class="pill">{cat}</div><h1>{title}</h1>
<svg class="icon" viewBox="-10 -10 270 310">{icon}</svg>
<div class="foot"><b>cookingcalcs.com</b> &nbsp;·&nbsp; every formula shown, figures from USDA and published sources</div></body></html>'''
def pages():
    out=[]
    for f in sorted(glob.glob(ROOT+'/*.html')+glob.glob(ROOT+'/blog/*.html')+glob.glob(ROOT+'/tools/*.html')+glob.glob(ROOT+'/guides/*.html')):
        rel=os.path.relpath(f,ROOT); s=open(f).read()
        if 'http-equiv="refresh"' in s or rel in ('index.html','404.html'): continue
        if '<link rel="canonical"' not in s: continue
        t=re.search(r'<title>([^<]*)</title>',s).group(1)
        t=re.sub(r'\s*[–|-]\s*CookingCalcs.*$','',html.unescape(t)).strip()
        out.append((rel,t))
    return out
def slug(rel): return rel.replace('.html','').replace('/','-')
if __name__=='__main__':
    only=sys.argv[1:]
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_page(viewport={'width':1200,'height':630})
        n=0
        for rel,t in pages():
            if only and rel not in only: continue
            c,ic=cat(rel,t); L=len(t)
            fs=72 if L<=34 else 64 if L<=48 else 56
            pg.set_content(TPL.format(title=html.escape(t),cat=c,icon=ICON[ic],fs=fs,tw=740))
            # shrink until the title fits above the footer
            for _ in range(8):
                h=pg.evaluate('document.querySelector("h1").getBoundingClientRect().bottom')
                if h<=520: break
                fs-=4; pg.evaluate(f'document.querySelector("h1").style.fontSize="{fs}px"')
            png=pg.screenshot(type='png')
            im=Image.open(io.BytesIO(png)).convert('RGB').quantize(colors=96,method=Image.Quantize.MEDIANCUT)
            im.save(f'{OUT}/{slug(rel)}.png',optimize=True); n+=1
        b.close(); print('made',n)
