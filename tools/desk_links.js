/* Energy Desk <-> Breve Matutinum News-to-Brief Bridge
 * Scans Nuntii and Fluxus news items for stocks covered on dmic7995/energy-desk
 * and attaches cleanly aligned, Mensura-styled "Desk Brief" retrieval actions
 * with smooth, calming modal open/close transitions.
 * Hidden automatically in print and ?paged=1 PDF renders.
 */
(function () {
  if (/paged=1/.test(location.search)) return;

  const isArchive = /\/data\/archive\//.test(location.pathname);
  const PREFIX = isArchive ? '../../' : '';
  const INDEX_URL = PREFIX + 'data/energy_desk_index.json';
  const COMFORT_URL = PREFIX + 'tools/breve_comfort_theme.js?v=20261221b';
  const VIVIFY_URL = PREFIX + 'tools/domus_vivify.js?v=20261221b';
  const AUGMENT_URL = PREFIX + 'tools/breve_ui_augment.js?v=20261221b';
  const MICRO_URL = PREFIX + 'tools/breve_micro_craft.js?v=20261221b';

  // Ensure companion screen-only scripts load automatically even on older archived copies
  [
    ['__BREVE_COMFORT_LOADED', 'breve_comfort_theme.js', COMFORT_URL],
    ['__BREVE_DOMUS_VIVIFY_LOADED', 'domus_vivify.js', VIVIFY_URL],
    ['__BREVE_UI_AUGMENT_LOADED', 'breve_ui_augment.js', AUGMENT_URL],
    ['__BREVE_MICRO_CRAFT_LOADED', 'breve_micro_craft.js', MICRO_URL]
  ].forEach(([flag, name, url]) => {
    if (!window[flag] && !document.querySelector(`script[src*="${name}"]`)) {
      const s = document.createElement('script');
      s.src = url;
      s.defer = true;
      document.head.appendChild(s);
    }
  });

  const CSS = `
    /* Non-destructive screen typography & alignment guardrails */
    @media screen {
      .acts div, .acts p { text-align: left !important; hyphens: none !important; }
      .cap { text-align: left !important; hyphens: none !important; }
      .optio, .optio p { text-align: left !important; hyphens: none !important; }
      ol.items li::before { width: .28in; text-align: right; }
    }
    @media screen and (max-width: 640px) {
      .frame.fixed { top: .16in !important; bottom: .16in !important; left: .16in !important; right: .16in !important; }
      main { padding-left: .38in !important; padding-right: .38in !important; }
      ol.items li { text-align: left !important; }
    }

    /* Desk Brief inline action strip: sits cleanly below text so justified lines never stretch */
    .ed-bar{
      display:flex;
      flex-wrap:wrap;
      align-items:center;
      gap:5px;
      margin:5px 0 2px;
      text-align:left;
      hyphens:none;
    }
    td .ed-bar{
      margin:4px 0 0;
      gap:4px;
    }
    .ed-chip{
      display:inline-flex;
      align-items:center;
      justify-content:center;
      box-sizing:border-box;
      font:400 8.5pt/1.2 "IM FELL English SC",Georgia,serif;
      letter-spacing:.04em;
      color:var(--red,#A11A1E);
      background:var(--tint,#F1E3CF);
      border:1px solid var(--red,#A11A1E);
      border-radius:2px;
      padding:2px 7px;
      cursor:pointer;
      text-decoration:none;
      white-space:nowrap;
      transition:
        background-color 280ms cubic-bezier(0.22,1,0.36,1),
        color 280ms cubic-bezier(0.22,1,0.36,1),
        border-color 280ms cubic-bezier(0.22,1,0.36,1),
        transform 260ms cubic-bezier(0.22,1,0.36,1);
    }
    td .ed-chip{
      font-size:7.8pt;
      padding:1px 5px;
    }
    .ed-chip:hover,.ed-chip:focus-visible{
      background:var(--red,#A11A1E);
      color:var(--paper,#F7F0DE);
      transform:translateY(-1px);
      outline:none;
    }

    /* Modal dialog: calm fade + gentle rise (no sudden snap) */
    .ed-modal-bg{
      position:fixed;
      inset:0;
      z-index:2147483010;
      background:rgba(15,20,30,.46);
      backdrop-filter:blur(4px);
      -webkit-backdrop-filter:blur(4px);
      display:flex;
      align-items:center;
      justify-content:center;
      padding:16px;
      box-sizing:border-box;
      text-align:left;
      opacity:0;
      visibility:hidden;
      pointer-events:none;
      transition:
        opacity 360ms cubic-bezier(0.22,1,0.36,1),
        visibility 360ms cubic-bezier(0.22,1,0.36,1);
    }
    .ed-modal-bg.is-open{
      opacity:1;
      visibility:visible;
      pointer-events:auto;
    }
    .ed-card{
      box-sizing:border-box;
      background:var(--paper,#F7F0DE);
      color:var(--ink,#22190F);
      border:3.2px double var(--red,#A11A1E);
      max-width:min(430px,calc(100vw - 32px));
      max-height:calc(100dvh - 32px);
      overflow-y:auto;
      width:100%;
      padding:16px 20px 18px;
      box-shadow:0 16px 38px rgba(0,0,0,.28);
      font:11pt/1.42 "EB Garamond",Garamond,Georgia,serif;
      text-align:left;
      hyphens:none;
      opacity:0;
      transform:translateY(12px) scale(0.985);
      transition:
        opacity 380ms cubic-bezier(0.22,1,0.36,1),
        transform 420ms cubic-bezier(0.22,1,0.36,1);
    }
    .ed-modal-bg.is-open .ed-card{
      opacity:1;
      transform:translateY(0) scale(1);
    }
    .ed-card-head{
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:10px;
      border-bottom:.8px solid var(--hair,#D9CBAE);
      padding-bottom:7px;
      margin-bottom:10px;
    }
    .ed-card-title{
      margin:0;
      font:400 12.5pt/1.25 "IM FELL English SC",Georgia,serif;
      color:var(--red,#A11A1E);
      letter-spacing:.04em;
      text-align:left;
    }
    .ed-card-close{
      flex-shrink:0;
      width:32px;
      height:32px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      background:none;
      border:1px solid transparent;
      border-radius:2px;
      font:400 16pt/1 Georgia,serif;
      color:var(--soft,#5A4E3E);
      cursor:pointer;
      padding:0;
      transition:color 240ms ease,border-color 240ms ease;
    }
    .ed-card-close:hover,.ed-card-close:focus-visible{
      color:var(--red,#A11A1E);
      border-color:var(--hair,#D9CBAE);
      outline:none;
    }
    .ed-card-meta{
      font:italic 10pt/1.38 "EB Garamond",Garamond,Georgia,serif;
      color:var(--soft,#5A4E3E);
      margin:0 0 12px;
      text-align:left;
      hyphens:none;
    }
    .ed-card-actions{
      display:grid;
      gap:8px;
      margin-top:8px;
    }
    .ed-btn{
      box-sizing:border-box;
      width:100%;
      display:block;
      text-align:center;
      font:400 9.5pt/1.3 "IM FELL English SC",Georgia,serif;
      letter-spacing:.05em;
      padding:7px 12px;
      border-radius:2px;
      text-decoration:none;
      cursor:pointer;
      border:1px solid var(--red,#A11A1E);
      color:var(--red,#A11A1E);
      background:transparent;
      transition:
        background-color 280ms cubic-bezier(0.22,1,0.36,1),
        color 280ms cubic-bezier(0.22,1,0.36,1),
        border-color 280ms cubic-bezier(0.22,1,0.36,1),
        transform 240ms cubic-bezier(0.22,1,0.36,1);
    }
    .ed-btn:hover,.ed-btn:focus-visible{background:var(--tint,#F1E3CF);transform:translateY(-1px);outline:none}
    .ed-btn-primary{background:var(--red,#A11A1E);color:var(--paper,#F7F0DE)}
    .ed-btn-primary:hover,.ed-btn-primary:focus-visible{background:#7F1418;color:var(--paper,#F7F0DE)}
    .ed-copy-note{
      font:italic 9.2pt/1.35 "EB Garamond",Garamond,Georgia,serif;
      color:var(--soft,#5A4E3E);
      margin:8px 0 0;
      min-height:1.2em;
      text-align:left;
      hyphens:none;
    }
    @media print{.ed-bar,.ed-modal-bg{display:none!important}}
    .paged .ed-bar,.paged .ed-modal-bg{display:none!important}
  `;

  function injectStyle() {
    if (document.getElementById('ed-bridge-style')) return;
    const st = document.createElement('style');
    st.id = 'ed-bridge-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  let modalBg = null;
  let lastTrigger = null;

  function closeModal() {
    if (!modalBg) return;
    modalBg.classList.remove('is-open');
    modalBg.setAttribute('aria-hidden', 'true');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  function ensureModal() {
    if (modalBg) return modalBg;
    modalBg = document.createElement('div');
    modalBg.className = 'ed-modal-bg';
    modalBg.setAttribute('aria-hidden', 'true');
    modalBg.addEventListener('click', (e) => {
      if (e.target === modalBg) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBg && modalBg.classList.contains('is-open')) closeModal();
    });
    document.body.appendChild(modalBg);
    return modalBg;
  }

  function openBriefModal(entry, meta, triggerEl) {
    lastTrigger = triggerEl || document.activeElement;
    const bg = ensureModal();
    const u = entry.urls || {};
    const statusText = entry.brief_ready
      ? 'Prepared brief on Energy Desk'
      : entry.has_brief_data
        ? 'Financial data prepared — ready to render brief'
        : 'Tracked on Energy Desk — no cached PDF yet';
    const pricePart =
      entry.latest_close != null
        ? ` · Close $${Number(entry.latest_close).toFixed(2)}` +
          (entry.chg_pct != null ? ` (${entry.chg_pct >= 0 ? '+' : ''}${Number(entry.chg_pct).toFixed(1)}%)` : '')
        : '';

    const promptText = `@GitHub MCP Server Retrieve and summarize the latest Energy Desk brief and research notes for ${entry.ticker} (${entry.name}) from ${meta.repo || 'dmic7995/energy-desk'}.`;

    bg.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'ed-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-label', `${entry.ticker} ${entry.name} Energy Desk brief`);

    const head = document.createElement('div');
    head.className = 'ed-card-head';
    const h = document.createElement('h3');
    h.className = 'ed-card-title';
    h.textContent = `${entry.ticker} · ${entry.name}`;
    const closeBtn = document.createElement('button');
    closeBtn.className = 'ed-card-close';
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', closeModal);
    head.append(h, closeBtn);

    const pMeta = document.createElement('p');
    pMeta.className = 'ed-card-meta';
    pMeta.textContent = `${entry.group} · ${statusText}${pricePart}`;

    const actions = document.createElement('div');
    actions.className = 'ed-card-actions';

    const aRetrieve = document.createElement('a');
    aRetrieve.className = 'ed-btn ed-btn-primary';
    aRetrieve.href = u.retrieve_brief || `${meta.repo_url}/tree/main/data/briefs`;
    aRetrieve.target = '_blank';
    aRetrieve.rel = 'noopener noreferrer';
    aRetrieve.textContent = entry.brief_ready
      ? `Retrieve ${entry.ticker} Brief (GitHub) ↗`
      : `Open ${entry.ticker} Briefs Folder (GitHub) ↗`;
    actions.appendChild(aRetrieve);

    const aReq = document.createElement('a');
    aReq.className = 'ed-btn';
    aReq.href = u.request_brief || `${meta.repo_url}/issues/new?template=brief-request.yml`;
    aReq.target = '_blank';
    aReq.rel = 'noopener noreferrer';
    aReq.textContent = `Request / Generate Fresh ${entry.ticker} Brief ↗`;
    actions.appendChild(aReq);

    if (u.local_tabula) {
      const aTab = document.createElement('a');
      aTab.className = 'ed-btn';
      aTab.href = u.local_tabula;
      aTab.target = '_blank';
      aTab.rel = 'noopener noreferrer';
      aTab.textContent = `Open ${entry.ticker} in Local Energy Desk (Tabula) ↗`;
      actions.appendChild(aTab);
    }

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'ed-btn';
    copyBtn.textContent = `Copy Gemini / Claude Brief Prompt for ${entry.ticker}`;
    const copyNote = document.createElement('p');
    copyNote.className = 'ed-copy-note';
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(promptText);
        copyNote.textContent = 'Copied prompt — paste in Gemini or Claude to retrieve the brief.';
      } catch {
        copyNote.textContent = promptText;
      }
    });
    actions.appendChild(copyBtn);

    card.append(head, pMeta, actions, copyNote);
    bg.appendChild(card);

    requestAnimationFrame(() => {
      bg.classList.add('is-open');
      bg.setAttribute('aria-hidden', 'false');
      closeBtn.focus();
    });
  }

  function extractTickers(el, stockKeys) {
    const found = new Set();
    el.querySelectorAll('.tk, [data-tk]').forEach((node) => {
      const raw = (node.dataset.tk || node.textContent || '').toUpperCase();
      raw.split(/[^A-Z0-9:]+/).forEach((tok) => {
        if (stockKeys.has(tok)) found.add(tok);
      });
    });
    const AMBIGUOUS = new Set(['AR', 'NC']);
    el.querySelectorAll('strong, b').forEach((node) => {
      const raw = (node.textContent || '').trim();
      const matches = raw.match(/\b[A-Z]{2,5}(?::CA)?\b/g) || [];
      matches.forEach((tok) => {
        if (stockKeys.has(tok)) found.add(tok);
      });
    });
    const text = el.textContent || '';
    const tokens = text.match(/\b[A-Z]{2,5}(?::CA)?\b/g) || [];
    tokens.forEach((tok) => {
      if (stockKeys.has(tok) && !AMBIGUOUS.has(tok)) found.add(tok);
    });
    return [...found];
  }

  function decorateContainers(data) {
    const stocks = data.stocks || {};
    const stockKeys = new Set(Object.keys(stocks));
    if (!stockKeys.size) return;

    const selectors = [
      'ol.items > li',
      '.ltw-n',
      '.ltw-t tbody tr',
      '.fx-item',
      '[data-fluxus-item]'
    ];
    document.querySelectorAll(selectors.join(',')).forEach((el) => {
      if (el.dataset.edLinked === '1') return;
      const tks = extractTickers(el, stockKeys);
      if (!tks.length) return;
      el.dataset.edLinked = '1';

      const bar = document.createElement('div');
      bar.className = 'ed-bar';
      tks.forEach((tk) => {
        const entry = stocks[tk];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ed-chip';
        btn.textContent = `Desk Brief: ${tk}`;
        btn.title = `Retrieve or request ${entry.name} (${tk}) brief from Energy Desk`;
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          openBriefModal(entry, data, btn);
        });
        bar.appendChild(btn);
      });

      const target = el.tagName === 'TR' ? el.querySelector('td') || el : el;
      target.appendChild(bar);
    });
  }

  async function init() {
    injectStyle();
    let data = null;
    try {
      const resp = await fetch(INDEX_URL, { cache: 'no-cache' });
      if (!resp.ok) return;
      data = await resp.json();
    } catch {
      return;
    }
    decorateContainers(data);

    const obs = new MutationObserver(() => decorateContainers(data));
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
