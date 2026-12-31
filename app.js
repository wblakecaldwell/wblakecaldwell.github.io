(function () {
  const D = window.SITE_DATA;

  // Build unified lookup of all projects across sections
  const all = {};
  [...D.curiosities, ...D.lab, ...D.workingWithAi, ...D.household].forEach(x => {
    if (x.id) all[x.id] = x;
  });

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Handcrafted SVG artwork for code-only tools & prototypes without screenshots
  function getCustomVisualSvg(id) {
    const scenes = {
      'pawl': `
        <svg viewBox="0 0 480 270" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs><radialGradient id="pg" cx="50%" cy="50%" r="60%"><stop offset="0%" stop-color="#10b981" stop-opacity="0.32"/><stop offset="100%" stop-color="#050914"/></radialGradient></defs>
          <rect width="480" height="270" fill="url(#pg)"/>
          <g stroke="#34d399" stroke-opacity="0.2" stroke-width="1"><line x1="0" y1="54" x2="480" y2="54"/><line x1="0" y1="108" x2="480" y2="108"/><line x1="0" y1="162" x2="480" y2="162"/><line x1="0" y1="216" x2="480" y2="216"/></g>
          <g transform="translate(240 132)">
            <circle r="76" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="14 8"/>
            <circle r="54" fill="rgba(16,185,129,0.12)" stroke="#6ee7b7" stroke-width="2.5"/>
            <path d="M0,-76 L16,-56 L4,-52 Z M76,0 L56,16 L52,4 Z M0,76 L-16,56 L-4,52 Z M-76,0 L-56,-16 L-52,-4 Z M54,-54 L52,-30 L39,-36 Z M54,54 L30,52 L36,39 Z M-54,54 L-52,30 L-39,36 Z M-54,-54 L-30,-52 L-36,-39 Z" fill="#34d399"/>
            <path d="M-95,-72 L-18,-56 L-34,-42 Z" fill="#fbbf24"/>
            <circle r="16" fill="#06101c" stroke="#34d399" stroke-width="2.5"/>
          </g>
          <text x="24" y="244" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">FORWARD-ONLY RATCHET // CONTRACT.MD + CHECK.PY</text>
        </svg>`,
      'git-safeguards': `
        <svg viewBox="0 0 480 270" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs><radialGradient id="gg" cx="50%" cy="45%" r="65%"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.28"/><stop offset="100%" stop-color="#060913"/></radialGradient></defs>
          <rect width="480" height="270" fill="url(#gg)"/>
          <path d="M240 34 L316 66 L308 150 C302 196 272 222 240 236 C208 222 178 196 172 150 L164 66 Z" fill="rgba(14,165,233,0.14)" stroke="#38bdf8" stroke-width="2.5"/>
          <path d="M214 132 L234 152 L272 108" fill="none" stroke="#34d399" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="28" y="34" width="118" height="22" rx="4" fill="rgba(244,114,182,0.15)" stroke="#f472b6"/>
          <text x="38" y="49" fill="#f9a8d4" font-family="JetBrains Mono, monospace" font-size="10">API_KEY BLOCKED</text>
          <rect x="334" y="182" width="122" height="22" rx="4" fill="rgba(52,211,153,0.15)" stroke="#34d399"/>
          <text x="344" y="197" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="10">70+ RULES ACTIVE</text>
          <text x="24" y="248" fill="#7dd3fc" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">GLOBAL PRE-PUSH &amp; SECRET GUARDRAILS</text>
        </svg>`,
      'curbwatch': `
        <svg viewBox="0 0 480 270" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#050b0e"/>
          <path d="M0 190 L480 150 L480 270 L0 270 Z" fill="#0d1b20"/>
          <rect x="172" y="106" width="54" height="82" rx="6" fill="#132a24" stroke="#34d399" stroke-width="2"/>
          <rect x="242" y="114" width="54" height="74" rx="6" fill="#132333" stroke="#38bdf8" stroke-width="2"/>
          <rect x="150" y="88" width="166" height="114" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="10 6"/>
          <circle cx="48" cy="36" r="6" fill="#ef4444"/>
          <text x="62" y="40" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">NEST CAM · ORB LOCKED · QWEN3-VL 30B</text>
          <text x="156" y="78" fill="#fde68a" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">CANS_AT_CURB: TRUE (0.94)</text>
          <text x="24" y="246" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">DAY VLM + NIGHT IR OCCLUSION · HONEST ABSTENTION</text>
        </svg>`,
      'chordsight': `
        <svg viewBox="0 0 480 270" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#0b0917"/>
          <g transform="translate(54 58)">
            ${[0,1,2,3,4,5,6,7,8,9].map(i => `<rect x="${i*37}" y="0" width="34" height="134" rx="4" fill="${(i===0||i===2||i===4||i===6)?'#38bdf8':'#e2e8f0'}" fill-opacity="${(i===0||i===2||i===4||i===6)?'0.92':'0.14'}" stroke="#475569"/>`).join('')}
            ${[0,1,3,4,5,7,8].map(i => `<rect x="${i*37+23}" y="0" width="22" height="82" rx="3" fill="${i===4?'#f472b6':'#0f172a'}" stroke="#334155"/>`).join('')}
          </g>
          <text x="54" y="42" fill="#f9a8d4" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">Cmaj9 · 1ST INVERSION · 12 KEYS</text>
          <text x="54" y="236" fill="#7dd3fc" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">ANKI SPACED-REPETITION PIANO VOICINGS</text>
        </svg>`,
      'reading-log': `
        <svg viewBox="0 0 480 270" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#100d0b"/>
          <g transform="translate(46 42)">
            <rect x="0" y="10" width="52" height="156" rx="4" fill="#fbbf24" fill-opacity="0.22" stroke="#fbbf24" stroke-width="2"/>
            <rect x="64" y="0" width="58" height="166" rx="4" fill="#34d399" fill-opacity="0.2" stroke="#34d399" stroke-width="2"/>
            <rect x="134" y="18" width="48" height="148" rx="4" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-width="2"/>
            <rect x="194" y="6" width="56" height="160" rx="4" fill="#f472b6" fill-opacity="0.2" stroke="#f472b6" stroke-width="2"/>
            <rect x="272" y="18" width="116" height="148" rx="6" fill="rgba(255,255,255,0.04)" stroke="#94a3b8" stroke-dasharray="6 4"/>
            <text x="288" y="68" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">1:1 CUT SHEET</text>
            <text x="288" y="92" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">ISBN + COVERS</text>
            <line x1="288" y1="138" x2="366" y2="138" stroke="#fbbf24" stroke-width="2"/>
            <text x="288" y="152" fill="#fde68a" font-family="JetBrains Mono, monospace" font-size="9">5 cm CALIBRATION</text>
          </g>
          <text x="46" y="242" fill="#fde68a" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">HANDWRITTEN JOURNAL → PRINTABLE COVER CUTOUTS</text>
        </svg>`,
      'lab-council-teaser': `
        <svg viewBox="0 0 480 270" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs><radialGradient id="cg" cx="50%" cy="40%" r="65%"><stop offset="0%" stop-color="#f472b6" stop-opacity="0.28"/><stop offset="100%" stop-color="#070a14"/></radialGradient></defs>
          <rect width="480" height="270" fill="url(#cg)"/>
          <line x1="40" y1="146" x2="440" y2="146" stroke="#475569" stroke-width="2"/>
          <text x="64" y="128" fill="#fde68a" font-family="JetBrains Mono, monospace" font-size="18">(o,o)  (-,-)  (O,O)  (-,-)  (o,o)</text>
          <rect x="130" y="34" width="220" height="36" rx="6" fill="rgba(244,114,182,0.16)" stroke="#f472b6" stroke-width="2" transform="rotate(-3 240 52)"/>
          <text x="150" y="57" fill="#f9a8d4" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" transform="rotate(-3 240 52)">KILLED BY CRITIC · NEAR-MISS</text>
          <text x="40" y="198" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">THE PRICE LOOM · 10 KILLED · CANARY CAUGHT</text>
          <text x="40" y="236" fill="#7dd3fc" font-family="JetBrains Mono, monospace" font-size="11">WEEKLY SITE-LAB COUNCIL ROTATION</text>
        </svg>`,
      'local-notes': `
        <svg viewBox="0 0 480 270" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#071018"/>
          <g stroke="#38bdf8" stroke-opacity="0.45" stroke-width="2" fill="rgba(14,165,233,0.1)">
            <rect x="44" y="88" width="96" height="58" rx="10"/><rect x="192" y="88" width="96" height="58" rx="10"/><rect x="340" y="88" width="96" height="58" rx="10"/>
          </g>
          <path d="M140 117 L192 117 M288 117 L340 117" stroke="#34d399" stroke-width="2.5" stroke-dasharray="5 4"/>
          <text x="64" y="121" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">LOAD MLX</text>
          <text x="210" y="121" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">INFER CV</text>
          <text x="364" y="121" fill="#fde68a" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">UNLOAD</text>
          <text x="44" y="236" fill="#7dd3fc" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">APPLE SILICON MULTI-MODEL FIELD NOTES</text>
        </svg>`
    };
    if (scenes[id]) return scenes[id];
    return `
      <svg viewBox="0 0 480 270" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="dg" cx="35%" cy="35%" r="70%"><stop offset="0%" stop-color="#a78bfa" stop-opacity="0.3"/><stop offset="100%" stop-color="#070b14"/></radialGradient></defs>
        <rect width="480" height="270" fill="url(#dg)"/>
        <circle cx="360" cy="90" r="64" fill="none" stroke="#38bdf8" stroke-opacity="0.28" stroke-width="1.5" stroke-dasharray="6 6"/>
        <circle cx="360" cy="90" r="34" fill="rgba(52,211,153,0.14)" stroke="#34d399" stroke-width="1.5"/>
        <text x="32" y="236" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">PROTOTYPE EXPERIMENT // IN THE LAB</text>
      </svg>`;
  }

  function visualHtmlFor(item) {
    let src = item.media || item.thumb;
    if (!src && item.id === 'lab-place-sim' && all['place-sim']) src = all['place-sim'].media;
    if (!src && item.id === 'lab-honeylight' && all['honeylight']) src = all['honeylight'].media;
    if (src) return `<img src="${esc(src)}" alt="${esc(item.thumbAlt || item.mediaAlt || item.title)}" loading="lazy" />`;
    return getCustomVisualSvg(item.id);
  }

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = {
    dockKey: 'featured',
    liveIframe: false,
    simIdx: 0,
    feverPage: 0,
    ambientMode: prefersReduced ? 'off' : 'fireflies',
    vecStarId: 'personal-memory',
    protoOpen: false,
    qaBeatIdx: 0,
    qaSide: 'before'
  };

  let memGraph = null;

  // ---------- HERO WONDER CABINET ----------
  function getDockItems() {
    const em = D.curiosities[0];
    const simIdx = state.simIdx % em.pages.length;
    const fv = D.videos[0];
    return [
      {
        key: 'featured',
        label: fv.shortLabel || 'Latest Video',
        tag: 'VIDEO · NEW',
        aura: 'rgba(52, 211, 153, 0.38)',
        title: fv.title,
        desc: fv.note,
        thumb: fv.thumb,
        youtubeId: fv.youtubeId,
        inspectId: fv.relatedId || 'kid-icarus-trainer',
        ctaLabel: fv.ctaLabel || 'Watch on YouTube ↗',
        ctaUrl: 'https://www.youtube.com/watch?v=' + fv.youtubeId,
        extraUrl: fv.extraUrl || null,
        extraLabel: fv.extraLabel || null
      },
      {
        key: 'emergence',
        label: 'Emergence Lab',
        tag: 'LIVE SIM · 38',
        aura: 'rgba(56, 189, 248, 0.42)',
        title: `Emergence Lab — ${em.pageCaptions[simIdx]}`,
        desc: em.blurb,
        thumb: em.pages[simIdx],
        liveSimUrl: em.pageUrls[simIdx],
        inspectId: 'emergence-lab',
        isEmergence: true,
        ctaLabel: 'Open Fullscreen Sim ↗',
        ctaUrl: em.pageUrls[simIdx]
      },
      {
        key: 'lake-bled',
        label: 'Lake Bled 3D',
        tag: '3D RECON',
        aura: 'rgba(125, 211, 252, 0.38)',
        title: all['footage-to-3d'].title,
        desc: all['footage-to-3d'].note,
        thumb: all['footage-to-3d'].thumb,
        inspectId: 'footage-to-3d',
        ctaLabel: all['footage-to-3d'].tryLabel || 'Explore ↗',
        ctaUrl: all['footage-to-3d'].tryUrl
      },
      {
        key: 'honeylight',
        label: 'Honeylight',
        tag: '3D GAME',
        aura: 'rgba(251, 191, 36, 0.42)',
        title: all['honeylight'].title,
        desc: all['honeylight'].tagline + ' ' + all['honeylight'].blurb,
        thumb: all['honeylight'].media,
        inspectId: 'honeylight',
        ctaLabel: all['honeylight'].ctaLabel || 'Play ↗',
        ctaUrl: all['honeylight'].ctaUrl
      },
      {
        key: 'fever-dreams',
        label: 'Fever Dream Book',
        tag: 'STORYBOOK',
        aura: 'rgba(244, 114, 182, 0.4)',
        title: all['fever-dreams'].title,
        desc: all['fever-dreams'].tagline + ' ' + all['fever-dreams'].blurb,
        thumb: all['fever-dreams'].pages[state.feverPage % all['fever-dreams'].pages.length],
        inspectId: 'fever-dreams',
        isFever: true,
        ctaLabel: all['fever-dreams'].ctaLabel || 'Read Books ↗',
        ctaUrl: all['fever-dreams'].ctaUrl
      },
      {
        key: 'owls',
        label: 'Project Council',
        tag: 'AI OWLS',
        aura: 'rgba(167, 139, 250, 0.4)',
        title: all['project-council'].title,
        desc: all['project-council'].note,
        thumb: all['project-council'].thumb,
        inspectId: 'project-council',
        ctaLabel: 'GitHub Repo ↗',
        ctaUrl: all['project-council'].repoUrl
      }
    ];
  }

  function renderHero() {
    const items = getDockItems();
    const loaded = items.find(x => x.key === state.dockKey) || items[0];
    const em = D.curiosities[0];
    const simIdx = state.simIdx % em.pages.length;

    const cab = document.getElementById('heroCabinet');
    if (cab) {
      cab.style.borderColor = loaded.aura;
      cab.style.boxShadow = `0 32px 90px rgba(0,0,0,0.78), 0 0 54px ${loaded.aura.replace(/0\.\d+\)$/, '0.16)')}`;
    }

    document.getElementById('heroMonitor').innerHTML = state.liveIframe && loaded.liveSimUrl
      ? `<iframe src="${esc(loaded.liveSimUrl)}" title="${esc(loaded.title)}"></iframe>`
      : `<img src="${esc(loaded.thumb)}" alt="${esc(loaded.title)}" />
         ${loaded.youtubeId ? `<button class="play-fab" type="button" data-hero-yt="${esc(loaded.youtubeId)}" aria-label="Play video">▶</button>` : ''}
         ${loaded.liveSimUrl ? `<button class="play-pill" type="button" data-boot-sim="1">▶ BOOT LIVE SIM HERE</button>` : ''}`;

    document.getElementById('heroInfo').innerHTML = `
      <span class="chip emerald">● ON STAGE · ${esc(loaded.tag)}</span>
      <h1>${esc(loaded.title)}</h1>
      <p>${esc(loaded.desc)}</p>
      <div class="stage-actions">
        ${loaded.isEmergence ? `<button class="btn sm" type="button" data-sim-step="-1">◀ Prev Sim</button><button class="btn sm" type="button" data-sim-step="1">Next (${simIdx + 1}/${em.pages.length}) ▶</button>` : ''}
        ${loaded.isFever ? `<button class="btn sm amber" type="button" data-fever-flip="1">📖 Flip Page</button>` : ''}
        <a class="btn glow" href="${esc(loaded.ctaUrl)}" target="_blank" rel="noopener">${esc(loaded.ctaLabel)}</a>
        ${loaded.extraUrl ? `<a class="btn amber" href="${esc(loaded.extraUrl)}" target="_blank" rel="noopener">${esc(loaded.extraLabel || 'Walkthrough ↗')}</a>` : ''}
        <button class="btn" type="button" data-story="${esc(loaded.inspectId)}">✨ Full Story</button>
      </div>
    `;

    document.getElementById('heroDock').innerHTML = items.map(it => `
      <button class="sleeve ${it.key === loaded.key ? 'active' : ''}" type="button" role="tab" aria-selected="${it.key === loaded.key}" data-dock="${it.key}">
        <span class="sleeve-tag">${it.key === loaded.key ? 'LIVE' : esc(it.tag.split('·')[0].trim())}</span>
        <div class="sleeve-img"><img src="${esc(it.thumb)}" alt="${esc(it.label)}" loading="lazy" /></div>
        <div class="sleeve-cap">${esc(it.label)}</div>
      </button>
    `).join('');
  }

  // ---------- EXHIBIT CARD BUILDER ----------
  function renderExhibitCard(item, opts = {}) {
    const statusLabel = item.status || item.badge || item.tag || 'EXHIBIT';
    const chipCls = item.status === 'ACTIVE'
      ? 'emerald'
      : (item.status === 'ON ICE' ? '' : (item.status === 'PROTOTYPE' ? 'pink' : 'cyan'));
    const hasStory = Boolean(item.id && (item.hood || item.note || item.blurb || item.summary));
    return `
      <article class="exhibit">
        <div class="exhibit-visual" ${hasStory ? `data-story="${esc(item.id)}"` : ''}>
          <span class="chip ${chipCls} exhibit-visual-badge">${esc(statusLabel)}${item.updated ? ' · ' + esc(item.updated) : ''}</span>
          ${visualHtmlFor(item)}
        </div>
        <div class="exhibit-body">
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.note || item.blurb || item.summary || item.oneLiner)}</p>
          ${opts.showLogs && Array.isArray(item.log) && item.log.length ? `
            <div class="exhibit-log">
              ${item.log.slice(0, 3).map(e => `<div><span class="exhibit-log-date">${esc(e.date)}</span>${esc(e.text)}</div>`).join('')}
            </div>
          ` : ''}
          <div class="exhibit-foot">
            ${hasStory ? `<button class="btn sm glow" type="button" data-story="${esc(item.id)}">✨ Open Story</button>` : ''}
            ${(item.tryUrl || item.ctaUrl) ? `<a class="btn sm" href="${esc(item.tryUrl || item.ctaUrl)}" target="_blank" rel="noopener">${esc(item.tryLabel || item.ctaLabel || 'Try ↗')}</a>` : ''}
            ${Array.isArray(item.extraLinks) ? item.extraLinks.map(lk => `<a class="btn sm amber" href="${esc(lk.url)}" target="_blank" rel="noopener">${esc(lk.label)}</a>`).join('') : ''}
            ${item.repoUrl ? `<a class="btn sm" href="${esc(item.repoUrl)}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}
          </div>
        </div>
      </article>
    `;
  }

  // ---------- ZONE 1: ACTIVE IN THE LAB ----------
  const labUpdatedEl = document.getElementById('labUpdated');
  if (labUpdatedEl && D.labUpdated) labUpdatedEl.textContent = `Updated ${D.labUpdated}`;

  const ki = all['kid-icarus-trainer'];
  if (ki && ki.hood && ki.hood.progression) {
    document.getElementById('progressionBand').innerHTML = `
      <article class="exhibit prog-band">
        <div class="prog-band-head">
          <div>
            <span class="chip emerald" style="margin-bottom:6px;">★ 0% REAL-STAGES BLIND-CLIMB ARC</span>
            <h3 style="font-size:1.35rem;">Kid Icarus Solver: From First Blind Clear to World 2-1 &amp; Multimodal QA</h3>
          </div>
          <div class="prog-band-actions">
            <a class="btn sm amber" href="https://blakecaldwell.net/kid-icarus-trainer/ep05-qa/" target="_blank" rel="noopener">🎧 Ep. 5 Before/After QA ↗</a>
            <button class="btn sm" type="button" data-story="kid-icarus-trainer">✨ Open Full Story</button>
          </div>
        </div>
        <div class="prog-arc">
          ${ki.hood.progression.steps.map(st => `
            <a class="prog-node ${st.active ? 'cur' : ''}" href="${esc(st.url)}" target="_blank" rel="noopener">
              <div class="prog-node-top"><span>${esc(st.ep)}</span><span>${esc(st.obs)}</span></div>
              <div class="prog-node-title">${esc(st.title)}</div>
              <div class="prog-node-metric">${esc(st.metric)}</div>
              <div class="prog-bar"><span style="width:${st.reach}%"></span></div>
            </a>
          `).join('')}
        </div>
      </article>
    `;
  }

  const primaryLabIds = ['footage-to-3d', 'kid-icarus-trainer', 'project-council', 'personal-memory', 'anki-german-roots-first', 'lab-place-sim'];
  const primaryLabItems = primaryLabIds.map(id => all[id]).filter(Boolean);
  document.getElementById('labGrid').innerHTML = primaryLabItems.map(it => renderExhibitCard(it, { showLogs: true })).join('');

  const extraProtoItems = D.lab.filter(l => !primaryLabIds.includes(l.id) && l.id !== 'lab-council-teaser');
  const protoToggle = document.getElementById('protoToggle');
  const protoGrid = document.getElementById('protoGrid');
  function updateProtoDrawer() {
    if (!extraProtoItems.length) {
      document.getElementById('protoDrawer').style.display = 'none';
      return;
    }
    const names = extraProtoItems.map(p => p.title.split(':')[0]).join(', ');
    protoToggle.textContent = `${state.protoOpen ? '▾ Hide' : '▸ Show'} ${extraProtoItems.length} More Lab Prototypes (${names})`;
    protoToggle.setAttribute('aria-expanded', state.protoOpen ? 'true' : 'false');
    protoGrid.hidden = !state.protoOpen;
  }
  if (extraProtoItems.length) {
    protoGrid.innerHTML = extraProtoItems.map(it => renderExhibitCard(it)).join('');
    updateProtoDrawer();
    protoToggle.addEventListener('click', () => {
      state.protoOpen = !state.protoOpen;
      updateProtoDrawer();
    });
  } else {
    updateProtoDrawer();
  }

  // ---------- ZONE 2: INLINE VECTOR CONSTELLATION ----------
  function renderVectorBand() {
    const band = document.getElementById('vecBand');
    if (!band) return;
    if (!memGraph || !memGraph.nodes || !memGraph.nodes.length) {
      band.innerHTML = `<div style="padding:20px;color:#94a3b8;font-family:'JetBrains Mono',monospace;font-size:12px;">Loading public vector neighborhood…</div>`;
      return;
    }
    const nodes = memGraph.nodes;
    const byId = {};
    nodes.forEach(n => { byId[n.id] = n; });
    const sel = byId[state.vecStarId] || byId['personal-memory'] || nodes[0];
    const siteItem = all[sel.siteId] || all[sel.id] || { id: sel.id, title: sel.title, repoUrl: sel.repoUrl };
    const nbrSet = new Set((sel.neighbors || []).map(x => x.id));
    const DOM_COL = { 'games-sims': '#38bdf8', 'ai-tooling': '#34d399', 'life-learning': '#fbbf24', 'weird-media': '#f472b6' };
    const W = 520, H = 310, PX = 58, PY = 36;
    const px = n => PX + n.x * (W - PX * 2);
    const py = n => PY + n.y * (H - PY * 2);
    const placed = [];

    band.innerHTML = `
      <div class="vec-sky">
        <div class="vec-sky-head">
          <span>🧭 CLICK ANY STAR TO TRACE NEIGHBORS</span>
          <span>${nodes.length} REPOS · ${esc(memGraph.model || 'nomic-embed-text').toUpperCase()}</span>
        </div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:300px;display:block;" role="img" aria-label="Interactive 2D map of public project embeddings">
          ${nodes.map(n => (n.neighbors || []).slice(0, 2).map(nb => {
            const t = byId[nb.id];
            if (!t || n.id > t.id) return '';
            return `<line x1="${px(n).toFixed(1)}" y1="${py(n).toFixed(1)}" x2="${px(t).toFixed(1)}" y2="${py(t).toFixed(1)}" stroke="rgba(148,163,184,0.13)" stroke-width="1"/>`;
          }).join('')).join('')}
          ${(sel.neighbors || []).map(nb => {
            const t = byId[nb.id];
            return t ? `<line x1="${px(sel).toFixed(1)}" y1="${py(sel).toFixed(1)}" x2="${px(t).toFixed(1)}" y2="${py(t).toFixed(1)}" stroke="#34d399" stroke-opacity="0.75" stroke-width="2" stroke-dasharray="4 3"/>` : '';
          }).join('')}
          ${nodes.map(n => {
            const isSel = n.id === sel.id;
            const isNbr = nbrSet.has(n.id);
            const x = px(n), y = py(n);
            const col = DOM_COL[n.domain] || '#38bdf8';
            const anchor = n.x > 0.6 ? 'end' : 'start';
            const lx = x + (anchor === 'end' ? -12 : 12);
            let ly = y + 3.5;
            for (let k = 0; k < 5; k++) {
              if (!placed.some(p => Math.abs(p.y - ly) < 14 && Math.abs(p.x - lx) < 112)) break;
              ly += (k % 2 === 0 ? -14 : 14) * Math.ceil((k + 1) / 2);
            }
            ly = Math.max(14, Math.min(H - 8, ly));
            placed.push({ x: lx, y: ly });
            return `
              <g data-vec-star="${esc(n.id)}" role="button" tabindex="0" aria-label="Select ${esc(n.title)}" style="cursor:pointer;">
                ${isSel ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="${col}" fill-opacity="0.2"/>` : ''}
                <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isSel ? 7.5 : isNbr ? 5.5 : 4}" fill="${col}" stroke="#050912" stroke-width="1.8"/>
                <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" fill="${isSel ? '#ffffff' : isNbr ? '#e2e8f0' : '#64748b'}" font-family="JetBrains Mono, monospace" font-size="${isSel ? 11 : 9.5}" font-weight="${isSel ? 700 : 500}" style="paint-order:stroke;stroke:#050912;stroke-width:3.5px;">${esc(n.title)}</text>
              </g>
            `;
          }).join('')}
        </svg>
        <div class="vec-legend">
          <span><b style="color:#38bdf8;">●</b> Games &amp; Sims</span>
          <span><b style="color:#34d399;">●</b> AI Tooling</span>
          <span><b style="color:#fbbf24;">●</b> House &amp; Learning</span>
          <span><b style="color:#f472b6;">●</b> Weird Media</span>
        </div>
      </div>

      <div class="vec-detail">
        <div class="vec-detail-media" data-story="${esc(siteItem.id)}">
          ${visualHtmlFor(siteItem)}
        </div>
        <div class="vec-detail-body">
          <div style="font-size:1.18rem;font-weight:800;">${esc(siteItem.title)}</div>
          <div style="font-size:13.5px;color:#cbd5e1;">${esc(sel.summary)}</div>
          <div class="story-nbrs">
            ${(sel.neighbors || []).map(nb => {
              const t = byId[nb.id];
              return t ? `<button class="story-nbr-chip" type="button" data-vec-star="${esc(t.id)}">→ ${esc(t.title)} (${nb.score.toFixed(2)})</button>` : '';
            }).join('')}
          </div>
          <div style="margin-top:auto;padding-top:6px;display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn sm glow" type="button" data-story="${esc(siteItem.id)}">✨ Open Story</button>
            <a class="btn sm" href="${esc(sel.repoUrl)}" target="_blank" rel="noopener">GitHub ↗</a>
          </div>
        </div>
      </div>
    `;
  }

  renderVectorBand();
  fetch('./assets/public-memory-graph.json')
    .then(r => (r.ok ? r.json() : null))
    .then(g => {
      memGraph = g;
      renderVectorBand();
    })
    .catch(() => {});

  // ---------- ZONE 3: SCREENING ROOM ----------
  const cntWatch = document.getElementById('cntWatch');
  if (cntWatch) cntWatch.textContent = `${D.videos.length} VIDEOS`;

  document.getElementById('videoGrid').innerHTML = D.videos.slice(1).map(v => `
    <article class="exhibit">
      <div class="exhibit-visual" data-yt-play="${esc(v.youtubeId)}">
        <span class="chip pink exhibit-visual-badge">▶ ${esc(v.tag)}</span>
        <img src="${esc(v.thumb)}" alt="${esc(v.title)}" loading="lazy" />
        <button class="play-fab sm" type="button" data-yt-play="${esc(v.youtubeId)}" aria-label="Play ${esc(v.title)}">▶</button>
      </div>
      <div class="exhibit-body">
        <h3 style="font-size:1.02rem;">${esc(v.title)}</h3>
        <p style="font-size:12.5px;">${esc(v.note)}</p>
      </div>
    </article>
  `).join('');

  // ---------- ZONE 4: INTERACTIVE MULTIMODAL QA SPOTLIGHT + TOOLS ----------
  function renderQaSpotlight() {
    const host = document.getElementById('qaSpotlightBand');
    const qa = D.qaSpotlight;
    if (!host || !qa || !Array.isArray(qa.beats) || !qa.beats.length) return;
    const beat = qa.beats[state.qaBeatIdx % qa.beats.length];
    const isBefore = state.qaSide === 'before';
    const mediaSrc = isBefore ? beat.beforeSrc : beat.afterSrc;
    const waveHeights = isBefore
      ? [28, 52, 74, 88, 62, 92, 78, 84, 46, 70, 95, 68, 54, 82, 60, 72, 48, 64]
      : [22, 46, 68, 52, 16, 12, 14, 58, 76, 84, 62, 48, 72, 64, 44, 56, 38, 28];

    host.innerHTML = `
      <article class="qa-console ${isBefore ? 'side-before' : 'side-after'}">
        <div class="qa-head">
          <div>
            <span class="chip ${isBefore ? 'pink' : 'emerald'}">● ${esc(qa.eyebrow)}</span>
            <h3>${esc(qa.title)}</h3>
            <p>${esc(qa.subtitle)}</p>
          </div>
          <a class="btn glow" href="${esc(qa.walkthroughUrl)}" target="_blank" rel="noopener">🎧 Full 6-Beat Walkthrough ↗</a>
        </div>

        <div class="qa-tiers">
          ${qa.tiers.map(t => `
            <div class="qa-tier ${esc(t.kind)}">
              <span class="qa-tier-kicker">${esc(t.kicker)}</span>
              <span class="qa-tier-label">${esc(t.label)}</span>
            </div>
          `).join('')}
        </div>

        <div class="qa-controls">
          <div class="qa-tabs" role="tablist" aria-label="Select Episode 5 QA catch">
            ${qa.beats.map((b, idx) => `
              <button class="qa-tab ${idx === state.qaBeatIdx ? 'active' : ''}" type="button" role="tab" aria-selected="${idx === state.qaBeatIdx}" data-qa-beat="${idx}">${esc(b.tab)}</button>
            `).join('')}
          </div>
          <div class="qa-ab" role="group" aria-label="Switch Before and After QA take">
            <button class="${isBefore ? 'on-before' : ''}" type="button" data-qa-side="before">● BEFORE · Dec 27 Draft</button>
            <button class="${!isBefore ? 'on-after' : ''}" type="button" data-qa-side="after">● AFTER · Dec 31 Humanified</button>
          </div>
        </div>

        <div class="qa-stage">
          <div class="qa-media-box">
            ${beat.kind === 'video' ? `
              <video key="${esc(beat.id)}-${esc(state.qaSide)}" controls preload="none" poster="${esc(beat.poster)}" src="${esc(mediaSrc)}"></video>
            ` : `
              <div class="qa-audio-stage">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span class="chip ${isBefore ? 'pink' : 'emerald'}">${isBefore ? 'RAW DRAFT · 0.000 CER' : 'HUMANIFIED · 260 MS BREATH'}</span>
                  <span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#94a3b8;">48 KHZ QWEN3-TTS CUE</span>
                </div>
                <div class="qa-wave-bars" aria-hidden="true">
                  ${waveHeights.map(h => `<span style="height:${h}%"></span>`).join('')}
                </div>
                <audio controls preload="none" src="${esc(mediaSrc)}"></audio>
              </div>
            `}
          </div>

          <div class="qa-notes-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="chip cyan">${esc(beat.badge)}</span>
              <span class="chip ${isBefore ? 'pink' : 'emerald'}">${isBefore ? 'BEFORE TAKE' : 'AFTER FIX'}</span>
            </div>
            <div style="font-size:15px;font-weight:700;line-height:1.3;">${esc(beat.headline)}</div>
            <div class="qa-script">${isBefore ? beat.beforeHtml : beat.afterHtml}</div>
            <div class="qa-detail">
              <strong>${isBefore ? 'What slipped past automated metrics:' : 'The humanified fix:'}</strong>
              ${esc(isBefore ? beat.missed : beat.fix)}
            </div>
          </div>
        </div>

        <div class="qa-foot">
          <span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#94a3b8;">RATCHETED INTO NARRATION_SPEC.MD · AUTO_VIDEO_SPEC.MD · CONTINUOUS_TRAIN.PY</span>
          <div class="qa-foot-links">
            <a class="btn sm amber" href="${esc(qa.walkthroughUrl)}" target="_blank" rel="noopener">Compare All 6 Beats ↗</a>
            <a class="btn sm" href="${esc(qa.videoUrl)}" target="_blank" rel="noopener">Watch Ep. 5 ↗</a>
            <a class="btn sm" href="${esc(qa.shortUrl)}" target="_blank" rel="noopener">Companion Short ↗</a>
          </div>
        </div>
      </article>
    `;
  }
  renderQaSpotlight();

  const toolAndOddityIds = [
    'lab-council-teaser',
    'pawl',
    'git-safeguards',
    'curbwatch',
    'reading-log',
    'chordsight',
    'meme-yearbook',
    'local-notes'
  ];
  const toolItems = toolAndOddityIds.map(id => all[id]).filter(Boolean);
  document.getElementById('toolsGrid').innerHTML = toolItems.map(it => renderExhibitCard(it)).join('');

  // ---------- RICH VISUAL STORY SHEET MODAL ----------
  const storyOverlay = document.getElementById('storyOverlay');
  function openStory(id) {
    const it = all[id];
    if (!it) return;
    document.getElementById('storyHero').innerHTML = `
      ${visualHtmlFor(it)}
      <button class="story-close" type="button" id="storyCloseBtn" aria-label="Close story">✕ ESC</button>
      <div class="story-hero-grad">
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="chip emerald">${esc(it.status || it.badge || it.tag || 'EXHIBIT')}</span>
          ${it.updated ? `<span class="chip">Updated ${esc(it.updated)}</span>` : ''}
        </div>
        <h2 id="storyTitle" style="font-size:1.75rem;font-weight:800;letter-spacing:-0.02em;line-height:1.15;">${esc(it.title)}</h2>
      </div>
    `;

    let nbrsHtml = '';
    if (memGraph && memGraph.nodes) {
      const gNode = memGraph.nodes.find(n => n.siteId === id || n.id === id);
      if (gNode && gNode.neighbors) {
        nbrsHtml = `
          <div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#6ee7b7;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">🧭 Nearest Projects in Ollama Vector Space</div>
            <div class="story-nbrs">
              ${gNode.neighbors.map(nb => {
                const t = memGraph.nodes.find(x => x.id === nb.id);
                return t ? `<button class="story-nbr-chip" type="button" data-story="${esc(t.siteId)}">→ ${esc(t.title)} <span style="opacity:0.75;">${nb.score.toFixed(2)}</span></button>` : '';
              }).join('')}
            </div>
          </div>
        `;
      }
    }

    const hood = it.hood || {};
    document.getElementById('storyBody').innerHTML = `
      <p style="font-size:15px;color:#e2e8f0;line-height:1.6;">${esc(hood.summary || it.note || it.blurb || it.summary || it.oneLiner)}</p>
      ${hood.stack ? `<div style="display:flex;gap:7px;flex-wrap:wrap;">${hood.stack.map(s => `<span class="chip cyan">${esc(s)}</span>`).join('')}</div>` : ''}
      ${hood.progression ? `
        <div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#fde68a;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">★ ${esc(hood.progression.heading)}</div>
          <div class="prog-arc">
            ${hood.progression.steps.map(st => `
              <a class="prog-node ${st.active ? 'cur' : ''}" href="${esc(st.url)}" target="_blank" rel="noopener">
                <div class="prog-node-top"><span>${esc(st.ep)}</span><span>${esc(st.obs)}</span></div>
                <div class="prog-node-title">${esc(st.title)}</div>
                <div class="prog-node-metric">${esc(st.metric)}</div>
                <div class="prog-bar"><span style="width:${st.reach}%"></span></div>
              </a>
            `).join('')}
          </div>
        </div>
      ` : ''}
      ${Array.isArray(it.log) && it.log.length ? `
        <div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#7dd3fc;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Lab Notes</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${it.log.map(e => `<div style="font-size:13px;color:#cbd5e1;display:flex;gap:10px;"><span class="chip amber" style="flex-shrink:0;">${esc(e.date)}</span><span>${esc(e.text)}</span></div>`).join('')}
          </div>
        </div>
      ` : ''}
      ${hood.pipeline ? `<div class="story-grid">${hood.pipeline.map((p, i) => `<div class="story-step"><strong>0${i + 1} // ${esc(p.step)}</strong>${esc(p.detail)}</div>`).join('')}</div>` : ''}
      ${hood.quirk ? `<div class="story-quirk"><strong>Behind the scenes:</strong> ${esc(hood.quirk)}</div>` : ''}
      ${nbrsHtml}
      <div style="display:flex;gap:10px;flex-wrap:wrap;padding-top:6px;">
        ${(it.ctaUrl || it.tryUrl) ? `<a class="btn glow" href="${esc(it.ctaUrl || it.tryUrl)}" target="_blank" rel="noopener">${esc(it.ctaLabel || it.tryLabel || 'Launch ↗')}</a>` : ''}
        ${Array.isArray(it.storyLinks || it.extraLinks) ? (it.storyLinks || it.extraLinks).map(lk => `<a class="btn amber" href="${esc(lk.url)}" target="_blank" rel="noopener">${esc(lk.label)}</a>`).join('') : ''}
        ${it.repoUrl ? `<a class="btn" href="${esc(it.repoUrl)}" target="_blank" rel="noopener">View Source on GitHub ↗</a>` : ''}
      </div>
    `;

    document.getElementById('storyCloseBtn').addEventListener('click', closeStory);
    storyOverlay.classList.add('open');
    storyOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeStory() {
    storyOverlay.classList.remove('open');
    storyOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  storyOverlay.addEventListener('click', e => { if (e.target === storyOverlay) closeStory(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeStory(); });

  // ---------- LIVE AMBIENT EMERGENCE CANVAS (Fireflies + Flapping Starlings) ----------
  const canvas = document.getElementById('ambientCanvas');
  const ctx = canvas.getContext('2d');
  let cw = 0, ch = 0;
  const mouse = { x: -999, y: -999 };

  const fireflies = Array.from({ length: 62 }, () => ({
    x: Math.random() * 1400, y: Math.random() * 900,
    vx: (Math.random() - 0.5) * 0.65, vy: (Math.random() - 0.5) * 0.65,
    phase: Math.random() * Math.PI * 2,
    speed: 0.02 + Math.random() * 0.012,
    hue: Math.random() > 0.45 ? '#34d399' : (Math.random() > 0.5 ? '#38bdf8' : '#fde68a')
  }));

  const boids = Array.from({ length: 135 }, (_, i) => {
    const flock = i < 68 ? 0 : 1;
    const cx = flock === 0 ? 320 : 1080;
    const cy = flock === 0 ? 280 : 540;
    const ang = (flock === 0 ? 0.3 : -2.6) + (Math.random() - 0.5) * 0.7;
    const spd = 2.2 + Math.random() * 0.9;
    return {
      x: cx + (Math.random() - 0.5) * 280,
      y: cy + (Math.random() - 0.5) * 200,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      wingPhase: Math.random() * Math.PI * 2,
      wingFreq: 0.2 + Math.random() * 0.1,
      scale: 0.72 + Math.random() * 0.48,
      hue: i % 3 === 0 ? '#7dd3fc' : (i % 3 === 1 ? '#6ee7b7' : '#cbd5e1')
    };
  });

  function resizeCanvas() {
    cw = canvas.width = window.innerWidth;
    ch = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  function syncAmbientButtons() {
    document.querySelectorAll('[data-amb]').forEach(btn => {
      btn.classList.toggle('on', btn.dataset.amb === state.ambientMode);
    });
  }
  syncAmbientButtons();

  let frameT = 0;
  function tickCanvas() {
    frameT += 0.008;
    if (state.ambientMode === 'fireflies') {
      ctx.clearRect(0, 0, cw, ch);
      for (let i = 0; i < fireflies.length; i++) {
        const a = fireflies[i];
        for (let j = i + 1; j < fireflies.length; j++) {
          const b = fireflies[j];
          const d2 = (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
          if (d2 < 26000) {
            const diff = Math.sin(b.phase - a.phase) * 0.0025;
            a.phase += diff;
            b.phase -= diff;
          }
        }
        const mdx = mouse.x - a.x, mdy = mouse.y - a.y;
        const md = Math.hypot(mdx, mdy);
        if (md < 200 && md > 1) { a.vx += (mdx / md) * 0.02; a.vy += (mdy / md) * 0.02; }
        const spd = Math.hypot(a.vx, a.vy) || 1;
        if (spd > 0.75) { a.vx = (a.vx / spd) * 0.75; a.vy = (a.vy / spd) * 0.75; }
        a.x = (a.x + a.vx + cw) % cw;
        a.y = (a.y + a.vy + ch) % ch;
        a.phase += a.speed;

        const pulse = 0.22 + 0.78 * Math.pow(0.5 + 0.5 * Math.sin(a.phase), 2);
        ctx.beginPath();
        ctx.fillStyle = a.hue;
        ctx.globalAlpha = pulse * 0.72;
        ctx.arc(a.x, a.y, 1.8 + pulse * 2.6, 0, Math.PI * 2);
        ctx.fill();
        if (pulse > 0.65) {
          ctx.beginPath();
          ctx.fillStyle = a.hue;
          ctx.globalAlpha = (pulse - 0.65) * 0.35;
          ctx.arc(a.x, a.y, 9 + pulse * 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    } else if (state.ambientMode === 'boids') {
      ctx.clearRect(0, 0, cw, ch);
      const goalX = cw * (0.5 + 0.42 * Math.sin(frameT * 0.65));
      const goalY = ch * (0.5 + 0.38 * Math.cos(frameT * 0.95));

      for (let i = 0; i < boids.length; i++) {
        const a = boids[i];
        let sepX = 0, sepY = 0, aliX = 0, aliY = 0, cohX = 0, cohY = 0, cnt = 0;
        for (let j = 0; j < boids.length; j++) {
          if (i === j) continue;
          const b = boids[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > 0 && d2 < 14400) {
            aliX += b.vx; aliY += b.vy;
            cohX += b.x; cohY += b.y;
            cnt++;
            if (d2 < 900) {
              const inv = 1 / Math.sqrt(d2);
              sepX -= dx * inv * 0.14;
              sepY -= dy * inv * 0.14;
            }
          }
        }
        if (cnt > 0) {
          a.vx += ((aliX / cnt) - a.vx) * 0.055;
          a.vy += ((aliY / cnt) - a.vy) * 0.055;
          a.vx += ((cohX / cnt) - a.x) * 0.0014;
          a.vy += ((cohY / cnt) - a.y) * 0.0014;
          a.vx += sepX;
          a.vy += sepY;
        }
        a.vx += (goalX - a.x) * 0.00018;
        a.vy += (goalY - a.y) * 0.00018;

        const mdx = a.x - mouse.x, mdy = a.y - mouse.y;
        const md = Math.hypot(mdx, mdy);
        if (md < 170 && md > 1) {
          a.vx += (mdx / md) * 0.22;
          a.vy += (mdy / md) * 0.22;
        }

        const margin = 70;
        if (a.x < margin) a.vx += 0.18;
        else if (a.x > cw - margin) a.vx -= 0.18;
        if (a.y < margin) a.vy += 0.18;
        else if (a.y > ch - margin) a.vy -= 0.18;

        const spd = Math.hypot(a.vx, a.vy) || 1;
        const clamped = Math.max(1.9, Math.min(3.6, spd));
        a.vx = (a.vx / spd) * clamped;
        a.vy = (a.vy / spd) * clamped;

        a.x += a.vx;
        a.y += a.vy;
        a.wingPhase += a.wingFreq;
        if (a.x < -30) a.x = cw + 20;
        if (a.x > cw + 30) a.x = -20;
        if (a.y < -30) a.y = ch + 20;
        if (a.y > ch + 30) a.y = -20;

        // Sleek flapping crescent starling silhouette (from Emergence Lab starlings)
        const ang = Math.atan2(a.vy, a.vx);
        const s = a.scale;
        const flap = Math.sin(a.wingPhase);
        const bodyLen = 5.4 * s;
        const span = (7.2 + flap * 2.6) * s;
        const sweepBack = (-2.6 - flap * 1.4) * s;
        const tipBend = flap * 2.2 * s;

        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(ang);
        ctx.fillStyle = a.hue;
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.moveTo(bodyLen, 0);
        ctx.quadraticCurveTo(bodyLen * 0.2, -span * 0.45, sweepBack + tipBend * 0.3, -span);
        ctx.quadraticCurveTo(sweepBack * 0.25, -span * 0.22, -bodyLen * 0.85, 0);
        ctx.quadraticCurveTo(sweepBack * 0.25, span * 0.22, sweepBack + tipBend * 0.3, span);
        ctx.quadraticCurveTo(bodyLen * 0.2, span * 0.45, bodyLen, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    } else {
      ctx.clearRect(0, 0, cw, ch);
    }
    requestAnimationFrame(tickCanvas);
  }
  requestAnimationFrame(tickCanvas);

  // ---------- CLICK DELEGATION ----------
  document.addEventListener('click', e => {
    const amb = e.target.closest('[data-amb]');
    if (amb) {
      state.ambientMode = amb.dataset.amb;
      syncAmbientButtons();
      return;
    }

    const dock = e.target.closest('[data-dock]');
    if (dock) {
      state.dockKey = dock.dataset.dock;
      state.liveIframe = false;
      renderHero();
      return;
    }

    const bootSim = e.target.closest('[data-boot-sim]');
    if (bootSim) {
      state.liveIframe = true;
      renderHero();
      return;
    }

    const hyt = e.target.closest('[data-hero-yt]');
    if (hyt) {
      const m = document.getElementById('heroMonitor');
      if (m) m.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${hyt.dataset.heroYt}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      return;
    }

    const yt = e.target.closest('[data-yt-play]');
    if (yt) {
      const host = yt.classList.contains('play-fab') ? yt.parentElement : yt;
      if (host && !host.querySelector('iframe')) {
        host.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${yt.dataset.ytPlay}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      }
      return;
    }

    const st = e.target.closest('[data-story]');
    if (st) {
      openStory(st.dataset.story);
      return;
    }

    const vs = e.target.closest('[data-vec-star]');
    if (vs) {
      state.vecStarId = vs.dataset.vecStar;
      renderVectorBand();
      return;
    }

    const sim = e.target.closest('[data-sim-step]');
    if (sim) {
      const len = D.curiosities[0].pages.length;
      state.simIdx = (state.simIdx + Number(sim.dataset.simStep) + len) % len;
      state.liveIframe = false;
      renderHero();
      return;
    }

    const ff = e.target.closest('[data-fever-flip]');
    if (ff) {
      state.feverPage++;
      renderHero();
      return;
    }

    const qab = e.target.closest('[data-qa-beat]');
    if (qab) {
      state.qaBeatIdx = Number(qab.dataset.qaBeat) || 0;
      renderQaSpotlight();
      return;
    }

    const qas = e.target.closest('[data-qa-side]');
    if (qas) {
      state.qaSide = qas.dataset.qaSide === 'after' ? 'after' : 'before';
      renderQaSpotlight();
      return;
    }
  });

  document.getElementById('rockBtn').addEventListener('click', () => {
    const keys = Object.keys(all).filter(k => all[k] && all[k].hood);
    openStory(keys[Math.floor(Math.random() * keys.length)]);
  });

  // Backwards-compatible URL hash navigation (#working-with-ai, #curiosities, #watch)
  (function applyLegacyHash() {
    const hash = location.hash.replace('#', '');
    if (hash === 'working-with-ai') {
      const el = document.getElementById('index');
      if (el) el.scrollIntoView();
    } else if (hash === 'curiosities') {
      const el = document.getElementById('desk');
      if (el) el.scrollIntoView();
    } else if (hash === 'watch') {
      const el = document.getElementById('videos');
      if (el) el.scrollIntoView();
    }
  })();

  renderHero();
})();
