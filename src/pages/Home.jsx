import About from '../components/About';
import Contact from '../components/Contact';
import Education from '../components/Education';
import Experience from '../components/Experience';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Ticker from '../components/Ticker';

export default function Home({ isLoaded, onHeroLogosReveal }) {
  return (
    <>
      <main>
        <Hero isLoaded={isLoaded} onLogosReveal={onHeroLogosReveal} />
        <Ticker />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

