// 首页 Project Object Field 的集中配置。
// 设计负责人后续只需修改本文件，不必改动组件或样式文件。
//
// 参数说明：
//   x / y     物件中心在展示区内的百分比坐标（0–100），起点来自设计方案表。
//   width     物件宽度占展示区宽度的百分比（建议 15–23）。
//   rotate    物件初始倾斜角度（deg），由外层承载，hover 时不改变。
//   layers    构成物件的图片。base 层参与文档流、决定物件高度；其余为叠加层。
//     src     相对 public 的图片路径（经 assetUrl 加上 BASE_URL）。
//     width   相对物件宽度的百分比。
//     x / y   仅叠加层使用：层中心相对物件框的百分比坐标。
//     rotate  仅叠加层使用：层自身角度（deg）。
//     z       层叠顺序，数值越大越靠前。
//
// 说明：Moonlit Mall 与 Music Blind Box 的 y 相对设计方案起点（69%）上调至
// 62% / 66%，原因是两件素材偏高，1366×768 下原坐标会使底部标签溢出首屏。
// 其余坐标、宽度与角度沿用设计方案起点。

export const projectObjects = [
  {
    slug: 'repose',
    index: '01',
    name: 'Repose',
    nameZh: '安放',
    route: '/projects/repose',
    x: 11, y: 57, width: 19, rotate: -14,
    layers: [
      { src: 'projects/repose/motif/repose-form.png', alt: 'Repose 黄色情绪形态', base: true, width: 100, rotate: 0, z: 1 },
    ],
  },
  {
    slug: 'moonlit-mall',
    index: '02',
    name: 'Moonlit Mall',
    nameZh: '熬夜商城',
    route: '/projects/moonlit-mall',
    x: 29, y: 62, width: 14, rotate: 8,
    layers: [
      { src: 'projects/moonlit-mall/motif/moonlit-mall-fries.png', alt: 'Moonlit Mall 紫色薯条模型', base: true, width: 100, rotate: 0, z: 1 },
    ],
  },
  {
    slug: 'emocube',
    index: '03',
    name: 'EmoCube',
    nameZh: '情绪盒子',
    route: '/projects/emocube',
    x: 48, y: 60, width: 21, rotate: -10,
    layers: [
      { src: 'projects/emocube/motif/emocube-card-front.png', alt: 'EmoCube 情绪卡片正面', base: true, width: 100, rotate: 4, z: 2 },
      { src: 'projects/emocube/motif/emocube-card-back.png', alt: 'EmoCube 情绪卡片背面', width: 66, x: 24, y: 36, rotate: -9, z: 1 },
    ],
  },
  {
    slug: 'fitparty',
    index: '04',
    name: 'FitParty',
    nameZh: '健康派对',
    route: '/projects/fitparty',
    x: 69, y: 38, width: 14, rotate: -5,
    layers: [
      { src: 'projects/fitparty/motif/fitparty-machine.png', alt: 'FitParty 美食抽奖机', base: true, width: 100, rotate: 0, z: 1 },
    ],
  },
  {
    slug: 'music-blind-box',
    index: '05',
    name: 'Music Blind Box',
    nameZh: '音乐盲盒',
    route: '/projects/music-blind-box',
    x: 87, y: 66, width: 20, rotate: 14,
    layers: [
      { src: 'projects/music-blind-box/motif/music-player.png', alt: '音乐盲盒播放器', base: true, width: 100, rotate: 0, z: 1 },
      { src: 'projects/music-blind-box/motif/music-disc.png', alt: '音乐盲盒蓝白 CD', width: 58, x: 74, y: 24, rotate: 12, z: 2 },
    ],
  },
];
