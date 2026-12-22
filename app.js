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

  // One persistent audio element is retained while the reading surface changes.
  // Resolve the MP3 from the site root so its URL never changes with page navigation.
  // Persist the visitor's intent separately from the audio element's paused state.
  // Video playback pauses the soundtrack, but must not erase the visitor's choice.
  let soundtrackEnabled = localStorage.getItem('serpentsHandbookMusicEnabled') !== 'false';
  let resumeMusicWhenVideoEnds = false;
  const resumeSoundtrack = () => {
    if (!resumeMusicWhenVideoEnds) return;
    resumeMusicWhenVideoEnds = false;
    if (!audio || !soundtrackEnabled || audio.muted || localStorage.getItem('serpentsHandbookMuted') === 'true') return;
    const resumeAttempt = audio.play();
    if (resumeAttempt && typeof resumeAttempt.catch === 'function') {
      resumeAttempt.then(() => player?.classList.remove('needs-resume'))
        .catch(() => {
          player?.classList.add('needs-resume', 'is-expanded');
          if (state) state.textContent = 'CLICK PLAY TO RESUME';
        });
    }
  };

  if (audio && player && playButton && muteButton && state) {
    const soundtrackURL = new URL('/assets/the-serpents-handbook.mp3', window.location.origin).href;
    const source = audio.querySelector('source');
    if (source && source.getAttribute('src') !== soundtrackURL) source.src = soundtrackURL;
    audio.src = soundtrackURL;
    audio.preload = 'auto';
    audio.loop = true;
    audio.volume = Number(localStorage.getItem('serpentsHandbookVolume') || 0.38);
    audio.muted = localStorage.getItem('serpentsHandbookMuted') === 'true';

    const paintMusic = () => {
      const playing = !audio.paused && !audio.ended;
      player.classList.toggle('is-playing', playing);
      player.classList.toggle('is-error', audio.error !== null);
      playButton.textContent = playing ? 'Ⅱ' : '▶';
      playButton.setAttribute('aria-label', playing ? 'Jeda musik' : 'Putar musik');
      muteButton.textContent = audio.muted ? '×' : '♫';
      muteButton.setAttribute('aria-label', audio.muted ? 'Aktifkan suara musik' : 'Matikan suara musik');
      state.textContent = audio.error ? 'AUDIO FILE ERROR' : audio.muted ? 'MUSIC MUTED' : playing ? 'NOW PLAYING' : 'PRESS PLAY TO LISTEN';
    };
    const startMusic = () => {
      // The film owns the sound channel while it is playing.
      if ([...document.querySelectorAll('video')].some(video => !video.paused && !video.ended)) {
        state.textContent = 'HOUSE FILM AUDIO PLAYING';
        return;
      }
      // Call play() directly in the click/gesture stack; do not await fetch or animation first.
      audio.muted = localStorage.getItem('serpentsHandbookMuted') === 'true';
      soundtrackEnabled = true;
      localStorage.setItem('serpentsHandbookMusicEnabled', 'true');
      const promise = audio.play();
      if (promise && typeof promise.then === 'function') {
        promise.then(() => {
          player.classList.remove('needs-resume');
          localStorage.setItem('serpentsHandbookMusicStarted', 'true');
          paintMusic();
        }).catch(error => {
          console.warn('[Serpent Handbook] Audio playback blocked:', error);
          player.classList.add('needs-resume', 'is-expanded');
          const reveal = document.getElementById('musicReveal');
          reveal?.setAttribute('aria-expanded', 'true');
          state.textContent = 'CLICK PLAY TO START';
          paintMusic();
        });
      }
    };
    const musicReveal = document.getElementById('musicReveal');
    musicReveal?.addEventListener('click', () => {
      const expanded = player.classList.toggle('is-expanded');
      musicReveal.setAttribute('aria-expanded', String(expanded));
    });
    playButton.addEventListener('click', () => {
      const filmPlaying = [...document.querySelectorAll('video')].some(video => !video.paused && !video.ended);
      if (audio.paused && filmPlaying) {
        soundtrackEnabled = false;
        localStorage.setItem('serpentsHandbookMusicEnabled', 'false');
        resumeMusicWhenVideoEnds = false;
        paintMusic();
      } else if (audio.paused) startMusic();
      else {
        soundtrackEnabled = false;
        localStorage.setItem('serpentsHandbookMusicEnabled', 'false');
        audio.pause();
      }
    });
    muteButton.addEventListener('click', () => {
      audio.muted = !audio.muted;
      localStorage.setItem('serpentsHandbookMuted', String(audio.muted));
      if (audio.muted) soundtrackEnabled = false;
      else soundtrackEnabled = true;
      localStorage.setItem('serpentsHandbookMusicEnabled', String(soundtrackEnabled));
      paintMusic();
    });
    audio.addEventListener('play', paintMusic);
    audio.addEventListener('pause', paintMusic);
    audio.addEventListener('volumechange', paintMusic);
    audio.addEventListener('error', paintMusic);
    // Duck the handbook soundtrack while the cinematic film uses its own audio.
    document.addEventListener('play', event => {
      if (!(event.target instanceof HTMLVideoElement)) return;
      resumeMusicWhenVideoEnds = soundtrackEnabled && !audio.muted && localStorage.getItem('serpentsHandbookMuted') !== 'true';
      if (!audio.paused) audio.pause();
      paintMusic();
    }, true);
    document.addEventListener('ended', event => {
      if (!(event.target instanceof HTMLVideoElement)) return;
      resumeSoundtrack();
      paintMusic();
    }, true);
    // If a visitor pauses the film manually, return the ambience immediately.
    document.addEventListener('pause', event => {
      if (!(event.target instanceof HTMLVideoElement) || event.target.ended) return;
      resumeSoundtrack();
      paintMusic();
    }, true);
    document.addEventListener('error', event => {
      if (!(event.target instanceof HTMLVideoElement)) return;
      resumeSoundtrack();
      paintMusic();
    }, true);
    // Opening the book is a user gesture: start audio from this direct gesture.
    document.addEventListener('pointerdown', function startOnFirstGesture() {
      if (audio.paused && localStorage.getItem('serpentsHandbookMusicStarted') !== 'true' && localStorage.getItem('serpentsHandbookMuted') !== 'true') {
        soundtrackEnabled = true;
        localStorage.setItem('serpentsHandbookMusicEnabled', 'true');
        startMusic();
      }
    }, { once: true });
    document.addEventListener('keydown', function startOnFirstKey() {
      if (audio.paused && localStorage.getItem('serpentsHandbookMusicStarted') !== 'true' && localStorage.getItem('serpentsHandbookMuted') !== 'true') {
        soundtrackEnabled = true;
        localStorage.setItem('serpentsHandbookMusicEnabled', 'true');
        startMusic();
      }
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

  function showPageTurn(onMidpoint) {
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
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let swapped = false;
      const swapAtMidpoint = () => {
        if (swapped) return;
        swapped = true;
        try { onMidpoint?.(); } catch (error) { console.error('[Serpent Handbook] Page swap failed:', error); }
      };
      overlay.classList.remove('is-turning');
      void overlay.offsetWidth;
      overlay.classList.add('is-turning');
      if (reduced) {
        swapAtMidpoint();
        overlay.classList.remove('is-turning');
        resolve();
        return;
      }
      // Keep the old page visible until the turning leaf covers the spine.
      window.setTimeout(swapAtMidpoint, 390);
      window.setTimeout(() => {
        overlay.classList.remove('is-turning');
        resolve();
      }, 820);
    });
  }

  let journeyModalObserver = null;
  let journeyModalOpened = false;
  function setupJourneyModal() {
    journeyModalObserver?.disconnect();
    const modal = document.getElementById('journeyModal');
    if (!modal) return;
    const dialog = modal.querySelector('.journey-modal-card');
    const sentinel = document.getElementById('journeyModalSentinel');
    journeyModalOpened = !modal.hidden;

    const open = () => {
      if (journeyModalOpened || !modal.isConnected) return;
      journeyModalOpened = true;
      modal.hidden = false;
      modal.removeAttribute('hidden');
      document.body.classList.add('journey-modal-open');
      requestAnimationFrame(() => dialog?.focus({ preventScroll: true }));
      window.removeEventListener('scroll', checkEnd);
      window.removeEventListener('resize', checkEnd);
      journeyModalObserver?.disconnect();
    };

    const checkEnd = () => {
      if (journeyModalOpened || !modal.isConnected) return;
      const doc = document.documentElement;
      const remaining = doc.scrollHeight - (window.scrollY + window.innerHeight);
      const sentinelVisible = sentinel?.isConnected &&
        sentinel.getBoundingClientRect().top <= window.innerHeight + 24;
      if (remaining <= 140 || sentinelVisible) open();
    };

    const close = () => {
      modal.hidden = true;
      modal.setAttribute('hidden', '');
      document.body.classList.remove('journey-modal-open');
    };

    // Use scroll position as the source of truth. IntersectionObserver alone can
    // miss a sentinel after SPA replacement or when the page is restored mid-scroll.
    window.addEventListener('scroll', checkEnd, { passive: true });
    window.addEventListener('resize', checkEnd, { passive: true });
    document.addEventListener('touchend', checkEnd, { passive: true });
    if ('IntersectionObserver' in window && sentinel) {
      journeyModalObserver = new IntersectionObserver(checkEnd, {
        root: null, rootMargin: '0px 0px 24px 0px', threshold: 0
      });
      journeyModalObserver.observe(sentinel);
    }
    // Re-check after layout, fonts, and media dimensions settle. This removes
    // the refresh dependency when a SPA page is injected without a full load.
    [0, 120, 450, 1000].forEach(delay => window.setTimeout(() => {
      if (modal.isConnected) checkEnd();
    }, delay));

    if (!document.documentElement.dataset.journeyModalDelegated) {
      document.documentElement.dataset.journeyModalDelegated = 'true';
      document.addEventListener('click', event => {
        const activeModal = document.getElementById('journeyModal');
        if (activeModal && event.target.closest('[data-journey-close]')) {
          activeModal.hidden = true;
          activeModal.setAttribute('hidden', '');
          document.body.classList.remove('journey-modal-open');
        }
      });
      document.addEventListener('keydown', event => {
        const activeModal = document.getElementById('journeyModal');
        if (event.key === 'Escape' && activeModal && !activeModal.hidden) {
          activeModal.hidden = true;
          activeModal.setAttribute('hidden', '');
          document.body.classList.remove('journey-modal-open');
        }
      });
    }
  }

  let navigationInProgress = false;
  async function navigateTo(url, push = true, animate = true, force = false) {
    const target = new URL(url, window.location.href);
    if (target.origin !== window.location.origin || (!force && target.href === window.location.href) || navigationInProgress) return;
    navigationInProgress = true;
    try {
      const html = await getPageHTML(target.href);
      const parsed = new DOMParser().parseFromString(html, 'text/html');
      const activeFilm = [...document.querySelectorAll('video')].find(video => !video.paused && !video.ended);
      if (activeFilm) {
        activeFilm.pause();
        resumeSoundtrack();
      }
      const incomingChildren = [...parsed.body.children].filter(node =>
        !node.matches('#musicPlayer, #pageTurn, script, #readingCue')
      );

      const swapReadingSurface = () => {
        // Keep the current audio element alive while replacing the page beneath the turning leaf.
        [...document.body.children].forEach(node => {
          if (!node.matches('#musicPlayer, #pageTurn')) node.remove();
        });
        document.body.className = parsed.body.className;
        if (document.body.classList.contains('slytherin-landing')) introOpened = false;
        incomingChildren.forEach(node => document.body.appendChild(document.importNode(node, true)));
        const arrivingMain = document.querySelector('main');
        if (animate && arrivingMain) arrivingMain.classList.add('book-page-entering');
        const persistentPlayer = document.getElementById('musicPlayer');
        if (persistentPlayer) document.body.appendChild(persistentPlayer);
        document.title = parsed.title || document.title;
        if (push) history.pushState({ serpentPage: target.href }, '', target.href);
        studyPage = 1;
        if (document.getElementById('welcomeLetter')) welcomeLetterTurning = false;
        // Reinitialize observers only after the new page and its sentinel are in the DOM.
        setupJourneyModal();
        animateCredits(document);
        installReadingCue();
        installBookControls();
        window.scrollTo({ top: 0, behavior: 'instant' });
      };

      if (animate) await showPageTurn(swapReadingSurface);
      else swapReadingSurface();

      if (document.getElementById('subjectStudy')) {
        await ensureStudyData(target.href);
        renderStudy();
      }
    } catch (error) {
      console.error('[Serpent Handbook] Navigation failed:', error);
      // Native navigation is the safe fallback if fetch/parse fails.
      window.location.assign(target.href);
    } finally {
      navigationInProgress = false;
    }
  }
  window.navigateSerpentTo = navigateTo;

  // Route-level flipbook: each content document is treated as a separate leaf.
  // Interactive controls and links keep their normal behavior; tapping the paper
  // surface, swiping, or using arrow keys turns to the adjacent leaf.
  const BOOK_LEAVES = [
    'index.html', 'welcome.html', 'cinematic-rules.html', 'ooc-rules.html',
    'home.html', 'slytherin.html', 'subjects.html', 'herbology.html',
    'transfiguration.html', 'creatures.html', 'defence.html', 'potions.html',
    'history.html', 'astronomy.html', 'student-guide.html',
    'question-bank.html', 'library.html'
  ];

  function currentBookLeafIndex() {
    const file = location.pathname.split('/').pop() || 'index.html';
    const index = BOOK_LEAVES.indexOf(file);
    return index < 0 ? BOOK_LEAVES.indexOf('home.html') : index;
  }

  function turnBookLeaf(direction) {
    const next = currentBookLeafIndex() + direction;
    if (next < 0 || next >= BOOK_LEAVES.length) return;
    navigateTo(BOOK_LEAVES[next], true, true);
  }

  function installBookControls() {
    document.getElementById('bookTurnControls')?.remove();
    if (document.body.classList.contains('slytherin-landing')) return;
    const index = currentBookLeafIndex();
    const controls = document.createElement('nav');
    controls.id = 'bookTurnControls';
    controls.className = 'book-turn-controls';
    controls.setAttribute('aria-label', 'Balik halaman buku');
    controls.innerHTML = `
      <button type="button" class="book-turn-btn book-turn-prev" aria-label="Halaman sebelumnya" ${index <= 0 ? 'disabled' : ''}>
        <span aria-hidden="true">‹</span><small>SEBELUMNYA</small>
      </button>
      <span class="book-turn-count">${String(index + 1).padStart(2,'0')} / ${String(BOOK_LEAVES.length).padStart(2,'0')}</span>
      <button type="button" class="book-turn-btn book-turn-next" aria-label="Halaman berikutnya" ${index >= BOOK_LEAVES.length - 1 ? 'disabled' : ''}>
        <span aria-hidden="true">›</span><small>BERIKUTNYA</small>
      </button>`;
    document.body.appendChild(controls);
    controls.querySelector('.book-turn-prev')?.addEventListener('click', () => turnBookLeaf(-1));
    controls.querySelector('.book-turn-next')?.addEventListener('click', () => turnBookLeaf(1));
  }

  function installBookGestures() {
    if (document.documentElement.dataset.bookGesturesInstalled) return;
    document.documentElement.dataset.bookGesturesInstalled = 'true';
    let startX = 0, startY = 0, startedOnPaper = false, suppressPaperClick = false;
    const interactive = 'a,button,input,select,textarea,video,audio,[role="button"],[contenteditable="true"],[data-journey-close],#journeyModal,#welcomeLetter,#bookIntro,.music-player,.reading-rail,.book-turn-controls';
    document.addEventListener('pointerdown', event => {
      const main = event.target.closest('main');
      startedOnPaper = !!main && !event.target.closest(interactive);
      startX = event.clientX;
      startY = event.clientY;
    }, { passive: true });
    document.addEventListener('pointerup', event => {
      if (!startedOnPaper) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      startedOnPaper = false;
      if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        suppressPaperClick = true;
        turnBookLeaf(dx < 0 ? 1 : -1);
        window.setTimeout(() => { suppressPaperClick = false; }, 350);
      }
    }, { passive: true });
    document.addEventListener('click', event => {
      if (suppressPaperClick) { suppressPaperClick = false; return; }
      const main = event.target.closest('main');
      if (!main || event.target.closest(interactive) || window.getSelection()?.toString()) return;
      if (document.body.classList.contains('slytherin-landing')) return;
      const bounds = main.getBoundingClientRect();
      const midpoint = bounds.left + bounds.width / 2;
      turnBookLeaf(event.clientX >= midpoint ? 1 : -1);
    });
    document.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target.closest('input,textarea,select,[contenteditable="true"]')) return;
      if (event.key === 'ArrowRight') { event.preventDefault(); turnBookLeaf(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); turnBookLeaf(-1); }
    });
  }

  installBookGestures();

  function getReadingSections() {
    return [...document.querySelectorAll('main > section, main .onboarding-next, main .study-integration, main .lesson-nav-bottom')]
      .filter(node => node.getClientRects().length > 0);
  }
  function installReadingCue() {
    document.getElementById('readingRail')?.remove();
    if (document.body.classList.contains('slytherin-landing')) return;
    const rail = document.createElement('nav');
    rail.id = 'readingRail';
    rail.className = 'reading-rail';
    rail.setAttribute('aria-label', 'Navigasi halaman');
    rail.innerHTML = `
      <button type="button" class="reading-rail-btn" data-reading-dir="prev" aria-label="Ke bagian paling atas halaman" title="Ke bagian paling atas halaman">
        <span class="reading-rail-arrow">↑</span><span class="reading-rail-label">KE ATAS</span>
      </button>
      <span class="reading-rail-divider"></span>
      <button type="button" class="reading-rail-btn" data-reading-dir="next" aria-label="Ke bagian paling bawah halaman" title="Ke bagian paling bawah halaman">
        <span class="reading-rail-arrow">↓</span><span class="reading-rail-label">KE BAWAH</span>
      </button>`;
    document.body.appendChild(rail);
    updateReadingRail();
  }
  function updateReadingRail() {
    const rail = document.getElementById('readingRail');
    if (!rail) return;
    const sections = getReadingSections();
    const current = sections.reduce((best, section, index) => {
      const top = section.getBoundingClientRect().top;
      return top <= 150 ? index : best;
    }, 0);
    const prev = rail.querySelector('[data-reading-dir="prev"]');
    const next = rail.querySelector('[data-reading-dir="next"]');
    if (prev) prev.disabled = window.scrollY < 80;
    if (next) next.disabled = current >= sections.length - 1 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 100;
  }
  window.addEventListener('scroll', updateReadingRail, { passive: true });
  window.addEventListener('popstate', () => navigateTo(location.href, false, false, true));

  let welcomeLetterTurning = false;
  const openFromWelcomeLetter = () => {
    const letter = document.getElementById('welcomeLetter');
    if (!letter || welcomeLetterTurning) return;
    welcomeLetterTurning = true;
    letter.classList.add('letter-is-writing');
    letter.setAttribute('aria-busy', 'true');
    document.querySelector('.letter-interaction-hint')?.classList.add('is-fading');
    window.setTimeout(() => navigateTo('cinematic-rules.html', true, true), 1450);
  };
  document.addEventListener('click', event => {
    if (!event.target.closest('#welcomeLetter')) return;
    event.preventDefault();
    openFromWelcomeLetter();
  });
  document.addEventListener('keydown', event => {
    const letter = event.target.closest('#welcomeLetter');
    if (!letter || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    openFromWelcomeLetter();
  });

  // Warm a page on pointer/focus intent for quicker page turns.
  const prefetchIntent = event => {
    const link = event.target.closest?.('a[href]');
    if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
    const href = link.getAttribute('href');
    if (!href || !/\.html(?:[?#].*)?$/i.test(href)) return;
    const target = new URL(href, location.href);
    if (target.origin === location.origin) prefetchPage(target.href);
  };
  document.addEventListener('pointerover', prefetchIntent, { passive: true });
  document.addEventListener('focusin', prefetchIntent);

  document.addEventListener('click', event => {
    const railButton = event.target.closest('[data-reading-dir]');
    if (railButton) {
      if (railButton.dataset.readingDir === 'next') {
        // Down control always jumps to the absolute bottom of the current page.
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
      } else {
        // Up control always returns to the absolute top of the current page.
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const openCover = event.target.closest('#openBook, #skipIntro');
    if (openCover) {
      revealLanding(openCover.id === 'skipIntro');
      return;
    }
    const continueCover = event.target.closest('#enterHandbook');
    if (continueCover) { event.preventDefault(); navigateTo('home.html'); return; }
    const discover = event.target.closest('#discoverHouse');
    if (discover) { event.preventDefault(); document.getElementById('houseIntro')?.scrollIntoView({behavior:'smooth'}); return; }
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
    navigateTo(target.href, true, true);
  });



  document.addEventListener('input', event => {
    if (event.target.id === 'studySearch') { studyPage = 1; updateQuestionList(); }
    if (event.target.id === 'ruleSearch') {
      const q = event.target.value.toLocaleLowerCase('id');
      let shown = 0;
      document.querySelectorAll('.rule-card').forEach(card => {
        const visible = (card.dataset.rule || '').toLocaleLowerCase('id').includes(q);
        card.hidden = !visible;
        if (visible) shown++;
      });
      document.querySelectorAll('.rules-group').forEach(group => {
        group.hidden = !group.querySelector('.rule-card:not([hidden])');
      });
      const count = document.getElementById('ruleCount');
      if (count) count.textContent = shown + ' aturan ditampilkan';
    }
  });
  document.addEventListener('change', event => {
    if (event.target.id === 'studyRange') { studyPage = 1; updateQuestionList(); }
    if (event.target.id === 'lessonJump' && event.target.value) navigateTo(event.target.value, true);
  });


  // First-load book opening: click the serpent/book to animate the cover and curtains.
  let introOpened = false;
  function revealLanding(skipAnimation = false) {
    const intro = document.getElementById('bookIntro');
    if (introOpened || !intro) return;
    introOpened = true;
    prefetchPage('welcome.html');
    if (audio && audio.paused) {
      audio.play().catch(() => {});
    }
    const proceedToWelcome = () => navigateTo('welcome.html', true, true);
    if (skipAnimation) {
      intro.classList.add('is-hidden');
      window.setTimeout(proceedToWelcome, 260);
      return;
    }
    intro.classList.add('is-opening');
    // The serpent releases the cover; once the book opens, the first readable page is the welcome letter.
    window.setTimeout(proceedToWelcome, 2350);
  }

  setupJourneyModal();
  installBookControls();
  renderStudy();
})();