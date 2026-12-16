const skills = [
  ['Frontend', ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS']],
  ['Backend', ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'Socket.IO']],
  ['Database', ['MongoDB Atlas', 'Mongoose', 'Compass', 'Firebase']],
  ['Tools', ['Git', 'GitHub', 'Vercel', 'VS Code']],
];

export function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-5 py-20">
      <h2 className="section-title mb-10">About me</h2>
      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-4 text-muted text-lg leading-relaxed">
          <p>I'm <strong className="text-ink">Hira Hamid</strong>, a MERN stack developer who enjoys building complete products: clean interfaces, solid REST APIs, and well-structured databases.</p>
          <p>I learned the full stack through the <strong className="text-ink">Modern Web and App Development</strong> course at Saylani IT, and I keep growing by building real projects: e-commerce stores, a learning management system, an authentication app and a real-time services marketplace.</p>
          <p>I care about readable code, responsive design and apps that load fast. I use Git and GitHub for every project and deploy to Vercel.</p>
          {/* 👉 EDIT: add your city, interests or goals here */}
        </div>
        <div className="lg:col-span-2 card p-6">
          <h3 className="text-xl font-bold mb-5">Education & training</h3>
          <div className="border-l-2 border-[color:var(--primary)] pl-5">
            <p className="font-bold">Modern Web and App Development</p>
            <p className="text-primary font-semibold">Saylani IT</p>
            <p className="text-muted text-sm mt-1">Completed. HTML, CSS, JavaScript, React, Node.js, Express and MongoDB.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-5 py-20">
      <h2 className="section-title mb-10">Skills</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {skills.map(([title, items]) => (
          <div key={title} className="card p-6">
            <h3 className="font-bold text-lg mb-4">{title}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((s) => <span key={s} className="chip">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
