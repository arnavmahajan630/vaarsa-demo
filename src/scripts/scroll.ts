import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduced) {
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

  // Story panels: gentle reveal on scroll
  document.querySelectorAll<HTMLElement>('.story-panel').forEach((panel) => {
    const img = panel.querySelector<HTMLElement>('.story-img');
    const copy = panel.querySelector<HTMLElement>('.story-copy');

    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.12, yPercent: 4 },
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
        y: 32,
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

  // Signature dishes horizontal pin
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
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'power2.out',
      delay: (i % 4) * 0.05,
      scrollTrigger: {
        trigger: tile,
        start: 'top 88%',
        toggleActions: 'play none none reverse',
      },
    });
  });

  ScrollTrigger.refresh();
}
