import { useState } from 'react';

type Project = {
  id: string;
  name: string;
  description: string;
  status: 'Active' | 'Planning';
};

const initialProjects: Project[] = [
  { id: 'saas', name: 'Multi-tenant SaaS', description: 'Tenant-aware API and CRM architecture', status: 'Active' },
  { id: 'ai', name: 'AI Assistant', description: 'Secure backend-mediated LLM integration', status: 'Planning' },
  { id: 'reports', name: 'Inspection Reports', description: 'HTML-based PDF reporting workflow', status: 'Active' }
];

export default function App() {
  const [projects] = useState<Project[]>(initialProjects);
  const [filter, setFilter] = useState<'All' | Project['status']>('All');

  const visibleProjects = projects.filter(project => filter === 'All' || project.status === filter);

  return (
    <main className="shell">
      <header className="header">
        <div>
          <p className="eyebrow">PORTFOLIO DEMONSTRATION</p>
          <h1>Enterprise SaaS Dashboard</h1>
          <p className="subtitle">React · TypeScript · API-first architecture</p>
        </div>
        <span className="version">Demo UI</span>
      </header>

      <section className="toolbar" aria-label="Project filters">
        <h2>Projects</h2>
        <label>
          Filter
          <select value={filter} onChange={event => setFilter(event.target.value as typeof filter)}>
            <option>All</option>
            <option>Active</option>
            <option>Planning</option>
          </select>
        </label>
      </section>

      <section className="cards">
        {visibleProjects.map(project => (
          <article className="project" key={project.id}>
            <div className="project-heading">
              <h3>{project.name}</h3>
              <span className={project.status === 'Active' ? 'status active' : 'status'}>{project.status}</span>
            </div>
            <p>{project.description}</p>
          </article>
        ))}
      </section>

      <footer>Sample frontend only. Connect authenticated API endpoints before production use.</footer>
    </main>
  );
}
