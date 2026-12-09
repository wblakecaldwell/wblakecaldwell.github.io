(function () {
  const D = window.SITE_DATA;

  // Build lookup of all inspectable items (curiosities, household, workingWithAi, and lab entries with hood)
  const all = {};
  [...D.curiosities, ...D.household, ...D.workingWithAi, ...D.lab].forEach(x => {
    if (x.id) all[x.id] = x;
  });

  // Unified Full Project Index catalog
  const catalog = [
    ...D.curiosities.map(c => ({
      id: c.id,
      title: c.title,
      desc: c.tagline,
      badge: c.badge,
      badgeClass: c.domain === 'weird-media' ? 'is-weird' : '',
      domain: c.domain || 'games-sims',
      isLab: false,
      isAiSection: false,
      ctaLabel: c.ctaLabel,
      ctaUrl: c.ctaUrl,
      repoUrl: c.repoUrl,
      hasHood: Boolean(c.hood)
    })),
    ...D.workingWithAi.map(a => ({
      id: a.id,
      title: a.title,
      desc: a.summary,
      badge: `WORKING WITH AI · ${a.tag}`,
      badgeClass: 'is-ai',
      domain: a.domain || 'ai-tooling',
      isLab: false,
      isAiSection: true,
      ctaLabel: null,
      ctaUrl: null,
      repoUrl: a.repoUrl,
      hasHood: Boolean(a.hood)
    })),
    ...D.household.map(h => ({
      id: h.id,
      title: h.title,
      desc: h.oneLiner,
      badge: h.tag,
      badgeClass: 'is-house',
      domain: h.domain || 'life-learning',
      isLab: false,
      isAiSection: false,
      ctaLabel: null,
      ctaUrl: null,
      repoUrl: h.repoUrl,
      hasHood: Boolean(h.hood)
    })),
    ...D.lab.map(l => ({
      id: l.id || null,
      title: l.title,
      desc: l.note,
      badge: `LAB · ${l.status}`,
      badgeClass: labStatusClass(l.status),
      domain: l.domain || 'games-sims',
      updated: l.updated || '',
      isLab: true,
      isAiSection: l.domain === 'ai-tooling',
      ctaLabel: l.tryLabel || (l.tryUrl ? 'Try It ↗' : null),
      ctaUrl: l.tryUrl || null,
      repoUrl: l.repoUrl || null,
      hasHood: Boolean(l.id && l.hood)
    }))
  ];

  // Header & section counters
  const totalCount = catalog.length + D.videos.length;
  const totalBadge = document.getElementById('totalBadge');
  if (totalBadge) totalBadge.textContent = `${totalCount} ITEMS · v2026`;

  const pinnedCuriosities = D.curiosities.filter(c => c.pinned !== false);
  const deskCountEl = document.getElementById('deskCount');
  if (deskCountEl) deskCountEl.textContent = `${pinnedCuriosities.length} PINNED`;

  const watchCountEl = document.getElementById('cnt-watch');
  if (watchCountEl) watchCountEl.textContent = `${D.videos.length} TOTAL`;

  // ---------- ZONE 1: FEATURED VIDEO ----------
  const featuredWrap = document.getElementById('featuredVideo');
  if (featuredWrap && D.videos.length) {
    const fv = D.videos[0];
    const hasRelatedInsp = Boolean(fv.relatedId && all[fv.relatedId] && all[fv.relatedId].hood);
    featuredWrap.innerHTML = `
      <article class="feat-vwin">
        <div class="vwin-top">
          <span>★ LATEST DROP · ${fv.tag}</span>
          <span>${fv.duration}</span>
        </div>
        <div class="feat-vgrid">
          <div class="vthumb" id="vthumb-${fv.id}" data-vid-id="${fv.id}">
            <img src="${fv.thumb}" alt="${fv.title}" />
            <div class="vplay">▶</div>
          </div>
          <div class="feat-vbody">
            <h2>${fv.title}</h2>
            <p>${fv.note}</p>
            <div class="feat-vfoot">
              <button class="rbtn" type="button" data-play-vid="${fv.id}">▶ Watch Here</button>
              ${hasRelatedInsp ? `<button class="rbtn inspect" type="button" data-hood="${fv.relatedId}">🔧 Inspect Project</button>` : ''}
              <a class="rbtn cream" href="#videos">All Videos ↓</a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  // ---------- ZONE 1: PINNED PLAYABLE & VISUAL DESK ----------
  const pageIdx = {};
  document.getElementById('dGrid').innerHTML = pinnedCuriosities.map(c => {
    const hasPages = Array.isArray(c.pages) && c.pages.length > 1;
    if (hasPages) pageIdx[c.id] = 0;
    const firstCap = c.pageCaptions ? c.pageCaptions[0] : '';
    const firstUrl = c.pageUrls ? c.pageUrls[0] : '';
    const imgTag = `<img id="dimg-${c.id}" src="${c.media}" alt="${c.mediaAlt}" loading="lazy" />`;
    return `
      <article class="dcard">
        <div class="dcard-bar"><span>${c.kind.toUpperCase()}</span><span>${c.badge}</span></div>
        <div class="dcard-media">
          ${firstUrl ? `<a id="dlink-${c.id}" href="${firstUrl}" target="_blank" rel="noopener" title="Open ${firstCap || c.title}">${imgTag}</a>` : imgTag}
          ${firstCap ? `<span class="media-caption" id="dcap-${c.id}">${firstCap}</span>` : ''}
        </div>
        <div class="dcard-body">
          <h3>${c.title}</h3>
          <p>${c.tagline} ${c.blurb}</p>
          <div class="dcard-foot">
            ${hasPages && c.hasPrev ? `<button class="rbtn" type="button" data-flip-id="${c.id}" data-flip-dir="-1" aria-label="Previous">◀</button>` : ''}
            ${hasPages ? `<button class="rbtn" type="button" data-flip-id="${c.id}" data-flip-dir="1">${c.flipLabel || '📖 Flip'}</button>` : ''}
            ${c.ctaUrl ? `<a class="rbtn sky" href="${c.ctaUrl}" target="_blank" rel="noopener">${c.ctaLabel}</a>` : ''}
            <button class="rbtn inspect" type="button" data-hood="${c.id}">🔧 Inspect</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // ---------- ZONE 2: THE LAB ----------
  function labStatusClass(status) {
    const key = String(status || '').toLowerCase().replace(/\s+/g, '-');
    if (key === 'active') return 'is-active';
    if (key === 'brewing') return 'is-brewing';
    if (key === 'prototype') return 'is-prototype';
    if (key === 'on-ice') return 'is-on-ice';
    return 'is-brewing';
  }

  function renderLabCard(l) {
    const linkTarget = l.tryUrl || l.repoUrl || '';
    const mediaHtml = l.thumb
      ? `<div class="lab-media">${linkTarget ? `<a href="${linkTarget}" target="_blank" rel="noopener"><img src="${l.thumb}" alt="${l.thumbAlt || l.title}" loading="lazy" /></a>` : `<img src="${l.thumb}" alt="${l.thumbAlt || l.title}" loading="lazy" />`}</div>`
      : '';
    const logHtml = Array.isArray(l.log) && l.log.length
      ? `<ul class="lab-log">${l.log.map(entry => `<li><span class="lab-log-date">${entry.date}</span><span>${entry.text}</span></li>`).join('')}</ul>`
      : '';
    const hasHood = Boolean(l.id && l.hood);
    const hasFoot = Boolean(l.tryUrl || l.repoUrl || hasHood);
    const footHtml = hasFoot
      ? `<div class="lab-foot">
          ${l.tryUrl ? `<a class="rbtn sky small" href="${l.tryUrl}" target="_blank" rel="noopener">${l.tryLabel || 'Try It ↗'}</a>` : ''}
          ${hasHood ? `<button class="rbtn inspect small" type="button" data-hood="${l.id}">🔧 Inspect</button>` : ''}
          ${l.repoUrl ? `<a class="rbtn small" href="${l.repoUrl}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}
        </div>`
      : '';
    const barLeft = l.kind ? `${l.status} · ${l.kind.toUpperCase()}` : l.status;
    return `
      <article class="lab-card">
        <div class="lab-card-bar ${labStatusClass(l.status)}">
          <span>${barLeft}</span>
          ${l.updated ? `<span class="lab-card-date">${l.updated}</span>` : ''}
        </div>
        ${mediaHtml}
        <div class="lab-body">
          <h4>${l.title}</h4>
          <p>${l.note}</p>
          ${logHtml}
          ${footHtml}
        </div>
      </article>
    `;
  }

  const labUpdatedEl = document.getElementById('labUpdated');
  if (labUpdatedEl) {
    labUpdatedEl.textContent = D.labUpdated ? `Updated ${D.labUpdated}` : '';
  }

  const activeLabs = D.lab.filter(l => l.status === 'ACTIVE');
  const brewingLabs = D.lab.filter(l => l.status === 'BREWING' || l.status === 'ON ICE');
  const protoLabs = D.lab.filter(l => l.status === 'PROTOTYPE');

  const cntLabActive = document.getElementById('cnt-lab-active');
  if (cntLabActive) cntLabActive.textContent = activeLabs.length + brewingLabs.length;

  document.getElementById('labActiveGrid').innerHTML = activeLabs.map(renderLabCard).join('');

  const brewingHead = document.getElementById('labBrewingHead');
  const brewingGrid = document.getElementById('labBrewingGrid');
  if (brewingLabs.length) {
    brewingGrid.innerHTML = brewingLabs.map(renderLabCard).join('');
  } else {
    brewingHead.style.display = 'none';
    brewingGrid.style.display = 'none';
  }

  const protoWrap = document.getElementById('labProtoWrap');
  const protoToggle = document.getElementById('protoToggle');
  const protoGrid = document.getElementById('labProtoGrid');
  let protoOpen = false;

  function updateProtoToggleLabel() {
    const names = protoLabs.map(p => p.title).join(', ');
    protoToggle.textContent = `${protoOpen ? '▾ Hide' : '▸ Show'} ${protoLabs.length} Teaser Prototypes (${names})`;
    protoToggle.setAttribute('aria-expanded', protoOpen ? 'true' : 'false');
    protoGrid.hidden = !protoOpen;
  }

  if (protoLabs.length) {
    protoGrid.innerHTML = protoLabs.map(p => `
      <article class="proto-card">
        <div class="proto-meta">
          <span class="proto-pill">${p.status}</span>
          <span>${p.kind || 'TEASER WIP'}</span>
        </div>
        <h4>${p.title}</h4>
        <p>${p.note}</p>
      </article>
    `).join('');
    updateProtoToggleLabel();
    protoToggle.addEventListener('click', () => {
      protoOpen = !protoOpen;
      updateProtoToggleLabel();
    });
  } else {
    protoWrap.style.display = 'none';
  }

  // ---------- ZONE 3: SCREENING ROOM STRIP ----------
  const otherVideos = D.videos.slice(1);
  document.getElementById('vGrid').innerHTML = otherVideos.map(v => `
    <article class="vwin">
      <div class="vwin-top"><span>${v.tag}</span><span>${v.duration}</span></div>
      <div class="vthumb" id="vthumb-${v.id}" data-vid-id="${v.id}">
        <img src="${v.thumb}" alt="${v.title}" loading="lazy" />
        <div class="vplay">▶</div>
      </div>
      <div class="vbody">
        <h4>${v.title}</h4>
        <p>${v.note}</p>
      </div>
    </article>
  `).join('');

  // ---------- ZONE 4: FULL PROJECT INDEX ----------
  const FILTERS = [
    { id: 'all', label: 'All', match: () => true },
    { id: 'ai-tooling', label: 'Working With AI', match: x => x.isAiSection || x.domain === 'ai-tooling' },
    { id: 'games-sims', label: 'Games & Sims', match: x => x.domain === 'games-sims' },
    { id: 'life-learning', label: 'Around the House & Learning', match: x => x.domain === 'life-learning' },
    { id: 'weird-media', label: 'Weird AI & Media', match: x => x.domain === 'weird-media' },
    { id: 'lab', label: 'Lab WIPs Only', match: x => x.isLab }
  ];

  let activeFilter = 'all';
  const idxFiltersEl = document.getElementById('idxFilters');
  const idxListEl = document.getElementById('idxList');
  const cntIndexEl = document.getElementById('cnt-index');

  function renderIndex() {
    const current = FILTERS.find(f => f.id === activeFilter) || FILTERS[0];
    const items = catalog.filter(current.match);
    if (cntIndexEl) cntIndexEl.textContent = items.length;

    idxFiltersEl.innerHTML = FILTERS.map(f => {
      const count = catalog.filter(f.match).length;
      const isAct = f.id === activeFilter;
      return `<button class="rbtn small idx-filter ${isAct ? 'active' : ''}" type="button" role="tab" aria-selected="${isAct}" data-idx-filter="${f.id}">${f.label} (${count})</button>`;
    }).join('');

    idxListEl.innerHTML = items.map(item => `
      <div class="idx-row">
        <div class="idx-main">
          <div class="idx-head">
            <span class="idx-badge ${item.badgeClass}">${item.badge}</span>
            <span class="idx-title">${item.title}</span>
            ${item.updated ? `<span class="idx-date">${item.updated}</span>` : ''}
          </div>
          <p class="idx-desc">${item.desc}</p>
        </div>
        <div class="idx-actions">
          ${item.hasHood ? `<button class="rbtn inspect small" type="button" data-hood="${item.id}">🔧 Inspect</button>` : ''}
          ${item.ctaUrl ? `<a class="rbtn sky small" href="${item.ctaUrl}" target="_blank" rel="noopener">${item.ctaLabel || 'Open ↗'}</a>` : ''}
          ${item.repoUrl ? `<a class="rbtn small" href="${item.repoUrl}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}
        </div>
      </div>
    `).join('');
  }

  renderIndex();

  // Backwards-compatible URL hash navigation (#working-with-ai, #curiosities, #watch, #lab)
  function applyInitialHash() {
    const hash = location.hash.replace('#', '');
    if (!hash) return;
    if (hash === 'working-with-ai') {
      activeFilter = 'ai-tooling';
      renderIndex();
      const target = document.getElementById('index');
      if (target) target.scrollIntoView();
    } else if (hash === 'curiosities') {
      const target = document.getElementById('desk');
      if (target) target.scrollIntoView();
    } else if (hash === 'watch') {
      const target = document.getElementById('videos');
      if (target) target.scrollIntoView();
    }
  }
  applyInitialHash();

  // ---------- YOUTUBE EMBED HELPER ----------
  function mountVideo(vidId) {
    const vt = document.getElementById('vthumb-' + vidId);
    if (!vt || vt.dataset.loaded) return;
    const v = D.videos.find(x => x.id === vidId);
    if (!v) return;
    vt.dataset.loaded = '1';
    if (v.youtubeId) {
      vt.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1" title="${v.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    } else {
      vt.insertAdjacentHTML('beforeend', `<div class="vsoon"><strong>VIDEO COMING SOON</strong><span>Drop a YouTube ID in data.js to wire this screen up.</span></div>`);
    }
  }

  // ---------- INSPECTOR MODAL ----------
  const iBg = document.getElementById('iBg');
  function openInsp(id) {
    const it = all[id];
    if (!it || !it.hood) return;
    document.getElementById('iTitle').textContent = it.title;
    document.getElementById('iSummary').textContent = it.hood.summary;
    document.getElementById('iStack').innerHTML = it.hood.stack.map(s => `<span class="itag">${s}</span>`).join('');
    document.getElementById('iPipe').innerHTML = it.hood.pipeline.map((p, i) =>
      `<div class="istep"><strong>0${i + 1} // ${p.step}</strong>${p.detail}</div>`
    ).join('');
    document.getElementById('iQuirk').innerHTML = `<strong>Note:</strong> ${it.hood.quirk}`;
    const repoWrap = document.getElementById('iRepoWrap');
    if (it.repoUrl) {
      document.getElementById('iRepo').href = it.repoUrl;
      repoWrap.style.display = 'block';
    } else {
      repoWrap.style.display = 'none';
    }
    iBg.classList.add('open');
    iBg.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeInsp() {
    iBg.classList.remove('open');
    iBg.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // ---------- CLICK DELEGATION ----------
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-flip-id]');
    if (f) {
      const id = f.dataset.flipId;
      const dir = Number(f.dataset.flipDir || 1);
      const it = all[id];
      const len = it.pages.length;
      pageIdx[id] = (pageIdx[id] + dir + len) % len;
      const idx = pageIdx[id];
      const img = document.getElementById('dimg-' + id);
      img.src = it.pages[idx];
      img.classList.toggle('portrait-fit', id === 'meme-yearbook' && idx > 0);
      const cap = document.getElementById('dcap-' + id);
      if (cap && it.pageCaptions) cap.textContent = it.pageCaptions[idx];
      const link = document.getElementById('dlink-' + id);
      if (link && it.pageUrls) {
        link.href = it.pageUrls[idx];
        link.title = 'Open ' + (it.pageCaptions ? it.pageCaptions[idx] : it.title);
      }
      return;
    }

    const h = e.target.closest('[data-hood]');
    if (h) {
      openInsp(h.dataset.hood);
      return;
    }

    const playBtn = e.target.closest('[data-play-vid]');
    if (playBtn) {
      mountVideo(playBtn.dataset.playVid);
      return;
    }

    const vt = e.target.closest('[data-vid-id]');
    if (vt) {
      mountVideo(vt.dataset.vidId);
      return;
    }

    const idxBtn = e.target.closest('[data-idx-filter]');
    if (idxBtn) {
      activeFilter = idxBtn.dataset.idxFilter;
      renderIndex();
    }
  });

  document.getElementById('rockBtn').addEventListener('click', () => {
    const keys = Object.keys(all).filter(k => all[k] && all[k].hood);
    openInsp(keys[Math.floor(Math.random() * keys.length)]);
  });

  document.getElementById('iClose').addEventListener('click', closeInsp);
  iBg.addEventListener('click', e => { if (e.target === iBg) closeInsp(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeInsp(); });
})();
