import { useState } from 'react';
import { projects } from '../data/projects';

const filters = [
  ['all', 'All'],
  ['ecommerce', 'E-commerce'],
  ['fullstack', 'Full-stack'],
  ['realtime', 'Real-time'],
];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const shown = projects.filter((p) => filter === 'all' || p.cat.includes(filter));

  return (
    <section id="projects" className="max-w-6xl mx-auto px-5 py-20">
      <h2 className="section-title mb-3">Projects</h2>
      <p className="text-muted mb-8 max-w-xl">A selection of full-stack apps I built with the MERN stack.</p>

      <div className="flex flex-wrap gap-2 mb-10">
        {filters.map(([key, label]) => (
          <button key={key} onClick={() => setFilter(key)} className={`filter-btn ${filter === key ? 'active' : ''}`}>{label}</button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shown.map((p) => (
          <article key={p.id} className="card project">
            <div className="thumb">
              <span>{p.label}</span>
              <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="text-muted mt-2 flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              <div className="flex gap-3 mt-5">
                <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-solid !py-2 !px-4 text-sm">Live demo</a>
                <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-2 !px-4 text-sm">Code</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
