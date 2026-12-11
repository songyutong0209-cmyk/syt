import { Link } from 'react-router-dom';
import { projects, projectTitle, highlightPath, caseStudyPath } from '../data/projects.js';

export default function ProjectNav({ project, variant = 'highlight' }) {
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const path = variant === 'case-study' ? caseStudyPath : highlightPath;
  return (
    <nav className="project-nav section" aria-label="项目切换">
      <Link to={path(previous.slug)}>← 上一个项目：{projectTitle(previous)}</Link>
      <Link to="/?section=projects">返回目录</Link>
      <Link to={path(next.slug)}>下一个项目：{projectTitle(next)} →</Link>
    </nav>
  );
}
