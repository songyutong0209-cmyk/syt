import { Link } from 'react-router-dom';
import { projectTitle, caseStudyPath } from '../data/projects.js';
import InteractiveStage from './InteractiveStage.jsx';
import ProjectNav from './ProjectNav.jsx';
import ProjectMedia from './ProjectMedia.jsx';

export default function ProjectHighlight({ project }) {
  return (
    <article>
      <header className="section">
        <p className="eyebrow">项目精华</p>
        <h1>{projectTitle(project)}</h1>
        <p>{project.summary || '项目概述待补充。'}</p>
        <Link to={caseStudyPath(project.slug)}>查看完整 Case Study →</Link>
      </header>
      <ProjectMedia asset={project.assets?.cover} eager />
      <section className="section" aria-labelledby="highlights-title">
        <h2 id="highlights-title">项目亮点</h2>
        {project.highlights.length ? <ul>{project.highlights.map((item) => <li key={item.id}>{item.text}</li>)}</ul> : <p>项目精华内容待补充。</p>}
      </section>
      <section className="section" aria-labelledby="outcomes-title">
        <h2 id="outcomes-title">核心成果</h2>
        {project.assets?.outcomes.map((asset) => <ProjectMedia key={asset.src} asset={asset} caption={asset.alt} />)}
      </section>
      <InteractiveStage key={project.slug} project={project} />
      <ProjectNav project={project} />
    </article>
  );
}
