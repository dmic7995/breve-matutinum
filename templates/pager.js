(function () {
  if (!/paged=1/.test(location.search)) return;
  document.querySelectorAll('details').forEach((d) => (d.open = true));
  const R = ['i','ii','iii','iv','v','vi','vii','viii','ix','x','xi','xii','xiii','xiv','xv','xvi','xvii','xviii','xix','xx','xxi','xxii','xxiii','xxiv','xxv'];
  document.documentElement.classList.add('paged');
  document.querySelectorAll('main style').forEach((e) => document.head.appendChild(e));
  const src = document.querySelector('main');
  const blocks = [...src.children];
  const head = src.dataset.rh || 'breve matutinum';
  src.remove();
  let n = 0;
  let body;
  function sheet() {
    n++;
    const s = document.createElement('section');
    s.className = 'sheet';
    s.innerHTML =
      '<div class="frame"><i></i><i></i><i></i><i></i></div>' +
      (n > 1 ? '<div class="rh"><span>' + head + '</span><span>' + (src.dataset.rr || '') + '</span></div>' : '') +
      '<main></main><div class="folio">' + (R[n - 1] || n) + '</div>';
    document.body.appendChild(s);
    body = s.querySelector('main');
  }
  sheet();
  for (const b of blocks) {
    body.appendChild(b);
    if (body.scrollHeight > body.clientHeight + 1 && body.children.length > 1) {
      const prev = b.previousElementSibling;
      const keep = prev && /^H[23]$/.test(prev.tagName) && body.children.length > 2 ? prev : null;
      b.remove();
      if (keep) keep.remove();
      sheet();
      if (keep) body.appendChild(keep);
      body.appendChild(b);
    }
  }
})();
