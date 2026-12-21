/* Breve Matutinum — Hierarchical Skills Augmentation Engine
 * Built under DESIGN.md (Layer 1) + impeccable + apple-design + ui-motion-catalog (Layer 2)
 * + axe-accessibility (Layer 3).
 *
 * Implements:
 *   - M6: Cmd/Ctrl+K Liquid Glass Command Palette (tabs, headings, Energy Desk tickers, archive, actions)
 *   - U3: Scale + blur icon crossfade (Crucifix <-> Crowned Marian)
 *   - U1: Pulse-to-confirm feedback + calm bottom-center toast
 *   - T1: Tabular rolling/settling numbers on Conspectus market metrics
 *   - T2: Capped 35ms staggering on Conspectus, Dispatches, Moduli & Optiones
 *   - T4: Origin-aware popovers & Desk Brief modals
 *   - D2/D3: Hover-gated elevation & color-independent directional trend indicators (aria-label)
 *   - Apple HIG: Liquid Glass strictly on floating functional chrome, 44x44px coarse targets,
 *     prefers-reduced-transparency & prefers-reduced-motion fallbacks
 *   - axe-accessibility: Skip-to-content link, WCAG AA contrast floor, focus trapping & restoration,
 *     :focus-visible rings, aria-live polite announcer, semantic landmark & decorative SVG hardening
 *
 * Strictly screen-only: aborts on ?paged=1 and hidden in @media print so US Letter PDFs stay static.
 */
(function () {
  if (window.__BREVE_UI_AUGMENT_LOADED) return;
  window.__BREVE_UI_AUGMENT_LOADED = true;
  if (/paged=1/.test(location.search)) return;

  const isArchive = /\/data\/archive\//.test(location.pathname);
  const PREFIX = isArchive ? '../../' : '';
  const DESK_INDEX_URL = PREFIX + 'data/energy_desk_index.json';
  const ARCHIVE_INDEX_URL = PREFIX + 'data/archive/index.json';

  const prefersReducedMotion = () =>
    !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const CSS = `
    /* ===== Layer 1 (DESIGN.md) + Layer 3 (axe-accessibility): WCAG AA Floor & Focus ===== */
    :root{
      --grey:#6E6250;
      --bm-glass-bg:rgba(253,250,242,.82);
      --bm-glass-border:rgba(161,26,30,.42);
      --bm-glass-spec:inset 0 1px 0 rgba(255,255,255,.68), 0 8px 28px rgba(34,25,15,.14);
    }
    :root[data-theme="nocturne"]{
      --grey:#8CA7C9 !important;
      --bm-glass-bg:rgba(18,33,61,.80);
      --bm-glass-border:rgba(223,182,104,.50);
      --bm-glass-spec:inset 0 1px 0 rgba(238,244,252,.18), 0 12px 32px rgba(0,0,0,.48);
    }

    /* Skip-to-content link (keyboard accessible) */
    #bm-skip-link{
      position:fixed;
      top:-64px;
      left:16px;
      z-index:2147483600;
      padding:9px 16px;
      border-radius:4px;
      background:var(--red,#A11A1E);
      color:var(--paper,#F7F0DE);
      font:400 10pt/1.2 "IM FELL English SC",Georgia,serif;
      letter-spacing:.05em;
      text-decoration:none;
      box-shadow:0 6px 18px rgba(0,0,0,.22);
      transition:top 220ms cubic-bezier(0.22,1,0.36,1);
    }
    #bm-skip-link:focus-visible{
      top:14px;
      outline:2px solid var(--ink,#22190F);
      outline-offset:2px;
    }
    :root[data-theme="nocturne"] #bm-skip-link{
      background:#DFB668;
      color:#0B1528;
    }
    :root[data-theme="nocturne"] #bm-skip-link:focus-visible{
      outline-color:#EEF4FC;
    }

    /* Universal crisp :focus-visible ring */
    @media screen {
      a:focus-visible,
      button:focus-visible,
      [role="tab"]:focus-visible,
      summary:focus-visible,
      input:focus-visible,
      select:focus-visible{
        outline:2px solid var(--red,#A11A1E) !important;
        outline-offset:2px !important;
      }
      :root[data-theme="nocturne"] a:focus-visible,
      :root[data-theme="nocturne"] button:focus-visible,
      :root[data-theme="nocturne"] [role="tab"]:focus-visible,
      :root[data-theme="nocturne"] summary:focus-visible,
      :root[data-theme="nocturne"] input:focus-visible,
      :root[data-theme="nocturne"] select:focus-visible{
        outline-color:#DFB668 !important;
      }
    }

    /* Screen-reader live region */
    .bm-sr-only{
      position:fixed;
      width:1px;
      height:1px;
      padding:0;
      margin:-1px;
      overflow:hidden;
      clip:rect(0,0,0,0);
      white-space:nowrap;
      border:0;
    }

    /* ===== Layer 2a (impeccable): Reading Progress Hairline & Tactile L3 Feedback ===== */
    #bm-read-prog{
      position:fixed;
      top:0;
      left:0;
      right:0;
      height:2.5px;
      z-index:2147483050;
      pointer-events:none;
      transform-origin:left center;
      transform:scaleX(0);
      background:linear-gradient(90deg, #A11A1E 0%, #C89C4B 100%);
      opacity:.88;
      will-change:transform;
    }
    :root[data-theme="nocturne"] #bm-read-prog{
      background:linear-gradient(90deg, #56A8DC 0%, #DFB668 100%);
    }

    @media screen {
      /* L3 Doherty tactile press (<16ms visual acknowledgment) */
      button:active, a.go:active, .ed-chip:active, .bm-stat:active{
        transform:scale(0.982) !important;
        transition-duration:60ms !important;
      }
    }

    /* D2: Hover elevation strictly gated behind fine hover pointers (zero sticky hover on iPad) */
    @media (hover: hover) {
      .bm-stat:hover,
      .bm-disp:hover,
      .optio:hover,
      .mod:hover,
      .card:hover{
        transform:translateY(-2px);
        box-shadow:0 6px 18px rgba(34,25,15,.08);
      }
      :root[data-theme="nocturne"] .bm-stat:hover,
      :root[data-theme="nocturne"] .bm-disp:hover,
      :root[data-theme="nocturne"] .optio:hover,
      :root[data-theme="nocturne"] .mod:hover,
      :root[data-theme="nocturne"] .card:hover{
        box-shadow:0 8px 22px rgba(0,0,0,.35);
      }
    }

    /* ===== Layer 2b (apple-design): Liquid Glass Functional Layer & E1 Fitts Targets ===== */
    .bm-ctrl-btn{
      background:var(--bm-glass-bg) !important;
      border-color:var(--bm-glass-border) !important;
      box-shadow:var(--bm-glass-spec) !important;
      backdrop-filter:saturate(180%) blur(18px) !important;
      -webkit-backdrop-filter:saturate(180%) blur(18px) !important;
    }
    .bm-pop,
    .ed-card{
      backdrop-filter:saturate(180%) blur(18px);
      -webkit-backdrop-filter:saturate(180%) blur(18px);
      box-shadow:var(--bm-glass-spec) !important;
    }
    .bm-kbd-hint{
      font:500 7.8pt/1 ui-monospace,SFMono-Regular,Menlo,monospace;
      opacity:.82;
      padding:1px 4px;
      border:1px solid currentColor;
      border-radius:3px;
      letter-spacing:0;
    }

    /* E1 Fitts's Law: >=44x44px touch targets on coarse touch devices (iPad/iPhone) */
    @media (pointer: coarse) {
      .bm-ctrl-btn,
      .bm-seg button,
      .tabs button,
      .tabbar button,
      [role="tab"],
      .ed-chip,
      .ed-btn,
      .optio a.go,
      .bm-cmd-item{
        min-height:44px !important;
      }
      .bm-ctrl-btn{
        padding-left:13px !important;
        padding-right:13px !important;
      }
    }

    /* Apple HIG: prefers-reduced-transparency fallback */
    @media (prefers-reduced-transparency: reduce) {
      :root{
        --bm-glass-bg:#FDFAF2;
      }
      :root[data-theme="nocturne"]{
        --bm-glass-bg:#12213D;
      }
      .bm-ctrl-btn, .bm-pop, .ed-card, #bm-cmd-card, #bm-cmd-bg, .ed-modal-bg{
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
      }
    }

    /* ===== Layer 2c (ui-motion-catalog): U1 Pulse, U3 Crossfade, T2 Stagger, D3 Trends ===== */
    @keyframes bmPulseConfirm{
      0%{box-shadow:0 0 0 0 rgba(161,26,30,.48)}
      70%{box-shadow:0 0 0 9px rgba(161,26,30,0)}
      100%{box-shadow:0 0 0 0 rgba(161,26,30,0)}
    }
    :root[data-theme="nocturne"] .bm-pulse{
      animation-name:bmPulseConfirmGold !important;
    }
    @keyframes bmPulseConfirmGold{
      0%{box-shadow:0 0 0 0 rgba(223,182,104,.55)}
      70%{box-shadow:0 0 0 9px rgba(223,182,104,0)}
      100%{box-shadow:0 0 0 0 rgba(223,182,104,0)}
    }
    .bm-pulse{
      animation:bmPulseConfirm 320ms cubic-bezier(0.22,1,0.36,1) !important;
    }

    /* U3: Overlapping scale + blur icon crossfade */
    .bm-ico-slot{
      position:relative;
      display:inline-flex;
      width:18px;
      height:18px;
      align-items:center;
      justify-content:center;
      flex-shrink:0;
    }
    .bm-ico-slot > svg{
      position:absolute;
      inset:0;
      width:18px;
      height:18px;
      transition:
        opacity 200ms ease-out,
        transform 200ms cubic-bezier(0.22,1,0.36,1),
        filter 200ms ease-out;
    }
    .bm-ico-slot > svg.is-hidden{
      opacity:0;
      transform:scale(0.65);
      filter:blur(4px);
      pointer-events:none;
    }
    .bm-ico-slot > svg.is-visible{
      opacity:1;
      transform:scale(1);
      filter:blur(0);
    }

    /* T2: Capped stagger reveal */
    @keyframes bmStaggerIn{
      from{opacity:0;transform:translateY(8px)}
      to{opacity:1;transform:translateY(0)}
    }
    .bm-stagger{
      opacity:0;
      animation:bmStaggerIn 280ms cubic-bezier(0.22,1,0.36,1) forwards;
      animation-delay:calc(min(var(--bm-i, 0), 7) * 35ms);
    }

    /* D3: Color-independent directional trend arrow */
    .bm-trend-ico{
      display:inline-block;
      font-style:normal;
      font-weight:600;
      font-size:0.86em;
      margin-right:2px;
      vertical-align:baseline;
    }

    /* U1 Calm Toast */
    #bm-toast{
      position:fixed;
      left:50%;
      bottom:max(20px, env(safe-area-inset-bottom, 20px));
      z-index:2147483500;
      transform:translate(-50%, 14px);
      opacity:0;
      visibility:hidden;
      pointer-events:none;
      padding:8px 16px;
      border-radius:999px;
      border:1px solid var(--bm-glass-border);
      background:var(--bm-glass-bg);
      color:var(--ink,#22190F);
      box-shadow:var(--bm-glass-spec);
      backdrop-filter:saturate(180%) blur(18px);
      -webkit-backdrop-filter:saturate(180%) blur(18px);
      font:400 9.5pt/1.25 "IM FELL English SC",Georgia,serif;
      letter-spacing:.04em;
      white-space:nowrap;
      max-width:calc(100vw - 32px);
      overflow:hidden;
      text-overflow:ellipsis;
      transition:opacity 240ms cubic-bezier(0.22,1,0.36,1), transform 280ms cubic-bezier(0.22,1,0.36,1), visibility 240ms;
    }
    #bm-toast.is-open{
      opacity:1;
      visibility:visible;
      transform:translate(-50%, 0);
    }

    /* ===== M6: Cmd/Ctrl+K Liquid Glass Command Palette ===== */
    #bm-cmd-bg{
      position:fixed;
      inset:0;
      z-index:2147483200;
      background:rgba(15,20,30,.46);
      backdrop-filter:blur(5px);
      -webkit-backdrop-filter:blur(5px);
      display:flex;
      align-items:flex-start;
      justify-content:center;
      padding:13vh 16px 24px;
      opacity:0;
      visibility:hidden;
      pointer-events:none;
      transition:opacity 220ms cubic-bezier(0.22,1,0.36,1), visibility 220ms;
    }
    #bm-cmd-bg.is-open{
      opacity:1;
      visibility:visible;
      pointer-events:auto;
    }
    #bm-cmd-card{
      width:min(560px, calc(100vw - 32px));
      max-height:70dvh;
      display:flex;
      flex-direction:column;
      border-radius:10px;
      border:2px double var(--red,#A11A1E);
      background:var(--bm-glass-bg);
      color:var(--ink,#22190F);
      box-shadow:var(--bm-glass-spec);
      backdrop-filter:saturate(180%) blur(20px);
      -webkit-backdrop-filter:saturate(180%) blur(20px);
      overflow:hidden;
      transform:translateY(-12px) scale(0.97);
      opacity:0;
      transition:transform 220ms cubic-bezier(0.22,1,0.36,1), opacity 200ms ease-out;
    }
    #bm-cmd-bg.is-open #bm-cmd-card{
      transform:translateY(0) scale(1);
      opacity:1;
    }
    :root[data-theme="nocturne"] #bm-cmd-card{
      border-color:#DFB668;
      color:#EEF4FC;
    }
    .bm-cmd-head{
      display:flex;
      align-items:center;
      gap:10px;
      padding:12px 14px;
      border-bottom:1px solid var(--hair,#D9CBAE);
    }
    :root[data-theme="nocturne"] .bm-cmd-head{
      border-bottom-color:#274470;
    }
    #bm-cmd-input{
      flex:1;
      border:0;
      background:transparent;
      color:inherit;
      font:12pt/1.3 "EB Garamond",Garamond,Georgia,serif;
      outline:none !important;
      min-width:0;
    }
    #bm-cmd-input::placeholder{
      color:var(--soft,#5A4E3E);
      font-style:italic;
    }
    .bm-cmd-esc{
      font:500 8pt/1 ui-monospace,SFMono-Regular,Menlo,monospace;
      color:var(--soft,#5A4E3E);
      border:1px solid var(--hair,#D9CBAE);
      border-radius:3px;
      padding:3px 6px;
      background:transparent;
      cursor:pointer;
    }
    #bm-cmd-list{
      list-style:none;
      margin:0;
      padding:6px;
      overflow-y:auto;
      overscroll-behavior:contain;
      flex:1;
    }
    .bm-cmd-item{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      width:100%;
      text-align:left;
      border:0;
      border-radius:6px;
      padding:8px 10px;
      background:transparent;
      color:inherit;
      cursor:pointer;
      font:11pt/1.3 "EB Garamond",Garamond,Georgia,serif;
      transition:background-color 140ms ease, color 140ms ease;
    }
    .bm-cmd-item[aria-selected="true"],
    .bm-cmd-item:hover{
      background:var(--tint,#F1E3CF);
      color:var(--red,#A11A1E);
    }
    :root[data-theme="nocturne"] .bm-cmd-item[aria-selected="true"],
    :root[data-theme="nocturne"] .bm-cmd-item:hover{
      background:rgba(30,78,140,.55);
      color:#DFB668;
    }
    .bm-cmd-main{
      display:flex;
      flex-direction:column;
      min-width:0;
    }
    .bm-cmd-title{
      font-weight:600;
      white-space:nowrap;
      overflow:hidden;
      text-overflow:ellipsis;
    }
    .bm-cmd-sub{
      font-size:9pt;
      font-style:italic;
      color:var(--soft,#5A4E3E);
      white-space:nowrap;
      overflow:hidden;
      text-overflow:ellipsis;
    }
    .bm-cmd-tag{
      flex-shrink:0;
      font:400 7.8pt/1.2 "IM FELL English SC",Georgia,serif;
      letter-spacing:.05em;
      color:var(--red,#A11A1E);
      border:1px solid var(--hair,#D9CBAE);
      border-radius:3px;
      padding:2px 6px;
      text-transform:lowercase;
    }
    :root[data-theme="nocturne"] .bm-cmd-tag{
      color:#DFB668;
      border-color:#274470;
    }
    .bm-cmd-empty{
      padding:18px 12px;
      text-align:center;
      font-style:italic;
      color:var(--soft,#5A4E3E);
    }
    .bm-cmd-foot{
      display:flex;
      justify-content:space-between;
      align-items:center;
      padding:7px 14px;
      border-top:1px solid var(--hair,#D9CBAE);
      font:400 8pt/1.2 "IM FELL English SC",Georgia,serif;
      color:var(--soft,#5A4E3E);
      letter-spacing:.04em;
    }
    :root[data-theme="nocturne"] .bm-cmd-foot{
      border-top-color:#274470;
    }

    @media (prefers-reduced-motion: reduce) {
      .bm-stagger{opacity:1 !important;animation:none !important}
      .bm-pulse{animation:none !important}
      .bm-ico-slot > svg{transition:none !important;filter:none !important}
      #bm-cmd-bg, #bm-cmd-card, #bm-toast{transition:none !important}
    }
    @media print {
      #bm-skip-link, #bm-read-prog, #bm-toast, #bm-cmd-bg, #bm-sr-live{display:none !important}
    }
    .paged #bm-skip-link,
    .paged #bm-read-prog,
    .paged #bm-toast,
    .paged #bm-cmd-bg,
    .paged #bm-sr-live{display:none !important}
  `;

  function injectStyle() {
    if (document.getElementById('bm-augment-style')) return;
    const st = document.createElement('style');
    st.id = 'bm-augment-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ===== Polite Screen-Reader Announcer & U1 Toast ===== */
  let srEl = null;
  let toastEl = null;
  let toastTimer = null;

  function announce(msg) {
    if (!srEl) {
      srEl = document.createElement('div');
      srEl.id = 'bm-sr-live';
      srEl.className = 'bm-sr-only';
      srEl.setAttribute('role', 'status');
      srEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(srEl);
    }
    srEl.textContent = '';
    requestAnimationFrame(() => {
      srEl.textContent = msg;
    });
  }

  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.id = 'bm-toast';
      toastEl.setAttribute('role', 'status');
      document.documentElement.appendChild(toastEl);
    }
    clearTimeout(toastTimer);
    toastEl.textContent = msg;
    toastEl.classList.add('is-open');
    announce(msg);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-open'), 2400);
  }

  function pulseConfirm(el) {
    if (!el || prefersReducedMotion()) return;
    el.classList.remove('bm-pulse');
    void el.offsetWidth;
    el.classList.add('bm-pulse');
    setTimeout(() => el.classList.remove('bm-pulse'), 360);
  }

  /* ===== Layer 3 (axe-accessibility): Skip Link, Landmarks & Focus Trap ===== */
  function hardenAccessibility() {
    const main = document.querySelector('main');
    if (main && !main.id) main.id = 'bm-main-content';

    if (main && !document.getElementById('bm-skip-link')) {
      const skip = document.createElement('a');
      skip.id = 'bm-skip-link';
      skip.href = '#' + main.id;
      skip.textContent = 'Skip to main content';
      document.body.insertBefore(skip, document.body.firstChild);
    }

    // Ensure decorative masthead fleurons & terrain strokes are aria-hidden if lacking labels
    document.querySelectorAll('.mast svg, .frame').forEach((el) => {
      if (!el.hasAttribute('aria-label') && !el.hasAttribute('role')) {
        el.setAttribute('aria-hidden', 'true');
      }
    });

    // Label tab navigation if present
    const tabBar = document.querySelector('.tabs, .tabbar, nav[role="tablist"]');
    if (tabBar && !tabBar.getAttribute('aria-label')) {
      tabBar.setAttribute('aria-label', 'Brief sections');
    }
  }

  function trapFocusIn(container, onEscape) {
    const focusables = () =>
      [...container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(
        (el) => el.offsetParent !== null
      );

    return function onKey(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onEscape();
        return;
      }
      if (e.key !== 'Tab') return;
      const list = focusables();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
  }

  /* ===== Reading Progress Hairline ===== */
  function setupReadingProgress() {
    if (document.getElementById('bm-read-prog')) return;
    const bar = document.createElement('div');
    bar.id = 'bm-read-prog';
    bar.setAttribute('aria-hidden', 'true');
    document.documentElement.appendChild(bar);

    let ticking = false;
    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, window.scrollY / max));
      bar.style.transform = `scaleX(${pct.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  /* ===== U3: Upgrade Theme Button to Dual-Slot Scale+Blur Icon Crossfade ===== */
  const ICON_CRUCIFIX = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.2v19.6M6.2 7.8h11.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M10.4 3.4h3.2M9.2 19.6h5.6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><circle cx="12" cy="5.7" r="1.25" fill="currentColor"/><path d="M9.3 8.1l2.7.9 2.7-.9M12 9v5.4M11.1 14.4l.9 2.6.9-2.6" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="2.2" r="1.1" fill="currentColor"/><circle cx="6.2" cy="7.8" r="1.05" fill="currentColor"/><circle cx="17.8" cy="7.8" r="1.05" fill="currentColor"/></svg>`;
  const ICON_MARIAN = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.2v6.6M9.6 4.7h4.8" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/><path d="M4.8 20.2V11.2l7.2 5.4 7.2-5.4v9" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.6 19.8h8.8" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" opacity=".75"/><circle cx="5.2" cy="6.2" r="1.05" fill="currentColor"/><circle cx="18.8" cy="6.2" r="1.05" fill="currentColor"/><circle cx="12" cy="11.2" r="1.0" fill="currentColor"/></svg>`;

  function upgradeThemeIconCrossfade() {
    const btn = document.getElementById('bm-theme-btn');
    if (!btn || btn.dataset.bmU3 === '1') return;
    btn.dataset.bmU3 = '1';

    const syncSlot = () => {
      const dark = document.documentElement.getAttribute('data-theme') === 'nocturne';
      let slot = btn.querySelector('.bm-ico-slot');
      if (!slot) {
        btn.innerHTML =
          `<span class="bm-ico-slot" aria-hidden="true">${ICON_CRUCIFIX}${ICON_MARIAN}</span>` +
          `<span class="bm-lbl">${dark ? 'Nocturne' : 'Mensura'}</span>`;
        slot = btn.querySelector('.bm-ico-slot');
      }
      const svgs = slot.querySelectorAll('svg');
      if (svgs.length === 2) {
        svgs[0].className = dark ? 'is-hidden' : 'is-visible';
        svgs[1].className = dark ? 'is-visible' : 'is-hidden';
      }
      const lbl = btn.querySelector('.bm-lbl');
      if (lbl) lbl.textContent = dark ? 'Nocturne' : 'Mensura';
    };

    syncSlot();
    const obs = new MutationObserver(() => {
      syncSlot();
      const dark = document.documentElement.getAttribute('data-theme') === 'nocturne';
      announce(dark ? 'Switched to Marian Nocturne dark mode' : 'Switched to Mensura light mode');
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  /* ===== T1 (Rolling Numbers) + T2 (Stagger) + D3 (Trend Arrows) ===== */
  function enhanceConspectusAndTrends() {
    // T2: Stagger Conspectus cards, Dispatches, and Moduli cards
    document.querySelectorAll('.bm-conspectus .bm-stat, .bm-dispatches .bm-disp, .mods .mod').forEach((el, idx) => {
      if (el.dataset.bmStag === '1') return;
      el.dataset.bmStag = '1';
      el.style.setProperty('--bm-i', String(idx));
      el.classList.add('bm-stagger');
    });

    // D3: Add color-independent directional trend icons + accessible labels
    document.querySelectorAll('.bm-stat-sub.is-pos, .bm-stat-sub.is-neg, td.bm-pos, td.bm-neg').forEach((el) => {
      if (el.dataset.bmD3 === '1') return;
      el.dataset.bmD3 = '1';
      const txt = (el.textContent || '').trim();
      const isPos = el.classList.contains('is-pos') || el.classList.contains('bm-pos');
      const isNeg = el.classList.contains('is-neg') || el.classList.contains('bm-neg');
      if (!isPos && !isNeg) return;
      const ico = document.createElement('span');
      ico.className = 'bm-trend-ico';
      ico.setAttribute('aria-hidden', 'true');
      ico.textContent = isPos ? '↗' : '↘';
      el.insertBefore(ico, el.firstChild);
      if (!el.getAttribute('aria-label')) {
        el.setAttribute('aria-label', (isPos ? 'Up ' : 'Down ') + txt.replace(/^[+\-−]/, ''));
      }
    });

    // T1: Subtle tabular-nums settle animation on Conspectus numeric metrics
    if (prefersReducedMotion()) return;
    document.querySelectorAll('.bm-conspectus .bm-stat-v').forEach((el) => {
      if (el.dataset.bmT1 === '1') return;
      const raw = (el.textContent || '').trim();
      const m = raw.match(/^([$€£]?)(\d[\d,]*\.?\d*)(.*)$/);
      if (!m) return;
      el.dataset.bmT1 = '1';
      const prefix = m[1];
      const numStr = m[2];
      const suffix = m[3];
      const target = parseFloat(numStr.replace(/,/g, ''));
      if (!isFinite(target)) return;
      const decMatch = numStr.match(/\.(\d+)/);
      const decimals = decMatch ? decMatch[1].length : 0;
      const useComma = numStr.includes(',');
      const start = target * 0.94;
      const dur = 420;
      const t0 = performance.now();

      const fmt = (v) => {
        const fixed = v.toFixed(decimals);
        if (!useComma) return prefix + fixed + suffix;
        const parts = fixed.split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return prefix + parts.join('.') + suffix;
      };

      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(start + (target - start) * eased);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = raw;
      };
      requestAnimationFrame(step);
    });
  }

  /* ===== T4: Origin-Aware Modals & U1 Copy Confirm Pulse ===== */
  function setupOriginAndPulseHooks() {
    document.addEventListener('click', (e) => {
      // Capture origin for Desk Brief modal
      const chip = e.target.closest('.ed-chip');
      if (chip) {
        const x = e.clientX;
        const y = e.clientY;
        requestAnimationFrame(() => {
          const card = document.querySelector('.ed-modal-bg .ed-card');
          if (card) {
            const r = card.getBoundingClientRect();
            const ox = Math.max(0, Math.min(r.width, x - r.left));
            const oy = Math.max(0, Math.min(r.height, y - r.top));
            card.style.transformOrigin = `${ox.toFixed(0)}px ${oy.toFixed(0)}px`;
          }
        });
      }
      // U1 pulse + toast on copy prompt button inside Desk Brief modal or Comfort settings
      const btn = e.target.closest('.ed-btn, .bm-seg button');
      if (btn) {
        pulseConfirm(btn);
        if (btn.classList.contains('ed-btn') && /Copy/i.test(btn.textContent || '')) {
          showToast('Brief prompt copied to clipboard');
        }
      }
    });
  }

  /* ===== M6: Cmd/Ctrl+K Command Palette ===== */
  let deskDataCache = null;
  let archiveDataCache = null;

  async function prefetchPaletteData() {
    try {
      const r = await fetch(DESK_INDEX_URL, { cache: 'no-cache' });
      if (r.ok) deskDataCache = await r.json();
    } catch {}
    try {
      const r = await fetch(ARCHIVE_INDEX_URL, { cache: 'no-cache' });
      if (r.ok) archiveDataCache = await r.json();
    } catch {}
  }

  function jumpToTabByText(label) {
    const norm = label.toLowerCase();
    const btns = [...document.querySelectorAll('.tabs button, .tabbar button, [role="tab"]')];
    const match = btns.find((b) => (b.textContent || '').trim().toLowerCase() === norm) ||
      btns.find((b) => (b.textContent || '').trim().toLowerCase().includes(norm));
    if (match) {
      match.click();
      return true;
    }
    return false;
  }

  function buildPaletteItems() {
    const items = [];

    // 1. Live Tabs
    document.querySelectorAll('.tabs button, .tabbar button, [role="tab"]').forEach((btn) => {
      const name = (btn.textContent || '').trim();
      if (!name) return;
      items.push({
        title: name,
        sub: 'Switch brief tab',
        tag: 'tab',
        keywords: name.toLowerCase(),
        run: () => {
          btn.click();
          showToast(`Opened ${name}`);
        }
      });
    });

    // 2. Quick Actions
    items.push({
      title: 'Toggle Mensura / Marian Nocturne Theme',
      sub: 'Switch between Parchment Light Mode and Sanctuary Navy Dark Mode',
      tag: 'action',
      keywords: 'dark light nocturne mensura theme marian crucifix',
      run: () => {
        const tb = document.getElementById('bm-theme-btn');
        if (tb) tb.click();
      }
    });
    items.push({
      title: 'Reading Comfort Settings (Aa)',
      sub: 'Adjust text size, justification, and line density',
      tag: 'action',
      keywords: 'font size align comfort aa spacing',
      run: () => {
        const ab = document.getElementById('bm-aa-btn');
        if (ab) ab.click();
      }
    });
    const pdfLink = document.querySelector('a[href$=".pdf"], a.go[href*="pdf"]');
    if (pdfLink) {
      items.push({
        title: "Download Today's US Letter PDF",
        sub: pdfLink.getAttribute('href') || 'Breve Matutinum PDF',
        tag: 'pdf',
        keywords: 'pdf download print letter',
        run: () => window.open(pdfLink.href, '_blank', 'noopener')
      });
    }

    // 3. Section Headings
    document.querySelectorAll('h2').forEach((h2) => {
      const title = (h2.textContent || '').replace(/\s+/g, ' ').trim();
      if (!title) return;
      items.push({
        title,
        sub: 'Jump to section',
        tag: 'section',
        keywords: title.toLowerCase(),
        run: () => {
          const panel = h2.closest('[role="tabpanel"], .panel, .tab-panel, section[data-tab]');
          if (panel && (panel.hidden || getComputedStyle(panel).display === 'none')) {
            const id = panel.id || panel.dataset.tab || '';
            const tabBtn =
              document.querySelector(`[aria-controls="${id}"]`) ||
              document.querySelector(`[data-tab="${id.replace(/^tab-/, '')}"]`);
            if (tabBtn) tabBtn.click();
          }
          setTimeout(() => h2.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
        }
      });
    });

    // 4. Energy Desk Stocks
    if (deskDataCache && deskDataCache.stocks) {
      Object.values(deskDataCache.stocks).forEach((s) => {
        items.push({
          title: `${s.ticker} · ${s.name}`,
          sub: `${s.group} · Open or request brief on Energy Desk`,
          tag: 'desk',
          keywords: `${s.ticker} ${s.name} ${s.group} brief stock energy desk`.toLowerCase(),
          run: () => {
            const existingChip = [...document.querySelectorAll('.ed-chip')].find((c) =>
              (c.textContent || '').includes(s.ticker)
            );
            if (existingChip) {
              existingChip.click();
            } else if (s.urls && s.urls.retrieve_brief) {
              window.open(s.urls.retrieve_brief, '_blank', 'noopener');
            }
          }
        });
      });
    }

    // 5. Archived Briefs
    if (archiveDataCache && Array.isArray(archiveDataCache.briefs)) {
      archiveDataCache.briefs.slice(0, 12).forEach((b) => {
        items.push({
          title: `Archive · ${b.date}`,
          sub: b.feast || 'Previous Breve Matutinum',
          tag: 'archive',
          keywords: `archive ${b.date} ${b.feast || ''}`.toLowerCase(),
          run: () => {
            if (b.href) window.open(PREFIX + b.href, '_blank', 'noopener');
            else jumpToTabByText('Archivum');
          }
        });
      });
    }

    return items;
  }

  function setupCommandPalette() {
    if (document.getElementById('bm-cmd-bg')) return;

    const bg = document.createElement('div');
    bg.id = 'bm-cmd-bg';
    bg.setAttribute('aria-hidden', 'true');

    const card = document.createElement('div');
    card.id = 'bm-cmd-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-label', 'Command palette');

    card.innerHTML = `
      <div class="bm-cmd-head">
        <input id="bm-cmd-input" type="search" autocomplete="off" spellcheck="false"
               placeholder="Jump to tab, section, Energy Desk ticker, or archive…" aria-label="Search commands and brief sections">
        <button type="button" class="bm-cmd-esc" id="bm-cmd-esc" aria-label="Close palette">ESC</button>
      </div>
      <ul id="bm-cmd-list" role="listbox" aria-label="Results"></ul>
      <div class="bm-cmd-foot">
        <span>↑↓ Navigate · ↵ Open</span>
        <span>Breve Matutinum · ⌘K</span>
      </div>
    `;

    bg.appendChild(card);
    document.documentElement.appendChild(bg);

    const input = card.querySelector('#bm-cmd-input');
    const listEl = card.querySelector('#bm-cmd-list');
    const escBtn = card.querySelector('#bm-cmd-esc');

    let allItems = [];
    let filtered = [];
    let activeIdx = 0;
    let returnFocus = null;
    let trapHandler = null;

    function renderList() {
      listEl.innerHTML = '';
      if (!filtered.length) {
        const li = document.createElement('li');
        li.className = 'bm-cmd-empty';
        li.textContent = 'No matching tabs, sections, or desk tickers.';
        listEl.appendChild(li);
        return;
      }
      filtered.slice(0, 18).forEach((item, idx) => {
        const li = document.createElement('li');
        li.setAttribute('role', 'none');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bm-cmd-item';
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', String(idx === activeIdx));
        btn.innerHTML =
          `<span class="bm-cmd-main"><span class="bm-cmd-title">${item.title}</span><span class="bm-cmd-sub">${item.sub}</span></span>` +
          `<span class="bm-cmd-tag">${item.tag}</span>`;
        btn.addEventListener('click', () => {
          closePalette();
          item.run();
        });
        li.appendChild(btn);
        listEl.appendChild(li);
      });
    }

    function filterItems() {
      const q = (input.value || '').trim().toLowerCase();
      filtered = q
        ? allItems.filter((it) => it.keywords.includes(q) || it.title.toLowerCase().includes(q))
        : allItems;
      activeIdx = 0;
      renderList();
    }

    function openPalette() {
      returnFocus = document.activeElement;
      allItems = buildPaletteItems();
      input.value = '';
      filterItems();
      bg.classList.add('is-open');
      bg.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => input.focus());
      trapHandler = trapFocusIn(card, closePalette);
      document.addEventListener('keydown', trapHandler);
      announce('Command palette opened');
    }

    function closePalette() {
      bg.classList.remove('is-open');
      bg.setAttribute('aria-hidden', 'true');
      if (trapHandler) {
        document.removeEventListener('keydown', trapHandler);
        trapHandler = null;
      }
      if (returnFocus && typeof returnFocus.focus === 'function') {
        returnFocus.focus();
      }
    }

    input.addEventListener('input', filterItems);
    input.addEventListener('keydown', (e) => {
      const max = Math.min(filtered.length, 18) - 1;
      if (max < 0) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIdx = activeIdx >= max ? 0 : activeIdx + 1;
        renderList();
        listEl.children[activeIdx]?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIdx = activeIdx <= 0 ? max : activeIdx - 1;
        renderList();
        listEl.children[activeIdx]?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = filtered[activeIdx];
        if (chosen) {
          closePalette();
          chosen.run();
        }
      }
    });

    bg.addEventListener('click', (e) => {
      if (e.target === bg) closePalette();
    });
    escBtn.addEventListener('click', closePalette);

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (bg.classList.contains('is-open')) closePalette();
        else openPalette();
      }
    });

    // Add a subtle Cmd+K button into the top-right floating dock once it exists
    const attachDockBtn = () => {
      const bar = document.getElementById('bm-ctrl');
      if (!bar || document.getElementById('bm-cmd-btn')) return;
      const btn = document.createElement('button');
      btn.id = 'bm-cmd-btn';
      btn.type = 'button';
      btn.className = 'bm-ctrl-btn';
      btn.setAttribute('aria-label', 'Open command palette (Command K)');
      btn.title = 'Quick Jump & Search (⌘K / Ctrl+K)';
      btn.innerHTML = `<span class="bm-kbd-hint">⌘K</span>`;
      btn.addEventListener('click', openPalette);
      const aa = document.getElementById('bm-aa-btn');
      if (aa) bar.insertBefore(btn, aa);
      else bar.appendChild(btn);
    };

    attachDockBtn();
    setTimeout(attachDockBtn, 250);
    setTimeout(attachDockBtn, 900);
  }

  function init() {
    injectStyle();
    hardenAccessibility();
    setupReadingProgress();
    setupOriginAndPulseHooks();
    prefetchPaletteData();
    setupCommandPalette();

    const runPasses = () => {
      upgradeThemeIconCrossfade();
      enhanceConspectusAndTrends();
      hardenAccessibility();
    };

    runPasses();
    setTimeout(runPasses, 260);
    setTimeout(runPasses, 800);

    const obs = new MutationObserver(() => {
      upgradeThemeIconCrossfade();
      enhanceConspectusAndTrends();
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
