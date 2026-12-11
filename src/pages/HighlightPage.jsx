import { useParams } from 'react-router-dom';
import { findProject } from '../data/projects.js';
import ProjectHighlight from '../components/ProjectHighlight.jsx';
import NotFoundPage from './NotFoundPage.jsx';

export default function HighlightPage() {
  const project = findProject(useParams().slug);
  return project ? <ProjectHighlight project={project} /> : <NotFoundPage />;
}
