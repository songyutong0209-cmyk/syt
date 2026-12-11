import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="section">
      <p className="eyebrow">404</p>
      <h1>页面未找到</h1>
      <p>该页面或项目不存在。</p>
      <Link to="/">返回首页</Link>
    </section>
  );
}
