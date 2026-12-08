import { useEffect, useState } from 'react';

const SECTION_IDS = ['home', 'about', 'education', 'skills', 'projects', 'experience', 'contact'];

/**
 * Tracks the currently active section ID based on scroll position,
 * scroll threshold, and whether the user has scrolled past the pinned hero.
 */
export function useActiveSection() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      const currentY = window.scrollY || window.pageYOffset || 0;
      setScrollY(currentY);

      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && currentY >= el.offsetTop - 180) {
          current = id;
        }
      }
      setActiveSection(current);

      const aboutEl = document.getElementById('about');
      const heroEndThreshold = aboutEl
        ? Math.max(aboutEl.offsetTop - 160, 420)
        : Math.max(window.innerHeight * 0.72, 420);
      setPastHero(currentY >= heroEndThreshold);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  return {
    activeSection,
    scrollY,
    isScrolled: scrollY > 36,
    showTopButton: scrollY > 400,
    isPastHero: pastHero,
  };
}
