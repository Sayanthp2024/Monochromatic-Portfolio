import About from '../components/About';
import Contact from '../components/Contact';
import Education from '../components/Education';
import Experience from '../components/Experience';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import HeroAboutTransition from '../components/HeroAboutTransition';
import InkCurtainEdge from '../components/InkCurtainEdge';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import ChromePortalBreakthrough from '../components/skills/ChromePortalBreakthrough';
import Ticker from '../components/Ticker';

export default function Home({ isLoaded, onHeroLogosReveal }) {
  return (
    <>
      <main>
        <Hero isLoaded={isLoaded} onLogosReveal={onHeroLogosReveal} />
        <HeroAboutTransition isLoaded={isLoaded} />
        <div className={`dark-curtain-shell${isLoaded ? ' is-curtain-active' : ''}`}>
          <InkCurtainEdge isLoaded={isLoaded} />
          <Ticker />
          <About />
          <Education />
          <Skills />
          <ChromePortalBreakthrough />
          <Projects />
          <Experience />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}

