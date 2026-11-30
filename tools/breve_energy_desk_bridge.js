/* ==========================================================================
   Breve Matutinum — Energy Desk News & Brief Retrieval Bridge
   Connects dmic7995/breve-matutinum with dmic7995/energy-desk so any stock
   mentioned in Nuntii or Fluxus offers an immediate "Retrieve <TK> News & Brief"
   action, plus direct links to prepared briefs, issue requests, and Tabula.
   ========================================================================== */
(() => {
  const DESK_REPO = 'https://github.com/dmic7995/energy-desk';
  const BREVE_REPO = 'https://github.com/dmic7995/breve-matutinum';
  const INDEX_URLS = ['./data/energy_desk_index.json', '../data/energy_desk_index.json'];

  const FALLBACK_STOCKS = {
    PSX: { ticker: 'PSX', name: 'Phillips 66', group: 'Coverage' },
    VLO: { ticker: 'VLO', name: 'Valero Energy', group: 'Coverage' },
    AR: { ticker: 'AR', name: 'Antero Resources', group: 'Coverage' },
    RRC: { ticker: 'RRC', name: 'Range Resources', group: 'Coverage' },
    WMB: { ticker: 'WMB', name: 'The Williams Companies', group: 'Coverage' },
    MPLX: { ticker: 'MPLX', name: 'MPLX LP', group: 'Coverage' },
    PARR: { ticker: 'PARR', name: 'Par Pacific Holdings', group: 'Coverage' },
    LNG: { ticker: 'LNG', name: 'Cheniere Energy', group: 'Coverage' },
    AMPY: { ticker: 'AMPY', name: 'Amplify Energy', group: 'Coverage' },
    APA: { ticker: 'APA', name: 'APA Corporation', group: 'Coverage' },
    HOS: { ticker: 'HOS', name: 'Hornbeck Offshore', group: 'Coverage' },
    FRO: { ticker: 'FRO', name: 'Frontline', group: 'Coverage' },
    AETUF: { ticker: 'AETUF', name: 'ARC Resources', group: 'Coverage' },
    TTE: { ticker: 'TTE', name: 'TotalEnergies', group: 'Coverage' },
    NESR: { ticker: 'NESR', name: 'National Energy Services Reunited', group: 'Coverage' },
    ALVOF: { ticker: 'ALVOF', name: 'Alvopetro Energy', group: 'Coverage' },
    HP: { ticker: 'HP', name: 'Helmerich & Payne', group: 'Coverage' },
    EC: { ticker: 'EC', name: 'Ecopetrol', group: 'Coverage' },
    LBRT: { ticker: 'LBRT', name: 'Liberty Energy', group: 'Coverage' },
    EQT: { ticker: 'EQT', name: 'EQT Corporation', group: 'Coverage' },
    DHT: { ticker: 'DHT', name: 'DHT Holdings', group: 'Coverage' },
    STNG: { ticker: 'STNG', name: 'Scorpio Tankers', group: 'Coverage' },
    VAL: { ticker: 'VAL', name: 'Valaris', group: 'Coverage' },
    DINO: { ticker: 'DINO', name: 'HF Sinclair', group: 'Coverage' },
    PBF: { ticker: 'PBF', name: 'PBF Energy', group: 'Coverage' },
    EROK: { ticker: 'EROK', name: 'EagleRock Land', group: 'Queue' },
    BDCO: { ticker: 'BDCO', name: 'Blue Dolphin Energy', 'group': 'Queue' },
    NUCL: { ticker: 'NUCL', name: 'Eagle Nuclear Energy', group: 'Queue' },
    KLXE: { ticker: 'KLXE', name: 'KLX Energy Services', group: 'Queue' },
    'TVK:CA': { ticker: 'TVK:CA', name: 'TerraVest Industries', group: 'Queue' },
    CPK: { ticker: 'CPK', name: 'Chesapeake Utilities', group: 'Queue' },
    NC: { ticker: 'NC', name: 'NACCO Industries', group: 'Queue' },
  };

  let stockMap = { ...FALLBACK_STOCKS };
  let tickerRegex = null;
  let drawerEl = null;

  function buildRegex(keys) {
    const sorted = [...keys].filter(Boolean).sort((a, b) => b.length - a.length);
    if (!sorted.length) return null;
    const escaped = sorted.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return new RegExp(`\\b(${escaped.join('|')})\\b`, 'g');
  }

  tickerRegex = buildRegex(Object.keys(stockMap));

  function ensureStyles() {
    if (document.getElementById('breve-desk-bridge-css')) return;
    const style = document.createElement('style');
    style.id = 'breve-desk-bridge-css';
    style.textContent = `
      .bm-desk-bar {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 6px;
        align-items: center;
      }
      .bm-desk-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        border: 1px solid #A11A1E;
        border-radius: 2px;
        background: #F1E3CF;
        color: #A11A1E;
        font: 400 9pt/1.2 "IM FELL English SC", Georgia, serif;
        cursor: pointer;
        text-decoration: none;
      }
      .bm-desk-chip:hover {
        background: #A11A1E;
        color: #F7F0DE;
      }
      .bm-desk-drawer {
        position: fixed;
        right: 18px;
        bottom: 18px;
        width: min(440px, calc(100vw - 36px));
        max-height: 75vh;
        overflow-y: auto;
        z-index: 9999;
        background: #FDFAF2;
        color: #22190F;
        border: 3px double #A11A1E;
        padding: 14px 16px;
        box-shadow: 0 12px 32px rgba(34, 25, 15, 0.22);
        font-family: "EB Garamond", Georgia, serif;
      }
      .bm-desk-drawer[hidden] { display: none; }
      .bm-desk-drawer h3 {
        margin: 0 0 6px;
        color: #A11A1E;
        font: 500 1.15rem/1.2 "EB Garamond", Georgia, serif;
      }
      .bm-desk-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 10px 0;
      }
      .bm-desk-btn {
        padding: 5px 10px;
        border: 1px solid #A11A1E;
        background: #A11A1E;
        color: #F7F0DE;
        font: 400 0.85rem/1.2 "IM FELL English SC", Georgia, serif;
        text-decoration: none;
        cursor: pointer;
        border-radius: 2px;
      }
      .bm-desk-btn.sec {
        background: #F1E3CF;
        color: #22190F;
      }
      .bm-desk-prompt {
        width: 100%;
        min-height: 72px;
        font: 0.8rem/1.35 "IBM Plex Mono", monospace;
        background: #F7F0DE;
        color: #22190F;
        border: 1px solid #D9CBAE;
        padding: 6px 8px;
      }
      @media print {
        .bm-desk-bar, .bm-desk-drawer { display: none !important; }
      }
    `;
    document.head.appendChild(style);
  }

  function ensureDrawer() {
    if (drawerEl) return drawerEl;
    drawerEl = document.createElement('aside');
    drawerEl.className = 'bm-desk-drawer';
    drawerEl.setAttribute('aria-label', 'Energy Desk Stock News & Brief Retrieval');
    drawerEl.hidden = true;
    document.body.appendChild(drawerEl);
    return drawerEl;
  }

  function openStockRetrieval(tk) {
    const code = String(tk || '').toUpperCase();
    const meta = stockMap[code] || { ticker: code, name: code, group: 'Desk' };
    const slug = code.replace(/:/g, '_').toLowerCase();
    const briefUrl = meta.brief_pdf
      ? `${DESK_REPO}/blob/main/${meta.brief_pdf}`
      : `${DESK_REPO}/tree/main/data/briefs/pdf`;
    const issueUrl = meta.request_brief_url
      || `${DESK_REPO}/issues/new?template=brief-request.yml&title=${encodeURIComponent('Brief: ' + code)}`;
    const tabulaUrl = meta.local_tabula_url
      || `http://localhost:8770/tabula/#${slug}-weekly`;
    const prompt = `@GitHub MCP Server Retrieve the latest news, wire items, and brief data for ${code} (${meta.name}) from ${DESK_REPO} and ${BREVE_REPO}, include it in the feed, and update the brief for ${code}.`;

    const d = ensureDrawer();
    d.hidden = false;
    d.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px">
        <h3>✠ ${code} — ${meta.name}</h3>
        <button type="button" class="bm-desk-btn sec" id="bm-desk-close">Close</button>
      </div>
      <div style="font-size:0.92rem;color:#5A4E3E">
        Group: <b>${meta.group || 'Desk'}</b>
        ${meta.close != null ? ` · Last close: <b>${meta.close}</b>` : ''}
        ${meta.div_gold != null ? ` · ÷ Gold: <b>${meta.div_gold}</b>` : ''}
      </div>
      <div class="bm-desk-actions">
        <a class="bm-desk-btn" href="${briefUrl}" target="_blank" rel="noopener">Retrieve Brief / PDF ↗</a>
        <a class="bm-desk-btn sec" href="${issueUrl}" target="_blank" rel="noopener">Include in Brief (Issue) ↗</a>
        <a class="bm-desk-btn sec" href="${tabulaUrl}" target="_blank" rel="noopener">Tabula Chart ↗</a>
        <button type="button" class="bm-desk-btn sec" id="bm-desk-copy">Copy Retrieval Prompt</button>
      </div>
      <textarea class="bm-desk-prompt" readonly aria-label="Stock news and brief retrieval prompt">${prompt}</textarea>
    `;

    d.querySelector('#bm-desk-close').addEventListener('click', () => { d.hidden = true; });
    d.querySelector('#bm-desk-copy').addEventListener('click', async (ev) => {
      try {
        await navigator.clipboard.writeText(prompt);
        ev.target.textContent = 'Copied ✓';
      } catch (_) {
        const ta = d.querySelector('.bm-desk-prompt');
        if (ta) { ta.focus(); ta.select(); }
      }
    });
  }

  function findMentionedTickers(text) {
    if (!tickerRegex || !text) return [];
    const found = new Set();
    for (const m of String(text).matchAll(tickerRegex)) {
      const tk = m[1].toUpperCase();
      if (stockMap[tk]) found.add(tk);
    }
    return [...found];
  }

  function attachRetrievalChips() {
    if (/paged=1/.test(location.search)) return;
    ensureStyles();
    const candidates = document.querySelectorAll('ol.items li, .ltw-k, .ltw-n, .feed-item, article');
    candidates.forEach((node) => {
      if (node.dataset.bmDeskLinked === '1') return;
      if (node.closest('.bm-desk-drawer')) return;
      const tickers = findMentionedTickers(node.textContent || '');
      if (!tickers.length) return;
      node.dataset.bmDeskLinked = '1';
      const bar = document.createElement('div');
      bar.className = 'bm-desk-bar';
      tickers.forEach((tk) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bm-desk-chip';
        btn.textContent = `Retrieve ${tk} News & Brief`;
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          openStockRetrieval(tk);
        });
        bar.appendChild(btn);
      });
      node.appendChild(bar);
    });
  }

  async function loadDeskIndex() {
    for (const url of INDEX_URLS) {
      try {
        const res = await fetch(url, { cache: 'no-cache' });
        if (!res.ok) continue;
        const json = await res.json();
        if (json && json.stocks && typeof json.stocks === 'object') {
          stockMap = { ...FALLBACK_STOCKS, ...json.stocks };
          tickerRegex = buildRegex(Object.keys(stockMap));
          document.querySelectorAll('[data-bm-desk-linked="1"]').forEach((el) => {
            delete el.dataset.bmDeskLinked;
            el.querySelectorAll('.bm-desk-bar').forEach((b) => b.remove());
          });
          attachRetrievalChips();
          return;
        }
      } catch (_) {}
    }
  }

  window.BreveEnergyDeskLink = {
    openStockRetrieval,
    findMentionedTickers,
    refresh: attachRetrievalChips,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { attachRetrievalChips(); loadDeskIndex(); });
  } else {
    attachRetrievalChips();
    loadDeskIndex();
  }

  const mo = new MutationObserver(() => attachRetrievalChips());
  mo.observe(document.documentElement, { childList: true, subtree: true });
})();
