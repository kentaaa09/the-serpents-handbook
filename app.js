const menuButton=document.getElementById('menuButton');const siteNav=document.getElementById('siteNav');if(menuButton&&siteNav){menuButton.addEventListener('click',()=>{const open=siteNav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});siteNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{siteNav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));}

// Shared background music. Browsers may block sound until the visitor interacts.
(() => {
  const audio = document.getElementById('handbookMusic');
  const player = document.getElementById('musicPlayer');
  const playButton = document.getElementById('musicToggle');
  const muteButton = document.getElementById('musicMute');
  const state = document.getElementById('musicState');
  if (!audio || !player || !playButton || !muteButton || !state) return;

  const savedMute = localStorage.getItem('serpentsHandbookMuted');
  audio.muted = savedMute === 'true';
  audio.volume = 0.38;

  const paint = () => {
    const playing = !audio.paused;
    player.classList.toggle('is-playing', playing);
    playButton.textContent = playing ? 'Ⅱ' : '▶';
    playButton.setAttribute('aria-label', playing ? 'Jeda musik' : 'Putar musik');
    playButton.title = playing ? 'Jeda musik' : 'Putar musik';
    muteButton.textContent = audio.muted ? '×' : '♫';
    muteButton.setAttribute('aria-label', audio.muted ? 'Aktifkan suara musik' : 'Mute musik');
    muteButton.title = audio.muted ? 'Aktifkan suara musik' : 'Mute musik';
    state.textContent = audio.muted ? 'MUSIC MUTED' : playing ? 'NOW PLAYING' : 'MUSIC PAUSED';
  };

  const start = async () => {
    try {
      await audio.play();
      localStorage.setItem('serpentsHandbookMusicStarted', 'true');
    } catch (_) {
      state.textContent = 'PRESS PLAY TO LISTEN';
    }
    paint();
  };

  playButton.addEventListener('click', async () => {
    if (audio.paused) await start();
    else { audio.pause(); paint(); }
  });

  muteButton.addEventListener('click', () => {
    audio.muted = !audio.muted;
    localStorage.setItem('serpentsHandbookMuted', String(audio.muted));
    paint();
  });

  audio.addEventListener('play', paint);
  audio.addEventListener('pause', paint);
  audio.addEventListener('volumechange', paint);

  // Once the visitor has started the soundtrack, try to continue it on other pages.
  if (localStorage.getItem('serpentsHandbookMusicStarted') === 'true') start();
  else {
    const firstGesture = () => {
      document.removeEventListener('pointerdown', firstGesture);
      document.removeEventListener('keydown', firstGesture);
      start();
    };
    document.addEventListener('pointerdown', firstGesture, { once: true });
    document.addEventListener('keydown', firstGesture, { once: true });
  }
  paint();
})();
