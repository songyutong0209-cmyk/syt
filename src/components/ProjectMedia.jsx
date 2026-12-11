import { assetUrl } from '../data/asset-url.js';

export default function ProjectMedia({ asset, eager = false, caption }) {
  if (!asset) return null;
  return (
    <figure className="project-media">
      <a href={assetUrl(asset.src)} target="_blank" rel="noreferrer" aria-label={`${asset.alt || caption} · 查看高清原图`}>
        <img src={assetUrl(asset.src)} alt={asset.alt || caption} width={asset.width} height={asset.height}
          loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </a>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
