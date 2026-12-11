import { profile } from '../data/profile.js';

// 个人视觉标识。variant="display" 用于首页个人信息区的大号细描边缩写；
// 默认 compact 保留共享页头的原样小字，避免改变项目页面的结构。
export default function Signature({ variant = 'compact' }) {
  if (variant === 'display') {
    return <span className="signature-mark">{profile.signature || 'Syt’'}</span>;
  }
  return <span className="signature">{profile.signature || profile.siteTitle}</span>;
}
