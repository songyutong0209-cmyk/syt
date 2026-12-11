import { Link } from 'react-router-dom';
import { projectTitle, highlightPath } from '../data/projects.js';
import ProjectNav from './ProjectNav.jsx';
import ProjectMedia from './ProjectMedia.jsx';
import { assetUrl } from '../data/asset-url.js';

export default function CaseStudy({ project }) {
  return (
    <article>
      <header className="section">
        <p className="eyebrow">完整 Case Study</p>
        <h1>{projectTitle(project)}</h1>
        <p>{project.summary}</p>
        <Link to={highlightPath(project.slug)}>← 返回项目精华</Link>
      </header>
      {project.caseStudy.length ? project.caseStudy.map((section) => (
        <section className="section" key={section.id} aria-labelledby={`case-${section.id}`}>
          <h2 id={`case-${section.id}`}>{section.title}</h2>
          <p className="preserve-lines">{section.body}</p>
        </section>
      )) : <section className="section"><h2>项目详情</h2><p>完整案例内容待整理与确认。</p></section>}
      <section className="section" aria-labelledby="source-pages-title">
        <h2 id="source-pages-title">项目图文资料</h2>
        <p>{project.sources?.map((source) => source.label).join('；')}</p>
        {project.assets?.pdf && <p><a href={assetUrl(project.assets.pdf.src)} download>下载本项目 PDF（{project.assets.pdf.pageCount} 页）</a></p>}
        {project.assets?.pages.map((asset, index) => (
          <ProjectMedia key={asset.src} asset={asset}
            caption={`${index + 1} / ${project.assets.pages.length} · ${asset.source === 'product' ? '产品作品集' : '伦艺交流作品集'} P${asset.sourcePage}${asset.supplemental ? ' · 补充资料' : ''}`} />
        ))}
      </section>
      <ProjectNav project={project} variant="case-study" />
    </article>
  );
}
