/* Renders the credits, projects and project pages from data/site.js. */
(function () {
  const S = window.SITE;
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // The address is kept in two halves so spam bots reading the page can't pick it up
  if (!S.email && S.emailUser) S.email = S.emailUser + '@' + S.emailDomain;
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
  // Homepage sections open and close; a menu link or a #link opens its section
  const openSec = (id) => { const d = id && document.getElementById(id); if (d && d.tagName === 'DETAILS') d.open = true; };
  openSec(location.hash.slice(1));
  window.addEventListener('hashchange', () => openSec(location.hash.slice(1)));
  document.querySelectorAll('a[href*="#"]').forEach((a) => a.addEventListener('click', () => {
    const u = new URL(a.href, location.href);
    if (u.pathname === location.pathname) openSec(u.hash.slice(1));
  }));

  // Contact buttons: open a new email AND copy the address, because many
  // browsers have no email app set up and the mailto link silently does nothing.
  let toast;
  const note = (msg) => {
    if (!toast) { toast = document.createElement('div'); toast.className = 'toast'; toast.setAttribute('role', 'status'); document.body.appendChild(toast); }
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(note.t); note.t = setTimeout(() => toast.classList.remove('show'), 3200);
  };
  document.querySelectorAll('[data-email]').forEach((a) => {
    a.href = 'mailto:' + S.email;
    a.addEventListener('click', () => {
      const done = () => note('Email copied: ' + S.email);
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(S.email).then(done, () => note(S.email));
      else note(S.email);
    });
  });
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
    const cc = $('#credit-count'); if (cc) cc.textContent = `${S.credits.length} titles`;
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
    const shown = [a, ...others.slice(0, 2)].filter(Boolean);
    const left = visible.filter((p) => !shown.includes(p));
    const thumb = (p) => {
      const c = p.cover || (p.media.find((m) => m.img || m.video) || {}).img || (p.media.find((m) => m.video) || {}).video || '';
      return `<img src="${esc(c.replace(/\.mp4$/, '.jpg'))}" alt="" loading="lazy">`;
    };
    const more = `<a class="card more" href="projects.html"><div class="frame mosaic">${left.slice(0, 4).map(thumb).join('')}<span class="count">+${left.length}</span></div>
      <div class="cap"><b>${left.length} more projects</b><span class="label">See all →</span></div></a>`;
    const tiles = [...others.slice(0, 2).map((p) => card(p)), ...(left.length ? [more] : [])];
    feat.innerHTML =
      (a ? `<div class="feat-top">${card(a, true)}</div>` : '') +
      (tiles.length ? `<div class="feat-row" style="--n:${tiles.length}">${tiles.join('')}</div>` : '');
    const pc = $('#project-count'); if (pc) pc.textContent = `${visible.length} projects`;
    watch(feat);
  }

  // Courses
  const courses = $('#course-list');
  if (courses) courses.innerHTML = S.courses.map((c) => `<li><a href="${esc(c.url || S.skillshare)}" target="_blank" rel="noopener">
      <img src="${esc(c.img)}" alt="" loading="lazy"><span class="t">${esc(c.title || c.alt)}</span><span class="label">Skillshare ↗</span></a></li>`).join('');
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

  // ---------- Experience & CV page (cv.html) and its one-page print version ----------
  const cvJobs = $('#cv-jobs');
  if (cvJobs && S.cv) {
    const C = S.cv;
    const ICONS = {"Houdini":"M0 19.635V24h3.824A8.662 8.662 0 0 1 0 19.635zm16.042-4.555c0-4.037-3.253-7.92-8.111-8.089C4.483 6.873 1.801 8.136 0 10.005v4.209c1.224-3.549 4.595-5.158 7.419-5.128 3.531.041 6.251 2.703 6.275 5.72 0 2.878-1.183 4.992-4.436 5.516-1.774.296-4.548-.754-4.436-3.434.065-1.381 1.138-2.162 2.366-2.106-1.207 1.618.39 2.801 1.52 2.561a2.51 2.51 0 0 0 1.966-2.502c0-1.017-.958-2.662-3.333-2.6-2.936.068-4.785 2.183-4.85 4.797-.071 3.28 3.007 5.457 6.174 5.483 4.633.059 7.395-2.984 7.377-7.441zM0 0v6.906a12.855 12.855 0 0 1 7.931-2.609c6.801 0 11.134 4.762 11.131 10.765 0 4.17-1.946 7.308-4.995 8.938H24V0H0z","Blender":"M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626","3ds Max":"m.129 20.202 14.7-9.136h7.625c.235 0 .445.188.445.445 0 .21-.092.305-.21.375l-7.222 4.323c-.47.283-.633.845-.633 1.265l-.008 2.725H24V4.362a.561.561 0 0 0-.585-.562h-8.752L0 12.893V20.2h.129z","Nuke":"M12.293.004c6.625.162 11.865 5.664 11.703 12.29-.162 6.625-5.664 11.865-12.29 11.703C5.081 23.835-.159 18.333.003 11.707l.001-.025C.18 5.066 5.678-.158 12.293.004zm0 1.238c-5.941-.164-10.89 4.52-11.054 10.461s4.52 10.89 10.461 11.054c5.941.164 10.89-4.52 11.054-10.461l.001-.025c.15-5.932-4.53-10.866-10.462-11.029zm5.842 8.302h2.4c.976 0 .682-.873.682-.873a9.587 9.587 0 0 0-2.111-3.431l-.005.011a10.052 10.052 0 0 0-3.355-2.329.612.612 0 0 0-.894.622c-.044.802-.142 2.395-.142 2.395s.016.769-.627.769c-.813.011-1.489-.044-1.489-.044a2.314 2.314 0 0 1-1.255-.545L8.868 3.511a1.09 1.09 0 0 0-1.407-.196 9.758 9.758 0 0 0-4.713 5.384c-.256.714.333.806.731.806h6a2.086 2.086 0 0 1 1.68.627c.785.824 1.331 1.369 1.331 1.369s.48.54 1.26 1.358c.431.459.632 1.089.545 1.713 0 0-.295 5.744-.295 6-.027.398.038.993.769.775a9.756 9.756 0 0 0 5.618-4.424 1.091 1.091 0 0 0-.12-1.418l-2.471-2.607a2.303 2.303 0 0 1-.496-1.282s-.022-.682.033-1.489c.044-.643.802-.583.802-.583zm-2.362 1.374c-.475.469-1.484.229-2.22-.545-.736-.775-.924-1.801-.45-2.254.475-.453 1.502-.239 2.239.536.737.774.906 1.794.431 2.263z","Katana":"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm.016 22.762H12c-5.95-.009-10.765-4.84-10.756-10.789.009-5.95 4.839-10.766 10.789-10.757 5.943.009 10.756 4.829 10.756 10.773 0 5.95-4.823 10.773-10.773 10.773zm9.475-10.857a5.562 5.562 0 0 1-9.142 3.214 6.331 6.331 0 0 0 3.251-2.062l.104.169c.339.584.568 1.226.676 1.893a6.281 6.281 0 0 0-.349-2.656 6.328 6.328 0 0 0-8.94-8.63 5.563 5.563 0 0 1 7.418 6.256 6.334 6.334 0 0 0-3.425-1.762l.093-.175a5.53 5.53 0 0 1 1.304-1.533 6.31 6.31 0 0 0-2.122 1.636 6.327 6.327 0 0 0-3.016 12.044 5.564 5.564 0 0 1 1.713-9.562 6.33 6.33 0 0 0 .185 3.818h-.186a5.535 5.535 0 0 1-1.98-.36 6.295 6.295 0 0 0 2.471 1.025 6.328 6.328 0 0 0 8.513 2.758 6.319 6.319 0 0 0 3.432-6.073zm-11.018-1.443a5.582 5.582 0 0 1 3.6.998 5.584 5.584 0 0 1-2.667 2.618 5.57 5.57 0 0 1-.933-3.616z","DaVinci Resolve":"M17.621 0 5.977.004c-1.37 0-2.756.345-3.762 1.11a4.925 4.925 0 0 0-1.61 2.003C.233 3.93 0 5.02 0 5.951l.012 12.2c.002 1.604.479 3.057 1.461 4.112.984 1.056 2.462 1.683 4.331 1.691L16.856 24c1.26.005 3.095-.036 4.303-.714 1.075-.605 2.025-1.556 2.497-2.984.278-.84.345-2.084.344-3.147l-.021-11.13c-.002-.888-.15-2.023-.547-2.934-.425-.976-1.181-1.815-2.322-2.425C20.353.26 19.123 0 17.622 0zm0 .93c1.378 0 2.538.295 3.04.565.977.523 1.544 1.166 1.889 1.96.315.721.47 1.793.473 2.572l.018 11.13c.002 1.013-.097 2.257-.298 2.86-.396 1.202-1.146 1.946-2.063 2.462-.814.457-2.612.593-3.82.588l-11.05-.044c-1.657-.007-2.832-.534-3.626-1.386-.792-.851-1.212-2.06-1.212-3.485L.999 5.95c0-.829.196-1.827.474-2.437.345-.757.75-1.207 1.365-1.674C3.585 1.27 4.868.97 6.08.97zm-5.66 3.423c-1.976.089-3.204 1.658-3.214 3.29.019 1.443 1.635 3.481 2.884 4.53.12.099.154.109.33.18.062.025.198-.047.327-.135.36-.245.993-.947 1.648-1.738a7.67 7.67 0 0 0 1.031-1.683c.409-.89.261-1.599.235-1.888a3.983 3.983 0 0 0-.99-1.692 3.36 3.36 0 0 0-2.251-.864zm4.172 7.922a10.185 10.185 0 0 0-3.244.61c-.15.058-.26.1-.374.17-.057.036-.11.135-.105.292.017.433.29 1.278.624 2.27.384 1.135 1.066 2.27 1.844 2.74a3.23 3.23 0 0 0 2.53.342c.832-.243 1.595-.868 1.962-1.546.986-1.818.19-3.548-1.121-4.417-.447-.296-1.133-.445-1.89-.46-.074 0-.15-.002-.226-.001zm-8.432.038a6.201 6.201 0 0 0-.752.047c-.596.078-.932.273-1.29.51a3.177 3.177 0 0 0-1.365 1.979c-.075.552-.086 1.053.033 1.507.433 1.389 1.326 2.222 2.847 2.452.636.028 1.37-.063 1.99-.45 1.269-.782 2.08-3.17 2.412-4.742.053-.176.035-.357-.013-.42-.005-.067-.044-.113-.19-.183-.398-.192-1.32-.417-2.375-.6a7.68 7.68 0 0 0-1.297-.1z","Adobe Suite":"M12 2 1.5 7.5 12 13l10.5-5.5L12 2Zm-8.2 9.2L1.5 12.4 12 18l10.5-5.6-2.3-1.2L12 15.6l-8.2-4.4Zm0 5L1.5 17.4 12 23l10.5-5.6-2.3-1.2L12 20.6l-8.2-4.4Z"};
    const icon = (n, cls) => ICONS[n] ? `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>` : '';
    const yr = (d) => String(d).slice(-4);
    const span = (a, b) => (yr(a) === yr(b) ? yr(a) : yr(a) + '–' + yr(b));
    const bullets = (pts) => `<ul class="pts">${pts.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
    const row = (start, end, title, org, body, now) => `
      <article class="cvp-row">
        <div class="who"><span class="label">${now ? '<i class="now" aria-hidden="true"></i>' : ''}${esc(start)} — ${esc(end)}</span><h3>${esc(title)}</h3><span class="org">${esc(org)}</span></div>
        ${body}
      </article>`;
    $('#cv-bio').textContent = C.bio;
    $('#exp-meta').textContent = `Since ${yr(C.jobs[C.jobs.length - 1].start)} · ${C.jobs.length} roles`;
    cvJobs.innerHTML = C.jobs.map((j) => row(j.start, j.end, j.role, j.org, bullets(j.points), /present/i.test(j.end))).join('');
    $('#cv-edu').innerHTML = C.education.map((e) => row(e.start, e.end, e.degree, e.school, `<p class="pts">${esc(e.note)}</p>`)).join('');
    $('#cv-credits').innerHTML = S.credits.map((c) => `<li><a${c.imdb ? ` href="${esc(c.imdb)}" target="_blank" rel="noopener"` : ''}><span class="t">${esc(c.title)}</span><span class="label">${esc(c.type)} · ${esc(c.year)}</span></a></li>`).join('');
    $('#cv-software').innerHTML = C.software.map((x) => `<li>${icon(x.name, 'sw-ic')}<span><b>${esc(x.name)}</b><small>${esc(x.use)}</small></span></li>`).join('');
    $('#cv-certs').innerHTML = C.certificates.map((x) => `<li><b>${esc(x.name)}</b><small>${esc(x.from)} · ${esc(x.year)}</small></li>`).join('');
    $('#cv-langs').innerHTML = C.languages.map((l) => `<dt>${esc(l.name)}</dt><dd>${esc(l.level)}</dd>`).join('');
    $('#cv-interests').innerHTML = C.interests.map((t) => `<li>${esc(t)}</li>`).join('');
    $('#cv-note').textContent = C.printNote || '';
    const pb = document.querySelector('[data-print]');
    if (pb) pb.addEventListener('click', () => window.print());

    // One-page A4 layout, shown only when printing
    const recent = C.jobs.filter((j) => !j.early);
    const early = C.jobs.filter((j) => j.early);
    const site = 'www.rany.co';
    $('#cv-print').innerHTML = `
      <header class="p-head">
        <div><h1>Rany Bechara</h1><span>${esc(C.printTitle || C.title)}</span></div>
        <div class="p-contact"><span>${esc(S.email)}</span><span>${site}</span><span>${esc(C.location)}</span></div>
      </header>
      <hr>
      <p class="p-bio">${esc(C.bio)}</p>
      <div class="p-cols">
        <div>
          <h2>Experience</h2>
          ${recent.map((j) => `<div class="p-job"><div class="p-line"><b>${esc(j.role)}</b><span class="p-date">${esc(j.start)} – ${esc(j.end)}</span></div><span class="p-org">${esc(j.org.replace(/\s*\(.*\)$/, ''))}</span>${bullets(j.printPoints || j.points)}</div>`).join('')}
          ${early.length ? `<h2 class="p-gap">Earlier roles</h2>${early.map((j) => `<div class="p-line p-early"><span><b>${esc(j.role)}</b><span class="p-org"> · ${esc(j.org)}</span></span><span class="p-date">${span(j.start, j.end)}</span></div>`).join('')}` : ''}
        </div>
        <aside>
          <h2>Education</h2>
          ${C.education.map((e) => `<div class="p-item"><b>${esc(e.degree)}</b><span>${esc(e.school)}, ${yr(e.start)}–${yr(e.end)}</span><span class="p-muted">${esc(e.short || '')}</span></div>`).join('')}
          <h2>Film &amp; TV</h2><p>${S.credits.map((c) => esc(c.title)).join(', ')}</p>
          <h2>Software</h2><p>${C.software.map((x) => esc(x.name)).join(', ')}</p>
          <h2>Certificates</h2>
          ${C.certificates.map((x) => `<div class="p-item"><span class="p-ink">${esc(x.name)}</span><span class="p-muted">${esc(x.from)}, ${esc(x.year)}</span></div>`).join('')}
          <h2>Languages</h2><p>${C.languages.map((l) => `${esc(l.name)} <span class="p-muted">(${esc(l.level.toLowerCase())})</span>`).join(', ')}</p>
          <h2>Interests</h2><p>${C.interests.map(esc).join(', ')}</p>
        </aside>
      </div>
      <footer class="p-foot"><span>${esc(C.printNote || '')}</span><span>Reel &amp; portfolio at rany.co</span></footer>`;
  }

  // Visitor statistics (GoatCounter: no cookies). Only counts on the real site, not previews.
  if (S.goatcounter && /(^|\.)rany\.co$/.test(location.hostname)) {
    const g = document.createElement('script');
    g.async = true; g.src = 'https://gc.zgo.at/count.js';
    g.dataset.goatcounter = `https://${S.goatcounter}.goatcounter.com/count`;
    document.head.appendChild(g);
  }
})();
