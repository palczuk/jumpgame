// Caminhos dos arquivos de musica e efeitos sonoros do jogo.
window.GameAudioFiles = {
  music: 'assets/audio/trilhasonora.mp3?v=2',
  lukeIntro: 'assets/audio/superlucas.mp3',
  jumpMasterIntro: 'assets/audio/jumpmaster.mp3',
  superSkinnyIntro: 'assets/audio/superskinny-intro.mp3',
  ssg12Intro: 'assets/audio/ssg12november.mp3',
  pacoIntro: 'assets/audio/paco.mp3',
  enemyFire: 'assets/audio/boladefogo.mp3',
  enemyDefeat: 'assets/audio/enemydied.mp3',
  throw: 'assets/audio/lancamento.mp3',
  coin: 'assets/audio/moeda.mp3',
  jump: 'assets/audio/jump.mp3',
  dead: 'assets/audio/dead.mp3'
};

// Reproduz musica em loop e efeitos uma vez ou a cada acao.
window.GameAudio = (() => {
  const effects = new Map();
  const musicButton = document.getElementById('music-toggle');
  let music;
  let musicDisabled = false;
  let musicFailed = false;

  function updateMusicButton() {
    const playing = Boolean(music && !music.paused && !music.error);
    musicButton.setAttribute('aria-pressed', String(playing));
    musicButton.textContent = window.GameI18n.t(musicFailed ? 'musicRetry' : 'music');
  }

  function startMusic(showFailure = false) {
    const src = window.GameAudioFiles.music;
    if (!src || musicDisabled) return Promise.resolve();
    if (!music) {
      music = new Audio(src);
      music.loop = true;
      music.volume = 0.85;
      music.preload = 'auto';
      music.addEventListener('playing', () => {
        musicFailed = false;
        updateMusicButton();
      });
      music.addEventListener('pause', updateMusicButton);
      music.addEventListener('error', () => {
        musicFailed = true;
        updateMusicButton();
      });
    }
    if (music.error) music.load();
    if (!music.paused) return Promise.resolve();
    return music.play().catch(() => {
      if (showFailure) musicFailed = true;
      updateMusicButton();
    });
  }

  function play(name, volume = 0.8) {
    const src = window.GameAudioFiles[name];
    if (!src) return;
    let sound = effects.get(name);
    if (!sound) {
      sound = new Audio(src);
      sound.preload = 'auto';
      effects.set(name, sound);
    }
    sound.currentTime = 0;
    sound.volume = volume;
    sound.play().catch(() => {});
  }

  function playOnce(name, volume = 0.55) {
    const src = window.GameAudioFiles[name];
    if (!src) return;
    let sound = effects.get(name);
    if (!sound) {
      sound = new Audio(src);
      sound.preload = 'auto';
      sound.loop = false;
      effects.set(name, sound);
    }
    sound.loop = false;
    sound.currentTime = 0;
    sound.volume = volume;
    sound.play().catch(() => {});
  }

  musicButton.addEventListener('click', () => {
    musicDisabled = musicButton.getAttribute('aria-pressed') === 'true';
    if (musicDisabled) music.pause();
    else startMusic(true);
  });
  // O botao tem seu proprio gesto de reproducao e pode desligar a trilha.
  for (const event of ['pointerdown', 'pointerup', 'click', 'keydown']) {
    window.addEventListener(event, event => {
      if (event.target !== musicButton) startMusic();
    }, { capture: true });
  }
  return { play, playOnce, startMusic, updateMusicButton };
})();
