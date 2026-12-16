import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { About, Skills } from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { site } from './data/site';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-muted">
        <p>© {new Date().getFullYear()} {site.name}. Built with the MERN stack and Tailwind CSS.</p>
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-4 !py-2">Visit my GitHub</a>
      </footer>
    </>
  );
}
