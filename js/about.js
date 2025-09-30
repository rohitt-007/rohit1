/**
 * Auto-scroll any .marquee:
 * - Duplicates its .track content so it loops seamlessly
 * - Reads optional speed from data-speed (px/sec). Default: 32
 * - Pauses on hover (desktop)
 */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.marquee').forEach((marquee) => {
    const speed = Number(marquee.dataset.speed) || 32;
    const track = marquee.querySelector('.track');
    if (!track) return;

    // Duplicate content once for looping
    track.innerHTML = track.innerHTML + track.innerHTML;

    let x = 0;
    let raf;
    let last = performance.now();
    let paused = false;

    const step = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!paused) {
        x -= speed * dt;
        // reset when scrolled half (because we doubled content)
        const resetAt = track.scrollWidth / 2;
        if (Math.abs(x) >= resetAt) x += resetAt;
        track.style.transform = `translateX(${x * -1}px)`;
      }
      raf = requestAnimationFrame(step);
    };

    // Pause on hover
    marquee.addEventListener('mouseenter', () => paused = true);
    marquee.addEventListener('mouseleave', () => paused = false);

    // Start
    raf = requestAnimationFrame(step);
  });
});
