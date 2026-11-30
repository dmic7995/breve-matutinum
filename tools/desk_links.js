/* Energy Desk <-> Breve Matutinum News-to-Brief Bridge
 * Scans Nuntii and Fluxus news items for stocks covered on dmic7995/energy-desk
 * and attaches inline Mensura-styled "Desk Brief" retrieval actions.
 * Hidden automatically in print and ?paged=1 PDF renders.
 */
(function () {
  if (/paged=1/.test(location.search)) return;

  const isArchive = /\/data\/archive\//.test(location.pathname);
  const INDEX_URL = (isArchive ? '../../' : '') + 'data/energy_desk_index.json';

  const CSS = `
    .ed-bar{display:inline-flex;flex-wrap:wrap;gap:5px;margin-left:6px;vertical-align:baseline}
    .ed-chip{
      font:400 8.5pt "IM FELL English SC",Georgia,serif;
      letter-spacing:.04em;
      color:var(--red,#A11A1E);
      background:var(--tint,#F1E3CF);
      border:1px solid var(--red,#A11A1E);
      border-radius:2px;
      padding:1px 6px;
      cursor:pointer;
      text-decoration:none;
      line-height:1.25;
      transition:background .15s,color .15s;
    }
    .ed-chip:hover,.ed-chip:focus-visible{
      background:var(--red,#A11A1E);
      color:var(--paper,#F7F0DE);
      outline:none;
    }
    .ed-modal-bg{
      position:fixed;inset:0;z-index:9999;
      background:rgba(34,25,15,.48);
      display:flex;align-items:center;justify-content:center;
      padding:16px;
    }
    .ed-modal-bg[hidden]{display:none!important}
    .ed-card{
      background:var(--paper,#F7F0DE);
      color:var(--ink,#22190F);
      border:3.2px double var(--red,#A11A1E);
      max-width:440px;width:100%;
      padding:16px 20px 18px;
      box-shadow:0 12px 32px rgba(0,0,0,.25);
      font:11pt/1.42 "EB Garamond",Garamond,Georgia,serif;
    }
    .ed-card-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px;border-bottom:.8px solid var(--hair,#D9CBAE);padding-bottom:6px;margin-bottom:10px}
    .ed-card-title{margin:0;font:400 13pt "IM FELL English SC",serif;color:var(--red,#A11A1E);letter-spacing:.04em}
    .ed-card-close{background:none;border:0;font-size:18pt;line-height:1;color:var(--soft,#5A4E3E);cursor:pointer;padding:0 4px}
    .ed-card-meta{font-size:9.5pt;color:var(--soft,#5A4E3E);margin:0 0 10px}
    .ed-card-actions{display:grid;gap:8px;margin-top:10px}
    .ed-btn{
      display:block;text-align:center;
      font:400 9.5pt "IM FELL English SC",serif;letter-spacing:.05em;
      padding:6px 12px;border-radius:2px;text-decoration:none;cursor:pointer;
      border:1px solid var(--red,#A11A1E);color:var(--red,#A11A1E);background:transparent;
    }
    .ed-btn:hover{background:var(--tint,#F1E3CF)}
    .ed-btn-primary{background:var(--red,#A11A1E);color:var(--paper,#F7F0DE)}
    .ed-btn-primary:hover{background:#7F1418;color:var(--paper,#F7F0DE)}
    .ed-copy-note{font-size:9pt;font-style:italic;color:var(--soft,#5A4E3E);margin:6px 0 0;min-height:1.2em}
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
  function ensureModal() {
    if (modalBg) return modalBg;
    modalBg = document.createElement('div');
    modalBg.className = 'ed-modal-bg';
    modalBg.hidden = true;
    modalBg.addEventListener('click', (e) => {
      if (e.target === modalBg) modalBg.hidden = true;
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBg && !modalBg.hidden) modalBg.hidden = true;
    });
    document.body.appendChild(modalBg);
    return modalBg;
  }

  function openBriefModal(entry, meta) {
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
    closeBtn.addEventListener('click', () => (bg.hidden = true));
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
    bg.hidden = false;
  }

  function extractTickers(el, stockKeys) {
    const found = new Set();
    // 1. Explicit ticker spans (.tk in Nuntii or Fluxus)
    el.querySelectorAll('.tk, [data-tk]').forEach((node) => {
      const raw = (node.dataset.tk || node.textContent || '').toUpperCase();
      raw.split(/[^A-Z0-9:]+/).forEach((tok) => {
        if (stockKeys.has(tok)) found.add(tok);
      });
    });
    // 2. Bold or standalone uppercase ticker mentions (skip 2-letter common words unless in .tk or bold)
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

      const bar = document.createElement('span');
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
          openBriefModal(entry, data);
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

    // Re-run when Fluxus or tab panels render dynamically
    const obs = new MutationObserver(() => decorateContainers(data));
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
