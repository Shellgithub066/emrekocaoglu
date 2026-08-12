import ConstellationBackground from './components/ConstellationBackground';
import StarWarsBattleIntro from './components/StarWarsBattleIntro';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Publications from './components/Publications';
import Contact from './components/Contact';

export default function App() {
  return (
    <>
      <StarWarsBattleIntro />
      <ConstellationBackground />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Publications />
        <Contact />
      </main>
    </>
  );
}
