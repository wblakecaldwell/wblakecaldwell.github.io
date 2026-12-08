(function () {
  const D = window.SITE_DATA;
  const all = {};
  [...D.curiosities, ...D.household, ...D.workingWithAi].forEach(x => { all[x.id] = x; });

  // Tab counts
  document.getElementById('cnt-curiosities').textContent = D.curiosities.length + D.household.length;
  document.getElementById('cnt-watch').textContent = D.videos.length;
  document.getElementById('cnt-lab').textContent = D.lab.length;
  document.getElementById('cnt-ai').textContent = D.workingWithAi.length;

  // Curiosities
  const pageIdx = {};
  document.getElementById('dGrid').innerHTML = D.curiosities.map(c => {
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

  // Around the House
  document.getElementById('mRow').innerHTML = D.household.map(h => `
    <article class="mrow-card">
      <span class="mrow-tag">${h.tag}</span>
      <h4>${h.title}</h4>
      <p>${h.oneLiner}</p>
      <div><button class="rbtn inspect small" type="button" data-hood="${h.id}">🔧 Inspect</button></div>
    </article>
  `).join('');

  // Screening Room
  document.getElementById('vGrid').innerHTML = D.videos.map(v => `
    <article class="vwin">
      <div class="vwin-top"><span>${v.tag}</span><span>${v.duration}</span></div>
      <div class="vthumb" data-vid-id="${v.id}">
        <img src="${v.thumb}" alt="${v.title}" loading="lazy" />
        <div class="vplay">▶</div>
      </div>
      <div class="vbody">
        <h4>${v.title}</h4>
        <p>${v.note}</p>
      </div>
    </article>
  `).join('');

  // The Lab
  const labUpdatedEl = document.getElementById('labUpdated');
  if (labUpdatedEl) {
    labUpdatedEl.textContent = D.labUpdated ? `Updated ${D.labUpdated}` : '';
  }

  function labStatusClass(status) {
    const key = String(status || '').toLowerCase().replace(/\s+/g, '-');
    if (key === 'active') return 'is-active';
    if (key === 'brewing') return 'is-brewing';
    if (key === 'prototype') return 'is-prototype';
    if (key === 'on-ice') return 'is-on-ice';
    return 'is-brewing';
  }

  document.getElementById('lRow').innerHTML = D.lab.map(l => {
    const linkTarget = l.tryUrl || l.repoUrl || '';
    const mediaHtml = l.thumb
      ? `<div class="lab-media">${linkTarget ? `<a href="${linkTarget}" target="_blank" rel="noopener"><img src="${l.thumb}" alt="${l.thumbAlt || l.title}" loading="lazy" /></a>` : `<img src="${l.thumb}" alt="${l.thumbAlt || l.title}" loading="lazy" />`}</div>`
      : '';
    const logHtml = Array.isArray(l.log) && l.log.length
      ? `<ul class="lab-log">${l.log.map(entry => `<li><span class="lab-log-date">${entry.date}</span><span>${entry.text}</span></li>`).join('')}</ul>`
      : '';
    const hasFoot = Boolean(l.tryUrl || l.repoUrl);
    const footHtml = hasFoot
      ? `<div class="lab-foot">
          ${l.tryUrl ? `<a class="rbtn sky small" href="${l.tryUrl}" target="_blank" rel="noopener">${l.tryLabel || 'Try It ↗'}</a>` : ''}
          ${l.repoUrl ? `<a class="rbtn small" href="${l.repoUrl}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}
        </div>`
      : '';
    return `
      <article class="lab-card">
        <div class="lab-card-bar ${labStatusClass(l.status)}">
          <span>${l.status}</span>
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
  }).join('');

  // Working With AI
  document.getElementById('wGrid').innerHTML = D.workingWithAi.map(a => `
    <article class="dcard">
      <div class="dcard-bar mint"><span>${a.tag}</span><span>FIELD NOTE</span></div>
      <div class="dcard-body">
        <h3>${a.title}</h3>
        <p>${a.summary}</p>
        <div class="dcard-foot">
          <button class="rbtn inspect" type="button" data-hood="${a.id}">🔧 Inspect</button>
          ${a.repoUrl ? `<a class="rbtn" href="${a.repoUrl}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}
        </div>
      </div>
    </article>
  `).join('');

  // Folder Tabs + URL Hash Support
  function activatePane(name, pushHash) {
    const target = document.getElementById('pane-' + name);
    if (!target) return;
    document.querySelectorAll('.ftab').forEach(tab => {
      const isMatch = tab.dataset.pane === name;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
    document.querySelectorAll('.pane').forEach(p => p.classList.remove('active'));
    target.classList.add('active');
    if (pushHash) history.replaceState(null, '', '#' + name);
  }

  document.querySelectorAll('.ftab').forEach(t => {
    t.addEventListener('click', () => activatePane(t.dataset.pane, true));
  });

  const initialHash = location.hash.replace('#', '');
  if (initialHash) activatePane(initialHash, false);

  // Inspector Modal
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

  // Click delegation for flip, inspect, and video embeds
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

    const vt = e.target.closest('[data-vid-id]');
    if (vt && !vt.dataset.loaded) {
      const v = D.videos.find(x => x.id === vt.dataset.vidId);
      if (!v) return;
      vt.dataset.loaded = '1';
      if (v.youtubeId) {
        vt.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1" title="${v.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      } else {
        vt.insertAdjacentHTML('beforeend', `<div class="vsoon"><strong>VIDEO COMING SOON</strong><span>Drop a YouTube ID in data.js to wire this screen up.</span></div>`);
      }
    }
  });

  document.getElementById('rockBtn').addEventListener('click', () => {
    const keys = Object.keys(all);
    openInsp(keys[Math.floor(Math.random() * keys.length)]);
  });

  document.getElementById('iClose').addEventListener('click', closeInsp);
  iBg.addEventListener('click', e => { if (e.target === iBg) closeInsp(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeInsp(); });
})();
