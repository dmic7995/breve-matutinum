/* Breve Matutinum — Price Table Alignment, Adaptive Device Comfort,
 * Marian Nocturne Dark Mode & Calming Motion System
 * 1. Fixes both vertical (dropped negative numbers) and horizontal (column drift across tables)
 *    alignment in Tabula Mercatuum, Rates, Stocks, and Archivum.
 * 2. Detects browser, viewport, pointer modality (touch vs. fine), OS font scale, and contrast/motion
 *    preferences to fill the screen gracefully with comfortable EB Garamond sizing and compact
 *    editorial vertical rhythm (compensating for EB Garamond's small x-height on iPad/desktop).
 * 3. Provides a floating top-right theme switcher (inset cleanly inside the crimson double frame)
 *    with a Crucifix icon for Mensura Light Mode and a Crowned Marian Monogram icon for Marian
 *    Nocturne Dark Mode, plus an Aa comfort menu.
 * 4. Smooth, calming transitions for theme shifts, tab/window switches, popovers, scrolling,
 *    and gentle fade-in reveals for all pictures.
 * Automatically disabled in @media print and ?paged=1 US Letter PDF renders.
 */
(function () {
  if (window.__BREVE_COMFORT_LOADED) return;
  window.__BREVE_COMFORT_LOADED = true;
  if (/paged=1/.test(location.search)) return;

  const STORAGE_THEME = 'bm-theme';
  const STORAGE_COMFORT = 'bm-comfort-v1';

  const DEFAULT_PREFS = {
    fontScale: 'auto', // 'auto' | -1 | 0 | 1 | 2
    align: 'auto',     // 'auto' | 'justify' | 'left'
    density: 'auto'    // 'auto' | 'compact' | 'comfort'
  };

  // Liturgical Crucifix SVG icon (Light Mode — Mensura)
  const ICON_CRUCIFIX = `
    <svg class="bm-ico bm-ico-crucifix" viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <path d="M12 2.2v19.6M6.2 7.8h11.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M10.4 3.4h3.2M9.2 19.6h5.6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
      <circle cx="12" cy="5.7" r="1.25" fill="currentColor"/>
      <path d="M9.3 8.1l2.7.9 2.7-.9M12 9v5.4M11.1 14.4l.9 2.6.9-2.6" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="12" cy="2.2" r="1.1" fill="currentColor"/>
      <circle cx="6.2" cy="7.8" r="1.05" fill="currentColor"/>
      <circle cx="17.8" cy="7.8" r="1.05" fill="currentColor"/>
    </svg>`;

  // Marian Monogram SVG icon: Crowned M with Cross & Stars (Dark Mode — Marian Nocturne)
  const ICON_MARIAN = `
    <svg class="bm-ico bm-ico-marian" viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <path d="M12 2.2v6.6M9.6 4.7h4.8" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/>
      <path d="M4.8 20.2V11.2l7.2 5.4 7.2-5.4v9" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M7.6 19.8h8.8" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" opacity=".75"/>
      <circle cx="5.2" cy="6.2" r="1.05" fill="currentColor"/>
      <circle cx="18.8" cy="6.2" r="1.05" fill="currentColor"/>
      <circle cx="12" cy="11.2" r="1.0" fill="currentColor"/>
    </svg>`;

  function loadPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_COMFORT) || 'null');
      return raw ? Object.assign({}, DEFAULT_PREFS, raw) : Object.assign({}, DEFAULT_PREFS);
    } catch {
      return Object.assign({}, DEFAULT_PREFS);
    }
  }

  function savePrefs(p) {
    try { localStorage.setItem(STORAGE_COMFORT, JSON.stringify(p)); } catch {}
  }

  function loadTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_THEME);
      if (saved === 'mensura' || saved === 'nocturne') return saved;
    } catch {}
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'nocturne';
    }
    return 'mensura';
  }

  function saveTheme(t) {
    try { localStorage.setItem(STORAGE_THEME, t); } catch {}
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  const CSS = `
    :root{
      --bm-ease-calm:cubic-bezier(0.22, 1, 0.36, 1);
      --bm-ease-soft:cubic-bezier(0.25, 0.8, 0.25, 1);
      --bm-dur-fast:280ms;
      --bm-dur-panel:480ms;
      --bm-dur-theme:640ms;
      --bm-dur-img:780ms;
      --bm-inv-zoom:1;
    }

    @media screen {
      html{
        scroll-behavior:smooth;
      }
    }

    /* ===== 0. Calming Theme Crossfade, Window/Tab Transitions & Image Fade-In ===== */
    html.bm-theme-shifting,
    html.bm-theme-shifting body,
    html.bm-theme-shifting .frame,
    html.bm-theme-shifting .frame::after,
    html.bm-theme-shifting .frame i,
    html.bm-theme-shifting main,
    html.bm-theme-shifting h1,
    html.bm-theme-shifting h2,
    html.bm-theme-shifting h3,
    html.bm-theme-shifting h4,
    html.bm-theme-shifting p,
    html.bm-theme-shifting a,
    html.bm-theme-shifting table,
    html.bm-theme-shifting th,
    html.bm-theme-shifting td,
    html.bm-theme-shifting .optio,
    html.bm-theme-shifting .optio a.go,
    html.bm-theme-shifting .exemplum,
    html.bm-theme-shifting .mod,
    html.bm-theme-shifting .card,
    html.bm-theme-shifting .bar,
    html.bm-theme-shifting .bar > span,
    html.bm-theme-shifting .tabs,
    html.bm-theme-shifting .tabbar,
    html.bm-theme-shifting nav[role="tablist"],
    html.bm-theme-shifting [role="tab"],
    html.bm-theme-shifting .ed-chip,
    html.bm-theme-shifting .ed-card,
    html.bm-theme-shifting .ed-btn,
    html.bm-theme-shifting .bm-ctrl-btn,
    html.bm-theme-shifting .bm-pop,
    html.bm-theme-shifting svg path,
    html.bm-theme-shifting svg circle,
    html.bm-theme-shifting svg polyline,
    html.bm-theme-shifting svg text{
      transition:
        background-color var(--bm-dur-theme) var(--bm-ease-calm),
        color var(--bm-dur-theme) var(--bm-ease-calm),
        border-color var(--bm-dur-theme) var(--bm-ease-calm),
        outline-color var(--bm-dur-theme) var(--bm-ease-calm),
        box-shadow var(--bm-dur-theme) var(--bm-ease-calm),
        fill var(--bm-dur-theme) var(--bm-ease-calm),
        stroke var(--bm-dur-theme) var(--bm-ease-calm),
        text-decoration-color var(--bm-dur-theme) var(--bm-ease-calm) !important;
    }

    .bm-theme-veil{
      position:fixed;
      inset:0;
      z-index:2147482990;
      pointer-events:none;
      opacity:0;
      transition:opacity 360ms var(--bm-ease-soft);
    }
    .bm-theme-veil.to-nocturne{
      background:radial-gradient(ellipse 90% 60% at 50% 0%,rgba(24,45,82,.38),rgba(11,21,40,.46));
    }
    .bm-theme-veil.to-mensura{
      background:radial-gradient(ellipse 90% 60% at 50% 0%,rgba(253,250,242,.42),rgba(247,240,222,.36));
    }
    .bm-theme-veil.is-active{
      opacity:1;
    }

    @keyframes bmPanelEnter{
      from{opacity:0;transform:translateY(8px)}
      to{opacity:1;transform:translateY(0)}
    }
    .bm-panel-enter{
      animation:bmPanelEnter var(--bm-dur-panel) var(--bm-ease-calm) both;
      will-change:opacity,transform;
    }

    @keyframes bmIconBreath{
      0%{opacity:.25;transform:scale(.88) rotate(-8deg)}
      100%{opacity:1;transform:scale(1) rotate(0deg)}
    }
    .bm-ico-anim{
      animation:bmIconBreath 420ms var(--bm-ease-calm) both;
    }

    /* Gentle picture fade-in */
    @media screen {
      img.bm-img-fade{
        opacity:0;
        transform:translateY(4px) scale(0.992);
        filter:blur(1.5px);
        transition:
          opacity var(--bm-dur-img) var(--bm-ease-calm),
          transform var(--bm-dur-img) var(--bm-ease-calm),
          filter var(--bm-dur-img) var(--bm-ease-calm);
        will-change:opacity,transform,filter;
      }
      img.bm-img-fade.bm-img-in{
        opacity:1;
        transform:translateY(0) scale(1);
        filter:none;
      }
      :root[data-theme="nocturne"] img.bm-img-fade.bm-img-in{
        filter:brightness(.9) contrast(1.04);
      }
    }

    @media screen {
      a, button, [role="tab"], .mod, .card, .optio, .optio a.go, details summary{
        transition:
          color var(--bm-dur-fast) var(--bm-ease-soft),
          background-color var(--bm-dur-fast) var(--bm-ease-soft),
          border-color var(--bm-dur-fast) var(--bm-ease-soft),
          opacity var(--bm-dur-fast) var(--bm-ease-soft),
          transform var(--bm-dur-fast) var(--bm-ease-calm),
          box-shadow var(--bm-dur-fast) var(--bm-ease-soft);
      }
      .mod:hover, .card:hover{
        transform:translateY(-1.5px);
      }
    }

    /* ===== 1. Price & Data Table Alignment (Strict Row-Top Baseline + Column Locking) ===== */
    .bm-table-wrap{
      width:100%;
      overflow-x:auto;
      -webkit-overflow-scrolling:touch;
      margin:.1in 0 .04in;
    }
    .bm-table-wrap > table{margin:0}
    table.bm-price-tbl,
    table.cmp,
    table{
      font-variant-numeric:tabular-nums lining-nums;
      font-feature-settings:"tnum" 1,"lnum" 1;
    }
    table.bm-price-tbl{
      border-collapse:collapse;
      width:100%;
    }
    table.bm-price-tbl tbody td{
      vertical-align:top !important;
      padding:7px 7px !important;
      line-height:1.36 !important;
    }
    table.bm-price-tbl thead th{
      vertical-align:bottom !important;
      white-space:nowrap;
      padding:6px 7px !important;
    }
    table.bm-price-tbl td.bm-num > *,
    table.bm-price-tbl td.bm-num span,
    table.bm-price-tbl td.bm-num p,
    table.bm-price-tbl td.bm-num div:not(.ed-bar){
      margin-top:0 !important;
      padding-top:0 !important;
      vertical-align:top !important;
      line-height:1.36 !important;
    }
    table.bm-price-tbl td.bm-range small,
    table.bm-price-tbl td.bm-range .sub,
    table.bm-price-tbl td.bm-range span:last-child{
      display:block;
      margin-top:2px !important;
      font-size:0.86em;
      line-height:1.2 !important;
    }
    table.bm-price-tbl th:first-child,
    table.bm-price-tbl td:first-child{
      text-align:left !important;
      white-space:nowrap;
    }
    th.bm-num, td.bm-num{
      text-align:right !important;
      white-space:nowrap !important;
      font-variant-numeric:tabular-nums lining-nums !important;
      font-feature-settings:"tnum" 1,"lnum" 1 !important;
    }
    th.bm-spark, td.bm-spark{
      text-align:right !important;
      white-space:nowrap !important;
      vertical-align:top !important;
      font-variant-numeric:tabular-nums lining-nums !important;
      padding-left:4px !important;
      padding-right:4px !important;
    }
    td.bm-spark svg{
      display:block !important;
      margin-left:auto !important;
      margin-right:0 !important;
      max-width:100%;
    }
    td.bm-spark span, td.bm-spark small, td.bm-spark div{
      display:block;
      text-align:right !important;
      line-height:1.15;
    }
    table.bm-fixed{
      table-layout:fixed !important;
    }
    table.bm-fixed td:first-child{
      overflow:hidden;
      text-overflow:ellipsis;
    }

    /* ===== 2. Screen Full-Frame Fill & Generous EB Garamond Typography ===== */
    @media screen {
      body.bm-comfort-active{
        font-size:var(--bm-font-size,15pt) !important;
        line-height:var(--bm-line-height,1.46) !important;
      }
      body.bm-comfort-active main{
        max-width:var(--bm-max-width, min(980px, calc(100vw - 1.15in))) !important;
        width:100% !important;
        padding-top:var(--bm-pad-top, .48in) !important;
        padding-bottom:.65in !important;
      }
      /* Tighten masthead & top bar so rich content fills the iPad/desktop screen cleanly */
      body.bm-comfort-active .tabs,
      body.bm-comfort-active .tabbar,
      body.bm-comfort-active nav[role="tablist"]{
        padding-top:4px !important;
        padding-bottom:6px !important;
        margin-bottom:.14in !important;
      }
      body.bm-comfort-active .tabs button,
      body.bm-comfort-active .tabbar button,
      body.bm-comfort-active [role="tab"]{
        font-size:var(--bm-tab-font, 10.6pt) !important;
      }
      body.bm-comfort-active .mast{
        margin-bottom:.14in !important;
      }
      body.bm-comfort-active .mast h1{
        font-size:var(--bm-h1-size, 46pt) !important;
        margin:.06in 0 .04in !important;
      }
      body.bm-comfort-active .mast .sub{
        font-size:var(--bm-sub-size, 15.5pt) !important;
      }
      body.bm-comfort-active .mast .date{
        font-size:var(--bm-meta-size, 12pt) !important;
        margin-top:.04in !important;
      }
      body.bm-comfort-active .mast svg{
        max-height:28px;
      }
      body.bm-comfort-active .epi{
        font-size:var(--bm-epi-size, 13pt) !important;
        margin:.08in auto .04in !important;
        max-width:7.2in !important;
      }
      body.bm-comfort-active .epi span{
        font-size:var(--bm-small-size, 10.5pt) !important;
      }
      body.bm-comfort-active h2{
        font-size:var(--bm-h2-size, 19pt) !important;
        margin:.24in 0 .04in !important;
      }
      body.bm-comfort-active h2 em{
        font-size:var(--bm-h2-em-size, 13.5pt) !important;
      }
      body.bm-comfort-active h3{
        font-size:var(--bm-h3-size, 14pt) !important;
      }
      body.bm-comfort-active .lead{
        font-size:var(--bm-lead-size, 15.5pt) !important;
        line-height:var(--bm-line-height, 1.46) !important;
        margin:.08in 0 .1in !important;
      }
      body.bm-comfort-active .lead::first-letter{
        font-size:var(--bm-drop-size, 48pt) !important;
        line-height:.80 !important;
        padding:.04in .08in 0 0 !important;
      }
      body.bm-comfort-active p,
      body.bm-comfort-active .lead,
      body.bm-comfort-active ol.items li,
      body.bm-comfort-active .ltw-p{
        text-align:var(--bm-para-align,justify) !important;
        hyphens:var(--bm-hyphens,auto) !important;
      }
      body.bm-comfort-active .acts{
        font-size:var(--bm-act-size, 12.5pt) !important;
        line-height:1.4 !important;
      }
      body.bm-comfort-active .cap{
        font-size:var(--bm-small-size, 11.2pt) !important;
      }
      body.bm-comfort-active .cap b{
        font-size:var(--bm-small-size, 11.2pt) !important;
      }
      body.bm-comfort-active .acts div,
      body.bm-comfort-active .acts p,
      body.bm-comfort-active .cap,
      body.bm-comfort-active .optio p,
      body.bm-comfort-active .epi,
      body.bm-comfort-active .mast,
      body.bm-comfort-active .fin{
        hyphens:none !important;
      }
      body.bm-comfort-active .acts div,
      body.bm-comfort-active .acts p,
      body.bm-comfort-active .cap,
      body.bm-comfort-active .optio p{
        text-align:left !important;
      }
      body.bm-comfort-active .epi,
      body.bm-comfort-active .mast,
      body.bm-comfort-active .fin{
        text-align:center !important;
      }
      body.bm-comfort-active table{
        font-size:var(--bm-table-font,12.2pt) !important;
      }
      body.bm-comfort-active thead th{
        font-size:var(--bm-th-font,10.5pt) !important;
      }
      body.bm-comfort-active .optio h3{
        font-size:var(--bm-h3-size, 13pt) !important;
      }
      body.bm-comfort-active .optio p{
        font-size:var(--bm-table-font, 12.2pt) !important;
      }
      body.bm-comfort-active .optio a.go,
      body.bm-comfort-active a.go{
        font-size:var(--bm-small-size, 11pt) !important;
        padding:5px 14px !important;
      }
      body.bm-comfort-active .terrain,
      body.bm-comfort-active figure svg{
        max-width:100%;
        height:auto;
      }
      body.bm-touch button,
      body.bm-touch a.go,
      body.bm-touch .ed-chip{
        min-height:30px;
      }
      body.bm-high-contrast{
        --soft:#2E2418;
        --grey:#5E5242;
      }
      :root[data-theme="nocturne"] body.bm-high-contrast{
        --soft:#D6E4F7;
        --grey:#AEC7E6;
      }
      body.bm-reduced-motion,
      body.bm-reduced-motion *{
        scroll-behavior:auto !important;
      }
      body.bm-reduced-motion *,
      body.bm-reduced-motion *::before,
      body.bm-reduced-motion *::after{
        animation-duration:0.001ms !important;
        transition-duration:0.001ms !important;
      }
      body.bm-reduced-motion img.bm-img-fade{
        opacity:1 !important;
        transform:none !important;
        filter:none !important;
      }
    }

    /* ===== 3. Marian Nocturne Dark Mode Palette ===== */
    :root[data-theme="nocturne"]{
      --paper:#0B1528 !important;
      --surface:#12213D !important;
      --ink:#EEF4FC !important;
      --soft:#A8C0DC !important;
      --grey:#7F9BBF !important;
      --hair:#274470 !important;
      --red:#DFB668 !important;
      --tint:#12213D !important;
      --azure:#56A8DC;
      --cobalt:#1E4E8C;
      --gold:#DFB668;
      --up:#5FD394;
      --down:#F08277;
      color-scheme:dark;
    }
    :root[data-theme="nocturne"] html,
    :root[data-theme="nocturne"] body{
      background:radial-gradient(ellipse 82% 42% at 50% 0%,#182D52 0%,#0B1528 68%) fixed !important;
      background-color:#0B1528 !important;
      color:#EEF4FC !important;
    }
    :root[data-theme="nocturne"] .frame{
      border-color:#DFB668 !important;
    }
    :root[data-theme="nocturne"] .frame::after{
      border-color:#56A8DC !important;
    }
    :root[data-theme="nocturne"] .frame i{
      background:#DFB668 !important;
    }
    :root[data-theme="nocturne"] .mast svg{
      stroke:#DFB668 !important;
    }
    :root[data-theme="nocturne"] .mast svg circle{
      fill:#DFB668 !important;
    }
    :root[data-theme="nocturne"] h1,
    :root[data-theme="nocturne"] .mast h1,
    :root[data-theme="nocturne"] .rh{
      color:#EEF4FC !important;
    }
    :root[data-theme="nocturne"] h1 .ini,
    :root[data-theme="nocturne"] h2,
    :root[data-theme="nocturne"] h3,
    :root[data-theme="nocturne"] h4,
    :root[data-theme="nocturne"] .mast .date,
    :root[data-theme="nocturne"] .epi span,
    :root[data-theme="nocturne"] .lead::first-letter,
    :root[data-theme="nocturne"] .cap b,
    :root[data-theme="nocturne"] .tk,
    :root[data-theme="nocturne"] td:first-child,
    :root[data-theme="nocturne"] .fin{
      color:#DFB668 !important;
    }
    :root[data-theme="nocturne"] a{
      color:#CFE4FA;
      text-decoration-color:rgba(86,168,220,.55) !important;
    }
    :root[data-theme="nocturne"] a:hover{
      color:#DFB668 !important;
      text-decoration-color:#DFB668 !important;
    }
    :root[data-theme="nocturne"] thead th{
      border-top-color:#DFB668 !important;
      border-bottom-color:#56A8DC !important;
      color:#A8C0DC !important;
    }
    :root[data-theme="nocturne"] tbody tr:last-child td{
      border-bottom-color:#DFB668 !important;
    }
    :root[data-theme="nocturne"] .optio{
      background:rgba(18,33,61,.82) !important;
      border-color:#DFB668 !important;
    }
    :root[data-theme="nocturne"] .optio a.go,
    :root[data-theme="nocturne"] a.go{
      background:#1E4E8C !important;
      color:#EEF4FC !important;
      border:1px solid #DFB668 !important;
    }
    :root[data-theme="nocturne"] .optio a.go:hover,
    :root[data-theme="nocturne"] a.go:hover{
      background:#DFB668 !important;
      color:#0B1528 !important;
    }
    :root[data-theme="nocturne"] .exemplum,
    :root[data-theme="nocturne"] .mod,
    :root[data-theme="nocturne"] .card{
      background:#12213D !important;
      border-color:#2C4D7F !important;
    }
    :root[data-theme="nocturne"] .bar{
      background:#1E355C !important;
    }
    :root[data-theme="nocturne"] .bar > span{
      background:linear-gradient(90deg,#56A8DC,#DFB668) !important;
    }
    :root[data-theme="nocturne"] .tabs,
    :root[data-theme="nocturne"] nav[role="tablist"],
    :root[data-theme="nocturne"] .tabbar{
      background:rgba(11,21,40,.94) !important;
      border-bottom-color:#274470 !important;
    }
    :root[data-theme="nocturne"] .tabs button,
    :root[data-theme="nocturne"] .tabbar button,
    :root[data-theme="nocturne"] [role="tab"]{
      color:#A8C0DC !important;
    }
    :root[data-theme="nocturne"] .tabs button.on,
    :root[data-theme="nocturne"] .tabbar button.on,
    :root[data-theme="nocturne"] [role="tab"][aria-selected="true"]{
      color:#DFB668 !important;
      border-bottom-color:#DFB668 !important;
    }
    :root[data-theme="nocturne"] .terrain path{
      stroke:#EEF4FC !important;
    }
    :root[data-theme="nocturne"] .terrain circle[fill="#22190F"],
    :root[data-theme="nocturne"] .terrain circle[fill="#22190f"]{
      fill:#EEF4FC !important;
    }
    :root[data-theme="nocturne"] .terrain circle[fill="#A11A1E"],
    :root[data-theme="nocturne"] .terrain circle[fill="#a11a1e"]{
      fill:#DFB668 !important;
    }
    :root[data-theme="nocturne"] svg path[stroke="#22190F"],
    :root[data-theme="nocturne"] svg path[stroke="#22190f"],
    :root[data-theme="nocturne"] svg polyline[stroke="#22190F"],
    :root[data-theme="nocturne"] svg polyline[stroke="#22190f"]{
      stroke:#64B5F6 !important;
    }
    :root[data-theme="nocturne"] svg path[stroke="#A11A1E"],
    :root[data-theme="nocturne"] svg path[stroke="#a11a1e"],
    :root[data-theme="nocturne"] svg polyline[stroke="#A11A1E"],
    :root[data-theme="nocturne"] svg polyline[stroke="#a11a1e"]{
      stroke:#F08277 !important;
    }
    :root[data-theme="nocturne"] svg text{
      fill:#A8C0DC;
    }
    :root[data-theme="nocturne"] img{
      border-radius:2px;
    }
    :root[data-theme="nocturne"] .ed-chip{
      background:#12213D !important;
      color:#DFB668 !important;
      border-color:#56A8DC !important;
    }
    :root[data-theme="nocturne"] .ed-chip:hover{
      background:#1E4E8C !important;
      color:#EEF4FC !important;
      border-color:#DFB668 !important;
    }
    :root[data-theme="nocturne"] .ed-card{
      background:#12213D !important;
      color:#EEF4FC !important;
      border-color:#DFB668 !important;
    }
    :root[data-theme="nocturne"] .ed-btn{
      border-color:#56A8DC !important;
      color:#EEF4FC !important;
    }
    :root[data-theme="nocturne"] .ed-btn-primary{
      background:#1E4E8C !important;
      border-color:#DFB668 !important;
      color:#EEF4FC !important;
    }
    :root[data-theme="nocturne"] .bm-neg{color:#F08277 !important}
    :root[data-theme="nocturne"] .bm-pos{color:#5FD394 !important}

    /* ===== 4. Floating Theme (Crucifix / Marian) & Comfort Control Bar ===== */
    .bm-ctrl{
      position:fixed;
      top:calc(.34in + 12px);
      right:calc(.34in + 18px);
      z-index:2147483000;
      display:flex;
      align-items:center;
      gap:7px;
      zoom:var(--bm-inv-zoom, 1);
      font:400 9.2pt/1.2 "IM FELL English SC",Georgia,serif;
      letter-spacing:.04em;
    }
    .bm-ctrl-btn{
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:6px;
      padding:5px 12px;
      border-radius:999px;
      cursor:pointer;
      font:inherit;
      border:1.5px solid #A11A1E;
      outline:1px solid rgba(161,26,30,.28);
      outline-offset:2px;
      background:rgba(253,250,242,.95);
      color:#22190F;
      box-shadow:0 4px 14px rgba(34,25,15,.14);
      backdrop-filter:blur(6px);
      -webkit-backdrop-filter:blur(6px);
      white-space:nowrap;
      transition:
        background-color 320ms var(--bm-ease-calm),
        color 320ms var(--bm-ease-calm),
        border-color 320ms var(--bm-ease-calm),
        outline-color 320ms var(--bm-ease-calm),
        box-shadow 320ms var(--bm-ease-calm),
        transform 280ms var(--bm-ease-calm);
    }
    .bm-ctrl-btn .bm-ico{
      display:block;
      flex-shrink:0;
      color:#A11A1E;
      transition:color 320ms var(--bm-ease-calm),transform 360ms var(--bm-ease-calm);
    }
    .bm-ctrl-btn:hover,.bm-ctrl-btn:focus-visible{
      background:#A11A1E;
      color:#F7F0DE;
      transform:translateY(-1px);
    }
    .bm-ctrl-btn:hover .bm-ico,.bm-ctrl-btn:focus-visible .bm-ico{
      color:#F7F0DE;
    }
    :root[data-theme="nocturne"] .bm-ctrl-btn{
      background:rgba(18,33,61,.94);
      color:#EEF4FC;
      border-color:#DFB668;
      outline-color:rgba(86,168,220,.45);
      box-shadow:0 4px 16px rgba(0,0,0,.45);
    }
    :root[data-theme="nocturne"] .bm-ctrl-btn .bm-ico{
      color:#DFB668;
    }
    :root[data-theme="nocturne"] .bm-ctrl-btn:hover,
    :root[data-theme="nocturne"] .bm-ctrl-btn:focus-visible{
      background:#1E4E8C;
      color:#DFB668;
      border-color:#DFB668;
    }
    :root[data-theme="nocturne"] .bm-ctrl-btn:hover .bm-ico,
    :root[data-theme="nocturne"] .bm-ctrl-btn:focus-visible .bm-ico{
      color:#DFB668;
    }

    .bm-pop{
      position:fixed;
      top:calc(.34in + 52px);
      right:calc(.34in + 18px);
      z-index:2147483001;
      zoom:var(--bm-inv-zoom, 1);
      width:min(296px,calc(100vw - 24px));
      padding:13px 15px;
      border:2px double var(--red,#A11A1E);
      background:var(--surface,#FDFAF2);
      color:var(--ink,#22190F);
      box-shadow:0 10px 28px rgba(0,0,0,.22);
      font:10.5pt/1.38 "EB Garamond",Garamond,Georgia,serif;
      text-align:left;
      hyphens:none;
      opacity:0;
      visibility:hidden;
      pointer-events:none;
      transform:translateY(-8px) scale(0.985);
      transform-origin:top right;
      transition:
        opacity 320ms var(--bm-ease-calm),
        transform 360ms var(--bm-ease-calm),
        visibility 320ms var(--bm-ease-calm),
        background-color var(--bm-dur-theme) var(--bm-ease-calm),
        border-color var(--bm-dur-theme) var(--bm-ease-calm),
        color var(--bm-dur-theme) var(--bm-ease-calm);
    }
    .bm-pop.is-open{
      opacity:1;
      visibility:visible;
      pointer-events:auto;
      transform:translateY(0) scale(1);
    }
    :root[data-theme="nocturne"] .bm-pop{
      background:#12213D;
      color:#EEF4FC;
      border-color:#DFB668;
    }
    .bm-pop h4{
      margin:0 0 4px;
      font:400 11pt/1.2 "IM FELL English SC",Georgia,serif;
      color:var(--red,#A11A1E);
      letter-spacing:.04em;
    }
    .bm-pop-env{
      margin:0 0 10px;
      font-size:9.5pt;
      font-style:italic;
      color:var(--soft,#5A4E3E);
      text-align:left !important;
      hyphens:none !important;
    }
    .bm-pop-row{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
      margin:7px 0;
    }
    .bm-pop-label{
      font:400 9.5pt/1.2 "IM FELL English SC",Georgia,serif;
      color:var(--soft,#5A4E3E);
    }
    .bm-seg{
      display:inline-flex;
      border:1px solid var(--hair,#D9CBAE);
      border-radius:2px;
      overflow:hidden;
    }
    .bm-seg button{
      border:0;
      border-right:1px solid var(--hair,#D9CBAE);
      background:transparent;
      color:inherit;
      font:400 9pt/1.2 "IM FELL English SC",Georgia,serif;
      padding:3px 8px;
      cursor:pointer;
    }
    .bm-seg button:last-child{border-right:0}
    .bm-seg button[aria-pressed="true"]{
      background:var(--red,#A11A1E);
      color:var(--paper,#F7F0DE);
    }
    :root[data-theme="nocturne"] .bm-seg button[aria-pressed="true"]{
      background:#1E4E8C;
      color:#DFB668;
    }

    @media (max-width:640px){
      .bm-ctrl{top:calc(.16in + 10px);right:calc(.16in + 12px);gap:5px}
      .bm-pop{top:calc(.16in + 46px);right:calc(.16in + 12px)}
      .bm-ctrl-btn{padding:4px 8px;font-size:8.4pt;gap:4px}
      .bm-ctrl-btn .bm-ico{width:16px;height:16px}
    }
    @media print{
      .bm-ctrl,.bm-pop,.bm-theme-veil{display:none!important}
      img.bm-img-fade{opacity:1!important;transform:none!important;filter:none!important}
      :root[data-theme="nocturne"]{
        --paper:#F7F0DE !important;--ink:#22190F !important;--red:#A11A1E !important;
      }
      :root[data-theme="nocturne"] body{background:#F7F0DE !important;color:#22190F !important}
    }
    .paged .bm-ctrl,.paged .bm-pop,.paged .bm-theme-veil{display:none!important}
    .paged img.bm-img-fade{opacity:1!important;transform:none!important;filter:none!important}
  `;

  function injectStyle() {
    if (document.getElementById('bm-comfort-style')) return;
    const st = document.createElement('style');
    st.id = 'bm-comfort-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function syncInverseZoom() {
    const htmlZoom = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    const bodyZoom = parseFloat(getComputedStyle(document.body).zoom) || 1;
    const effective = (htmlZoom !== 1 ? htmlZoom : bodyZoom) || 1;
    const inv = effective > 0.2 ? 1 / effective : 1;
    document.documentElement.style.setProperty('--bm-inv-zoom', inv.toFixed(4));
  }

  /* ===== Gentle Picture Fade-In Engine ===== */
  let imgObserver = null;

  function revealImage(img) {
    if (!img || img.classList.contains('bm-img-in')) return;
    const done = () => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          img.classList.add('bm-img-in');
        });
      });
    };
    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(done, done);
      } else {
        done();
      }
    } else {
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', () => img.classList.add('bm-img-in'), { once: true });
      setTimeout(() => img.classList.add('bm-img-in'), 1800);
    }
  }

  function setupImageFadeIns() {
    if (prefersReducedMotion()) return;

    if (!imgObserver && 'IntersectionObserver' in window) {
      imgObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealImage(entry.target);
              imgObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '80px 0px 80px 0px', threshold: 0.01 }
      );
    }

    document.querySelectorAll('img').forEach((img) => {
      if (img.dataset.bmFadeInit === '1') return;
      img.dataset.bmFadeInit = '1';
      img.classList.add('bm-img-fade');

      if (imgObserver) {
        imgObserver.observe(img);
      } else {
        revealImage(img);
      }
    });
  }

  /* ===== Smooth Tab / Window Panel Transitions ===== */
  function animatePanelIn(el) {
    if (!el || prefersReducedMotion()) return;
    el.classList.remove('bm-panel-enter');
    void el.offsetWidth;
    el.classList.add('bm-panel-enter');
    el.querySelectorAll('img').forEach((img) => {
      if (!img.classList.contains('bm-img-in')) revealImage(img);
    });
  }

  function watchTabTransitions() {
    const panelSelector = '[role="tabpanel"], .panel, .tab-panel, section[data-tab]';

    const obs = new MutationObserver((mutations) => {
      const revealed = new Set();
      mutations.forEach((m) => {
        if (m.type === 'attributes') {
          const el = m.target;
          if (!el || !el.matches || !el.matches(panelSelector)) return;
          const isVisible =
            !el.hidden &&
            el.style.display !== 'none' &&
            getComputedStyle(el).display !== 'none';
          if (isVisible && el.dataset.bmWasVisible !== '1') {
            el.dataset.bmWasVisible = '1';
            revealed.add(el);
          } else if (!isVisible) {
            el.dataset.bmWasVisible = '0';
          }
        }
      });
      revealed.forEach((el) => animatePanelIn(el));
    });

    const attach = () => {
      document.querySelectorAll(panelSelector).forEach((el) => {
        if (el.dataset.bmWatch === '1') return;
        el.dataset.bmWatch = '1';
        const isVisible =
          !el.hidden &&
          el.style.display !== 'none' &&
          getComputedStyle(el).display !== 'none';
        el.dataset.bmWasVisible = isVisible ? '1' : '0';
        obs.observe(el, { attributes: true, attributeFilter: ['hidden', 'style', 'class', 'aria-hidden'] });
      });
    };

    attach();

    window.addEventListener('hashchange', () => {
      setTimeout(() => {
        document.querySelectorAll(panelSelector).forEach((el) => {
          if (!el.hidden && getComputedStyle(el).display !== 'none') {
            animatePanelIn(el);
          }
        });
      }, 20);
    });

    return attach;
  }

  /* ===== Environment & Browser Comfort Detection ===== */
  function detectEnvironment() {
    const w = window.innerWidth || document.documentElement.clientWidth || 1024;
    const ua = navigator.userAgent || '';
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const isIpad = /iPad/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isIphone = /iPhone|iPod/.test(ua);
    const isSafari = /Safari/.test(ua) && !/Chrome|Chromium|Edg|CriOS|FxiOS/.test(ua);
    const isFirefox = /Firefox|FxiOS/.test(ua);
    const browser = isSafari ? 'Safari' : isFirefox ? 'Firefox' : 'Chromium';

    let device = 'Desktop';
    if (isIphone || w <= 640) device = 'Phone';
    else if (isIpad || (coarse && w <= 1380) || (w > 640 && w <= 960)) device = 'Tablet';
    else if (w >= 1600) device = 'Large Display';

    const rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const osScale = Math.max(0.85, Math.min(1.45, rootPx / 16));
    const reducedMotion = prefersReducedMotion();
    const highContrast = !!(window.matchMedia && window.matchMedia('(prefers-contrast: more)').matches);

    return { w, device, browser, coarse, osScale, reducedMotion, highContrast };
  }

  function applyComfort(prefs) {
    const env = detectEnvironment();
    const root = document.documentElement;
    document.body.classList.add('bm-comfort-active');
    document.body.classList.toggle('bm-touch', env.coarse);
    document.body.classList.toggle('bm-high-contrast', env.highContrast);
    document.body.classList.toggle('bm-reduced-motion', env.reducedMotion);

    // EB Garamond has a compact x-height; scale generously for screen comfort & fill the frame
    let basePt = 14.8;
    let lineH = 1.46;
    let maxW = 'min(960px, calc(100vw - 1.2in))';
    let padTop = '.46in';
    let h1Pt = 46;
    let tabPt = 10.6;
    let tablePt = 12.2;

    if (env.device === 'Phone') {
      basePt = 13.5;
      lineH = 1.48;
      maxW = '100%';
      padTop = '.38in';
      h1Pt = 30;
      tabPt = 10.2;
      tablePt = 10.8;
    } else if (env.device === 'Tablet') {
      // iPad portrait & landscape: generous, book-like reading size filling the crimson frame
      basePt = env.w >= 1000 ? 15.8 : 14.6;
      lineH = 1.46;
      maxW = 'min(1020px, calc(100vw - 1.05in))';
      padTop = '.44in';
      h1Pt = env.w >= 1000 ? 48 : 40;
      tabPt = env.w >= 1000 ? 11.2 : 10.2;
      tablePt = env.w >= 1000 ? 12.8 : 11.8;
    } else if (env.device === 'Large Display') {
      basePt = 16.0;
      lineH = 1.48;
      maxW = 'min(1080px, calc(100vw - 1.4in))';
      padTop = '.5in';
      h1Pt = 50;
      tabPt = 11.4;
      tablePt = 13.0;
    }

    basePt = basePt * env.osScale;
    tablePt = tablePt * env.osScale;

    const step = prefs.fontScale === 'auto' ? 0 : Number(prefs.fontScale) || 0;
    basePt = Math.max(11.0, Math.min(21, basePt + step * 1.15));
    tablePt = Math.max(9.5, Math.min(16.5, tablePt + step * 0.85));

    if (prefs.density === 'compact') {
      lineH = Math.max(1.34, lineH - 0.1);
    } else if (prefs.density === 'comfort') {
      lineH = Math.min(1.62, lineH + 0.08);
    }

    let align = prefs.align;
    if (align === 'auto') {
      align = env.w <= 720 ? 'left' : 'justify';
    }
    const hyphens = align === 'justify' ? 'auto' : 'none';

    const scaleRatio = basePt / 14.8;
    root.style.setProperty('--bm-font-size', basePt.toFixed(2) + 'pt');
    root.style.setProperty('--bm-lead-size', (basePt * 1.05).toFixed(2) + 'pt');
    root.style.setProperty('--bm-drop-size', (basePt * 3.15).toFixed(1) + 'pt');
    root.style.setProperty('--bm-line-height', lineH.toFixed(2));
    root.style.setProperty('--bm-max-width', maxW);
    root.style.setProperty('--bm-pad-top', padTop);
    root.style.setProperty('--bm-h1-size', (h1Pt * Math.min(1.15, Math.max(0.88, scaleRatio))).toFixed(1) + 'pt');
    root.style.setProperty('--bm-sub-size', (basePt * 1.06).toFixed(2) + 'pt');
    root.style.setProperty('--bm-meta-size', (basePt * 0.84).toFixed(2) + 'pt');
    root.style.setProperty('--bm-epi-size', (basePt * 0.90).toFixed(2) + 'pt');
    root.style.setProperty('--bm-h2-size', (basePt * 1.30).toFixed(2) + 'pt');
    root.style.setProperty('--bm-h2-em-size', (basePt * 0.92).toFixed(2) + 'pt');
    root.style.setProperty('--bm-h3-size', (basePt * 0.96).toFixed(2) + 'pt');
    root.style.setProperty('--bm-act-size', (basePt * 0.88).toFixed(2) + 'pt');
    root.style.setProperty('--bm-small-size', (basePt * 0.78).toFixed(2) + 'pt');
    root.style.setProperty('--bm-tab-font', tabPt.toFixed(2) + 'pt');
    root.style.setProperty('--bm-table-font', tablePt.toFixed(2) + 'pt');
    root.style.setProperty('--bm-th-font', (tablePt * 0.86).toFixed(2) + 'pt');
    root.style.setProperty('--bm-para-align', align);
    root.style.setProperty('--bm-hyphens', hyphens);

    syncInverseZoom();

    const envEl = document.getElementById('bm-pop-env');
    if (envEl) {
      envEl.textContent = `${env.device} · ${env.browser} · ${env.w}px · ${basePt.toFixed(1)}pt`;
    }
  }

  /* ===== Price Table Alignment & Column Harmonizer ===== */
  const NUM_HEAD_RE = /^(close|price|pre-?market|pre-?bell|day|1d|1w|1m|1y|5y|week|month|wtd|mtd|52-?wk|range|yield|gold|wti|silver|s&p|spx|us\s*10y|÷\s*gold|\/\s*gold|chg|change|net|open|high|low|days|bps?|spread)/i;
  const RANGE_HEAD_RE = /(52-?wk|range)/i;
  const SPARK_HEAD_RE = /^(5y|1y|1m|1w|1d)$/i;
  const NUM_VAL_RE = /^[\s$€£¥+\-−–—]*\d[\d,.\s%bp–—\-+x×÷]*(\s*\*)?$/;

  function classifyAndAlignTables() {
    const tables = [...document.querySelectorAll('table')];
    const groups = new Map();

    tables.forEach((tbl) => {
      const headRow = tbl.querySelector('thead tr');
      const bodyRows = [...tbl.querySelectorAll('tbody tr')];
      if (!headRow || !bodyRows.length) return;

      const ths = [...headRow.children];
      const colCount = ths.length;
      let numericCols = 0;

      ths.forEach((th, idx) => {
        if (idx === 0) return;
        const hText = (th.textContent || '').trim();
        const colCells = bodyRows.map((tr) => tr.children[idx]).filter(Boolean);
        const hasSvg = colCells.some((td) => td.querySelector('svg'));
        const isSpark = hasSvg || SPARK_HEAD_RE.test(hText);
        const isRange = RANGE_HEAD_RE.test(hText);

        let numMatches = 0;
        let nonEmpty = 0;
        colCells.forEach((td) => {
          if (td.colSpan && td.colSpan > 1) return;
          const txt = (td.textContent || '').trim();
          if (!txt || txt === '—' || txt === '-' || txt === '–' || /^not\s/i.test(txt)) return;
          nonEmpty++;
          if (NUM_VAL_RE.test(txt) || /[+\-−]\d+(\.\d+)?\s*(%|bp)/i.test(txt) || /^\$?\d[\d,.]*\s*[–\-]\s*\$?\d/.test(txt)) {
            numMatches++;
          }
          if (/^[−\-]\d/.test(txt)) td.classList.add('bm-neg');
          else if (/^\+\d/.test(txt)) td.classList.add('bm-pos');
        });

        const isNumeric = isSpark || isRange || NUM_HEAD_RE.test(hText) || (nonEmpty > 0 && numMatches / nonEmpty >= 0.55);

        if (isSpark) {
          th.classList.add('bm-spark');
          colCells.forEach((td) => {
            if (!td.colSpan || td.colSpan === 1) td.classList.add('bm-spark');
          });
          numericCols++;
        } else if (isNumeric) {
          th.classList.add('bm-num');
          if (isRange) th.classList.add('bm-range');
          colCells.forEach((td) => {
            if (!td.colSpan || td.colSpan === 1) {
              td.classList.add('bm-num');
              if (isRange) td.classList.add('bm-range');
            }
          });
          numericCols++;
        }
      });

      if (numericCols >= 2) {
        tbl.classList.add('bm-price-tbl');

        if (!tbl.parentElement.classList.contains('bm-table-wrap') && !tbl.parentElement.classList.contains('tw')) {
          const wrap = document.createElement('div');
          wrap.className = 'bm-table-wrap';
          tbl.parentNode.insertBefore(wrap, tbl);
          wrap.appendChild(tbl);
        }

        const sig = ths.map((th) => (th.textContent || '').trim().toLowerCase()).join('|');
        if (!groups.has(sig)) groups.set(sig, []);
        groups.get(sig).push({ tbl, ths, colCount });
      }
    });

    groups.forEach((items, sig) => {
      if (items.length < 2) return;
      const colCount = items[0].colCount;
      if (colCount < 4) return;

      let widths = null;
      if (colCount === 6 && /range/.test(sig)) {
        widths = [17, 14, 12, 12, 13, 32];
      } else if (colCount === 9 && /gold/.test(sig)) {
        widths = [12, 10, 12, 11, 11, 11, 11, 11, 11];
      } else {
        const firstW = colCount >= 8 ? 16 : 20;
        const restW = (100 - firstW) / (colCount - 1);
        widths = [firstW, ...Array(colCount - 1).fill(restW)];
      }

      items.forEach(({ tbl, ths }) => {
        tbl.classList.add('bm-fixed');
        ths.forEach((th, i) => {
          th.style.width = Number(widths[i]).toFixed(2) + '%';
        });
      });
    });
  }

  /* ===== Theme (Crucifix / Marian) with Calming Crossfade ===== */
  let veilEl = null;
  let shiftTimer = null;

  function ensureVeil() {
    if (veilEl) return veilEl;
    veilEl = document.createElement('div');
    veilEl.className = 'bm-theme-veil';
    veilEl.setAttribute('aria-hidden', 'true');
    document.body.appendChild(veilEl);
    return veilEl;
  }

  function applyTheme(theme, animate) {
    const root = document.documentElement;

    const commitTheme = () => {
      root.setAttribute('data-theme', theme);
      const btn = document.getElementById('bm-theme-btn');
      if (btn) {
        if (theme === 'nocturne') {
          btn.innerHTML = `${ICON_MARIAN}<span class="bm-lbl">Nocturne</span>`;
          btn.setAttribute('aria-label', 'Marian Nocturne dark mode active — switch to Mensura light mode');
          btn.title = 'Marian Nocturne Dark Mode — click for Mensura Light Mode';
        } else {
          btn.innerHTML = `${ICON_CRUCIFIX}<span class="bm-lbl">Mensura</span>`;
          btn.setAttribute('aria-label', 'Mensura light mode active — switch to Marian Nocturne dark mode');
          btn.title = 'Mensura Light Mode — click for Marian Nocturne Dark Mode';
        }
        if (animate && !prefersReducedMotion()) {
          const ico = btn.querySelector('.bm-ico');
          if (ico) ico.classList.add('bm-ico-anim');
        }
      }
    };

    if (!animate || prefersReducedMotion()) {
      commitTheme();
      return;
    }

    clearTimeout(shiftTimer);
    const veil = ensureVeil();
    veil.classList.remove('to-nocturne', 'to-mensura', 'is-active');
    veil.classList.add(theme === 'nocturne' ? 'to-nocturne' : 'to-mensura');
    root.classList.add('bm-theme-shifting');

    requestAnimationFrame(() => {
      veil.classList.add('is-active');
      setTimeout(() => {
        commitTheme();
        requestAnimationFrame(() => {
          veil.classList.remove('is-active');
        });
      }, 140);
    });

    shiftTimer = setTimeout(() => {
      root.classList.remove('bm-theme-shifting');
    }, 760);
  }

  function buildControls(prefs, initialTheme) {
    if (document.getElementById('bm-ctrl')) return;
    let currentTheme = initialTheme;

    const bar = document.createElement('div');
    bar.id = 'bm-ctrl';
    bar.className = 'bm-ctrl';

    const themeBtn = document.createElement('button');
    themeBtn.id = 'bm-theme-btn';
    themeBtn.type = 'button';
    themeBtn.className = 'bm-ctrl-btn';
    themeBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'nocturne' ? 'mensura' : 'nocturne';
      saveTheme(currentTheme);
      applyTheme(currentTheme, true);
    });

    const aaBtn = document.createElement('button');
    aaBtn.id = 'bm-aa-btn';
    aaBtn.type = 'button';
    aaBtn.className = 'bm-ctrl-btn';
    aaBtn.textContent = 'Aa';
    aaBtn.setAttribute('aria-expanded', 'false');
    aaBtn.title = 'Adjust reading comfort (size, alignment, density)';

    const pop = document.createElement('div');
    pop.id = 'bm-pop';
    pop.className = 'bm-pop';
    pop.setAttribute('aria-hidden', 'true');

    const h4 = document.createElement('h4');
    h4.textContent = 'Reading Comfort';
    const envP = document.createElement('p');
    envP.id = 'bm-pop-env';
    envP.className = 'bm-pop-env';
    pop.append(h4, envP);

    function setPopOpen(open) {
      pop.classList.toggle('is-open', open);
      pop.setAttribute('aria-hidden', String(!open));
      aaBtn.setAttribute('aria-expanded', String(open));
    }

    function makeSegRow(label, options, key) {
      const row = document.createElement('div');
      row.className = 'bm-pop-row';
      const lab = document.createElement('span');
      lab.className = 'bm-pop-label';
      lab.textContent = label;
      const seg = document.createElement('div');
      seg.className = 'bm-seg';

      const btns = options.map(([val, text]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = text;
        b.setAttribute('aria-pressed', String(prefs[key] === val));
        b.addEventListener('click', () => {
          prefs[key] = val;
          savePrefs(prefs);
          btns.forEach((x, idx) => x.setAttribute('aria-pressed', String(options[idx][0] === val)));
          applyComfort(prefs);
        });
        seg.appendChild(b);
        return b;
      });
      row.append(lab, seg);
      return row;
    }

    pop.append(
      makeSegRow('Text', [[-1, 'A−'], ['auto', 'Auto'], [1, 'A+'], [2, 'A++']], 'fontScale'),
      makeSegRow('Align', [['auto', 'Auto'], ['justify', 'Justify'], ['left', 'Left']], 'align'),
      makeSegRow('Space', [['compact', 'Tight'], ['auto', 'Auto'], ['comfort', 'Open']], 'density')
    );

    aaBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setPopOpen(!pop.classList.contains('is-open'));
    });
    document.addEventListener('click', (e) => {
      if (pop.classList.contains('is-open') && !pop.contains(e.target) && e.target !== aaBtn) {
        setPopOpen(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && pop.classList.contains('is-open')) setPopOpen(false);
    });

    bar.append(themeBtn, aaBtn);
    document.documentElement.append(bar, pop);
    applyTheme(currentTheme, false);
    syncInverseZoom();
  }

  function init() {
    injectStyle();
    const prefs = loadPrefs();
    const theme = loadTheme();
    applyTheme(theme, false);
    buildControls(prefs, theme);
    applyComfort(prefs);
    classifyAndAlignTables();
    setupImageFadeIns();
    const attachTabs = watchTabTransitions();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        applyComfort(prefs);
        syncInverseZoom();
      }, 120);
    });

    setTimeout(syncInverseZoom, 250);
    setTimeout(syncInverseZoom, 900);

    const obs = new MutationObserver(() => {
      classifyAndAlignTables();
      setupImageFadeIns();
      if (attachTabs) attachTabs();
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
