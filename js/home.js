// HERO carousel (auto + manual)
document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('heroCarousel');
  if (!root) return;

  const slides = [...root.querySelectorAll('.slide')];
  const dotsWrap = root.querySelector('.dots');
  const prev = root.querySelector('.c-prev');
  const next = root.querySelector('.c-next');

  // dots
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.addEventListener('click', () => go(i));
    dotsWrap.appendChild(b);
  });
  const dots = [...dotsWrap.querySelectorAll('button')];

  let i = 0, timer;
  const setActive = (idx) => {
    slides.forEach(s => s.classList.remove('is-active'));
    dots.forEach(d => d.classList.remove('is-active'));
    slides[idx].classList.add('is-active');
    dots[idx].classList.add('is-active');
  };
  const go = (idx) => {
    i = (idx + slides.length) % slides.length;
    setActive(i);
    reset();
  };
  const nextSlide = () => go(i+1);
  const reset = () => { clearInterval(timer); timer = setInterval(nextSlide, 5000); };

  prev.addEventListener('click', () => go(i-1));
  next.addEventListener('click', () => go(i+1));

  setActive(0);
  reset();

  // Testimonials slider
  const t = document.getElementById('tSlider');
  if (t) {
    const track = t.querySelector('.t-track');
    const cards = t.querySelectorAll('.t-card');
    let n = 0;
    const to = (k) => {
      n = (k + cards.length) % cards.length;
      track.style.transform = `translateX(-${n * 100}%)`;
    };
    t.querySelector('.t-prev').addEventListener('click', () => to(n-1));
    t.querySelector('.t-next').addEventListener('click', () => to(n+1));
    setInterval(()=>to(n+1), 7000);
  }
});

<script>
  document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.alert-ticker')) {
      document.body.classList.add('has-banner');
    }
  });
</script>
