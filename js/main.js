document.querySelectorAll('.hero-video[data-videos]').forEach(function (video) {
  var list = video.dataset.videos.split(',').map(function (source) {
    return source.trim();
  });
  var hero = video.parentElement;
  var i = 0;
  var paused = false;

  // Build the controls
  var controls = document.createElement('div');
  controls.className = 'hero-controls';

  var pauseBtn = document.createElement('button');
  pauseBtn.type = 'button';
  pauseBtn.className = 'hero-pause';
  pauseBtn.setAttribute('aria-label', 'Pause video');
  pauseBtn.textContent = '❚❚';
  controls.appendChild(pauseBtn);

  var dotsBox = document.createElement('div');
  dotsBox.className = 'hero-dots';
  var dots = list.map(function (_, n) {
    var d = document.createElement('button');
    d.type = 'button';
    d.className = 'dot';
    d.setAttribute('aria-label', 'Show video ' + (n + 1));
    d.addEventListener('click', function () { goTo(n); });
    dotsBox.appendChild(d);
    return d;
  });
  controls.appendChild(dotsBox);
    var captions = (video.dataset.captions || '').split(',').map(function (s) { return s.trim(); });
  var caption = document.createElement('span');
  caption.className = 'hero-caption';
  controls.appendChild(caption);
  hero.appendChild(controls);

  // Playing
    function showDot() {
    dots.forEach(function (d, n) {
      d.classList.toggle('active', n === i);
    });
    caption.textContent = captions[i] || '';
  }

  function playCurrent() {
    video.src = list[i];
    video.play().catch(function () {});
    showDot();
  }

  function goTo(n) {
    video.classList.add('fade');
    setTimeout(function () {
      i = n;
      setPaused(false);
      playCurrent();
      video.classList.remove('fade');
    }, 400);
  }

  function setPaused(state) {
    paused = state;
    pauseBtn.textContent = paused ? '▶' : '❚❚';
    pauseBtn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
    if (paused) { video.pause(); } else { video.play().catch(function () {}); }
  }

  pauseBtn.addEventListener('click', function () { setPaused(!paused); });

  video.addEventListener('ended', function () {
    goTo((i + 1) % list.length);
  });

  showDot();

  function startVideo() {
    window.setTimeout(playCurrent, 1000);
  }

  if (document.readyState === 'complete') {
    startVideo();
  } else {
    window.addEventListener('load', startVideo, { once: true });
  }
});