let lenisInstance = null;

export function setLenisInstance(instance) {
  lenisInstance = instance;
}

export function getLenisInstance() {
  return lenisInstance;
}

function getAlignedDuration(target, offset = 0) {
  const currentY = window.scrollY || window.pageYOffset || 0;
  let targetY = currentY;

  if (typeof target === 'number') {
    targetY = target;
  } else if (typeof target === 'string') {
    const el = document.querySelector(target);
    if (el) {
      targetY = el.getBoundingClientRect().top + currentY + offset;
    }
  } else if (target && typeof target.getBoundingClientRect === 'function') {
    targetY = target.getBoundingClientRect().top + currentY + offset;
  }

  const distance = Math.abs(targetY - currentY);
  return Number(Math.min(Math.max(distance / 1800, 0.75), 2.1).toFixed(2));
}

/**
 * Smoothly scrolls to a CSS selector, element, or numeric offset via Lenis.
 * Falls back to native smooth scroll if Lenis is unavailable.
 */
export function scrollToTarget(target, options = {}) {
  const { offset = 0, duration } = options;
  const alignedDuration = duration ?? getAlignedDuration(target, offset);

  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset,
      duration: alignedDuration,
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

