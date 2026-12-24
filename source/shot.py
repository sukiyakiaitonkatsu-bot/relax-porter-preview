import sys
from playwright.sync_api import sync_playwright
base='http://127.0.0.1:8877/'
JS_BROKEN="Array.from(document.images).filter(i=>i.getAttribute('src') && i.complete && i.naturalWidth===0).map(i=>i.src)"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    def page(w,h,lang,mobile=False):
        ctx=b.new_context(viewport={'width':w,'height':h}, device_scale_factor=1, is_mobile=mobile, has_touch=mobile)
        pg=ctx.new_page(); errs=[]
        pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('requestfailed', lambda r: errs.append('FAIL '+r.url))
        pg.goto(base+'?lang='+lang, wait_until='networkidle'); pg.wait_for_timeout(2500)
        return pg, errs
    for lang,name in [('en','preview-hero-en.png'),('ja','preview-hero-ja.png'),('zh','preview-hero-zh.png')]:
        pg,errs=page(1440,900,lang)
        pg.screenshot(path=name)
        print(name, 'broken:', pg.evaluate(JS_BROKEN), 'errors:', errs)
    pg,errs=page(1440,900,'en')
    # load lazy images
    H=pg.evaluate('document.body.scrollHeight')
    for y in range(0,H,700):
        pg.evaluate(f'window.scrollTo({{top:{y},behavior:"instant"}})'); pg.wait_for_timeout(250)
    print('full broken:', pg.evaluate(JS_BROKEN), errs)
    pg.evaluate("document.querySelector('#features').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(1500)
    pg.screenshot(path='source/shots/features.png')
    pg.evaluate("document.querySelector('#equipment').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(1200)
    pg.screenshot(path='source/shots/equipment.png')
    pg.evaluate("document.querySelector('#spaces').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(1200)
    pg.screenshot(path='source/shots/spaces.png')
    pg.evaluate("document.querySelector('#craft').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(2000)
    pg.screenshot(path='source/shots/craft.png')
    pg.evaluate("document.querySelector('#materials').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(1200)
    pg.screenshot(path='source/shots/materials.png')
    pg.evaluate("document.querySelector('#specs').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(1200)
    pg.screenshot(path='source/shots/specs.png')
    pg.evaluate("document.querySelector('#story').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(1200)
    pg.screenshot(path='source/shots/story.png')
    pg.evaluate("document.querySelector('#lineup').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(1200)
    pg.screenshot(path='source/shots/lineup.png')
    pg.click('.card[data-item="beige"]'); pg.wait_for_timeout(800)
    pg.screenshot(path='source/shots/quickview.png')
    pg.click('#pdAdd'); pg.wait_for_timeout(300)
    pg.keyboard.press('Escape'); pg.click('#inqBtn'); pg.wait_for_timeout(800)
    pg.screenshot(path='source/shots/drawer.png')
    pg.keyboard.press('Escape')
    pg.evaluate("document.querySelector('#manifesto').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(800)
    pg.screenshot(path='source/shots/manifesto.png')
    pg,errs=page(390,844,'en',True)
    pg.screenshot(path='preview-mobile.png')
    print('mobile broken:', pg.evaluate(JS_BROKEN), errs, 'scrollW', pg.evaluate('document.documentElement.scrollWidth'))
    pg.evaluate("document.querySelector('#lineup').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(1500)
    pg.screenshot(path='source/shots/mobile-lineup.png')
    pg,errs=page(390,844,'ja',True)
    pg.screenshot(path='source/shots/mobile-ja.png')
    b.close()
