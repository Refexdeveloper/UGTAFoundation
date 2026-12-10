import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SELECTOR = 'h1, h2, h3, p, .scroll-rise';

export default function TextRise() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (CSS.supports('animation-timeline: view()')) return undefined;

    const main = document.querySelector('main');
    if (!main) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.inview = 'true';
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    );

    const watch = () => {
      main.querySelectorAll<HTMLElement>(SELECTOR).forEach((node) => {
        if (node.classList.contains('animate-fadeUp')) return;
        if (node.dataset.inview === 'true') return;
        io.observe(node);
      });
    };

    watch();
    const mo = new MutationObserver(watch);
    mo.observe(main, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
