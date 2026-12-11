import fs from 'node:fs/promises';
import path from 'node:path';
import { projectContent } from '../src/data/project-content.js';

const root = path.resolve(import.meta.dirname, '..');
const assets = JSON.parse(await fs.readFile(path.join(root, 'src/data/project-assets.json'), 'utf8'));
const names = { repose: 'Repose 安放', 'moonlit-mall': 'Moonlit Mall 熬夜商城', emocube: 'EmoCube 情绪盒子', fitparty: 'FitParty 健康派对', 'music-blind-box': 'Music Blind Box 音乐盲盒' };
for (const [slug, content] of Object.entries(projectContent)) {
  const media = assets[slug];
  const directory = path.join(root, 'docs', 'projects', slug);
  await fs.mkdir(directory, { recursive: true });
  const link = src => `../../../public/${src}`;
  const fileList = [media.cover, ...media.outcomes, media.motif.reference, ...media.pages];
  const text = `# ${names[slug]}\n\n状态：依据原始 PDF 整理的内容草稿；尚未进行最终视觉设计。\n\n## 来源\n\n${content.sources.map(s => `- ${s.label}`).join('\n')}\n\n## 一句话介绍\n\n${content.summary}\n\n## 设计问题\n\n${content.problem}\n\n## 核心设计机制\n\n${content.mechanism}\n\n## 核心交互流程\n\n${content.flow.map((s,i) => `${i+1}. ${s}`).join('\n')}\n\n依据与边界：${content.flowEvidence}\n\n## 可确认的个人贡献\n\n${content.contributions.map(s => `- ${s}`).join('\n')}\n\n${content.contributionEvidence}\n\n## 素材\n\n- [项目封面](${link(media.cover.src)})\n- [独立项目 PDF，${media.pdf.pageCount} 页](${link(media.pdf.src)})\n- [来源与裁切坐标清单](../../../public/projects/${slug}/manifest.json)\n\n| 文件 | 尺寸 | 原始页 | 用途 |\n| --- | --- | --- | --- |\n${fileList.map(a => `| [${path.basename(a.src)}](${link(a.src)}) | ${a.width} × ${a.height} | ${a.source === 'product' ? '产品' : '伦艺'} P${a.sourcePage} | ${a.alt || (a.supplemental ? 'Case Study 补充页' : 'Case Study 分页')} |`).join('\n')}\n\n## 首页标志性图形\n\n只提供原版画面裁切参考，状态为 reference-only。未重绘、未抠图、未生成最终图形。当前参考图 ${media.motif.reference.width} × ${media.motif.reference.height} px，不能据此宣称获得可编辑或高质量独立图形。\n\n## 缺失素材\n\n${content.missingAssets.map(s => `- ${s}`).join('\n')}\n\n## 内容边界\n\n${content.limitations.map(s => `- ${s}`).join('\n')}\n\n## 导出说明\n\n分页图为 WebP：横向页宽 3840 px，长图页宽 2560 px，保持原始比例。独立 PDF 由选中页面的高清渲染图重建，是图像型 PDF，不含原作品集的隐藏文本、批注、链接、附件或编辑数据；文本不可选择，原始矢量可编辑性不保留。封面和成果图只作原画面裁切/缩小，所有坐标记录在 manifest.json。原文件保留在项目根目录。\n`;
  await fs.writeFile(path.join(directory, 'README.md'), text);
}
console.log('Updated five project content/asset records.');
