import './App.css';
import About from './sections/About';
import Contact from './sections/Contact';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import { useEffect } from 'react';
import AOS from "aos";
import useAutoSectionScroll from './hooks/useAutoSectionScroll';

function App() {
  useAutoSectionScroll(["hero", "about", "projects", "contact"], 1500);
  
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Contact />
    </>
  )
}

export default App