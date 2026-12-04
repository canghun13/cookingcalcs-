import glob,re,json
from playwright.sync_api import sync_playwright
files=[f for f in sorted(glob.glob('blog/*.html')+glob.glob('tools/*.html')+glob.glob('guides/*.html')) if 'refresh' not in open(f).read() and re.search(r'<main.*?(<input[^>]*type="number"|<input[^>]*type="text").*?</main>',open(f).read(),re.S)]
BAD=re.compile(r'NaN|Infinity|undefined|null\b|-\d|−\d')
res={}
with sync_playwright() as p:
    b=p.chromium.launch()
    for f in files:
        pg=b.new_page(viewport={'width':1280,'height':900}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:80]))
        pg.goto('http://localhost:8765/'+f); pg.wait_for_timeout(150)
        base=pg.evaluate('document.querySelector("main").innerText')
        ids=pg.eval_on_selector_all('main input[type=number]','e=>e.filter(x=>x.offsetParent!==null).map(x=>x.id||x.name||"")')
        n=len(pg.query_selector_all('main input[type=number]'))
        probs=[]
        for k in range(n):
            for v in ['','0','-5']:
                pg.goto('http://localhost:8765/'+f); pg.wait_for_timeout(80)
                els=pg.query_selector_all('main input[type=number]')
                el=els[k]
                if not el.is_visible(): continue
                try:
                    el.fill(v); el.dispatch_event('input'); el.dispatch_event('change'); el.press('Tab')
                except Exception as e: continue
                pg.wait_for_timeout(60)
                txt=pg.evaluate('document.querySelector("main").innerText')
                # new suspicious tokens that were not in the base page
                newbad=set(m for m in re.findall(r'[^\n]{0,30}(?:NaN|Infinity|undefined)[^\n]{0,20}',txt))-set(re.findall(r'[^\n]{0,30}(?:NaN|Infinity|undefined)[^\n]{0,20}',base))
                neg=set(re.findall(r'(?<![\w–-])-\d[\d.,]*\s?(?:min|hr|h\b|°|g\b|cups?|oz|lb|ml|tbsp|tsp|\$|%|servings|people|eggs?)',txt))-set(re.findall(r'(?<![\w–-])-\d[\d.,]*\s?(?:min|hr|h\b|°|g\b|cups?|oz|lb|ml|tbsp|tsp|\$|%|servings|people|eggs?)',base))
                neg|=set(re.findall(r'\$-\d[\d.,]*',txt))-set(re.findall(r'\$-\d[\d.,]*',base))
                if newbad or neg: probs.append((k,el.get_attribute('id'),repr(v),sorted(newbad)[:2],sorted(neg)[:3]))
        if probs or errs: res[f]={'probs':probs[:6],'errs':sorted(set(errs))[:3]}
        pg.close()
    b.close()
json.dump(res,open('/home/claude/work/edge.json','w'),indent=1)
print(len(files),'pages with inputs;',len(res),'with problems')
for f,v in res.items(): print(f, v)
