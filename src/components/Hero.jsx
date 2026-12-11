import { Link } from 'react-router-dom';
import { profile } from '../data/profile.js';

// A future real-time scene can occupy hero-stage, independently of navigation.
export default function Hero() {
  return (
    <section className="section hero" aria-labelledby="hero-title">
      <div>
        <p className="eyebrow">V1.0 · Phase 01</p>
        <h1 id="hero-title">{profile.siteTitle}</h1>
        <p>作品集基础版本 · 内容与视觉待完善</p>
        <Link to="/?section=projects">浏览项目目录 ↓</Link>
      </div>
      <div className="placeholder hero-stage" aria-label="封面占位区域">封面区域 · 待设计</div>
    </section>
  );
}
