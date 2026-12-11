import { useState } from 'react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../data/asset-url.js';

// 单个项目物件。外层（.obj-position）承载位置与旋转，内层（.obj-visual）
// 承载 blur 与 scale，两者分离，避免悬停时 transform 互相覆盖导致跳位。
export default function ProjectObject({ object }) {
  const [failed, setFailed] = useState(false);

  const positionStyle = {
    '--obj-x': `${object.x}%`,
    '--obj-y': `${object.y}%`,
    '--obj-rotate': `${object.rotate}deg`,
    '--obj-width': `${object.width}%`,
  };

  const layerStyle = (layer) => ({
    '--layer-width': `${layer.width}%`,
    '--layer-x': `${layer.x ?? 50}%`,
    '--layer-y': `${layer.y ?? 50}%`,
    '--layer-rotate': `${layer.rotate ?? 0}deg`,
    '--layer-z': layer.z ?? 1,
  });

  return (
    <Link
      to={object.route}
      className="obj-position"
      style={positionStyle}
      aria-label={`${object.name} ${object.nameZh}，进入项目精华页`}
      onError={() => setFailed(true)}
    >
      <span className="obj-visual">
        {object.layers.map((layer) => {
          const cls = layer.base ? 'obj-layer obj-layer--base' : 'obj-layer obj-layer--overlay';
          return (
            <img
              key={layer.src}
              className={cls}
              src={assetUrl(layer.src)}
              alt={layer.alt}
              width={layer.w || undefined}
              height={layer.h || undefined}
              loading="eager"
              decoding="async"
              style={layerStyle(layer)}
              onError={() => setFailed(true)}
            />
          );
        })}
        {failed && <span className="obj-fallback" aria-hidden="true" />}
      </span>
      <span className="obj-label">
        <span className="obj-index" aria-hidden="true">{object.index}</span>
        <span className="obj-name">{object.name}</span>
        <span className="obj-name-zh">{object.nameZh}</span>
      </span>
    </Link>
  );
}
