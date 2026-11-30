/* Breve Matutinum — Domus Front Page Vivifier (Conspectus Diei)
 * Enriches the opening front page (Domus) by weaving live elements from the rest
 * of the brief (Tabula Mercatuum, Nuntii, The week in your letters, Quae te exspectant,
 * Examina, and Tabula Laborum) directly into the opening drop-cap paragraph and a
 * Mensura-styled Conspectus strip + two-column Dispatches below it.
 * Automatically adapts to Mensura Light Mode & Marian Nocturne Dark Mode.
 * Hidden in @media print and ?paged=1 US Letter PDF renders so PDF pagination stays untouched.
 */
(function () {
  if (window.__BREVE_DOMUS_VIVIFY_LOADED) return;
  window.__BREVE_DOMUS_VIVIFY_LOADED = true;
  if (/paged=1/.test(location.search)) return;

  const CSS = `
    /* Keep the blackletter drop cap cleanly contained to p.lead so it never bleeds downward */
    p.lead::after{
      content:"";
      display:table;
      clear:both;
    }
    .bm-lead-ext .bm-hl{
      color:var(--red,#A11A1E);
      font-variant-numeric:tabular-nums lining-nums;
      white-space:nowrap;
    }
    .bm-lead-ext a.bm-jump{
      color:var(--red,#A11A1E);
      text-decoration:underline;
      text-decoration-color:var(--hair,#D9CBAE);
      text-underline-offset:2px;
      cursor:pointer;
    }
    .bm-lead-ext a.bm-jump:hover{
      text-decoration-color:var(--red,#A11A1E);
    }

    .bm-vivify{
      clear:both;
      margin:.1in 0 .16in;
      animation:bmVivifyIn 540ms cubic-bezier(0.22,1,0.36,1) both;
    }
    @keyframes bmVivifyIn{
      from{opacity:0;transform:translateY(6px)}
      to{opacity:1;transform:translateY(0)}
    }

    /* Mensura Booktabs Ledger Strip (Conspectus) */
    .bm-conspectus{
      border-top:1.4px solid var(--ink,#22190F);
      border-bottom:1.4px solid var(--ink,#22190F);
      padding:.08in 0;
      margin:.06in 0 .14in;
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:.06in .1in;
    }
    :root[data-theme="nocturne"] .bm-conspectus{
      border-top-color:#DFB668;
      border-bottom-color:#DFB668;
    }
    .bm-stat{
      display:flex;
      flex-direction:column;
      gap:2px;
      padding:2px 6px 2px 10px;
      border-left:.6px solid var(--hair,#D9CBAE);
      text-align:left;
      text-decoration:none !important;
      color:inherit;
      cursor:pointer;
      transition:background-color 260ms ease,transform 240ms cubic-bezier(0.22,1,0.36,1);
    }
    .bm-stat:first-child{border-left:0;padding-left:2px}
    .bm-stat:hover{
      background:var(--tint,#F1E3CF);
      transform:translateY(-1px);
    }
    :root[data-theme="nocturne"] .bm-stat{
      border-left-color:#274470;
    }
    :root[data-theme="nocturne"] .bm-stat:hover{
      background:rgba(30,78,140,.32);
    }
    .bm-stat-k{
      font:400 8.2pt/1.2 "IM FELL English SC",Georgia,serif;
      letter-spacing:.05em;
      color:var(--red,#A11A1E);
      text-transform:lowercase;
    }
    .bm-stat-v{
      font:600 12pt/1.18 "EB Garamond",Garamond,Georgia,serif;
      font-variant-numeric:tabular-nums lining-nums;
      color:var(--ink,#22190F);
      white-space:nowrap;
      overflow:hidden;
      text-overflow:ellipsis;
    }
    .bm-stat-sub{
      font:italic 8.8pt/1.22 "EB Garamond",Garamond,Georgia,serif;
      font-variant-numeric:tabular-nums lining-nums;
      color:var(--soft,#5A4E3E);
      white-space:nowrap;
      overflow:hidden;
      text-overflow:ellipsis;
    }
    .bm-stat-sub.is-neg{color:var(--down,#A11A1E)}
    .bm-stat-sub.is-pos{color:var(--up,#1B6E41)}
    :root[data-theme="nocturne"] .bm-stat-sub.is-neg{color:#F08277}
    :root[data-theme="nocturne"] .bm-stat-sub.is-pos{color:#5FD394}

    /* Two-column Front Page Dispatches (Focus & Nuntii) */
    .bm-dispatches{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:.14in;
      margin:.1in 0 .04in;
    }
    .bm-disp{
      background:var(--tint,#F1E3CF);
      border-left:2.4px solid var(--red,#A11A1E);
      padding:.1in .14in .11in;
      text-align:left;
      hyphens:none;
    }
    :root[data-theme="nocturne"] .bm-disp{
      background:rgba(18,33,61,.82);
      border-left-color:#DFB668;
    }
    .bm-disp-h{
      display:flex;
      align-items:baseline;
      justify-content:space-between;
      gap:8px;
      margin:0 0 6px;
      padding-bottom:4px;
      border-bottom:.6px solid var(--hair,#D9CBAE);
    }
    :root[data-theme="nocturne"] .bm-disp-h{
      border-bottom-color:#274470;
    }
    .bm-disp-title{
      font:400 9.4pt/1.2 "IM FELL English SC",Georgia,serif;
      letter-spacing:.05em;
      color:var(--red,#A11A1E);
    }
    .bm-disp-more{
      font:400 8.2pt/1.2 "IM FELL English SC",Georgia,serif;
      letter-spacing:.04em;
      color:var(--soft,#5A4E3E);
      text-decoration:none;
      cursor:pointer;
      white-space:nowrap;
    }
    .bm-disp-more:hover{color:var(--red,#A11A1E);text-decoration:underline}
    .bm-disp ul{
      list-style:none;
      margin:0;
      padding:0;
      display:grid;
      gap:5px;
    }
    .bm-disp li{
      position:relative;
      padding-left:12px;
      font:9.8pt/1.36 "EB Garamond",Garamond,Georgia,serif;
      color:var(--ink,#22190F);
      text-align:left !important;
      hyphens:none !important;
    }
    .bm-disp li::before{
      content:"·";
      position:absolute;
      left:2px;
      top:0;
      color:var(--red,#A11A1E);
      font-weight:700;
    }
    .bm-disp li strong{font-weight:600}

    @media (max-width:680px){
      .bm-conspectus{grid-template-columns:repeat(2,minmax(0,1fr))}
      .bm-stat:nth-child(3){border-left:0;padding-left:2px}
      .bm-dispatches{grid-template-columns:1fr}
    }
    @media print{.bm-vivify,.bm-lead-ext{display:none!important}}
    .paged .bm-vivify,.paged .bm-lead-ext{display:none!important}
  `;

  function injectStyle() {
    if (document.getElementById('bm-vivify-style')) return;
    const st = document.createElement('style');
    st.id = 'bm-vivify-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function cleanText(s) {
    return String(s || '').replace(/\s+/g, ' ').trim();
  }

  function jumpToTab(tabId) {
    const btn =
      document.querySelector(`[data-tab="${tabId}"]`) ||
      document.querySelector(`button[aria-controls*="${tabId}"]`) ||
      [...document.querySelectorAll('.tabs button, .tabbar button, [role="tab"]')].find((b) =>
        cleanText(b.textContent).toLowerCase().includes(tabId)
      );
    if (btn) {
      btn.click();
      return;
    }
    location.hash = '#' + tabId;
  }

  function extractMarkets() {
    const wanted = ['WTI', 'Brent', 'Gold', 'Silver', 'S&P 500', 'US 10y'];
    const found = {};
    document.querySelectorAll('table tbody tr').forEach((tr) => {
      const cells = [...tr.children];
      if (cells.length < 3) return;
      const name = cleanText(cells[0].textContent);
      const match = wanted.find((w) => name.toLowerCase() === w.toLowerCase());
      if (!match || found[match]) return;
      const close = cleanText(cells[1].textContent);
      const day = cleanText(cells[2].textContent);
      const month = cells[4] ? cleanText(cells[4].textContent) : '';
      if (!close || /^not\s/i.test(close)) return;
      found[match] = { name: match, close, day, month };
    });
    return found;
  }

  function extractNeedsYou() {
    const h2 = [...document.querySelectorAll('h2')].find((el) =>
      /Quae te exspectant/i.test(el.textContent || '')
    );
    if (!h2) return [];
    const items = [];
    let n = h2.nextElementSibling;
    while (n && n.tagName !== 'H2') {
      if (n.matches && n.matches('ol.items')) {
        n.querySelectorAll('li').forEach((li) => {
          const strong = li.querySelector('strong');
          const title = strong ? cleanText(strong.textContent) : cleanText(li.textContent).slice(0, 90);
          if (title && !/nothing needs you/i.test(title)) items.push(title);
        });
      }
      n = n.nextElementSibling;
    }
    return items;
  }

  function extractNextExam() {
    const h2 = [...document.querySelectorAll('h2')].find((el) =>
      /Examina/i.test(el.textContent || '')
    );
    if (!h2) return null;
    let n = h2.nextElementSibling;
    while (n && n.tagName !== 'H2') {
      const tbl = n.tagName === 'TABLE' ? n : n.querySelector && n.querySelector('table');
      if (tbl) {
        const tr = tbl.querySelector('tbody tr');
        if (tr && tr.children.length >= 3) {
          const day = cleanText(tr.children[0].textContent);
          const hour = cleanText(tr.children[1].textContent);
          const exam = cleanText(tr.children[2].textContent);
          const left = tr.children[4] ? cleanText(tr.children[4].textContent) : '';
          return { day, hour, exam, left };
        }
      }
      n = n.nextElementSibling;
    }
    return null;
  }

  function extractNews() {
    const h2 = [...document.querySelectorAll('h2')].find((el) =>
      /Nuntii/i.test(el.textContent || '')
    );
    if (!h2) return { headlines: [], letterLead: '' };
    const headlines = [];
    let letterLead = '';
    let n = h2.nextElementSibling;
    while (n && n.tagName !== 'H2') {
      if (!letterLead && n.matches && n.matches('.ltw-top')) {
        const p = n.querySelector('p:not(.ltw-sub):not(.sub)');
        if (p) letterLead = cleanText(p.textContent);
      }
      if (n.matches && n.matches('ol.items')) {
        n.querySelectorAll('li').forEach((li) => {
          const strong = li.querySelector('strong');
          if (strong) {
            const txt = cleanText(strong.textContent).replace(/\.$/, '');
            if (txt) headlines.push(txt);
          }
        });
      }
      n = n.nextElementSibling;
    }
    return { headlines: headlines.slice(0, 4), letterLead };
  }

  function extractWork() {
    const h2 = [...document.querySelectorAll('h2')].find((el) =>
      /Tabula Laborum/i.test(el.textContent || '')
    );
    if (!h2) return null;
    let n = h2.nextElementSibling;
    while (n && n.tagName !== 'H2') {
      const tbl = n.tagName === 'TABLE' ? n : n.querySelector && n.querySelector('table');
      if (tbl) {
        const rows = [...tbl.querySelectorAll('tbody tr')];
        const findRow = (re) => {
          const tr = rows.find((r) => re.test(r.children[0]?.textContent || ''));
          return tr ? { label: cleanText(tr.children[0].textContent), state: cleanText(tr.children[1]?.textContent || '') } : null;
        };
        return {
          annus: findRow(/Annus/i),
          logica: findRow(/Logica/i),
          natPhil: findRow(/Philosophia Naturalis/i),
          tasks: findRow(/Scheduled tasks/i)
        };
      }
      n = n.nextElementSibling;
    }
    return null;
  }

  function signClass(s) {
    if (/^[−\-]\d/.test(s)) return 'is-neg';
    if (/^\+\d/.test(s)) return 'is-pos';
    return '';
  }

  function alreadyInLead(leadText, phrase) {
    const normLead = leadText.toLowerCase();
    const stem = phrase.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim().slice(0, 22);
    return stem.length >= 6 && normLead.includes(stem);
  }

  function buildVivifiedIntro() {
    if (document.getElementById('bm-vivify')) return;
    const lead = document.querySelector('p.lead');
    if (!lead) return;

    const leadText = cleanText(lead.textContent);
    const markets = extractMarkets();
    const needs = extractNeedsYou();
    const nextExam = extractNextExam();
    const news = extractNews();
    const work = extractWork();

    const hasAnything =
      Object.keys(markets).length > 0 ||
      needs.length > 0 ||
      nextExam ||
      news.headlines.length > 0 ||
      work;
    if (!hasAnything) return;

    // 1. Weave the editorial continuation directly into p.lead so the crimson drop cap
    //    wraps cleanly across 2–3 full lines of prose with zero orphaned float gap.
    const clauses = [];
    const mParts = [];
    if (markets['WTI']) mParts.push(`WTI at <span class="bm-hl">${markets['WTI'].close}</span> (${markets['WTI'].day})`);
    if (markets['Gold']) mParts.push(`gold at <span class="bm-hl">${markets['Gold'].close}</span> (${markets['Gold'].day})`);
    if (markets['S&P 500']) mParts.push(`the S&amp;P 500 ${markets['S&P 500'].day}`);
    if (mParts.length) {
      clauses.push(`On the tape, ${mParts.join(', ')}—full closes and spreads sit in <a class="bm-jump" data-jump="mercatus">Mercatus</a>.`);
    }

    // Pick a Needs-You item that isn't already stated in the opening lead sentence
    const freshNeeds = needs.filter((item) => !alreadyInLead(leadText, item));
    if (freshNeeds.length) {
      const pick = freshNeeds[0].replace(/\.$/, '');
      const more = freshNeeds.length > 1 ? ` (+${freshNeeds.length - 1} more in <a class="bm-jump" data-jump="quae">Quae te exspectant</a>)` : ` (see <a class="bm-jump" data-jump="quae">Quae te exspectant</a>)`;
      clauses.push(`Also waiting on your desk: <em>${pick}</em>${more}.`);
    } else if (needs.length) {
      clauses.push(`${needs.length} item${needs.length === 1 ? '' : 's'} sit in <a class="bm-jump" data-jump="quae">Quae te exspectant</a>.`);
    }

    if (news.headlines.length) {
      clauses.push(`Leading the morning wire in <a class="bm-jump" data-jump="nuntii">Nuntii</a>: ${news.headlines[0]}.`);
    }

    if (clauses.length && !lead.querySelector('.bm-lead-ext')) {
      const ext = document.createElement('span');
      ext.className = 'bm-lead-ext';
      ext.innerHTML = ' ' + clauses.join(' ');
      lead.appendChild(ext);
      ext.querySelectorAll('[data-jump]').forEach((el) => {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          jumpToTab(el.dataset.jump);
        });
      });
    }

    const wrap = document.createElement('section');
    wrap.id = 'bm-vivify';
    wrap.className = 'bm-vivify';
    wrap.setAttribute('aria-label', 'Front page morning overview');

    // 2. Mensura Booktabs Conspectus Strip (4 clickable glance metrics)
    const stats = [];
    if (markets['WTI']) {
      stats.push({
        k: 'wti crude',
        v: markets['WTI'].close,
        sub: `${markets['WTI'].day} day${markets['WTI'].month ? ' · ' + markets['WTI'].month + ' mo' : ''}`,
        cls: signClass(markets['WTI'].day),
        tab: 'mercatus'
      });
    }
    if (markets['Gold']) {
      stats.push({
        k: 'gold',
        v: markets['Gold'].close,
        sub: `${markets['Gold'].day} day${markets['Gold'].month ? ' · ' + markets['Gold'].month + ' mo' : ''}`,
        cls: signClass(markets['Gold'].day),
        tab: 'mercatus'
      });
    }
    if (nextExam) {
      stats.push({
        k: 'next exam',
        v: nextExam.exam,
        sub: `${nextExam.day}${nextExam.hour ? ' · ' + nextExam.hour : ''}`,
        cls: '',
        tab: 'examina'
      });
    } else if (work && work.annus) {
      stats.push({
        k: 'annus academicus',
        v: work.annus.state,
        sub: work.natPhil ? `Nat. Phil. ${work.natPhil.state}` : 'Seminary year',
        cls: '',
        tab: 'tabula'
      });
    }
    stats.push({
      k: needs.length ? 'needs you' : 'tabula laborum',
      v: needs.length ? `${needs.length} item${needs.length === 1 ? '' : 's'}` : (work && work.tasks ? work.tasks.state : 'Clear'),
      sub: (freshNeeds[0] || needs[0]) || (work && work.logica ? `Logica ${work.logica.state}` : 'All trackers current'),
      cls: '',
      tab: needs.length ? 'quae' : 'tabula'
    });

    if (stats.length) {
      const strip = document.createElement('div');
      strip.className = 'bm-conspectus';
      stats.slice(0, 4).forEach((s) => {
        const a = document.createElement('a');
        a.className = 'bm-stat';
        a.href = '#' + s.tab;
        a.innerHTML =
          `<span class="bm-stat-k">${s.k}</span>` +
          `<span class="bm-stat-v">${s.v}</span>` +
          `<span class="bm-stat-sub ${s.cls}">${s.sub}</span>`;
        a.addEventListener('click', (e) => {
          e.preventDefault();
          jumpToTab(s.tab);
        });
        strip.appendChild(a);
      });
      wrap.appendChild(strip);
    }

    // 3. Two-column Front Page Dispatches (Needs / Schedule + Nuntii / Letters)
    const dispGrid = document.createElement('div');
    dispGrid.className = 'bm-dispatches';

    const leftItems = [];
    if (nextExam) {
      leftItems.push(`<strong>Next Exam:</strong> ${nextExam.exam} — ${nextExam.day}${nextExam.hour ? ' at ' + nextExam.hour : ''}${nextExam.left ? ' (' + nextExam.left + ')' : ''}.`);
    }
    needs.slice(0, 3).forEach((item) => {
      leftItems.push(`<strong>Needs You:</strong> ${item}`);
    });
    if (!leftItems.length && work) {
      if (work.logica) leftItems.push(`<strong>Logica:</strong> ${work.logica.state}`);
      if (work.natPhil) leftItems.push(`<strong>Philosophia Naturalis:</strong> ${work.natPhil.state}`);
      if (work.tasks) leftItems.push(`<strong>Scheduled Tasks:</strong> ${work.tasks.state}`);
    }

    const rightItems = [];
    news.headlines.slice(0, 3).forEach((h) => rightItems.push(h));
    if (!rightItems.length && news.letterLead) {
      rightItems.push(news.letterLead.slice(0, 180) + (news.letterLead.length > 180 ? '…' : ''));
    }

    if (leftItems.length) {
      const box = document.createElement('div');
      box.className = 'bm-disp';
      box.innerHTML =
        `<div class="bm-disp-h"><span class="bm-disp-title">Agenda &amp; Focus</span><a class="bm-disp-more" data-jump="${needs.length ? 'quae' : 'examina'}">Open →</a></div>` +
        `<ul>${leftItems.map((t) => `<li>${t}</li>`).join('')}</ul>`;
      dispGrid.appendChild(box);
    }

    if (rightItems.length) {
      const box = document.createElement('div');
      box.className = 'bm-disp';
      box.innerHTML =
        `<div class="bm-disp-h"><span class="bm-disp-title">In Nuntiis &amp; Litteris</span><a class="bm-disp-more" data-jump="nuntii">Read wire →</a></div>` +
        `<ul>${rightItems.map((t) => `<li>${t}</li>`).join('')}</ul>`;
      dispGrid.appendChild(box);
    }

    if (dispGrid.children.length) {
      wrap.appendChild(dispGrid);
    }

    wrap.querySelectorAll('[data-jump]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        jumpToTab(el.dataset.jump);
      });
    });

    lead.insertAdjacentElement('afterend', wrap);
  }

  function init() {
    injectStyle();
    setTimeout(buildVivifiedIntro, 180);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
