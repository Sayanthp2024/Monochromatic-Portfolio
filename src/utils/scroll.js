let lenisInstance = null;

export function setLenisInstance(instance) {
  lenisInstance = instance;
}

export function getLenisInstance() {
  return lenisInstance;
}

/**
 * Smoothly scrolls to a CSS selector, element, or numeric offset via Lenis.
 * Falls back to native smooth scroll if Lenis is unavailable.
 */
export function scrollToTarget(target, options = {}) {
  const { offset = 0, duration = 1.25 } = options;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset,
      duration,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }

  if (typeof target === 'string') {
    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

