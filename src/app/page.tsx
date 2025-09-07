import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import ContactInfo from './components/ContactInfo';
import Contact from './components/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <ContactInfo />
      <Contact />
    </main>
  );
}
