import { projectContent } from './project-content.js';
import projectAssets from './project-assets.json';

// Project identity stays stable; content and source-derived assets are separate.
export const projects = [
  { slug: 'repose', name: 'Repose', nameZh: '安放' },
  { slug: 'moonlit-mall', name: 'Moonlit Mall', nameZh: '熬夜商城' },
  { slug: 'emocube', name: 'EmoCube', nameZh: '情绪盒子' },
  { slug: 'fitparty', name: 'FitParty', nameZh: '健康派对' },
  { slug: 'music-blind-box', name: 'Music Blind Box', nameZh: '音乐盲盒' },
].map((project) => {
  const content = projectContent[project.slug];
  return {
    ...project,
    ...content,
    assets: projectAssets[project.slug],
    contentStatus: 'source-reviewed-draft',
    caseStudy: [
      { id: 'problem', title: '设计问题', body: content.problem },
      { id: 'mechanism', title: '核心设计机制', body: content.mechanism },
      { id: 'flow', title: '核心交互流程', body: content.flow.map((step, index) => `${index + 1}. ${step}`).join('\n') + '\n\n' + content.flowEvidence },
      { id: 'contribution', title: '个人贡献', body: content.contributions.join('\n') + '\n\n' + content.contributionEvidence },
    ],
  };
});

export const findProject = (slug) => projects.find((project) => project.slug === slug);
export const projectTitle = (project) => `${project.name} ${project.nameZh}`;
export const highlightPath = (slug) => `/projects/${slug}`;
export const caseStudyPath = (slug) => `/projects/${slug}/case-study`;
