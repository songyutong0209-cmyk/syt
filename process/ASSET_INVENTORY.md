# Phase 02 项目素材索引

更新：2026-12-11。仅按设计负责人指定的五个项目及页码整理；未进行最终视觉设计，未进行互联网部署。

## 分类交付

| 项目 | 原始资料范围 | 高清分页 | 内容与素材清单 | 独立项目 PDF |
| --- | --- | --- | --- | --- |
| Repose 安放 | 产品 P5 | 1 张 | [整理文档](projects/repose/README.md) | [repose.pdf](../public/projects/repose/repose.pdf) |
| Moonlit Mall 熬夜商城 | 伦艺 P1–10 | 10 张 | [整理文档](projects/moonlit-mall/README.md) | [moonlit-mall.pdf](../public/projects/moonlit-mall/moonlit-mall.pdf) |
| EmoCube 情绪盒子 | 伦艺 P11–18 | 8 张 | [整理文档](projects/emocube/README.md) | [emocube.pdf](../public/projects/emocube/emocube.pdf) |
| FitParty 健康派对 | 产品 P2–4；伦艺 P19–22 为补充 | 7 张 | [整理文档](projects/fitparty/README.md) | [fitparty.pdf](../public/projects/fitparty/fitparty.pdf) |
| Music Blind Box 音乐盲盒 | 产品 P7 | 1 张 | [整理文档](projects/music-blind-box/README.md) | [music-blind-box.pdf](../public/projects/music-blind-box/music-blind-box.pdf) |

合计：5 张封面、14 张核心成果图、27 张高清分页图、5 张首页图形参考裁切、5 份独立项目 PDF。图片共 51 张。每个项目的 `manifest.json` 记录原始页码、图片尺寸和归一化裁切坐标。

## 质量与格式

- 横向分页图宽 3840 px；产品长图宽 2560 px，按原比例导出。采用 WebP，高质量压缩并保留完整页面。
- 封面与核心成果图为原画面裁切或缩小，不补画、不生成、不改变配色；原 PDF 中已模糊的截图无法通过导出恢复细节。
- 五份独立 PDF 由白名单页的高清渲染图重建，尺寸比例不变。这样不会带入原文件中的隐藏对象、批注、附件、链接或编辑数据；代价是文字不可选择、原始矢量编辑性不保留。
- FitParty PDF 的顺序为：产品 P2、P3、P4，然后伦艺 P19、P20、P21、P22。补充图在数据中标记为 `supplemental: true`。
- Repose 和 Music Blind Box 的 Case Study 资料分别只有一页，未扩写成虚构的完整过程。

## 首页标志性图形：缺失材料

| 项目 | 已提取参考 | 缺失内容 / 使用限制 |
| --- | --- | --- |
| Repose | 紫色情绪形态截图，77 × 119 px | 太小，且形态已栅格化；需要原始 SVG 形状库 |
| Moonlit Mall | 睡眠币裁切，338 × 370 px | 带透视与背景；需要独立 SVG、透明 PNG 或三维源文件 |
| EmoCube | 角色情绪卡裁切，503 × 506 px | 带卡片底板；需要独立角色或签卡原图 |
| FitParty | 美食抽奖机界面裁切，687 × 1123 px | 带 UI 背景；需要抽奖机独立插画或透明素材 |
| Music Blind Box | 蓝色盲盒画面裁切，486 × 465 px | 带播放器界面与透视；需要独立 CD/盲盒图形或三维源文件 |

这五张图全部为 `reference-only`，`finalAsset` 保持 `null`，未挂入首页作为最终标志性图形。未尝试用生成式方法或重绘替代缺失源素材。

## 内容依据与待确认项

- 每个项目已整理：一句话介绍、设计问题、核心机制、交互流程、个人贡献、来源和限制。
- Repose 的形状库与 AI 辅助流程有第一人称说明。Moonlit Mall、EmoCube 仅收录原文可归属的工作，不推断所有环节均由一人完成。
- FitParty、Music Blind Box 原页面明确标注“个人项目 / UI 设计”，据此记录设计身份；不宣称已完成后端、推荐算法或上线产品。
- Repose 的详细操作次序与 Music Blind Box 的流程分支由静态界面整理，已写明需原型确认。
- 缺少五个项目的完整操作录屏或可核对原型。EmoCube 的可运行 AR 工程、FitParty 的 AI 实现范围、Moonlit Mall 的软件实现范围尚待提供。
- 没有把 UI 示例中的完成率、卡路里、天数等写为项目成果，也没有编造用户测试、业务指标或健康效果。

隐私与公开边界详见 [PRIVACY_REVIEW.md](PRIVACY_REVIEW.md)。
