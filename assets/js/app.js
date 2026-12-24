/* RELAX PORTER prototype — interactions */
(function(){
  const I18N = window.RP_I18N, P = window.RP_IMG, S = window.RP_STOCK;
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // ---------- language ----------
  let lang = 'en';
  try { const s = localStorage.getItem('rp_lang'); if (s && I18N[s]) lang = s; } catch(e){}
  const params = new URLSearchParams(location.search);
  if (params.get('lang') && I18N[params.get('lang')]) lang = params.get('lang');
  const t = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;

  const lineupById = {}; window.RP_LINEUP.forEach(i => lineupById[i.id] = i);

  // ---------- renderers ----------
  function renderStatic(){
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.getAttribute('data-i18n')); });
    document.title = t('title');
    $('#protoFlag').textContent = lang === 'ja' ? 'プロトタイプ' : lang === 'zh' ? '原型預覽' : 'Prototype preview';
    $$('.lang__btn').forEach(b => b.classList.toggle('is-active', b.dataset.lang === lang));
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : lang;
  }

  function renderHeroFacts(){
    $('#heroFacts').innerHTML = [1,2,3,4].map(i => '<li><b>' + esc(t('hero.f'+i+'.n')) + '</b><span>' + esc(t('hero.f'+i+'.l')) + '</span></li>').join('');
    $('#manifestoLines').innerHTML = [1,2,3].map(i => '<p>' + esc(t('manifesto.l'+i)) + '</p>').join('');
  }

  function cardHTML(it){
    const contain = it.fit === 'contain' ? ' contain' : '';
    const alt = it.img[1] ? '<img class="alt' + (it.kind === 'option' ? ' cover' : contain) + '" src="' + P + it.img[1] + '" alt="" loading="lazy">' : '';
    const sw = it.swatch ? '<div class="swatches"><span class="swatch" style="background:' + it.swatch + '"></span><span class="swatch" style="background:' + (it.id==='beige'?'#5A3E2B':'#D9CFC0') + ';opacity:.45"></span></div>' : '';
    return '<article class="card" data-item="' + it.id + '" tabindex="0" role="button" aria-label="' + esc(t('item.'+it.id+'.title')) + '">' +
      '<div class="card__media"><img class="main' + contain + '" src="' + P + it.img[0] + '" alt="' + esc(t('item.'+it.id+'.title')) + '" loading="lazy">' + alt +
      '<div class="card__badges"><span class="badge' + (it.badge==='option'?' badge--option':'') + '">' + t('badge.'+it.badge) + '</span></div>' +
      '<div class="card__quick">' + t('quick') + '</div></div>' +
      '<div class="card__body"><span class="card__vendor">RELAX PORTER · FAMILY INADA</span>' +
      '<h3 class="card__title">' + esc(t('item.'+it.id+'.title')) + '</h3>' +
      '<p class="card__short">' + esc(t('item.'+it.id+'.short')) + '</p>' +
      '<div class="card__price">' + esc(priceText(it)) + '</div>' + sw + '</div></article>';
  }
  function priceText(it){ return it && it.price === 'msrp' ? t('price.msrp') : t('price.inquire'); }
  function renderLineup(){ $('#lineupGrid').innerHTML = window.RP_LINEUP.map(cardHTML).join(''); }

  function renderFeatures(){
    $('#reasons').innerHTML = window.RP_FEATURES.map(f => {
      let media;
      if (f.modes){
        media = '<div class="reason__media reason__media--split">' +
          '<figure><img src="' + P + f.img + '" alt="' + esc(t('feat.twoway.chair')) + '" loading="lazy"><figcaption>' + esc(t('feat.twoway.chair')) + '</figcaption></figure>' +
          '<figure><img src="' + P + f.img2 + '" alt="' + esc(t('feat.twoway.mat')) + '" loading="lazy"><figcaption>' + esc(t('feat.twoway.mat')) + '</figcaption></figure></div>';
      } else {
        media = '<div class="reason__media"><img class="' + (f.fit==='contain'?'contain':'') + '" src="' + P + f.img + '" alt="" loading="lazy"></div>';
      }
      const modes = f.modes ? '<div class="modes"><div><b>' + esc(t('feat.twoway.chair')) + '</b><span>' + esc(t('feat.twoway.chair.d')) + '</span></div><div><b>' + esc(t('feat.twoway.mat')) + '</b><span>' + esc(t('feat.twoway.mat.d')) + '</span></div></div>' : '';
      return '<article class="reason">' + media + '<div class="reason__text"><span class="reason__num">' + f.num + '</span>' +
        '<p class="reason__k">' + esc(t('feat.'+f.id+'.k')) + '</p><h3>' + esc(t('feat.'+f.id+'.t')) + '</h3>' +
        '<p>' + esc(t('feat.'+f.id+'.d')) + '</p>' + modes + '</div></article>';
    }).join('');
  }

  function renderEquip(){
    $('#equipGrid').innerHTML = window.RP_EQUIP.map(e =>
      '<article class="equipcard"><div class="equipcard__media"><img class="' + (e.id==='remote'||e.id==='bag'?'contain':'') + '" src="' + P + e.img + '" alt="' + esc(t('equip.'+e.id+'.t')) + '" loading="lazy"></div>' +
      '<div class="equipcard__body"><span class="equipcard__tag">' + esc(t('tag.'+e.tag)) + '</span><h3>' + esc(t('equip.'+e.id+'.t')) + '</h3><p>' + esc(t('equip.'+e.id+'.d')) + '</p></div></article>').join('');
    $('#foldSteps').innerHTML = [1,2,3].map(i => '<span>' + esc(t('fold.s'+i)) + '</span>').join('');
  }

  let activeSpace = null;
  function renderSpaces(){
    $('#spacesGrid').innerHTML = window.RP_SPACES.map(s =>
      '<button class="coll' + (activeSpace===s.id?' is-active':'') + '" data-space="' + s.id + '">' +
      '<img src="' + P + s.img + '" alt="' + esc(t('space.'+s.id+'.t')) + '" loading="lazy">' +
      '<span class="coll__label"><small>' + esc(t('space.'+s.id+'.k')) + '</small><b>' + esc(t('space.'+s.id+'.t')) + '</b><span>' + esc(t('space.'+s.id+'.d')) + '</span><em>' + esc(t('spaces.explore')) + '</em></span></button>').join('');
    if (activeSpace) showSpace(activeSpace, false);
  }
  function showSpace(id, scroll){
    activeSpace = id;
    const s = window.RP_SPACES.find(x => x.id === id);
    $$('.coll').forEach(c => c.classList.toggle('is-active', c.dataset.space === id));
    $('#sdImg').src = P + s.img; $('#sdImg').alt = t('space.'+id+'.t');
    $('#sdKicker').textContent = t('space.'+id+'.k');
    $('#sdTitle').textContent = t('space.'+id+'.t');
    $('#sdText').textContent = t('space.'+id+'.d');
    $('#sdFor').textContent = t('space.'+id+'.for');
    $('#sdClose').textContent = t('spaces.close');
    $('#spaceDetail').hidden = false;
    if (scroll) $('#spaceDetail').scrollIntoView({behavior:'smooth', block:'center'});
  }

  function renderMaterials(){
    $('#materialsGrid').innerHTML = window.RP_MATERIALS.map(m =>
      '<figure class="material"><img src="' + S + m.img + '" alt="' + esc(t('mat.'+m.id+'.t')) + '" loading="lazy"><figcaption><b>' + esc(t('mat.'+m.id+'.t')) + '</b><span>' + esc(t('mat.'+m.id+'.d')) + '</span></figcaption></figure>').join('');
  }

  function renderSpecs(){
    $('#specsTable').innerHTML = window.RP_SPECS.map(k => '<tr><th scope="row">' + esc(t('spec.'+k)) + '</th><td>' + esc(t('spec.'+k+'.v')) + '</td></tr>').join('');
    $('#specsDims').innerHTML = '<div><small>' + esc(t('dim.open')) + '</small><b>' + esc(t('dim.open.v')) + '</b></div><div><small>' + esc(t('dim.fold')) + '</small><b>' + esc(t('dim.fold.v')) + '</b></div>';
  }

  function renderFaq(){
    const open = $$('#faqList details').map(d => d.open);
    $('#faqList').innerHTML = window.RP_FAQ.map((n,i) => '<details' + (open[i] ? ' open' : '') + '><summary>' + esc(t('faq.'+n+'.q')) + '</summary><p>' + esc(t('faq.'+n+'.a')) + '</p></details>').join('');
  }

  function renderCredits(){
    $('#creditsList').innerHTML = 'Product photos: © Family Inada (family-inada.com), used for this prototype preview.<br>' +
      'Kumiko woodcraft — Sergei Sarin, CC BY-SA 4.0, Wikimedia Commons · Ryōan-ji dry garden — Stephane D\'Alu, CC BY-SA 3.0, Wikimedia Commons · ' +
      'Karuizawa forest — 663highland, CC BY 2.5, Wikimedia Commons · Kamikochi forest floor — Joi Ito, CC BY 2.0, Wikimedia Commons · ' +
      'Bamboo grove video & poster — The Nature Box, CC BY-SA 4.0, Wikimedia Commons (see assets/CREDITS.txt).';
  }

  // ---------- quick view ----------
  let qvId = null, qvIdx = 0;
  const COVER = {'life-indoor-beige.webp':1,'life-outdoor-brown.webp':1,'scene-outdoor.webp':1,'scene-car.webp':1,'chair-mode.webp':1,'mat-mode.webp':1};
  function setQVImage(i){
    const it = lineupById[qvId]; qvIdx = i;
    const f = it.gallery[i];
    $('#pdMain').src = P + f;
    $('#pdMain').classList.toggle('cover', !!COVER[f]);
    $$('#pdThumbs button').forEach((b,j) => b.classList.toggle('is-active', j===i));
  }
  function renderQV(){
    if (!qvId) return;
    const it = lineupById[qvId];
    $('#pdKicker').textContent = it.kind === 'option' ? 'RELAX PORTER · ' + t('badge.option') : 'RELAX PORTER · FAMILY INADA';
    $('#pdTitle').textContent = t('item.'+qvId+'.title');
    $('#pdPrice').textContent = priceText(it);
    $('#pdBadges').innerHTML = '<span class="badge' + (it.badge==='option'?' badge--option':'') + '">' + t('badge.'+it.badge) + '</span>';
    $('#pdDesc').textContent = t('item.'+qvId+'.desc');
    $('#pdSpecs').innerHTML = it.specs.map(k => '<div><dt>' + esc(t('spec.'+k)) + '</dt><dd>' + esc(t('spec.'+k+'.v')) + '</dd></div>').join('');
    $('#pdThumbs').innerHTML = it.gallery.map((g,i) => '<button data-thumb="' + i + '" aria-label="Image ' + (i+1) + '"><img src="' + P + g + '" alt=""></button>').join('');
    setQVImage(Math.min(qvIdx, it.gallery.length-1));
    updateAddBtn();
  }
  function updateAddBtn(){
    const b = $('#pdAdd'); const has = list.includes(qvId);
    b.textContent = has ? t('pd.remove') : t('pd.add');
    b.classList.toggle('is-added', has);
  }
  let lastFocus = null;
  function openQV(id){
    qvId = id; qvIdx = 0; lastFocus = document.activeElement;
    renderQV();
    $('#qvModal').hidden = false; $('#qvModal').setAttribute('aria-hidden','false');
    document.body.classList.add('locked');
    $('.modal__close', $('#qvModal')).focus();
  }
  function closeQV(){ $('#qvModal').hidden = true; $('#qvModal').setAttribute('aria-hidden','true'); document.body.classList.remove('locked'); qvId = null; if (lastFocus) lastFocus.focus(); }

  // ---------- inquiry list ----------
  let list = [];
  try { const s = JSON.parse(localStorage.getItem('rp_inquiry') || '[]'); if (Array.isArray(s)) list = s.filter(id => lineupById[id]); } catch(e){}
  function saveList(){ try { localStorage.setItem('rp_inquiry', JSON.stringify(list)); } catch(e){} }
  let toastTimer;
  function toast(msg){ const el = $('#toast'); el.textContent = msg; el.classList.add('is-show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('is-show'), 2200); }
  function toggleItem(id){
    if (list.includes(id)) { list = list.filter(x => x !== id); toast(t('toast.removed')); }
    else { list.push(id); toast(t('toast.added')); }
    saveList(); renderList(); if (qvId) updateAddBtn();
  }
  function renderList(){
    $('#inqCount').textContent = list.length;
    $('#inqHeadCount').textContent = '(' + list.length + ')';
    if (!list.length) $('#inqItems').innerHTML = '<p class="drawer__empty">' + esc(t('inq.empty')) + '</p>';
    else $('#inqItems').innerHTML = list.map(id => { const it = lineupById[id];
      return '<div class="inq-item"><div class="inq-item__img"><img src="' + P + it.img[0] + '" alt=""></div><div><b>' + esc(t('item.'+id+'.title')) + '</b><small>' + esc(priceText(it)) + '</small></div><button data-remove="' + id + '">' + esc(t('inq.remove')) + '</button></div>'; }).join('');
    $('#inqSend').textContent = t('inq.send');
    $('#inqSend').disabled = !list.length;
  }
  function openInq(){ lastFocus = document.activeElement; $('#inqSent').textContent = ''; renderList(); $('#inqDrawer').hidden = false; document.body.classList.add('locked'); }
  function closeInq(){ $('#inqDrawer').hidden = true; document.body.classList.remove('locked'); }

  function renderAll(){ renderStatic(); renderHeroFacts(); renderLineup(); renderFeatures(); renderEquip(); renderSpaces(); renderMaterials(); renderSpecs(); renderFaq(); renderCredits(); renderList(); if (qvId) renderQV(); }

  function setLang(l){
    if (!I18N[l]) return;
    lang = l; try { localStorage.setItem('rp_lang', l); } catch(e){}
    renderAll(); updateFilmToggle();
  }

  // ---------- hero video ----------
  const video = $('#heroVideo');
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  function updateFilmToggle(){ if (!video) return; const paused = video.paused; $('#heroToggle').innerHTML = paused ? ICON_PLAY : ICON_PAUSE; $('#heroToggle').setAttribute('aria-pressed', String(paused)); $('#heroToggle').setAttribute('aria-label', paused ? t('film.play') : t('film.pause')); }
  if (video) {
    // Keep iOS Safari happy: muted + inline must be set as properties, not only attributes.
    video.muted = true; video.defaultMuted = true; video.playsInline = true;
    video.setAttribute('muted', ''); video.setAttribute('playsinline', ''); video.setAttribute('webkit-playsinline', '');
    let userPaused = false;
    const tryPlay = () => { if (userPaused || !video.paused) return; const pr = video.play(); if (pr && pr.catch) pr.catch(() => updateFilmToggle()); };
    $('#heroToggle').addEventListener('click', () => { if (video.paused) { userPaused = false; video.play().catch(() => {}); } else { userPaused = true; video.pause(); } setTimeout(updateFilmToggle, 50); });
    video.addEventListener('play', updateFilmToggle); video.addEventListener('pause', updateFilmToggle);
    // Autoplay right away and again once the first frames are ready.
    tryPlay();
    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    // iPhone Low Power Mode / strict autoplay blocks the start: the first touch, tap or scroll starts it.
    const unlock = () => { tryPlay(); if (!video.paused) ['touchstart','pointerdown','touchend','scroll','keydown'].forEach(ev => document.removeEventListener(ev, unlock, true)); };
    ['touchstart','pointerdown','touchend','scroll','keydown'].forEach(ev => document.addEventListener(ev, unlock, { capture:true, passive:true }));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) tryPlay(); });
    window.addEventListener('pageshow', tryPlay);
    updateFilmToggle();
  }


  // ---------- events ----------
  document.addEventListener('click', e => {
    const lb = e.target.closest('[data-lang]'); if (lb){ setLang(lb.dataset.lang); $('#mobileMenu').hidden = true; return; }
    const card = e.target.closest('.card[data-item]'); if (card){ openQV(card.dataset.item); return; }
    const coll = e.target.closest('.coll[data-space]'); if (coll){ showSpace(coll.dataset.space, true); return; }
    const th = e.target.closest('[data-thumb]'); if (th){ setQVImage(+th.dataset.thumb); return; }
    const rm = e.target.closest('[data-remove]'); if (rm){ toggleItem(rm.dataset.remove); return; }
    if (e.target.closest('[data-close]')) { closeQV(); return; }
    if (e.target.closest('[data-close-inq]')) { closeInq(); return; }
    if (e.target.closest('#mobileMenu a')) { $('#mobileMenu').hidden = true; }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape'){ if (!$('#qvModal').hidden) closeQV(); if (!$('#inqDrawer').hidden) closeInq(); }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.card[data-item]')){ e.preventDefault(); openQV(e.target.dataset.item); }
  });
  $('#pdAdd').addEventListener('click', () => toggleItem(qvId));
  $('#inqBtn').addEventListener('click', openInq);
  $('#inquiryOpen').addEventListener('click', openInq);
  $('#lineupInquire').addEventListener('click', e => { e.preventDefault(); openInq(); });
  $('#inqSend').addEventListener('click', () => { $('#inqSent').textContent = t('inq.sent'); });
  $('#sdClose').addEventListener('click', () => { $('#spaceDetail').hidden = true; activeSpace = null; $$('.coll').forEach(c => c.classList.remove('is-active')); });
  $('#menuBtn').addEventListener('click', () => { const m = $('#mobileMenu'); m.hidden = !m.hidden; $('#menuBtn').setAttribute('aria-expanded', String(!m.hidden)); });
  window.addEventListener('scroll', () => $('#header').classList.toggle('is-scrolled', window.scrollY > 10), {passive:true});

  renderAll(); updateFilmToggle();
  window.RP = { setLang, openQV, openInq };
})();
