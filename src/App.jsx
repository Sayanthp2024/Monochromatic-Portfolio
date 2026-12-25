import { useCallback, useEffect, useState } from 'react';
import BackToTop from './components/BackToTop';
import CustomCursor from './components/CustomCursor';
import InteractiveBgGlow from './components/InteractiveBgGlow';
import Loader from './components/Loader';
import MobilePortfolio from './components/mobile/MobilePortfolio';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import { useActiveSection } from './hooks/useActiveSection';
import { useChromeverse } from './hooks/useChromeverse';
import { useLenis } from './hooks/useLenis';
import Home from './pages/Home';
import './styles/chromeverse.css';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showHeroNav, setShowHeroNav] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useLenis(!isMobile);
  useChromeverse(!isMobile && isLoaded);
  const { activeSection, isScrolled, showTopButton, isPastHero } = useActiveSection(isLoaded && !isMobile);

  const handleLoaderComplete = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const handleHeroLogosReveal = useCallback((visible) => {
    setShowHeroNav(visible);
  }, []);

  if (isMobile) {
    return <MobilePortfolio />;
  }

  const isNavbarVisible = showHeroNav || isPastHero;

  return (
    <>
      <CustomCursor />
      <InteractiveBgGlow active={isPastHero} />
      <ScrollProgress />
      <Loader onComplete={handleLoaderComplete} />
      <Navbar
        isVisible={isNavbarVisible}
        isScrolled={isScrolled}
        isDarkSurface={isPastHero}
        isLoaded={isLoaded}
        activeSection={activeSection}
      />
      <Home isLoaded={isLoaded} onHeroLogosReveal={handleHeroLogosReveal} />
      <BackToTop visible={showTopButton} />
    </>
  );
}
