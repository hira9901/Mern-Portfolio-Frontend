import { useEffect, useState } from 'react';
import { site } from '../data/site';

// 👉 EDIT these phrases to change what appears after "I build"
const phrases = ['full-stack MERN apps.', 'responsive React interfaces.', 'secure REST APIs.', 'e-commerce experiences.'];

const CODE = `<span class="k">const</span> <span class="p">hira</span> = {
  role: <span class="s">"MERN Stack Developer"</span>,
  stack: [<span class="s">"MongoDB"</span>, <span class="s">"Express"</span>,
          <span class="s">"React"</span>, <span class="s">"Node.js"</span>],
  training: <span class="s">"Saylani IT"</span>,
  deploys: <span class="s">"Vercel"</span>,
  openToWork: <span class="k">true</span>,
};`;

function useTypewriter() {
  const [text, setText] = useState('');
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(phrases[0]);
      return undefined;
    }
    let p = 0, c = 0, deleting = false, timer;
    const tick = () => {
      const word = phrases[p];
      c += deleting ? -1 : 1;
      setText(word.slice(0, c));
      let delay = deleting ? 40 : 80;
      if (!deleting && c === word.length) { deleting = true; delay = 1600; }
      else if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 400; }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 300);
    return () => clearTimeout(timer);
  }, []);
  return text;
}

export default function Hero() {
  const typed = useTypewriter();
  return (
    <section id="home" className="max-w-6xl mx-auto px-5 pt-32 pb-20 grid lg:grid-cols-2 gap-12 items-center">
      <div className="rise">
        <p className="text-primary font-semibold mb-3">Hello, I'm</p>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05]">{site.name}</h1>
        <p className="mt-4 text-2xl sm:text-3xl font-display font-semibold">
          I build <span className="text-primary cursor">{typed}</span>
        </p>
        <p className="mt-5 text-muted text-lg max-w-xl leading-relaxed">
          MERN stack developer who turns ideas into fast, responsive and secure full-stack web apps, from the React interface to the MongoDB database.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-solid">View my work</a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub profile</a>
         
        </div>
      </div>

      <div className="editor rise rise-2" aria-hidden="true">
        <div className="editor-bar"><i></i><i></i><i></i></div>
        <pre dangerouslySetInnerHTML={{ __html: CODE }} />
      </div>
    </section>
  );
}
