// Keep a normal YouTube link when JavaScript is unavailable.
document.querySelectorAll('.video-launch').forEach((videoLink) => {
  const videoId = videoLink.dataset.videoId || 'Hcep4RRqKKI';
  const videoTitle = videoLink.dataset.videoTitle || 'AirHorizon with X-Plane 12: live readings and Director Mode';
  const playButton = document.createElement('button');
  playButton.className = videoLink.className;
  playButton.type = 'button';
  const playLabel = videoLink.getAttribute('aria-label') || `Play ${videoTitle}`;
  playButton.setAttribute('aria-label', playLabel);
  playButton.append(...videoLink.childNodes);
  videoLink.replaceWith(playButton);
  playButton.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&playsinline=1`;
    frame.title = videoTitle;
    frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    playButton.replaceWith(frame);
    frame.focus();
  }, { once: true });
});
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
