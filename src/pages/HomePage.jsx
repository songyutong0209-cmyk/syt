import PersonalIdentity from '../components/PersonalIdentity.jsx';
import ProjectObjectField from '../components/ProjectObjectField.jsx';
import ProjectIndex from '../components/ProjectIndex.jsx';
import { profile } from '../data/profile.js';

export default function HomePage() {
  return (
    <>
      <PersonalIdentity />
      <ProjectObjectField />
      <ProjectIndex />
      <section id="about" className="section" tabIndex={-1} aria-labelledby="about-title">
        <h2 id="about-title">About</h2>
        <p>{profile.about || '个人介绍待补充。'}</p>
      </section>
      <section id="contact" className="section" tabIndex={-1} aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        {profile.email || profile.wechat
          ? <>
              {profile.email && <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>}
              {profile.wechat && <p>WeChat · {profile.wechat}</p>}
            </>
          : <p>联系方式待补充。</p>}
      </section>
    </>
  );
}
