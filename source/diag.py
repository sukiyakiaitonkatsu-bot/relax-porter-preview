from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for lang in ['en','ja','zh']:
        pg=b.new_page(viewport={'width':1440,'height':900})
        pg.goto('http://127.0.0.1:8877/?lang='+lang, wait_until='networkidle'); pg.wait_for_timeout(1500)
        print(lang, pg.evaluate("""(()=>{const n=document.querySelector('.nav').getBoundingClientRect();const b=document.querySelector('.brand').getBoundingClientRect();const tl=document.querySelector('.header__tools').getBoundingClientRect();const h=document.querySelector('.hero__line');return {navRight:n.right, brandLeft:b.left, brandRight:b.right, toolsLeft:tl.left, heroLS:getComputedStyle(h).letterSpacing, heroFF:getComputedStyle(h).fontFamily, heroW:h.getBoundingClientRect().width}})()"""))
    b.close()
