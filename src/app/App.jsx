import { useEffect } from 'react';
import { Link, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { profile } from '../data/profile.js';
import { findProject, projectTitle } from '../data/projects.js';
import HomePage from '../pages/HomePage.jsx';
import HighlightPage from '../pages/HighlightPage.jsx';
import CaseStudyPage from '../pages/CaseStudyPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';
import Signature from '../components/Signature.jsx';

function RouteEffects() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const project = findProject(pathname.split('/')[2]);
    const pageTitle = project
      ? `${projectTitle(project)} · ${pathname.endsWith('/case-study') ? 'Case Study' : '项目精华'}`
      : pathname === '/' ? '首页' : '页面未找到';
    document.title = `${pageTitle} | ${profile.siteTitle}`;

    // Query-based section links avoid conflicting with hash-based page routes.
    const section = pathname === '/' ? new URLSearchParams(search).get('section') : null;
    const target = (section && document.getElementById(section)) || document.getElementById('main-content');
    target?.focus({ preventScroll: true });
    if (section && target?.id === section) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, search]);

  return null;
}

function SiteLayout() {
  return (
    <>
      <RouteEffects />
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        document.getElementById('main-content')?.focus();
      }}>跳至主要内容</a>
      <header className="site-header container">
        <Link to="/" className="brand" aria-label="返回首页"><Signature /></Link>
        <nav className="link-row" aria-label="主导航">
          <Link to="/?section=projects">项目目录</Link>
          <Link to="/?section=about">About</Link>
          <Link to="/?section=contact">Contact</Link>
        </nav>
      </header>
      <main id="main-content" className="container" tabIndex={-1}><Outlet /></main>
      <footer className="site-footer container">
        <span>{profile.siteTitle}</span>
        <span>V1.0 · Phase 01</span>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="projects/:slug" element={<HighlightPage />} />
        <Route path="projects/:slug/case-study" element={<CaseStudyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
