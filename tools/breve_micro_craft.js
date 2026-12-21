/* Breve Matutinum — Microscopic Aesthetic & Interaction Craft Layer
 * Produced via .agents/skills/orchestrator.yml (5-Phase Dynamic Skill Interchange):
 *   Phase A (impeccable <-> breve-theme-verify): Optical kerning, ligatures, hanging punctuation,
 *     drop-cap illumination, tapered section hairlines, ambient parchment/sanctuary depth,
 *     and table row/column crosshair scanning precision.
 *   Phase B (apple-design <-> impeccable): Sliding active-tab ink glider, sticky tab bar frosted
 *     elevation on scroll, horizontal table scroll-shadow affordances, and Liquid Glass scroll-to-top medallion.
 *   Phase C (ui-motion-catalog <-> apple-design): Interactive 3-state table column sorting (asc/desc/orig),
 *     smooth <details> disclosure animation, and keyboard tab hopping (1-9, [ / ]).
 *   Phase E (axe-accessibility <-> breve-theme-verify): aria-sort attributes, polite live announcements,
 *     colophon reading-time indicator, full reduced-motion/transparency & ?paged=1 / @media print isolation.
 */
(function () {
  if (window.__BREVE_MICRO_CRAFT_LOADED) return;
  window.__BREVE_MICRO_CRAFT_LOADED = true;
  if (/paged=1/.test(location.search)) return;

  const prefersReducedMotion = () =>
    !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const CSS = `
    /* ===== Phase A: Microscopic Typography & Illuminated Folio Craft ===== */
    @media screen {
      body{
        font-kerning:normal;
        font-variant-ligatures:common-ligatures contextual;
        text-rendering:optimizeLegibility;
      }
      p, .lead, ol.items li, .ltw-p{
        hanging-punctuation:first allow-end last;
        orphans:3;
        widows:3;
      }
      /* Warm vellum ambient depth in Mensura light mode (subtle, zero noise grain) */
      :root:not([data-theme="nocturne"]) body{
        background:radial-gradient(ellipse 90% 55% at 50% 0%, #FBF6E9 0%, #F7F0DE 62%, #F2E8D0 100%) fixed;
      }
      /* Illuminated drop-cap halo */
      .lead::first-letter{
        text-shadow:0 1px 0 rgba(161,26,30,.14);
      }
      :root[data-theme="nocturne"] .lead::first-letter{
        text-shadow:0 0 18px rgba(223,182,104,.30);
      }
      /* Tapered rubricated hairline beneath every major section heading */
      h2{
        position:relative;
        padding-bottom:6px;
      }
      h2::after{
        content:"";
        display:block;
        height:1px;
        margin-top:6px;
        background:linear-gradient(90deg, var(--red,#A11A1E) 0%, var(--hair,#D9CBAE) 58%, transparent 100%);
        opacity:.72;
      }
      :root[data-theme="nocturne"] h2::after{
        background:linear-gradient(90deg, #DFB668 0%, rgba(86,168,220,.45) 58%, transparent 100%);
      }
      /* Editorial blockquote / epigraph breathing room */
      .epi{
        position:relative;
        letter-spacing:.01em;
      }
    }

    /* ===== Phase A + C: Table Crosshair Precision, Sortable Headers & Scroll-Shadows ===== */
    .bm-table-wrap{
      position:relative;
    }
    .bm-table-wrap.is-scroll-right{
      box-shadow:inset -14px 0 12px -12px rgba(34,25,15,.22);
    }
    .bm-table-wrap.is-scroll-left{
      box-shadow:inset 14px 0 12px -12px rgba(34,25,15,.22);
    }
    .bm-table-wrap.is-scroll-left.is-scroll-right{
      box-shadow:
        inset 14px 0 12px -12px rgba(34,25,15,.22),
        inset -14px 0 12px -12px rgba(34,25,15,.22);
    }
    :root[data-theme="nocturne"] .bm-table-wrap.is-scroll-right{
      box-shadow:inset -16px 0 14px -12px rgba(0,0,0,.65);
    }
    :root[data-theme="nocturne"] .bm-table-wrap.is-scroll-left{
      box-shadow:inset 16px 0 14px -12px rgba(0,0,0,.65);
    }
    :root[data-theme="nocturne"] .bm-table-wrap.is-scroll-left.is-scroll-right{
      box-shadow:
        inset 16px 0 14px -12px rgba(0,0,0,.65),
        inset -16px 0 14px -12px rgba(0,0,0,.65);
    }

    @media (hover: hover) {
      table.bm-price-tbl tbody tr{
        transition:background-color 180ms ease;
      }
      table.bm-price-tbl tbody tr:hover{
        background:rgba(161,26,30,.045);
      }
      :root[data-theme="nocturne"] table.bm-price-tbl tbody tr:hover{
        background:rgba(86,168,220,.10);
      }
      table.bm-price-tbl thead th.bm-col-hot{
        color:var(--red,#A11A1E) !important;
      }
      :root[data-theme="nocturne"] table.bm-price-tbl thead th.bm-col-hot{
        color:#DFB668 !important;
      }
    }

    /* Interactive sortable headers on price & archive tables */
    th.bm-sortable{
      cursor:pointer;
      user-select:none;
      -webkit-user-select:none;
      transition:color 180ms ease;
    }
    th.bm-sortable:hover{
      color:var(--red,#A11A1E) !important;
    }
    :root[data-theme="nocturne"] th.bm-sortable:hover{
      color:#DFB668 !important;
    }
    .bm-sort-mark{
      display:inline-block;
      margin-left:3px;
      font-size:0.78em;
      opacity:.45;
      vertical-align:baseline;
      transition:opacity 180ms ease, transform 200ms cubic-bezier(0.22,1,0.36,1);
    }
    th.bm-sortable[aria-sort="ascending"] .bm-sort-mark,
    th.bm-sortable[aria-sort="descending"] .bm-sort-mark{
      opacity:1;
      color:var(--red,#A11A1E);
    }
    :root[data-theme="nocturne"] th.bm-sortable[aria-sort="ascending"] .bm-sort-mark,
    :root[data-theme="nocturne"] th.bm-sortable[aria-sort="descending"] .bm-sort-mark{
      color:#DFB668;
    }

    /* ===== Phase B: Sliding Active-Tab Glider & Sticky Glass Elevation ===== */
    .bm-tabbar-enhanced{
      position:sticky !important;
      top:0;
      z-index:120;
      transition:
        background-color 320ms cubic-bezier(0.22,1,0.36,1),
        box-shadow 320ms cubic-bezier(0.22,1,0.36,1),
        border-color 320ms cubic-bezier(0.22,1,0.36,1);
    }
    .bm-tabbar-enhanced.is-stuck{
      background:rgba(247,240,222,.84) !important;
      backdrop-filter:saturate(175%) blur(16px);
      -webkit-backdrop-filter:saturate(175%) blur(16px);
      box-shadow:0 6px 20px rgba(34,25,15,.08);
    }
    :root[data-theme="nocturne"] .bm-tabbar-enhanced.is-stuck{
      background:rgba(11,21,40,.84) !important;
      box-shadow:0 8px 24px rgba(0,0,0,.42);
    }
    @media (prefers-reduced-transparency: reduce) {
      .bm-tabbar-enhanced.is-stuck{
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
        background:#F7F0DE !important;
      }
      :root[data-theme="nocturne"] .bm-tabbar-enhanced.is-stuck{
        background:#0B1528 !important;
      }
    }
    #bm-tab-glider{
      position:absolute;
      bottom:0;
      left:0;
      height:2.2px;
      width:0;
      border-radius:2px;
      background:var(--red,#A11A1E);
      pointer-events:none;
      opacity:0;
      transition:
        transform 340ms cubic-bezier(0.22,1,0.36,1),
        width 340ms cubic-bezier(0.22,1,0.36,1),
        opacity 220ms ease,
        background-color 480ms ease;
      will-change:transform,width;
    }
    :root[data-theme="nocturne"] #bm-tab-glider{
      background:#DFB668;
      box-shadow:0 0 8px rgba(223,182,104,.45);
    }

    /* Liquid Glass Scroll-to-Top Medallion */
    #bm-top-btn{
      position:fixed;
      bottom:calc(.34in + 14px);
      right:calc(.34in + 18px);
      z-index:2147482995;
      width:40px;
      height:40px;
      border-radius:999px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      cursor:pointer;
      font:600 13pt/1 Georgia,serif;
      border:1.5px solid var(--bm-glass-border, rgba(161,26,30,.45));
      background:var(--bm-glass-bg, rgba(253,250,242,.85));
      color:var(--red,#A11A1E);
      box-shadow:var(--bm-glass-spec, 0 6px 18px rgba(34,25,15,.15));
      backdrop-filter:saturate(180%) blur(18px);
      -webkit-backdrop-filter:saturate(180%) blur(18px);
      opacity:0;
      visibility:hidden;
      pointer-events:none;
      transform:translateY(10px) scale(0.92);
      transition:
        opacity 280ms cubic-bezier(0.22,1,0.36,1),
        transform 300ms cubic-bezier(0.22,1,0.36,1),
        visibility 280ms,
        background-color 240ms ease,
        color 240ms ease;
    }
    #bm-top-btn.is-visible{
      opacity:1;
      visibility:visible;
      pointer-events:auto;
      transform:translateY(0) scale(1);
    }
    #bm-top-btn:hover{
      background:var(--red,#A11A1E);
      color:var(--paper,#F7F0DE);
    }
    :root[data-theme="nocturne"] #bm-top-btn{
      color:#DFB668;
    }
    :root[data-theme="nocturne"] #bm-top-btn:hover{
      background:#1E4E8C;
      color:#DFB668;
      border-color:#DFB668;
    }
    @media (pointer: coarse) {
      #bm-top-btn{width:44px;height:44px}
    }
    @media (max-width:640px) {
      #bm-top-btn{bottom:calc(.16in + 12px);right:calc(.16in + 12px)}
    }

    /* Classical Folio Colophon (Screen Only) */
    #bm-colophon{
      margin:.24in auto .04in;
      padding-top:.12in;
      border-top:.6px solid var(--hair,#D9CBAE);
      display:flex;
      flex-wrap:wrap;
      align-items:center;
      justify-content:space-between;
      gap:6px 16px;
      font:italic 9pt/1.35 "EB Garamond",Garamond,Georgia,serif;
      color:var(--soft,#5A4E3E);
      text-align:left !important;
      hyphens:none !important;
    }
    :root[data-theme="nocturne"] #bm-colophon{
      border-top-color:#274470;
    }
    #bm-colophon .bm-colo-sc{
      font:400 8.2pt/1.2 "IM FELL English SC",Georgia,serif;
      letter-spacing:.05em;
      color:var(--red,#A11A1E);
      font-style:normal;
    }

    /* Smooth <details> disclosure */
    details.bm-smooth-det > *:not(summary){
      animation:bmDetReveal 280ms cubic-bezier(0.22,1,0.36,1) both;
    }
    @keyframes bmDetReveal{
      from{opacity:0;transform:translateY(-4px)}
      to{opacity:1;transform:translateY(0)}
    }

    @media (prefers-reduced-motion: reduce) {
      #bm-tab-glider, #bm-top-btn, details.bm-smooth-det > *:not(summary){
        transition:none !important;
        animation:none !important;
      }
    }
    @media print{
      #bm-tab-glider, #bm-top-btn, #bm-colophon, .bm-sort-mark{display:none !important}
      .bm-table-wrap{box-shadow:none !important}
      h2::after{opacity:1}
    }
    .paged #bm-tab-glider,
    .paged #bm-top-btn,
    .paged #bm-colophon,
    .paged .bm-sort-mark{display:none !important}
  `;

  function injectStyle() {
    if (document.getElementById('bm-micro-style')) return;
    const st = document.createElement('style');
    st.id = 'bm-micro-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function announce(msg) {
    const sr = document.getElementById('bm-sr-live');
    if (sr) {
      sr.textContent = '';
      requestAnimationFrame(() => { sr.textContent = msg; });
    }
  }

  /* ===== Phase B: Sliding Active-Tab Ink Glider + Sticky Frosted Veil ===== */
  let gliderEl = null;

  function updateTabGlider() {
    const bar = document.querySelector('.tabs, .tabbar, nav[role="tablist"]');
    if (!bar) return;
    bar.classList.add('bm-tabbar-enhanced');

    if (!gliderEl || !bar.contains(gliderEl)) {
      gliderEl = document.createElement('span');
      gliderEl.id = 'bm-tab-glider';
      gliderEl.setAttribute('aria-hidden', 'true');
      bar.appendChild(gliderEl);
    }

    const active =
      bar.querySelector('[role="tab"][aria-selected="true"]') ||
      bar.querySelector('button.on, button.active');
    if (!active) {
      gliderEl.style.opacity = '0';
      return;
    }

    const x = active.offsetLeft;
    const w = active.offsetWidth;
    if (w > 0) {
      gliderEl.style.width = w + 'px';
      gliderEl.style.transform = `translateX(${x}px)`;
      gliderEl.style.opacity = '1';
    }
  }

  function setupStickyTabElevation() {
    const onScroll = () => {
      const bar = document.querySelector('.tabs, .tabbar, nav[role="tablist"]');
      if (bar) bar.classList.toggle('is-stuck', window.scrollY > 24);
      const topBtn = document.getElementById('bm-top-btn');
      if (topBtn) topBtn.classList.toggle('is-visible', window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ===== Phase B: Liquid Glass Scroll-to-Top Medallion ===== */
  function setupScrollTopMedallion() {
    if (document.getElementById('bm-top-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'bm-top-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Return to top of brief');
    btn.title = 'Return to top';
    btn.textContent = '↑';
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      announce('Returned to top of brief');
    });
    document.documentElement.appendChild(btn);
  }

  /* ===== Phase A + C: Horizontal Scroll-Shadows, Crosshair Highlight & 3-State Table Sort ===== */
  function parseSortValue(txt) {
    const clean = String(txt || '').replace(/[↗↘*]/g, '').trim();
    if (!clean || clean === '—' || clean === '-' || clean === '–' || /^not\s/i.test(clean)) {
      return { type: 'empty', v: null };
    }
    const numMatch = clean.replace(/−/g, '-').match(/^[$€£¥]?\s*([+\-]?\d[\d,]*\.?\d*)\s*(%|bp)?/i);
    if (numMatch) {
      const n = parseFloat(numMatch[1].replace(/,/g, ''));
      if (isFinite(n)) return { type: 'num', v: n };
    }
    return { type: 'str', v: clean.toLowerCase() };
  }

  function enhanceTables() {
    // 1. Scroll-shadow affordances
    document.querySelectorAll('.bm-table-wrap').forEach((wrap) => {
      if (wrap.dataset.bmScrollInit === '1') return;
      wrap.dataset.bmScrollInit = '1';
      const syncShadows = () => {
        const max = wrap.scrollWidth - wrap.clientWidth;
        wrap.classList.toggle('is-scroll-left', wrap.scrollLeft > 4);
        wrap.classList.toggle('is-scroll-right', max > 4 && wrap.scrollLeft < max - 4);
      };
      wrap.addEventListener('scroll', syncShadows, { passive: true });
      window.addEventListener('resize', syncShadows, { passive: true });
      syncShadows();
    });

    // 2. Column crosshair highlight + 3-state sorting on price tables
    document.querySelectorAll('table.bm-price-tbl').forEach((tbl) => {
      if (tbl.dataset.bmMicroTbl === '1') return;
      const headRow = tbl.querySelector('thead tr');
      const tbody = tbl.querySelector('tbody');
      if (!headRow || !tbody) return;
      const rows = [...tbody.querySelectorAll('tr')];
      if (rows.length < 2) return;
      // Skip tables containing colspan status rows when enabling sort to avoid misplacing them
      const hasColspan = rows.some((r) => [...r.children].some((td) => td.colSpan > 1));

      tbl.dataset.bmMicroTbl = '1';
      const ths = [...headRow.children];

      // Column-header crosshair highlight on hover
      tbody.addEventListener('mouseover', (e) => {
        const td = e.target.closest('td');
        if (!td || !td.parentElement) return;
        const idx = [...td.parentElement.children].indexOf(td);
        ths.forEach((th, i) => th.classList.toggle('bm-col-hot', i === idx));
      });
      tbody.addEventListener('mouseleave', () => {
        ths.forEach((th) => th.classList.remove('bm-col-hot'));
      });

      if (hasColspan) return;

      rows.forEach((tr, i) => { tr.dataset.bmOrigIdx = String(i); });

      ths.forEach((th, colIdx) => {
        th.classList.add('bm-sortable');
        th.setAttribute('aria-sort', 'none');
        th.setAttribute('tabindex', '0');
        const mark = document.createElement('span');
        mark.className = 'bm-sort-mark';
        mark.setAttribute('aria-hidden', 'true');
        mark.textContent = '↕';
        th.appendChild(mark);

        const doSort = () => {
          const cur = th.getAttribute('aria-sort') || 'none';
          const next = cur === 'none' ? 'descending' : cur === 'descending' ? 'ascending' : 'none';

          ths.forEach((other) => {
            other.setAttribute('aria-sort', 'none');
            const m = other.querySelector('.bm-sort-mark');
            if (m) m.textContent = '↕';
          });

          th.setAttribute('aria-sort', next);
          mark.textContent = next === 'ascending' ? '↑' : next === 'descending' ? '↓' : '↕';

          const currentRows = [...tbody.querySelectorAll('tr')];
          if (next === 'none') {
            currentRows.sort((a, b) => Number(a.dataset.bmOrigIdx) - Number(b.dataset.bmOrigIdx));
          } else {
            const dir = next === 'ascending' ? 1 : -1;
            currentRows.sort((a, b) => {
              const av = parseSortValue(a.children[colIdx]?.textContent);
              const bv = parseSortValue(b.children[colIdx]?.textContent);
              if (av.type === 'empty' && bv.type === 'empty') return 0;
              if (av.type === 'empty') return 1;
              if (bv.type === 'empty') return -1;
              if (av.type === 'num' && bv.type === 'num') return (av.v - bv.v) * dir;
              return String(av.v).localeCompare(String(bv.v)) * dir;
            });
          }
          currentRows.forEach((tr) => tbody.appendChild(tr));
          const colName = (th.textContent || '').replace(/[↕↑↓]/g, '').trim();
          announce(next === 'none' ? `Restored default table order` : `Sorted by ${colName}, ${next}`);
        };

        th.addEventListener('click', doSort);
        th.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            doSort();
          }
        });
      });
    });
  }

  /* ===== Phase C: Keyboard Tab-Hopping (1-9, [ / ]) & Smooth <details> ===== */
  function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) {
        return;
      }
      if (document.querySelector('#bm-cmd-bg.is-open, .ed-modal-bg.is-open')) return;

      const tabs = [...document.querySelectorAll('.tabs button, .tabbar button, [role="tab"]')];
      if (!tabs.length) return;

      if (/^[1-9]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        if (tabs[idx]) {
          e.preventDefault();
          tabs[idx].click();
        }
      } else if (e.key === '[' || e.key === ']') {
        const curIdx = tabs.findIndex(
          (b) => b.getAttribute('aria-selected') === 'true' || b.classList.contains('on') || b.classList.contains('active')
        );
        if (curIdx >= 0) {
          e.preventDefault();
          const nextIdx = e.key === ']' ? (curIdx + 1) % tabs.length : (curIdx - 1 + tabs.length) % tabs.length;
          tabs[nextIdx].click();
        }
      }
    });

    document.querySelectorAll('details').forEach((d) => d.classList.add('bm-smooth-det'));
  }

  /* ===== Phase A + E: Classical Folio Colophon & Reading-Time Estimate ===== */
  function syncColophon() {
    const main = document.querySelector('main');
    if (!main) return;
    let colo = document.getElementById('bm-colophon');
    if (!colo) {
      colo = document.createElement('footer');
      colo.id = 'bm-colophon';
      colo.setAttribute('aria-label', 'Edition colophon');
      const fin = main.querySelector('.fin');
      if (fin) fin.insertAdjacentElement('beforebegin', colo);
      else main.appendChild(colo);
    }

    const dark = document.documentElement.getAttribute('data-theme') === 'nocturne';
    const activePanel =
      [...document.querySelectorAll('[role="tabpanel"], .panel, .tab-panel, section[data-tab]')].find(
        (p) => !p.hidden && getComputedStyle(p).display !== 'none'
      ) || main;
    const words = (activePanel.textContent || '').trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.round(words / 220));
    const modePhrase = dark
      ? 'Marian Nocturne · Benedicite, lux et tenebrae, Domino (Dan. iii. 72)'
      : 'Mensura Folio · Sed omnia in mensura, et numero, et pondere';

    colo.innerHTML =
      `<span><span class="bm-colo-sc">Breve Matutinum</span> · ${modePhrase}</span>` +
      `<span>~${mins} min read · Press <span class="bm-colo-sc">⌘K</span> or <span class="bm-colo-sc">1–9</span></span>`;
  }

  function init() {
    injectStyle();
    setupScrollTopMedallion();
    setupStickyTabElevation();
    setupKeyboardNavigation();

    const runPasses = () => {
      updateTabGlider();
      enhanceTables();
      syncColophon();
    };

    runPasses();
    setTimeout(runPasses, 240);
    setTimeout(runPasses, 750);

    window.addEventListener('resize', () => setTimeout(updateTabGlider, 100));
    window.addEventListener('hashchange', () => setTimeout(runPasses, 60));

    document.addEventListener('click', (e) => {
      if (e.target.closest('.tabs button, .tabbar button, [role="tab"]')) {
        setTimeout(runPasses, 30);
      }
    });

    const themeObs = new MutationObserver(() => syncColophon());
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const domObs = new MutationObserver(() => {
      enhanceTables();
      updateTabGlider();
    });
    domObs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
