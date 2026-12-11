import { projectObjects } from '../data/projectObjects.js';
import ProjectObject from './ProjectObject.jsx';

// 五个项目的自由物件场。位置/尺寸/角度来自集中配置 ProjectObjectConfig。
export default function ProjectObjectField() {
  return (
    <section className="object-field" aria-labelledby="object-field-title">
      <h2 id="object-field-title" className="visually-hidden">项目物件展示</h2>
      <div className="object-stage">
        {projectObjects.map((object) => (
          <ProjectObject key={object.slug} object={object} />
        ))}
      </div>
    </section>
  );
}
