'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const EASE = 'cubic-bezier(.16, 1, .3, 1)';

const REVEAL_SELECTORS = [
  'main > div > section',
  'main > section:not(#top)',
  'main section > div > h2',
  'main figure',
  'main ul > li',
  'main form',
  '.infra-card',
  '.complex-card',
  '.amenities-strip'
].join(', ');

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const progress = document.getElementById('scroll-progress');
    let raf = 0;

    const updateProgress = () => {
      raf = 0;
      if (!progress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const scheduleProgress = () => {
      if (!raf) raf = requestAnimationFrame(updateProgress);
    };

    window.addEventListener('scroll', scheduleProgress, { passive: true });
    window.addEventListener('resize', scheduleProgress, { passive: true });
    updateProgress();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('scroll', scheduleProgress);
        window.removeEventListener('resize', scheduleProgress);
      };
    }

    const vh = window.innerHeight;
    const animations: Animation[] = [];
    const seen = new Set<Element>();
    const waiting = new Map<Element, () => void>();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          const trigger = waiting.get(entry.target);
          if (trigger) {
            trigger();
            waiting.delete(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );

    const candidates = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS));

    candidates.forEach((el) => {
      if (seen.has(el) || el.closest('header') || el.closest('dialog')) return;
      const rect = el.getBoundingClientRect();
      if (rect.height === 0 || rect.top < vh * 0.94) return;
      seen.add(el);

      const parent = el.parentElement;
      const siblings = parent ? Array.from(parent.children).filter((child) => child.tagName === el.tagName) : [];
      const siblingIndex = siblings.length > 1 ? siblings.indexOf(el) : 0;
      const delay = Math.min(Math.max(siblingIndex, 0), 4) * 75;

      const isMedia = el.tagName === 'FIGURE' || el.matches('.infra-card');
      const frames: Keyframe[] = isMedia
        ? [
            { opacity: 0, transform: 'translateY(24px) scale(0.982)' },
            { opacity: 1, transform: 'none' }
          ]
        : [
            { opacity: 0, transform: 'translateY(22px)' },
            { opacity: 1, transform: 'none' }
          ];

      const anim = el.animate(frames, {
        duration: isMedia ? 820 : 720,
        delay,
        easing: EASE,
        fill: 'backwards'
      });
      anim.pause();
      animations.push(anim);
      waiting.set(el, () => anim.play());
      io.observe(el);
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', scheduleProgress);
      window.removeEventListener('resize', scheduleProgress);
      io.disconnect();
      waiting.clear();
      animations.forEach((anim) => anim.cancel());
    };
  }, [pathname]);

  return <div id="scroll-progress" className="progress" aria-hidden="true" />;
}
