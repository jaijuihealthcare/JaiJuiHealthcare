export function initPageMotion() {
  if (typeof window === 'undefined') return;

  // 1. Top Page-Load Progress Bar (.progress-load-page parity)
  const loadBar = document.getElementById('yum-page-load-bar');
  if (loadBar) {
    requestAnimationFrame(() => {
      loadBar.style.width = '72%';
    });
    const finishBar = () => {
      loadBar.style.width = '100%';
      window.setTimeout(() => {
        loadBar.style.opacity = '0';
      }, 320);
    };
    if (document.readyState === 'complete') {
      finishBar();
    } else {
      window.addEventListener('load', finishBar, { once: true });
    }
  }

  // 2. Staggered Scroll Reveal (<motion-effect> parity)
  const revealNodes = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    revealNodes.forEach((node) => node.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          const delay = el.dataset.revealDelay;
          if (delay) {
            el.style.setProperty('--reveal-delay', `${delay}ms`);
          }
          el.classList.add('is-revealed');
          observer.unobserve(el);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealNodes.forEach((node) => observer.observe(node));
}
