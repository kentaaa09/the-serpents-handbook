/* The Serpent's Handbook — shared interactions */
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Interactive question archive (630 items transcribed from the supplied PDF).
  const initQuestionBank = () => {
    const host = $('#questionResults');
    if (!host || host.dataset.ready === 'true') return;
    host.dataset.ready = 'true';
    const search = $('#questionSearch');
    const subject = $('#questionSubject');
    const count = $('#questionCount');
    const pager = $('#questionPager');
    const pageSize = 12;
    let questions = [];
    let page = 0;
    const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
    const render = () => {
      const query = (search?.value || '').trim().toLocaleLowerCase('id');
      const chosen = subject?.value || 'all';
      const filtered = questions.filter(item => (chosen === 'all' || item.subject === chosen) && (!query || `${item.question} ${item.answer} ${item.subject}`.toLocaleLowerCase('id').includes(query)));
      const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
      page = Math.min(page, pages - 1);
      const visible = filtered.slice(page * pageSize, (page + 1) * pageSize);
      host.innerHTML = visible.length ? visible.map(item => `<details class="question-card"><summary><span class="question-number">${String(item.number).padStart(2,'0')}</span><span class="question-content"><span class="question-subject">${escapeHTML(item.subject)}</span><span class="question-title">${escapeHTML(item.question)}</span></span><span class="question-chevron">＋</span></summary><div class="question-answer"><span class="answer-label">✦ JAWABAN</span><p>${escapeHTML(item.answer)}</p></div></details>`).join('') : '<div class="empty-state">Tidak ada soal yang cocok. Coba kata kunci atau mata pelajaran lain.</div>';
      if (count) count.textContent = `${filtered.length} soal ditemukan · halaman ${page + 1} dari ${pages}`;
      if (pager) pager.innerHTML = `<button type="button" class="pager-button" data-page="prev" ${page === 0 ? 'disabled' : ''}>← Sebelumnya</button><span>${page + 1} / ${pages}</span><button type="button" class="pager-button" data-page="next" ${page >= pages - 1 ? 'disabled' : ''}>Berikutnya →</button>`;
    };
    search?.addEventListener('input', () => { page = 0; render(); });
    subject?.addEventListener('change', () => { page = 0; render(); });
    pager?.addEventListener('click', event => {
      const button = event.target.closest('[data-page]');
      if (!button || button.disabled) return;
      page += button.dataset.page === 'next' ? 1 : -1;
      render();
      host.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    fetch('data/questions.json').then(response => {
      if (!response.ok) throw new Error('Question data unavailable');
      return response.json();
    }).then(data => { questions = data.questions || []; render(); })
      .catch(() => { host.innerHTML = '<div class="empty-state">Arsip soal belum dapat dimuat. Pastikan folder <code>data/questions.json</code> ikut diunggah bersama website.</div>'; });
  };
  initQuestionBank();

  // Mobile navigation
  const menuButton = $('#menuButton');
  const siteNav = $('#siteNav');
  if (menuButton && siteNav) {
    menuButton.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
  }

  // One persistent player for all pages. Internal navigation below keeps this node alive.
  const audio = $('#handbookMusic');
  const player = $('#musicPlayer');
  const playButton = $('#musicToggle');
  const muteButton = $('#musicMute');
  const state = $('#musicState');
  if (audio && player && playButton && muteButton && state) {
    const safeGet = key => { try { return localStorage.getItem(key); } catch { return null; } };
    const safeSet = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
    audio.muted = safeGet('serpentsHandbookMuted') === 'true';
    audio.volume = 0.32;

    const paint = () => {
      const playing = !audio.paused && !audio.ended;
      player.classList.toggle('is-playing', playing);
      playButton.textContent = playing ? 'Ⅱ' : '▶';
      playButton.setAttribute('aria-label', playing ? 'Jeda musik' : 'Putar musik');
      playButton.title = playing ? 'Jeda musik' : 'Putar musik';
      muteButton.textContent = audio.muted ? '×' : '♫';
      muteButton.setAttribute('aria-label', audio.muted ? 'Aktifkan suara musik' : 'Matikan suara musik');
      muteButton.title = audio.muted ? 'Aktifkan suara musik' : 'Matikan suara musik';
      state.textContent = audio.error ? 'AUDIO FILE UNAVAILABLE' : audio.muted ? 'SOUND MUTED' : playing ? 'NOW PLAYING' : 'READY TO PLAY';
    };

    const start = async () => {
      try {
        await audio.play();
        safeSet('serpentsHandbookMusicStarted', 'true');
      } catch (error) {
        state.textContent = 'TAP PLAY TO LISTEN';
      }
      paint();
    };

    playButton.addEventListener('click', () => audio.paused ? start() : (audio.pause(), paint()));
    muteButton.addEventListener('click', () => {
      audio.muted = !audio.muted;
      safeSet('serpentsHandbookMuted', String(audio.muted));
      paint();
    });
    ['play', 'pause', 'volumechange', 'ended', 'error', 'loadedmetadata'].forEach(event => audio.addEventListener(event, paint));

    // Browsers commonly block autoplay. Start only after a real visitor gesture.
    if (safeGet('serpentsHandbookMusicStarted') === 'true') {
      start();
    } else {
      const firstGesture = () => {
        document.removeEventListener('pointerdown', firstGesture);
        document.removeEventListener('keydown', firstGesture);
        if (!audio.muted) start();
      };
      document.addEventListener('pointerdown', firstGesture, { once: true });
      document.addEventListener('keydown', firstGesture, { once: true });
    }
    paint();
  }

  // Reading progress and back-to-top affordance.
  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);
  const topButton = document.createElement('button');
  topButton.className = 'back-to-top';
  topButton.type = 'button';
  topButton.textContent = '↑';
  topButton.setAttribute('aria-label', 'Kembali ke atas');
  document.body.append(topButton);
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    topButton.classList.toggle('visible', scrollY > 500);
  };
  addEventListener('scroll', updateScroll, { passive: true });
  topButton.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  updateScroll();

  // Search/filter for the long roleplay rules archive.
  const ruleSearch = $('.rules-tools input');
  if (ruleSearch) {
    const count = $('.rules-tools span');
    const cards = $$('.rule-card');
    ruleSearch.addEventListener('input', () => {
      const query = ruleSearch.value.trim().toLocaleLowerCase('id');
      let visible = 0;
      cards.forEach(card => {
        const match = card.textContent.toLocaleLowerCase('id').includes(query);
        card.hidden = !match;
        if (match) visible++;
      });
      $$('.rules-group').forEach(group => group.hidden = !$('.rule-card:not([hidden])', group));
      if (count) count.textContent = `${visible} dari ${cards.length} aturan`;
    });
  }

  // Soft page-turn navigation. Keeping the player outside <main> means audio is not
  // destroyed/restarted when readers move between chapters.
  let navigationBusy = false;
  const localPage = href => {
    try {
      const url = new URL(href, location.href);
      return url.origin === location.origin && url.pathname.endsWith('.html') && !url.hash;
    } catch { return false; }
  };
  const setActiveNav = path => {
    $$('#siteNav a').forEach(link => {
      const active = new URL(link.href, location.href).pathname === path;
      if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    if (siteNav) siteNav.classList.remove('open');
    if (menuButton) menuButton.setAttribute('aria-expanded', 'false');
  };
  const navigate = async (href, push = true) => {
    if (navigationBusy) return;
    navigationBusy = true;
    const main = $('main');
    if (!main) { location.href = href; return; }
    main.classList.add('page-turn-out');
    try {
      const response = await fetch(href, { headers: { 'X-Requested-With': 'handbook-navigation' } });
      if (!response.ok) throw new Error('Page unavailable');
      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const nextMain = $('main', doc);
      if (!nextMain) throw new Error('No main content');
      await new Promise(resolve => setTimeout(resolve, 130));
      main.innerHTML = nextMain.innerHTML;
      initQuestionBank();
      const jump = $('#lessonJump');
      if (jump) jump.addEventListener('change', () => { if (jump.value) navigate(jump.value); });
      const search = $('.rules-tools input');
      if (search) {
        const count = $('.rules-tools span');
        const cards = $$('.rule-card');
        search.addEventListener('input', () => {
          const query = search.value.trim().toLocaleLowerCase('id');
          let visible = 0;
          cards.forEach(card => { const match = card.textContent.toLocaleLowerCase('id').includes(query); card.hidden = !match; if (match) visible++; });
          $$('.rules-group').forEach(group => group.hidden = !$('.rule-card:not([hidden])', group));
          if (count) count.textContent = `${visible} dari ${cards.length} aturan`;
        });
      }
      document.title = doc.title || document.title;
      if (push) history.pushState({ href }, '', href);
      setActiveNav(new URL(href, location.href).pathname);
      main.classList.remove('page-turn-out');
      main.classList.add('page-turn-in');
      scrollTo({ top: 0, behavior: 'auto' });
      updateScroll();
      setTimeout(() => main.classList.remove('page-turn-in'), 420);
    } catch (error) {
      location.href = href;
    } finally {
      navigationBusy = false;
    }
  };
  document.addEventListener('change', event => {
    if (event.target.matches('#lessonJump') && event.target.value) navigate(event.target.value);
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target === '_blank' || link.hasAttribute('download') || !localPage(link.href)) return;
    // The staged intro is intentionally a full-screen experience; let its own route load.
    if (location.pathname.endsWith('/index.html') || link.pathname?.endsWith('/index.html')) return;
    event.preventDefault();
    navigate(link.href);
  });
  addEventListener('popstate', () => navigate(location.href, false));
})();
