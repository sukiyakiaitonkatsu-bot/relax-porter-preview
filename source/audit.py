
import sys, json
from playwright.sync_api import sync_playwright
base = sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8877/'
JS = r"""
(() => {
  const out = [];
  document.querySelectorAll('img').forEach((im, i) => {
    const r = im.getBoundingClientRect();
    const cs = getComputedStyle(im);
    const vis = r.width > 2 && r.height > 2 && cs.visibility !== 'hidden' && cs.display !== 'none';
    const nat = im.naturalWidth && im.naturalHeight ? im.naturalWidth / im.naturalHeight : null;
    const ren = r.height ? r.width / r.height : null;
    const fit = cs.objectFit;
    const safe = fit === 'cover' || fit === 'contain' || fit === 'scale-down';
    const dev = nat && ren ? Math.abs(ren / nat - 1) : null;
    const path = []; let e = im; while (e && e !== document.body) { path.unshift(e.tagName.toLowerCase() + (e.id?'#'+e.id:'') + (e.className && typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):'')); e = e.parentElement; }
    out.push({i, src:(im.currentSrc||im.getAttribute('src')||'').split('/').pop(), vis, hiddenAncestor: !!im.closest('[hidden]'), fit, nat: nat && +nat.toFixed(3), ren: ren && +ren.toFixed(3), w: Math.round(r.width), h: Math.round(r.height), nw: im.naturalWidth, nh: im.naturalHeight, dev: dev && +(dev*100).toFixed(1), distorted: vis && dev !== null && dev > 0.02 && !safe, el: path.slice(-3).join(' > ')});
  });
  return out;
})()
"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    for (w,h,mob) in [(1440,900,False),(390,844,True)]:
        ctx = b.new_context(viewport={'width':w,'height':h}, is_mobile=mob, has_touch=mob, device_scale_factor=1)
        pg = ctx.new_page()
        pg.goto(base+'?lang=en', wait_until='networkidle'); pg.wait_for_timeout(1500)
        H = pg.evaluate('document.body.scrollHeight')
        for y in range(0, H, 400):
            pg.evaluate(f'window.scrollTo({{top:{y},behavior:"instant"}})'); pg.wait_for_timeout(150)
        pg.wait_for_timeout(1500)
        res = pg.evaluate(JS)
        print(f'=== {w}x{h}: {len(res)} imgs')
        for x in res:
            flag = 'DISTORTED' if x['distorted'] else ('hidden' if not x['vis'] else 'ok')
            print(f"  [{flag}] {x['src'] or '(no src)'} fit={x['fit']} nat={x['nat']} ren={x['ren']} {x['w']}x{x['h']} dev={x['dev']}% | {x['el']}")
        # quick view + drawer
        pg.evaluate("document.querySelector('#lineup').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(800)
        for id in ['beige','outdoor']:
            pg.click(f'.card[data-item="{id}"]'); pg.wait_for_timeout(800)
            n = len(pg.evaluate("[...document.querySelectorAll('#pdThumbs button')].map(b=>1)"))
            for k in range(n):
                pg.click(f'#pdThumbs button[data-thumb="{k}"]'); pg.wait_for_timeout(300)
                for x in pg.evaluate(JS):
                    if x['vis'] and ('pdMain' in x['el'] or 'pdThumbs' in x['el'] or 'pd__' in x['el']):
                        flag = 'DISTORTED' if x['distorted'] else 'ok'
                        print(f"  QV {id} thumb{k} [{flag}] {x['src']} fit={x['fit']} nat={x['nat']} ren={x['ren']} {x['w']}x{x['h']} dev={x['dev']}% | {x['el']}")
            pg.click('#pdAdd'); pg.wait_for_timeout(200)
            pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
        pg.click('#inqBtn'); pg.wait_for_timeout(700)
        for x in pg.evaluate(JS):
            if 'inq-item' in x['el']:
                print(f"  DRAWER [{'DISTORTED' if x['distorted'] else 'ok'}] {x['src']} fit={x['fit']} nat={x['nat']} ren={x['ren']} {x['w']}x{x['h']} dev={x['dev']}%")
        pg.keyboard.press('Escape')
        # spaces detail
        pg.evaluate("document.querySelector('#spaces').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(800)
        for k in range(4):
            pg.evaluate(f"document.querySelectorAll('.coll')[{k}].click()"); pg.wait_for_timeout(500)
            for x in pg.evaluate(JS):
                if 'sdImg' in x['el'] and x['vis']:
                    print(f"  SPACE {k} [{'DISTORTED' if x['distorted'] else 'ok'}] {x['src']} fit={x['fit']} nat={x['nat']} ren={x['ren']} {x['w']}x{x['h']} dev={x['dev']}%")
        ctx.close()
    b.close()
