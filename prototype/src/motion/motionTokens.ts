import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const MOTION_TOKENS = {
  duration: {
    fast: 0.35,
    normal: 0.75,
    editorial: 1.05,
    slow: 1.4,
    portal: 1.6,
  },
  ease: {
    editorial: 'power3.out',
    smooth: 'power2.out',
    curtain: 'cubic-bezier(0.76, 0, 0.24, 1)',
  },
  parallax: {
    subtle: 8,
    medium: 14,
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Coordinates section-specific GSAP & ScrollTrigger choreography inside a scoped container.
 * Uses transform/clipPath-based reveals so no element is ever trapped at opacity: 0.
 */
export function initScrollChoreography(container: HTMLElement | null): () => void {
  if (!container || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    // 1. Editorial text / line reveals
    gsap.utils.toArray<HTMLElement>('[data-reveal="line"]').forEach((el) => {
      gsap.from(el, {
        y: 26,
        duration: MOTION_TOKENS.duration.editorial,
        ease: MOTION_TOKENS.ease.editorial,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    });

    // 2. Staggered editorial groups (metrics, spec rows, gallery items)
    gsap.utils.toArray<HTMLElement>('[data-reveal="stagger-group"]').forEach((group) => {
      const children = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
      if (!children.length) return;
      gsap.from(children, {
        y: 20,
        duration: MOTION_TOKENS.duration.normal,
        stagger: 0.08,
        ease: MOTION_TOKENS.ease.editorial,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: group,
          start: 'top 88%',
          once: true,
        },
      });
    });

    // 3. Directional & architectural clip-path reveals (varied per section)
    const clipPresets: Record<string, string> = {
      clip: 'inset(14% 0% 0% 0%)',
      'clip-left': 'inset(0% 18% 0% 0%)',
      'clip-right': 'inset(0% 0% 0% 18%)',
      'clip-center': 'inset(6% 10% 6% 10%)',
    };

    Object.entries(clipPresets).forEach(([key, fromClip]) => {
      gsap.utils.toArray<HTMLElement>(`[data-reveal="${key}"]`).forEach((el) => {
        const delay = Number(el.dataset.revealDelay) || 0;
        gsap.from(el, {
          clipPath: fromClip,
          duration: MOTION_TOKENS.duration.slow,
          delay,
          ease: MOTION_TOKENS.ease.editorial,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });
    });

    // 4. Image scale & crop transitions on scroll entry
    gsap.utils.toArray<HTMLElement>('[data-reveal="scale-crop"]').forEach((el) => {
      gsap.from(el, {
        scale: 1.1,
        duration: MOTION_TOKENS.duration.slow,
        ease: MOTION_TOKENS.ease.smooth,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    });

    // 5. Architectural line & hairline drawing
    gsap.utils.toArray<HTMLElement>('[data-reveal="draw"]').forEach((el) => {
      gsap.from(el, {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: MOTION_TOKENS.duration.editorial,
        ease: MOTION_TOKENS.ease.editorial,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      });
    });

    // 6. Scroll-linked vertical parallax
    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      const amount = Number(el.dataset.parallax) || MOTION_TOKENS.parallax.subtle;
      gsap.fromTo(
        el,
        { yPercent: -amount / 2 },
        {
          yPercent: amount / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });
  }, container);

  return () => ctx.revert();
}
