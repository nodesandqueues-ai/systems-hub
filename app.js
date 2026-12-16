(function () {
  const tracksStrip = document.getElementById('tracks-strip');
  const grid = document.getElementById('episodes-grid');
  const searchInput = document.getElementById('search-input');
  const dmBanner = document.getElementById('dm-match-banner');
  const modal = document.getElementById('modal-backdrop');
  const modalImg = document.getElementById('modal-img');
  let activePillar = 'ALL';

  document.getElementById('brand-handle').textContent = HUB_CONFIG.IG_HANDLE;
  document.getElementById('ig-link').href = HUB_CONFIG.IG_URL;
  document.getElementById('gh-link').href = HUB_CONFIG.GITHUB_URL;

  if (HUB_CONFIG.ENABLE_WAITLIST) {
    document.getElementById('waitlist-banner').hidden = false;
    if (HUB_CONFIG.WAITLIST_FORM_URL) document.getElementById('waitlist-cta').href = HUB_CONFIG.WAITLIST_FORM_URL;
  }
  if (HUB_CONFIG.ENABLE_VAULT_OFFER) {
    document.getElementById('vault-banner').hidden = false;
    if (HUB_CONFIG.VAULT_CHECKOUT_URL) document.getElementById('vault-cta').href = HUB_CONFIG.VAULT_CHECKOUT_URL;
    if (HUB_CONFIG.FREELANCE_BOOKING_URL) document.getElementById('freelance-cta').href = HUB_CONFIG.FREELANCE_BOOKING_URL;
  }

  tracksStrip.innerHTML = SEASONS.map(
    (s) => `<div class="track-box"><strong>${s.pill}</strong><span>${s.summary}</span></div>`,
  ).join('');

  // Interactive LLM Model Router Cost Calculator
  const callsEl = document.getElementById('calc-calls');
  const splitEl = document.getElementById('calc-split');
  const costEl = document.getElementById('calc-cost');
  const savingsEl = document.getElementById('calc-savings');
  const splitLbl = document.getElementById('calc-split-lbl');
  function updateCalc() {
    const daily = Math.max(0, Number(callsEl.value || 0));
    const pct = Number(splitEl.value || 70);
    const frontierPer1k = Math.max(0, Number(costEl.value || 0));
    splitLbl.textContent = `${pct}% routed to mini/flash`;
    const monthlyBaseline = (daily * 30 / 1000) * frontierPer1k;
    const routedCost = monthlyBaseline * ((100 - pct) / 100) + (monthlyBaseline * (pct / 100) * 0.12);
    const saved = Math.max(0, Math.round(monthlyBaseline - routedCost));
    savingsEl.textContent = `$${saved.toLocaleString()} / mo`;
  }
  [callsEl, splitEl, costEl].forEach((el) => el.addEventListener('input', updateCalc));
  updateCalc();

  function badgeClass(pillar) {
    if (pillar === 'AI_WORKFLOW') return 'badge-emerald';
    if (pillar === 'INTERVIEW') return 'badge-amber';
    return 'badge-indigo';
  }

  function renderEpisodes() {
    const q = (searchInput.value || '').trim().toLowerCase();
    const filtered = EPISODES.filter((ep) => {
      if (activePillar !== 'ALL' && ep.pillar !== activePillar) return false;
      if (!q) return true;
      return (
        ep.title.toLowerCase().includes(q) ||
        ep.summary.toLowerCase().includes(q) ||
        (ep.dmKeyword && ep.dmKeyword.toLowerCase().includes(q)) ||
        ep.dayLabel.toLowerCase().includes(q)
      );
    });

    if (q) {
      dmBanner.hidden = false;
      dmBanner.innerHTML = `Showing results matching <strong class="mono">"${q.toUpperCase()}"</strong> — click the cheat sheet to zoom or grab the GitHub code below.`;
    } else {
      dmBanner.hidden = true;
    }

    if (!filtered.length) {
      grid.innerHTML = '<div class="ep-card"><p class="muted">No matching episodes yet — check back as new Days drop!</p></div>';
      return;
    }

    grid.innerHTML = filtered
      .map(
        (ep) => `
      <article class="ep-card">
        <div class="ep-top">
          <span class="badge ${badgeClass(ep.pillar)}">${ep.dayLabel} • ${HUB_CONFIG.PILLAR_LABELS[ep.pillar] || ep.pillar}</span>
          <span class="badge badge-amber mono">DM: ${ep.dmKeyword}</span>
        </div>
        <h3>${ep.title}</h3>
        <p class="muted">${ep.summary}</p>
        ${ep.cheatSheetImg ? `<img class="ep-thumb" src="${ep.cheatSheetImg}" alt="${ep.title}" data-preview="${ep.cheatSheetImg}" />` : ''}
        <ul class="ep-takeaways">${(ep.takeaways || []).map((t) => `<li>${t}</li>`).join('')}</ul>
        <div class="ep-actions">
          ${ep.githubUrl ? `<a class="btn btn-emerald" href="${ep.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub Code ↗</a>` : ''}
          ${ep.n8nJsonUrl ? `<a class="btn btn-indigo" href="${ep.n8nJsonUrl}" target="_blank" rel="noopener noreferrer">n8n JSON</a>` : ''}
          ${ep.episodeUrl ? `<a class="btn btn-ghost" href="${ep.episodeUrl}" target="_blank" rel="noopener noreferrer">Watch Reel ▶</a>` : ''}
        </div>
      </article>`,
      )
      .join('');

    grid.querySelectorAll('[data-preview]').forEach((img) => {
      img.addEventListener('click', () => {
        modalImg.src = img.getAttribute('data-preview');
        modal.hidden = false;
      });
    });
  }

  document.getElementById('pillar-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    document.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
    btn.classList.add('active');
    activePillar = btn.dataset.pillar;
    renderEpisodes();
  });

  function closeModal() {
    modal.hidden = true;
    modalImg.removeAttribute('src');
  }
  searchInput.addEventListener('input', renderEpisodes);
  document.getElementById('modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  // Auto-filter ?q=KEYWORD from ManyChat Auto-DM links
  const params = new URLSearchParams(window.location.search);
  const qParam = params.get('q');
  if (qParam) searchInput.value = qParam;

  renderEpisodes();
})();
