(() => {
  const audio = document.getElementById('handbookMusic');
  const player = document.getElementById('musicPlayer');
  const playButton = document.getElementById('musicToggle');
  const muteButton = document.getElementById('musicMute');
  const state = document.getElementById('musicState');
  const menuButton = document.getElementById('menuButton');
  const siteNav = document.getElementById('siteNav');
  let studyPage = 1;
  const PAGE_SIZE = 10;

  const pageCache = new Map();
  function prefetchPage(url) {
    const target = new URL(url, location.href);
    if (target.origin !== location.origin || pageCache.has(target.href)) return;
    const request = fetch(target.href, { headers: { 'X-Requested-With': 'SerpentBook' } })
      .then(response => {
        if (!response.ok) throw new Error('Prefetch failed');
        return response.text();
      }).catch(() => { pageCache.delete(target.href); return null; });
    pageCache.set(target.href, request);
  }
  async function getPageHTML(url) {
    if (!pageCache.has(url)) {
      pageCache.set(url, fetch(url, { headers: { 'X-Requested-With': 'SerpentBook' } })
        .then(response => {
          if (!response.ok) throw new Error('Page request failed');
          return response.text();
        }).catch(error => { pageCache.delete(url); throw error; }));
    }
    return await pageCache.get(url);
  }

  // Scripts inserted through DOMParser do not execute. Load lesson data explicitly
  // the first time SPA navigation enters a subject page.
  let studyDataPromise = null;
  function ensureStudyData(pageUrl = window.location.href) {
    if (window.SERPENT_STUDY_DATA) return Promise.resolve(true);
    if (studyDataPromise) return studyDataPromise;
    const dataUrl = new URL('study-data.js', pageUrl).href;
    studyDataPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = dataUrl;
      script.async = true;
      script.onload = () => window.SERPENT_STUDY_DATA ? resolve(true) : reject(new Error('Study data did not initialize'));
      script.onerror = () => reject(new Error('Could not load lesson data'));
      document.head.appendChild(script);
    }).catch(error => {
      studyDataPromise = null;
      throw error;
    });
    return studyDataPromise;
  }

  function animateCredits(scope = document) {
    scope.querySelectorAll?.('.credit-signature, .creator-credit strong').forEach(node => {
      const words = node.getAttribute('aria-label') || node.textContent.trim();
      const parts = words.split(/\s+/).filter(Boolean);
      if (!parts.length) return;
      node.setAttribute('aria-label', parts.join(' '));
      node.replaceChildren();
      parts.forEach((word, index) => {
        const span = document.createElement('span');
        span.className = 'credit-word';
        span.textContent = word;
        span.style.setProperty('--word-delay', `${index * 0.42}s`);
        node.appendChild(span);
        if (index < parts.length - 1) node.appendChild(document.createTextNode(' '));
      });
    });
  }
  animateCredits();

  // The audio element is deliberately kept outside <main>. Internal page changes
  // use fetch + History API so this exact audio element is never destroyed.
  if (audio && player && playButton && muteButton && state) {
    audio.volume = 0.38;
    audio.muted = localStorage.getItem('serpentsHandbookMuted') === 'true';
    const paintMusic = () => {
      const playing = !audio.paused;
      player.classList.toggle('is-playing', playing);
      playButton.textContent = playing ? 'Ⅱ' : '▶';
      playButton.setAttribute('aria-label', playing ? 'Jeda musik' : 'Putar musik');
      muteButton.textContent = audio.muted ? '×' : '♫';
      muteButton.setAttribute('aria-label', audio.muted ? 'Aktifkan suara musik' : 'Mute musik');
      state.textContent = audio.muted ? 'MUSIC MUTED' : playing ? 'NOW PLAYING' : 'MUSIC PAUSED';
    };
    const startMusic = async () => {
      try {
        await audio.play();
        localStorage.setItem('serpentsHandbookMusicStarted', 'true');
      } catch (error) {
        state.textContent = 'PRESS PLAY TO LISTEN';
      }
      paintMusic();
    };
    const musicReveal = document.getElementById('musicReveal');
    musicReveal?.addEventListener('click', () => {
      const expanded = player.classList.toggle('is-expanded');
      musicReveal.setAttribute('aria-expanded', String(expanded));
    });
    playButton.addEventListener('click', () => audio.paused ? startMusic() : audio.pause());
    muteButton.addEventListener('click', () => {
      audio.muted = !audio.muted;
      localStorage.setItem('serpentsHandbookMuted', String(audio.muted));
      paintMusic();
    });
    audio.addEventListener('play', paintMusic);
    audio.addEventListener('pause', paintMusic);
    audio.addEventListener('volumechange', paintMusic);
    // A deliberate first interaction starts the soundtrack; no forced autoplay.
    document.addEventListener('pointerdown', function firstGesture() {
      if (audio.paused && localStorage.getItem('serpentsHandbookMusicStarted') !== 'true') startMusic();
    }, { once: true });
    document.addEventListener('keydown', function firstKey() {
      if (audio.paused && localStorage.getItem('serpentsHandbookMusicStarted') !== 'true') startMusic();
    }, { once: true });
    paintMusic();
  }

  function toggleMenu() {
    if (!menuButton || !siteNav) return;
    const open = siteNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  }


  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[ch]));
  }

  function renderStudy() {
    const root = document.getElementById('subjectStudy');
    const db = window.SERPENT_STUDY_DATA;
    if (!root || !db) return;
    const slug = root.dataset.subject;
    const subject = db.subjects && db.subjects[slug];
    if (!subject) return;
    const rawLines = subject.notes.split(/\n+/).map(line => line.trim()).filter(Boolean);
    const introLine = rawLines.find(line => !/^[A-G]\.\s/.test(line)) || '';
    const sections = [];
    let activeSection = null;
    let paragraphBuffer = [];
    const flushParagraph = () => {
      if (!paragraphBuffer.length) return;
      const text = paragraphBuffer.join(' ').replace(/\s+/g, ' ').trim();
      if (text) activeSection?.paragraphs.push(text);
      paragraphBuffer = [];
    };
    rawLines.forEach(line => {
      if (/^[A-G]\.\s/.test(line)) {
        flushParagraph();
        activeSection = { title: line.replace(/^[A-G]\.\s*/, ''), paragraphs: [] };
        sections.push(activeSection);
        return;
      }
      if (!activeSection || line === introLine) return;
      // Wrapped source lines are joined; new labelled facts start a new paragraph.
      if (/^[^:]{2,48}:\s/.test(line) || /^(Tanaman|Planet|Rumpun Mantra|Lokasi|Bahan|Jenis|Makhluk|Tahap|Cabang)\s/.test(line)) {
        flushParagraph();
        paragraphBuffer.push(line);
      } else {
        paragraphBuffer.push(line);
      }
    });
    flushParagraph();
    const sectionHTML = sections.filter(section => section.paragraphs.length).map((section, index) => {
      const paragraphs = section.paragraphs.map(line => {
        const safe = escapeHTML(line);
        const labelled = safe.match(/^([^:]{2,48}:)(\s.*)$/);
        return `<p>${labelled ? `<strong>${labelled[1]}</strong>${labelled[2]}` : safe}</p>`;
      }).join('');
      return `<details class="note-chapter"${index === 0 ? ' open' : ''}><summary><span class="note-chapter-index">${String(index + 1).padStart(2,'0')}</span><span>${escapeHTML(section.title)}</span><span class="note-chapter-toggle">＋</span></summary><div class="note-chapter-body">${paragraphs}</div></details>`;
    }).join('');
    const noteHTML = `<p class="notes-intro">${escapeHTML(introLine)}</p>${sectionHTML}`;
    root.innerHTML = `
      <div class="study-title-row"><div><p class="eyebrow">FIELD NOTES · ${escapeHTML(subject.name.toUpperCase())}</p>
      <h2>Lesson <em>Notes.</em></h2><p class="study-lede">Baca rangkuman inti, lalu uji pemahamanmu melalui latihan di bab yang sama.</p></div>
      <div class="study-seal">✦ <span>90<br>QUESTIONS</span></div></div>
      <section class="study-notes" aria-label="Catatan materi"><div class="study-notes-heading"><div><p class="eyebrow">THE LESSON COMPENDIUM</p><h3>Catatan <em>Materi.</em></h3><p>Materi disusun per bab supaya mudah dibaca dan dicari.</p></div><span class="notes-mark">✧</span></div><div class="study-notes-content">${noteHTML}</div></section>
      <div class="question-section-head"><div><p class="eyebrow">PRACTICE & RECALL</p><h3>Question <em>Book.</em></h3><p>90 pertanyaan dan kunci jawaban untuk mata pelajaran ini.</p></div><span class="question-total">90 Q&A</span></div>
      <div class="study-tools"><label class="study-search"><span>⌕</span><input id="studySearch" type="search" placeholder="Cari pertanyaan atau jawaban…" autocomplete="off"></label>
      <select id="studyRange" aria-label="Pilih rentang soal"><option value="all">Semua soal</option><option value="1">Soal 1–30</option><option value="2">Soal 31–60</option><option value="3">Soal 61–90</option></select></div>
      <div id="questionList" class="question-list"></div>
      <div id="questionPagination" class="question-pagination"></div>`;
    updateQuestionList();
  }

  function updateQuestionList() {
    const root = document.getElementById('subjectStudy');
    if (!root) return;
    const subject = window.SERPENT_STUDY_DATA?.subjects?.[root.dataset.subject];
    if (!subject) return;
    const search = (document.getElementById('studySearch')?.value || '').trim().toLocaleLowerCase('id');
    const range = document.getElementById('studyRange')?.value || 'all';
    let rows = subject.questions.map((item, index) => ({...item, number:index+1}));
    if (range !== 'all') {
      const n = Number(range);
      rows = rows.filter(item => item.number > (n-1)*30 && item.number <= n*30);
    }
    if (search) rows = rows.filter(item => `${item.q} ${item.a}`.toLocaleLowerCase('id').includes(search));
    const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
    studyPage = Math.min(studyPage, pages);
    const shown = rows.slice((studyPage-1)*PAGE_SIZE, studyPage*PAGE_SIZE);
    const list = document.getElementById('questionList');
    const pager = document.getElementById('questionPagination');
    if (!list || !pager) return;
    list.innerHTML = shown.length ? shown.map(item => `
      <details class="question-card"><summary><span class="question-number">${String(item.number).padStart(2,'0')}</span><span class="question-prompt">${escapeHTML(item.q)}</span><span class="question-chevron">⌄</span></summary>
      <div class="question-answer"><span>ANSWER / KUNCI JAWABAN</span><p>${escapeHTML(item.a)}</p></div></details>`).join('') :
      '<div class="question-empty">Tidak ada pertanyaan yang cocok. Coba kata kunci lain.</div>';
    const first = rows.length ? (studyPage-1)*PAGE_SIZE+1 : 0;
    const last = Math.min(studyPage*PAGE_SIZE, rows.length);
    pager.innerHTML = `<span class="pagination-count">MENAMPILKAN ${first}–${last} DARI ${rows.length} SOAL</span>
      <div class="pagination-actions"><button type="button" data-page="prev" ${studyPage<=1?'disabled':''}>← Sebelumnya</button><span>${studyPage} / ${pages}</span><button type="button" data-page="next" ${studyPage>=pages?'disabled':''}>Berikutnya →</button></div>`;
  }

  function showPageTurn() {
    return new Promise(resolve => {
      let overlay = document.getElementById('pageTurn');
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'pageTurn';
        overlay.className = 'page-turn';
        overlay.setAttribute('aria-hidden', 'true');
        overlay.innerHTML = `
          <div class="turn-book" aria-hidden="true">
            <div class="turn-page turn-page-left"></div>
            <div class="turn-page turn-page-right"></div>
            <div class="turn-spine"></div>
            <div class="turn-leaf turn-leaf-front"><span>THE SERPENT'S HANDBOOK</span><i>✦</i><small>SLYTHERIN HOUSE · VOL. I</small></div>
            <div class="turn-leaf turn-leaf-back"></div>
            <div class="turn-page-number turn-page-number-left">✧</div>
            <div class="turn-page-number turn-page-number-right">✧</div>
          </div>`;
        document.body.appendChild(overlay);
      }
      overlay.classList.remove('is-turning');
      void overlay.offsetWidth;
      overlay.classList.add('is-turning');
      window.setTimeout(() => {
        overlay.classList.remove('is-turning');
        resolve();
      }, 520);
    });
  }

  async function navigateTo(url, push=true, force=false) {
    const target = new URL(url, window.location.href);
    if (target.origin !== window.location.origin) return;
    if (!force && target.pathname === window.location.pathname && target.search === window.location.search) return;
    try {
      const html = await getPageHTML(target.href);
      const parsed = new DOMParser().parseFromString(html, 'text/html');
      const nextMain = parsed.querySelector('main');
      const currentMain = document.querySelector('main');
      if (!nextMain || !currentMain) { window.location.href = target.href; return; }
      const pageTurn = showPageTurn();
      await new Promise(resolve => window.setTimeout(resolve, 235));
      // Replace the whole <main>, not just its innerHTML. The cover page has
      // landing-specific classes on <main>; retaining them made Welcome inherit
      // the cover layout until a full browser refresh.
      const replacementMain = nextMain.cloneNode(true);
      currentMain.replaceWith(replacementMain);
      const nextHeader = parsed.querySelector('header');
      const currentHeader = document.querySelector('header');
      if (nextHeader && currentHeader) currentHeader.replaceWith(nextHeader.cloneNode(true));
      const nextFooter = parsed.querySelector('footer');
      const currentFooter = document.querySelector('footer');
      if (nextFooter && currentFooter) currentFooter.replaceWith(nextFooter.cloneNode(true));
      animateCredits(document);
      document.getElementById('houseIntro')?.remove();
      document.title = parsed.title || document.title;
      document.body.className = parsed.body.className;
      if (push) history.pushState({}, '', target.href);
      const nav = document.getElementById('siteNav');
      if (nav) nav.querySelectorAll('a').forEach(a => {
        a.removeAttribute('aria-current');
        if (new URL(a.href, location.href).pathname === target.pathname) a.setAttribute('aria-current','page');
      });
      window.scrollTo(0,0);
      studyPage = 1;
      const lessonRoot = document.getElementById('subjectStudy');
      if (lessonRoot) {
        lessonRoot.innerHTML = '<p class="study-loading" role="status">Memuat catatan dan bank soal…</p>';
        await ensureStudyData(target.href);
      }
      renderStudy();
      await pageTurn;
    } catch (error) {
      window.location.href = target.href;
    }
  }
  window.navigateSerpentTo = navigateTo;

  document.addEventListener('pointerover', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const target = new URL(link.href, location.href);
    if (target.origin === location.origin && /\.html$/.test(target.pathname)) prefetchPage(target.href);
  }, { passive: true });
  document.addEventListener('focusin', event => {
    const link = event.target.closest('a[href]');
    if (link) prefetchPage(link.href);
  });

  document.addEventListener('click', event => {
    const menuTrigger = event.target.closest('#menuButton');
    if (menuTrigger) {
      const nav = document.getElementById('siteNav');
      if (nav) {
        const open = nav.classList.toggle('open');
        menuTrigger.setAttribute('aria-expanded', String(open));
      }
      return;
    }
    const pageButton = event.target.closest('[data-page]');
    if (pageButton) {
      if (pageButton.dataset.page === 'prev') studyPage--;
      if (pageButton.dataset.page === 'next') studyPage++;
      updateQuestionList();
      return;
    }
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === '_blank' || link.hasAttribute('download')) return;
    const href = link.getAttribute('href');
    if (!href || !/\.html(?:[?#].*)?$/i.test(href)) return;
    const target = new URL(href, location.href);
    if (target.origin !== location.origin) return;
    event.preventDefault();
    navigateTo(target.href, true);
  });

  document.addEventListener('input', event => {
    if (event.target.id === 'studySearch') { studyPage = 1; updateQuestionList(); }
  });
  document.addEventListener('change', event => {
    if (event.target.id === 'studyRange') { studyPage = 1; updateQuestionList(); }
    if (event.target.id === 'lessonJump' && event.target.value) navigateTo(event.target.value, true);
  });
  window.addEventListener('popstate', () => navigateTo(location.href, false, true));

  // First-load book opening: click the serpent/book to animate the cover and curtains.
  const intro = document.getElementById('bookIntro');
  const openBook = document.getElementById('openBook');
  const skipIntro = document.getElementById('skipIntro');
  let introOpened = false;
  function revealLanding(skipAnimation = false) {
    if (introOpened || !intro) return;
    introOpened = true;
    prefetchPage('welcome.html');
    if (audio && audio.paused) {
      audio.play().catch(() => {});
    }
    const proceedToWelcome = () => navigateTo('welcome.html', true);
    if (skipAnimation) {
      intro.classList.add('is-hidden');
      window.setTimeout(proceedToWelcome, 260);
      return;
    }
    intro.classList.add('is-opening');
    // The serpent releases the cover; once the book opens, the first readable page is the welcome letter.
    window.setTimeout(proceedToWelcome, 2350);
  }
  openBook?.addEventListener('click', () => revealLanding(false));
  skipIntro?.addEventListener('click', () => revealLanding(true));

  document.getElementById('enterHandbook')?.addEventListener('click', () => navigateTo('home.html', true));
  document.getElementById('discoverHouse')?.addEventListener('click', () => document.getElementById('houseIntro')?.scrollIntoView({behavior:'smooth'}));

  renderStudy();
})();