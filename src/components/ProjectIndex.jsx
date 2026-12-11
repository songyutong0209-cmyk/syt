import { Link } from 'react-router-dom';
import { projects, projectTitle, highlightPath, caseStudyPath } from '../data/projects.js';

export default function ProjectIndex() {
  return (
    <section id="projects" className="section" tabIndex={-1} aria-labelledby="projects-title">
      <h2 id="projects-title">项目目录</h2>
      <ol className="project-list">
        {projects.map((project, index) => (
          <li key={project.slug} className="project-row">
            <span className="project-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <h3>{projectTitle(project)}</h3>
            <div className="link-row">
              <Link to={highlightPath(project.slug)} aria-label={`${projectTitle(project)} · 项目精华`}>项目精华</Link>
              <Link to={caseStudyPath(project.slug)} aria-label={`${projectTitle(project)} · 完整 Case Study`}>Case Study</Link>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
