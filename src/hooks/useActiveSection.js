import { useEffect, useState } from 'react';

const SECTION_IDS = ['home', 'about', 'education', 'skills', 'projects', 'experience', 'contact'];

/**
 * Tracks the currently active section ID based on scroll position,
 * scroll threshold, and whether the user has scrolled past the pinned hero.
 */
export function useActiveSection(isLoaded = true) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      const currentY = window.scrollY || window.pageYOffset || 0;
      setScrollY(currentY);

      if (!isLoaded || currentY <= 40) {
        setActiveSection('home');
        setPastHero(false);
        return;
      }

      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 180 && rect.bottom > 180) {
          current = id;
        }
      }
      setActiveSection(current);

      const aboutEl = document.getElementById('about');
      const pastHero = aboutEl
        ? aboutEl.getBoundingClientRect().top <= Math.round(window.innerHeight * 0.58)
        : currentY >= Math.max(window.innerHeight * 0.72, 420);
      setPastHero(pastHero);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [isLoaded]);

  return {
    activeSection,
    scrollY,
    isScrolled: scrollY > 36,
    showTopButton: scrollY > 400,
    isPastHero: pastHero,
  };
}
