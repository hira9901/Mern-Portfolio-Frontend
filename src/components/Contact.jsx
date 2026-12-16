import useForm from '../lib/useForm';
import { site } from '../data/site';

export default function Contact() {
  const { values, onChange, onSubmit, status, loading } = useForm('/api/contact', {
    name: '', email: '', message: '',
  });

  return (
    <section id="contact" className="max-w-6xl mx-auto px-5 py-20">
      <div className="card p-8 sm:p-12 grid lg:grid-cols-2 gap-10">
        <div>
          <h2 className="section-title mb-4">Let's work together</h2>
          <p className="text-muted text-lg mb-6">Have a project, an internship or a job in mind? Send me a message and I'll reply soon.</p>
          <ul className="space-y-3 font-medium">
            <li><a className="hover:text-primary" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a className="hover:text-primary" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a className="hover:text-primary" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <input className="input" name="name" value={values.name} onChange={onChange} required maxLength={100} placeholder="Your name" />
          <input className="input" type="email" name="email" value={values.email} onChange={onChange} required maxLength={150} placeholder="Your email" />
          <textarea className="input" name="message" value={values.message} onChange={onChange} required rows={4} maxLength={2000} placeholder="Your message" />
          <button type="submit" disabled={loading} className="btn btn-solid w-full">{loading ? 'Sending...' : 'Send message'}</button>
          {status.text && (
            <p role="status" className={`text-sm font-medium ${status.ok ? 'text-primary' : ''}`} style={status.ok ? undefined : { color: 'var(--accent)' }}>{status.text}</p>
          )}
        </form>
      </div>
    </section>
  );
}
