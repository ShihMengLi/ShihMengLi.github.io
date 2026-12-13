// Keep native controls when scripting or automatic visibility tracking is unavailable.
if ('IntersectionObserver' in window) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('.demo video').forEach(video => {
    const button = document.createElement('button');
    button.type = 'button';
    const title = video.closest('article').querySelector('h3').textContent;
    let userPaused = false;

    function updateButton() {
      button.classList.toggle('playing', !video.paused);
      button.setAttribute('aria-label', (video.paused ? 'Play ' : 'Pause ') + title);
    }

    function play() {
      video.play().catch(updateButton);
    }

    function toggle() {
      userPaused = !video.paused;
      if (userPaused) video.pause();
      else play();
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!userPaused && !reducedMotion.matches) play();
    });

    video.addEventListener('play', updateButton);
    video.addEventListener('pause', updateButton);
    video.addEventListener('click', toggle);
    button.addEventListener('click', toggle);
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) video.pause();
    });
    updateButton();
    video.controls = false;
    video.after(button);
    observer.observe(video);
  });
}
