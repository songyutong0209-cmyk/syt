import { useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile.js';
import { assetUrl } from '../data/asset-url.js';
import Signature from './Signature.jsx';

// 首页上部个人信息：三列构图（缩写 / 文字信息 / 照片）。
export default function PersonalIdentity() {
  const [portraitOk, setPortraitOk] = useState(true);

  return (
    <section className="identity" aria-label="个人信息">
      <div className="identity-mark">
        <Signature variant="display" />
      </div>

      <div className="identity-info">
        <h1 className="identity-name-cn">{profile.nameCn}</h1>
        <p className="identity-name-en">{profile.nameEn}</p>
        <p className="identity-discipline">{profile.discipline}</p>
        <div className="identity-actions">
          {profile.email
            ? <a href={`mailto:${profile.email}`}>Email</a>
            : <span className="identity-pending">Email 待补充</span>}
          {profile.wechat && <span className="identity-contact-text">WeChat · {profile.wechat}</span>}
          <Link to="/?section=about">About</Link>
        </div>
      </div>

      <div className="identity-portrait">
        {profile.portrait && portraitOk
          ? <img src={assetUrl(profile.portrait)} alt={`${profile.nameCn} 个人照片`} onError={() => setPortraitOk(false)} />
          : <span className="portrait-pending" role="img" aria-label="个人照片待补充">照片待补充<br /><small>3:4 竖版 · public/images/self-photo.jpg</small></span>}
      </div>
    </section>
  );
}
