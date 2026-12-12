import { useCallback, useState } from 'react';
import BackToTop from './components/BackToTop';
import CustomCursor from './components/CustomCursor';
import InteractiveBgGlow from './components/InteractiveBgGlow';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import { useActiveSection } from './hooks/useActiveSection';
import { useLenis } from './hooks/useLenis';
import Home from './pages/Home';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showHeroNav, setShowHeroNav] = useState(false);

  useLenis(true);
  const { activeSection, isScrolled, showTopButton, isPastHero } = useActiveSection(isLoaded);

  const handleLoaderComplete = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const handleHeroLogosReveal = useCallback((visible) => {
    setShowHeroNav(visible);
  }, []);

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
