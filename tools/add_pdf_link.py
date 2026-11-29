#!/usr/bin/env python3
"""add_pdf_link.py: put the "Download today's PDF" button on a Breve Matutinum page (idempotent).

  python3 tools/add_pdf_link.py index.html                 link pdf/<data-date>.pdf
  python3 tools/add_pdf_link.py data/archive/D.html ../../ link ../../pdf/<D>.pdf (archive copies)

The button works as a plain link on the website and GitHub; inside the claude.ai artifact
(which blocks plain download links) a small script saves the PDF through the artifact's
`downloads` capability instead.
The button sits at the foot of the masthead, styled like the Optio buttons, and is hidden in
print and in the ?paged=1 PDF render. The PDF itself is built by .github/workflows/build-pdf.yml
(or by Claude's fallback) and committed to pdf/<date>.pdf.
"""
import re, sys
path = sys.argv[1]; prefix = sys.argv[2] if len(sys.argv) > 2 else ''
h = open(path, encoding='utf-8').read()
d = re.search(r'<main[^>]*data-date="(\d{4}-\d{2}-\d{2})"', h).group(1)
css = ('<style id="pdf-dl-css">.mast .dl{margin:.16in 0 0;text-align:center}'
       '.mast .dl a{display:inline-block;font:400 10pt "IM FELL English SC",serif;color:#F7F0DE;'
       'background:#A11A1E;padding:3px 12px;border-radius:2px;text-decoration:none;letter-spacing:.04em}'
       '.mast .dl a:hover{background:#7F1418}.paged .mast .dl{display:none}'
       '@media print{.mast .dl{display:none}}</style>')
link = (f'<p class="dl"><a href="{prefix}pdf/{d}.pdf" download="Breve Matutinum {d}.pdf">'
        f'Download today’s PDF</a></p>')
js = ('<script id="pdf-dl-js">(function(){if(!window.claude||!window.claude.use)return;'
      'var dl=null;window.claude.use("downloads").then(function(d){dl=d;});'
      'document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest(".mast .dl a");'
      'if(!a||!dl)return;e.preventDefault();var n=a.getAttribute("download")||"Breve Matutinum.pdf";'
      'fetch(a.getAttribute("href")).then(function(r){if(!r.ok)throw new Error("missing");return r.blob();})'
      '.then(function(b){return dl.save({filename:n,data:b});})'
      '.catch(function(err){var c=err&&err.code;if(c!=="declined"){a.textContent="PDF not ready yet";}});});})();</script>')
h = re.sub(r'<style id="pdf-dl-css">.*?</style>', '', h, flags=re.S)
h = re.sub(r'<script id="pdf-dl-js">.*?</script>', '', h, flags=re.S)
h = re.sub(r'<p class="dl">.*?</p>', '', h, flags=re.S)
h = h.replace('</head>', css + js + '</head>', 1)
m = re.search(r'<p class="epi">.*?</p>\s*</div>', h, flags=re.S)
if not m: sys.exit('masthead epigraph not found')
h = h[:m.end() - 6] + link + h[m.end() - 6:]
open(path, 'w', encoding='utf-8').write(h)
print(f'{path}: link to {prefix}pdf/{d}.pdf')
