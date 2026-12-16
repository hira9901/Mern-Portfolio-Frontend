import { useEffect, useState } from 'react';
import { site } from '../data/site';

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
];

export default function Navbar() {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
    } catch (e) {}
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
  }, [dark]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    links.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="navbar fixed top-0 inset-x-0 z-50">
      <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#home" className="font-display text-xl font-extrabold">
          Hira<span className="text-primary">.dev</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={`nav-link ${active === id ? 'active' : ''}`}>{label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={() => setDark(!dark)} className="w-10 h-10 rounded-full border border-line bg-surface" aria-label="Toggle dark mode">
            {dark ? '☀️' : '🌙'}
          </button>
          <span className="hidden sm:block">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-solid !py-2">GitHub</a>
          </span>
          <button onClick={() => setOpen(!open)} className="md:hidden w-10 h-10 rounded-full border border-line bg-surface" aria-label="Toggle menu" aria-expanded={open}>
            {open ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="md:hidden px-5 pb-4 space-y-3 bg-surface border-t border-line">
          {links.map(([id, label], i) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className={`block ${i === 0 ? 'pt-3' : ''}`}>{label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
