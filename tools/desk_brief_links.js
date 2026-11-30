/* Breve Matutinum <-> Energy Desk cross-repo brief retrieval bridge.
 * Scans Nuntii and Fluxus for ticker tags present in data/desk_index.json
 * and turns each matching ticker into an interactive Mensura trigger to
 * retrieve an existing brief PDF/workbook or request a fresh brief on
 * dmic7995/energy-desk. Hidden in print and ?paged=1 PDF builds.
 */
(function () {
  if (/paged=1/.test(location.search)) return;

  const STORAGE_KEY = 'bm_energy_desk_url';
  let deskData = null;

  const css = `
    .bm-desk-tk{background:none;border:0;border-bottom:1px dotted var(--red,#A11A1E);padding:0 2px;margin:0 1px;font:400 9pt "IM FELL English SC",serif;letter-spacing:.05em;color:var(--red,#A11A1E);cursor:pointer;text-transform:lowercase}
    .bm-desk-tk:hover{background:var(--tint,#F1E3CF)}
    .bm-desk-tk::after{content:" ↗";font-size:.75em;opacity:.75}
    .bm-desk-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(34,25,15,.45);display:flex;align-items:center;justify-content:center;padding:16px}
    .bm-desk-backdrop[hidden]{display:none!important}
    .bm-desk-card{background:var(--paper,#F7F0DE);color:var(--ink,#22190F);border:3.2px double var(--red,#A11A1E);max-width:460px;width:100%;padding:18px 20px;box-shadow:0 12px 32px rgba(0,0,0,.25);font:11pt/1.45 "EB Garamond",Garamond,Georgia,serif}
    .bm-desk-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;border-bottom:1px solid var(--hair,#D9CBAE);padding-bottom:8px;margin-bottom:10px}
    .bm-desk-top h3{margin:0;font:500 15pt "EB Garamond",serif;color:var(--red,#A11A1E)}
    .bm-desk-close{background:none;border:0;font-size:18pt;line-height:1;color:var(--soft,#5A4E3E);cursor:pointer;padding:0 4px}
    .bm-desk-meta{font:400 9.5pt "IM FELL English SC",serif;color:var(--soft,#5A4E3E);letter-spacing:.04em;margin:0 0 10px}
    .bm-desk-actions{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
    .bm-desk-btn{display:inline-block;font:400 9.8pt "IM FELL English SC",serif;letter-spacing:.04em;padding:4px 12px;border-radius:2px;text-decoration:none;border:1px solid var(--red,#A11A1E);color:var(--red,#A11A1E);background:transparent}
    .bm-desk-btn.primary{background:var(--red,#A11A1E);color:var(--paper,#F7F0DE)}
    .bm-desk-btn.primary:hover{background:#7F1418}
    .bm-desk-btn:hover{background:var(--tint,#F1E3CF)}
    .bm-desk-cfg{margin-top:12px;padding-top:8px;border-top:.6px solid var(--hair,#D9CBAE);font-size:9.2pt;color:var(--soft,#5A4E3E);display:flex;gap:6px;align-items:center;flex-wrap:wrap}
    .bm-desk-cfg input{flex:1;min-width:150px;font:9pt ui-monospace,monospace;padding:3px 6px;border:1px solid var(--hair,#D9CBAE);background:#fff;color:var(--ink,#22190F)}
    .bm-desk-cfg button{font:400 9pt "IM FELL English SC",serif;padding:3px 8px;border:1px solid var(--hair,#D9CBAE);background:var(--tint,#F1E3CF);color:var(--ink,#22190F);cursor:pointer}
    @media print{.bm-desk-tk::after,.bm-desk-backdrop{display:none!important}.bm-desk-tk{border:0;padding:0}}
  `;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  function getDeskBaseUrl() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return saved.replace(/\/+$/, '');
    } catch (_) {}
    return (deskData && deskData.default_desk_url) || 'http://localhost:8770';
  }

  let modal = null;
  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'bm-desk-backdrop';
    modal.hidden = true;
    modal.innerHTML = '<div class="bm-desk-card" role="dialog" aria-modal="true" aria-labelledby="bm-desk-title"></div>';
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.hidden = true;
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.hidden) modal.hidden = true;
    });
    document.body.appendChild(modal);
    return modal;
  }

  function openDeskModal(item) {
    const m = ensureModal();
    const card = m.querySelector('.bm-desk-card');
    const base = getDeskBaseUrl();
    const deskBriefUrl = base + (item.desk_brief_hash || ('#briefs?ticker=' + encodeURIComponent(item.ticker)));
    const deskChartUrl = base + (item.desk_tabula_hash || ('#tabula?ticker=' + encodeURIComponent(item.ticker)));
    const priceBit = item.close != null
      ? ` · Last close $${Number(item.close).toFixed(2)}` + (item.chg_pct != null ? ` (${item.chg_pct >= 0 ? '+' : ''}${Number(item.chg_pct).toFixed(2)}%)` : '')
      : '';
    const statusText = item.has_pdf
      ? `Prepared brief PDF on file in ${deskData.desk_repo} (${item.pdf_path}).`
      : `Tracked on Energy Desk (${item.group}). No compiled PDF brief is stored yet—retrieve from Energy Desk or request a fresh build.`;

    card.innerHTML = `
      <div class="bm-desk-top">
        <h3 id="bm-desk-title">${item.ticker} · ${item.name}</h3>
        <button type="button" class="bm-desk-close" aria-label="Close">×</button>
      </div>
      <p class="bm-desk-meta">Energy Desk · ${item.group}${priceBit}</p>
      <p>${statusText}</p>
      <div class="bm-desk-actions">
        ${item.has_pdf && item.github_pdf_url
          ? `<a class="bm-desk-btn primary" href="${item.github_pdf_url}" target="_blank" rel="noopener">Retrieve Brief (PDF) ↗</a>`
          : `<a class="bm-desk-btn primary" href="${item.request_brief_url}" target="_blank" rel="noopener">Request Brief on GitHub ↗</a>`}
        <a class="bm-desk-btn" href="${deskBriefUrl}" target="_blank" rel="noopener">Open Desk Briefs</a>
        <a class="bm-desk-btn" href="${deskChartUrl}" target="_blank" rel="noopener">Tabula Chart</a>
        ${item.has_workbook && item.github_workbook_url
          ? `<a class="bm-desk-btn" href="${item.github_workbook_url}" target="_blank" rel="noopener">Workbook (.xlsx) ↗</a>`
          : ''}
        ${item.has_pdf
          ? `<a class="bm-desk-btn" href="${item.request_brief_url}" target="_blank" rel="noopener">Refresh Brief ↗</a>`
          : ''}
      </div>
      <div class="bm-desk-cfg">
        <span>Desk URL:</span>
        <input type="url" id="bm-desk-url-in" value="${base}" aria-label="Energy Desk base URL">
        <button type="button" id="bm-desk-url-save">Save</button>
      </div>
    `;
    card.querySelector('.bm-desk-close').addEventListener('click', () => { m.hidden = true; });
    card.querySelector('#bm-desk-url-save').addEventListener('click', () => {
      const val = card.querySelector('#bm-desk-url-in').value.trim().replace(/\/+$/, '');
      if (val) {
        try { localStorage.setItem(STORAGE_KEY, val); } catch (_) {}
        openDeskModal(item);
      }
    });
    m.hidden = false;
  }

  function enhanceTickerSpan(span) {
    if (!deskData || !deskData.stocks || span.dataset.deskLinked) return;
    span.dataset.deskLinked = '1';
    const raw = span.textContent || '';
    const tokens = raw.split(/\s*·\s*/).map((t) => t.trim()).filter(Boolean);
    if (!tokens.length) return;
    let matched = false;
    const frag = document.createDocumentFragment();
    tokens.forEach((tok, idx) => {
      if (idx > 0) frag.appendChild(document.createTextNode(' · '));
      const key = tok.toUpperCase();
      const item = deskData.stocks[key];
      if (item) {
        matched = true;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bm-desk-tk';
        btn.textContent = tok;
        btn.title = `${item.name} (${item.group}) — Retrieve or request Energy Desk brief`;
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          openDeskModal(item);
        });
        frag.appendChild(btn);
      } else {
        frag.appendChild(document.createTextNode(tok));
      }
    });
    if (matched) span.replaceChildren(frag);
  }

  function scanRoot(root) {
    if (!deskData || !deskData.stocks) return;
    const spans = (root || document).querySelectorAll('span.tk, .fx-tk');
    spans.forEach(enhanceTickerSpan);
  }

  fetch('data/desk_index.json', { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data || !data.stocks) return;
      deskData = data;
      scanRoot(document);
      const obs = new MutationObserver((muts) => {
        for (const m of muts) {
          m.addedNodes.forEach((n) => {
            if (n.nodeType === 1) scanRoot(n);
          });
        }
      });
      obs.observe(document.body, { childList: true, subtree: true });
    })
    .catch(() => {});
})();
