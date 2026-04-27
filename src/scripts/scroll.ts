import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Wait for loader to finish before instantiating ScrollTriggers / Lenis,
// so layout measurements happen on the unlocked body.
const start = () => {
  if (!reduced) initSmoothScroll();
  initAnimations();
};

if (document.getElementById('loader')) {
  window.addEventListener('vaarsa:loaded', start, { once: true });
} else {
  start();
}

function initSmoothScroll() {
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  });

  // Bridge Lenis ↔ ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Anchor links use Lenis for buttery-smooth jumps
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -20, duration: 1.2 });
    });
  });
}

function initAnimations() {
  if (reduced) return;
  gsap.registerPlugin(ScrollTrigger);

  // Hero parallax + fade
  const heroInner = document.getElementById('hero-inner');
  if (heroInner) {
    gsap.to(heroInner, {
      yPercent: -10,
      scale: 1.06,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '#top',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  // Story panels: image scrub + copy stagger
  document.querySelectorAll<HTMLElement>('.story-panel').forEach((panel) => {
    const img = panel.querySelector<HTMLElement>('.story-img');
    const copy = panel.querySelector<HTMLElement>('.story-copy');

    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.18, yPercent: 4 },
        {
          scale: 1,
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: panel,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }

    if (copy) {
      gsap.from(copy.children, {
        y: 36,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: panel,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });
    }
  });

  // Section heading reveal
  document.querySelectorAll<HTMLElement>('section h2').forEach((h) => {
    gsap.from(h, {
      y: 40,
      opacity: 0,
      filter: 'blur(8px)',
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: h,
        start: 'top 82%',
        toggleActions: 'play none none reverse',
      },
    });
  });

  // Stats strip count-up
  document.querySelectorAll<HTMLElement>('.stat-num').forEach((el) => {
    const target = parseFloat(el.dataset.value || '0');
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent =
          target % 1 === 0
            ? String(Math.round(obj.v))
            : obj.v.toFixed(1);
      },
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none reset',
      },
    });
  });

  // Signature dishes horizontal pin (desktop)
  const setupDishes = () => {
    const pin = document.getElementById('dishes-pin');
    const track = document.getElementById('dishes-track');
    if (!pin || !track) return;

    if (window.matchMedia('(min-width: 768px)').matches) {
      const distance = () => track.scrollWidth - window.innerWidth + 64;
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          pin: true,
          start: 'top top',
          end: () => `+=${distance()}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    } else {
      track.classList.remove('absolute', 'inset-y-0', 'left-0', 'flex', 'items-center');
      track.classList.add('flex', 'flex-col', 'gap-10', 'py-6');
      pin.style.height = 'auto';
    }
  };
  setupDishes();

  // Gallery tile reveal
  gsap.utils.toArray<HTMLElement>('.gallery-tile').forEach((tile, i) => {
    gsap.from(tile, {
      y: 50,
      opacity: 0,
      duration: 0.95,
      ease: 'power2.out',
      delay: (i % 4) * 0.06,
      scrollTrigger: {
        trigger: tile,
        start: 'top 88%',
        toggleActions: 'play none none reverse',
      },
    });
  });

  // Marquee — infinite horizontal loop
  document.querySelectorAll<HTMLElement>('.marquee-track').forEach((track) => {
    const w = track.scrollWidth / 2;
    gsap.to(track, {
      x: -w,
      duration: 28,
      ease: 'none',
      repeat: -1,
    });
  });

  // Magnetic CTAs
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const strength = 0.35;
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * strength;
      const y = (e.clientY - r.top - r.height / 2) * strength;
      gsap.to(el, { x, y, duration: 0.4, ease: 'power3.out' });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    });
  });

  ScrollTrigger.refresh();
}
