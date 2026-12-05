document.getElementById('year').textContent = new Date().getFullYear();

const demos = document.querySelectorAll('.hero-demo video');
demos.forEach(function (video) {
  const controls = video.closest('.hero-demo').querySelector('.demo-controls');
  const play = controls.querySelector('[data-play]');
  const sound = controls.querySelector('[data-sound]');
  const playLabel = play.textContent;
  const soundLabel = sound.textContent;
  function syncControls() {
    play.textContent = video.paused ? playLabel : play.dataset.pause;
    sound.textContent = video.muted || video.volume === 0 ? soundLabel : sound.dataset.mute;
  }
  function start() {
    video.play().catch(syncControls);
  }
  video.addEventListener('play', syncControls);
  video.addEventListener('pause', syncControls);
  video.addEventListener('volumechange', syncControls);
  play.addEventListener('click', function () { if (video.paused) start(); else video.pause(); });
  sound.addEventListener('click', function () {
    const enable = video.muted || video.volume === 0;
    video.muted = !enable;
    if (enable) {
      demos.forEach(function (other) { if (other !== video) other.muted = true; });
      video.volume = 1;
      if (video.paused) start();
    }
  });
  const credit = video.querySelector('track[default]');
  if (credit) credit.track.mode = 'showing';
  controls.hidden = false;
  video.controls = false;
  syncControls();
});

// Links to a setup guide must also reveal it if the visitor collapsed it.
document.querySelectorAll('a[href="#usb-setup"], a[href="#xplane-setup"], a[href="#condor-setup"]').forEach(function (link) {
  link.addEventListener('click', function () {
    document.querySelector(link.getAttribute('href')).open = true;
  });
});

// Click-to-load YouTube: keeps the page fast and sets no cookies until the user plays.
document.querySelectorAll('.video-thumb').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var id = btn.dataset.yt;
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1';
    frame.title = btn.getAttribute('aria-label') || 'AirHorizon video';
    frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
    frame.allowFullscreen = true;
    var stage = document.createElement('div');
    stage.className = 'video-stage';
    stage.appendChild(frame);
    btn.replaceWith(stage);
  }, { once: true });
});
