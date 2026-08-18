// Home carousel and testimonials slider.
document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('heroCarousel');

  if (root) {
    const slides = [...root.querySelectorAll('.slide')];
    const dotsWrap = root.querySelector('.dots');
    const prev = root.querySelector('.c-prev');
    const next = root.querySelector('.c-next');
    let current = 0;
    let timer;

    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Show slide ${index + 1}`);
      dot.addEventListener('click', () => goTo(index));
      dotsWrap.appendChild(dot);
    });

    const dots = [...dotsWrap.querySelectorAll('button')];

    const setActive = (index) => {
      slides.forEach((slide) => slide.classList.remove('is-active'));
      dots.forEach((dot) => dot.classList.remove('is-active'));
      slides[index].classList.add('is-active');
      dots[index].classList.add('is-active');
    };

    const goTo = (index) => {
      current = (index + slides.length) % slides.length;
      setActive(current);
      resetTimer();
    };

    const nextSlide = () => goTo(current + 1);
    const resetTimer = () => {
      clearInterval(timer);
      timer = setInterval(nextSlide, 5000);
    };

    prev.addEventListener('click', () => goTo(current - 1));
    next.addEventListener('click', () => goTo(current + 1));

    setActive(0);
    resetTimer();
  }

  const testimonialSlider = document.getElementById('tSlider');
  if (!testimonialSlider) return;

  const track = testimonialSlider.querySelector('.t-track');
  const cards = [...testimonialSlider.querySelectorAll('.t-card')];
  const prev = testimonialSlider.querySelector('.t-prev');
  const next = testimonialSlider.querySelector('.t-next');
  let active = 0;

  const goToTestimonial = (index) => {
    active = (index + cards.length) % cards.length;
    track.style.transform = `translateX(-${active * 100}%)`;
  };

  prev.addEventListener('click', () => goToTestimonial(active - 1));
  next.addEventListener('click', () => goToTestimonial(active + 1));
  setInterval(() => goToTestimonial(active + 1), 7000);
});
