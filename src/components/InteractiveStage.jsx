import { Component, Suspense } from 'react';
import { demoRegistry } from '../demos/index.js';

class DemoBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <p role="alert">演示暂时无法加载，请刷新页面重试。你仍可浏览项目内容。</p>
      : this.props.children;
  }
}

// Keep future Canvas/WebGL, sizing and lifecycle management inside this boundary.
export default function InteractiveStage({ project }) {
  const Demo = demoRegistry[project.slug];
  return (
    <section className="section" aria-labelledby="interactive-title">
      <h2 id="interactive-title">交互演示</h2>
      <div className="interactive-stage">
        <DemoBoundary>
          <Suspense fallback={<p role="status">正在加载演示区域…</p>}>
            {Demo ? <Demo /> : <p>交互演示待补充。</p>}
          </Suspense>
        </DemoBoundary>
      </div>
    </section>
  );
}
