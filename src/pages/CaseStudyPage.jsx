import { useParams } from 'react-router-dom';
import { findProject } from '../data/projects.js';
import CaseStudy from '../components/CaseStudy.jsx';
import NotFoundPage from './NotFoundPage.jsx';

export default function CaseStudyPage() {
  const project = findProject(useParams().slug);
  return project ? <CaseStudy project={project} /> : <NotFoundPage />;
}
