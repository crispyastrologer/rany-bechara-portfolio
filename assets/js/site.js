/* Renders the credits, projects and project pages from data/site.js. */
(function () {
  const S = window.SITE;
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const visible = S.projects.filter((p) => !p.hidden);
  const url = (p) => 'work/' + encodeURIComponent(p.slug) + '.html';

  // Looping clips (converted GIFs) load and play only while on screen.
  const poster = (src) => src.replace(/\.mp4$/, '.jpg');
  const loop = (src, cls = '', label = '') =>
    `<video class="${cls}" data-src="${esc(src)}" poster="${esc(poster(src))}" muted loop playsinline preload="none"${label ? ` aria-label="${esc(label)}"` : ' aria-hidden="true"'}></video>`;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
    });
  }, { rootMargin: '200px' }) : null;
  const watch = (root = document) => root.querySelectorAll('video[data-src]').forEach((v) => {
    if (io && !matchMedia('(prefers-reduced-motion: reduce)').matches) io.observe(v); else v.src = v.dataset.src;
  });

  // A project's cover: its cover (image or clip), else its first image or video.
  function coverHTML(p, cls = '') {
    const first = p.media.find((m) => m.img || m.video) || {};
    const src = p.cover || first.img || first.video;
    if (!src) return '';
    if (p.coverFit === 'contain') cls += ' fit';
    return /\.mp4$/.test(src) ? loop(src, cls, p.title) : `<img src="${esc(src)}" alt="${esc(p.title)}" loading="lazy" class="${cls}"${p.coverFit === 'contain' && !p.coverBg ? ' data-fill' : ''}>`;
  }

  // Uncropped covers: fill the space around the picture with its own edge colour.
  document.addEventListener('load', (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.hasAttribute('data-fill')) return;
    try {
      const c = document.createElement('canvas'); c.width = c.height = 1;
      const x = c.getContext('2d'); x.drawImage(img, 2, 2, 1, 1, 0, 0, 1, 1);
      const [r, g, b] = x.getImageData(0, 0, 1, 1).data;
      img.parentElement.style.background = `rgb(${r},${g},${b})`;
    } catch (err) { /* keep the default background */ }
  }, true);

  function card(p, big) {
    const bg = p.coverFit === 'contain' && /^#[0-9a-f]{3,8}$/i.test(p.coverBg || '') ? ` style="background:${p.coverBg}"` : '';
    return `<a class="card${big ? ' big' : ''}" href="${url(p)}"><div class="frame"${bg}>${coverHTML(p)}</div>
      <div class="cap"><b>${esc(p.cardTitle || p.title)}</b><span class="label">${esc(p.tool)}</span></div></a>`;
  }

  // Shared bits on every page
  // Dark / light theme switch (dark is the default; the choice is remembered)
  const root = document.documentElement;
  const syncThemeBtn = () => document.querySelectorAll('[data-theme-toggle]').forEach((b) =>
    b.setAttribute('aria-label', root.dataset.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'));
  document.querySelectorAll('[data-theme-toggle]').forEach((b) => b.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* private mode: just don't remember */ }
    syncThemeBtn();
  }));
  syncThemeBtn();
  document.querySelectorAll('[data-email]').forEach((a) => { a.href = 'mailto:' + S.email; });
  const social = $('#social');
  if (social) social.innerHTML = S.social.map((s) => `<a href="${esc(s.url)}">${esc(s.label)}</a>`).join('');
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Reel dialog
  const reel = $('#reel');
  document.querySelectorAll('[data-reel]').forEach((b) => b.addEventListener('click', () => {
    if (!reel) return;
    $('.embed', reel).innerHTML = `<iframe src="https://player.vimeo.com/video/${esc(S.reel.vimeo)}?autoplay=1&title=0&byline=0&portrait=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Showreel"></iframe>`;
    reel.showModal();
  }));
  if (reel) {
    const shut = () => { reel.close(); };
    $('.close', reel).addEventListener('click', shut);
    reel.addEventListener('close', () => { $('.embed', reel).innerHTML = ''; });
    reel.addEventListener('click', (e) => { if (e.target === reel) shut(); });
  }

  // Home: hero video
  const hero = $('#hero-media');
  if (hero) {
    const H = S.hero || { video: S.heroVideo, poster: S.heroPoster };
    const local = location.protocol === 'file:' && H.source && (H.shots || []).length;
    if (!local) {
      hero.innerHTML = `<video src="${esc(H.video)}" poster="${esc(H.poster)}" muted loop playsinline autoplay preload="auto" aria-hidden="true"></video>`;
    } else {
      // Opened from your computer: play the shot list straight from the reel,
      // so changes saved in the editor show at once (the live site uses the cut file).
      hero.innerHTML = `<video src="${esc(H.source)}" poster="${esc(H.poster)}" muted playsinline autoplay preload="auto" aria-hidden="true"></video>`;
      const v = hero.querySelector('video'); let n = 0;
      v.addEventListener('loadedmetadata', () => { v.currentTime = H.shots[0].start; v.play().catch(() => {}); }, { once: true });
      v.addEventListener('timeupdate', () => {
        if (v.currentTime >= H.shots[n].end || v.currentTime < H.shots[n].start - 1) { n = (n + 1) % H.shots.length; v.currentTime = H.shots[n].start; }
      });
      v.addEventListener('ended', () => { n = 0; v.currentTime = H.shots[0].start; v.play().catch(() => {}); });
    }
  }

  // Home: credits with poster preview
  const list = $('#credit-list');
  if (list) {
    list.innerHTML = S.credits.map((c, i) => `<li><a class="credit${i === 0 ? ' active' : ''}" data-i="${i}"${c.imdb ? ` href="${esc(c.imdb)}" target="_blank" rel="noopener" title="${esc(c.title)} on IMDb"` : ''}>
      <img src="${esc(c.poster)}" alt="" loading="lazy"><span class="t">${esc(c.title)}</span><span class="m">${esc(c.type)} · ${esc(c.year)}${c.imdb ? '<span class="go"> ↗</span>' : ''}</span></a></li>`).join('');
    const img = $('#poster-img'), cap = $('#poster-cap'), plink = $('#poster-link');
    const show = (i) => {
      const c = S.credits[i];
      img.src = c.poster; img.alt = c.title + ' poster';
      if (plink) { if (c.imdb) { plink.href = c.imdb; plink.removeAttribute('aria-disabled'); } else { plink.removeAttribute('href'); } plink.title = c.imdb ? c.title + ' on IMDb' : ''; }
      cap.textContent = `${c.title} · ${c.type} · ${c.year}`;
      list.querySelectorAll('.credit').forEach((el) => el.classList.toggle('active', +el.dataset.i === i));
    };
    list.addEventListener('mouseover', (e) => { const li = e.target.closest('.credit'); if (li) show(+li.dataset.i); });
    show(0);
  }

  // Home: featured projects
  const feat = $('#featured');
  if (feat) {
    const f = visible.filter((p) => p.featured).sort((a, b) => a.featured - b.featured);
    const rest = visible.filter((p) => !p.featured);
    const [a, ...others] = f;
    const more = `<a class="card more" href="projects.html"><div class="frame mosaic">${rest.slice(0, 4).map((p) => {
        const c = p.cover || (p.media.find((m) => m.img || m.video) || {}).img || (p.media.find((m) => m.video) || {}).video || '';
        return `<img src="${esc(c.replace(/\.mp4$/, '.jpg'))}" alt="" loading="lazy">`;
      }).join('')}<span class="count">+${rest.length}</span></div>
      <div class="cap"><b>More projects</b><span class="label">See all →</span></div></a>`;
    // Below the top row, every row is filled: split the cards into balanced rows of at most 4.
    const tiles = [...others.map((p) => card(p)), ...(rest.length ? [more] : [])];
    const rows = [];
    const nRows = Math.ceil(tiles.length / 4);
    for (let i = 0, left = tiles.length; i < nRows; i++) {
      const n = Math.ceil(left / (nRows - i)); rows.push(tiles.splice(0, n)); left -= n;
    }
    feat.innerHTML =
      (a ? `<div class="feat-top">${card(a, true)}</div>` : '') +
      rows.map((r) => `<div class="feat-row" style="--n:${r.length}">${r.join('')}</div>`).join('');
    watch(feat);
  }

  // Courses
  const courses = $('#course-imgs');
  if (courses) courses.outerHTML = S.courses.map((c) => `<img src="${esc(c.img)}" alt="${esc(c.alt)}" loading="lazy">`).join('');
  document.querySelectorAll('[data-skillshare]').forEach((a) => { a.href = S.skillshare; });

  // All projects page, with filters
  const all = $('#all-projects');
  if (all) {
    const tags = ['All', ...new Set(visible.flatMap((p) => p.tags || []))];
    const bar = $('#filters');
    const render = (t) => {
      all.innerHTML = visible.filter((p) => t === 'All' || (p.tags || []).includes(t)).map((p) => card(p)).join('');
      watch(all);
      bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.t === t));
    };
    bar.innerHTML = tags.map((t) => `<button type="button" data-t="${esc(t)}">${esc(t)}</button>`).join('');
    bar.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) render(b.dataset.t); });
    render(new URLSearchParams(location.search).get('tag') || 'All');
  }

  // Single project page
  const page = $('#project');
  if (page) {
    const slug = window.PROJECT || new URLSearchParams(location.search).get('p');
    const i = visible.findIndex((p) => p.slug === slug);
    if (i < 0) { location.replace('projects.html'); return; }
    if (!window.PROJECT && !location.protocol.startsWith('file')) { location.replace(url(visible[i])); return; }
    const p = visible[i];
    document.title = `${p.title} — Rany Bechara`;
    const media = p.media.map((m, n) => {
      const wide = n === 0 ? ' class="wide"' : '';
      const cap = m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : '';
      if (m.img) return `<figure${wide}><img src="${esc(m.img)}" alt="${esc(m.caption || p.title)}" loading="${n ? 'lazy' : 'eager'}">${cap}</figure>`;
      if (m.video && /\/v\d+\.mp4$/.test(m.video)) return `<figure${wide}><video src="${esc(m.video)}" poster="${esc(m.poster || poster(m.video))}" controls playsinline preload="metadata"></video>${cap}</figure>`;
      if (m.video) return `<figure${wide}>${loop(m.video, '', m.caption || p.title)}${cap}</figure>`;
      if (m.youtube) return `<figure class="wide"><div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${esc(m.youtube)}" title="${esc(p.title)} video" allowfullscreen loading="lazy"></iframe></div>${cap}</figure>`;
      if (m.vimeo) return `<figure class="wide"><div class="embed"><iframe src="https://player.vimeo.com/video/${esc(m.vimeo)}" title="${esc(p.title)} video" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>${cap}</figure>`;
      return '';
    }).join('');
    const facts = Object.entries(p.details || {}).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('') +
      (p.links || []).map((l) => `<dt>Link</dt><dd><a href="${esc(l.url)}">${esc(l.label)}</a></dd>`).join('');
    const prev = visible[(i - 1 + visible.length) % visible.length];
    const next = visible[(i + 1) % visible.length];
    // body paragraphs may hold simple links written in data/site.js
    page.innerHTML = `
      <a class="label" href="projects.html">← All projects</a>
      <div class="top">
        <div><span class="label">${esc((p.tags || []).join(' · '))}</span><h1>${esc(p.title)}</h1></div>
        <div class="summary"><p>${esc(p.summary)}</p>${(p.body || []).map((t) => `<p>${t}</p>`).join('')}</div>
      </div>
      <div class="media">${media}</div>
      ${facts ? `<dl class="facts">${facts}</dl>` : ''}
      <nav class="pager" aria-label="More projects">
        <a href="${url(prev)}">${coverHTML(prev)}<span class="n"><span class="label">← Previous</span><b>${esc(prev.title)}</b></span></a>
        <a class="next" href="${url(next)}"><span class="n"><span class="label">Next →</span><b>${esc(next.title)}</b></span>${coverHTML(next)}</a>
      </nav>`;
    watch(page);
  }
})();
