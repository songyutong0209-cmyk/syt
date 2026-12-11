# Personal Portfolio V1.0 当前执行状态

更新日期：2026-12-12。阶段：Phase 01 修复 + Phase 02 素材准备 + **Phase 03 首页视觉设计与交互（已完成）** + **Phase 04 GitHub Pages 部署（已完成并上线）**。

此文件供设计决策中心查看；每条执行任务完成后更新。设计判断与新命令由设计决策中心负责，当前工作区负责开发执行、素材处理与验证。

## Phase 04 — GitHub Pages 部署（2026-12-12 已完成上线）

目标地址 `https://songyutong0209-cmyk.github.io/syt/`，远程仓库 `https://github.com/songyutong0209-cmyk/syt.git`（公开、初始为空）。**视觉设计、动态效果与信息架构均未改动。**

- **个人信息补齐**：`profile.js` 填入负责人提供的联系方式（微信 `Syt58741`、邮箱 `songyutong82@outlook.com`）；首页信息区以纯文本展示 `WeChat · Syt58741`，Contact 段落同时列出邮箱与微信，不做成胶囊按钮或链接。About 正文仍未提供，保留待补充文案。
- **照片**：`homepage-assets/self photo.jpg` → `public/images/self-photo.jpg`；按负责人要求尺寸相对首版减半（`clamp(3rem, 6vw, 5rem)`，移动端 3.5rem）并设 `opacity: 0.7`；`object-position: center 32%` 避免裁到面部。
- **base 与工作流**：`vite.config.js` 的 `base` 由 `'./'` 改为 `'/syt/'`；新增 `.github/workflows/deploy.yml`（push 到 main 或手动触发，npm ci → build → configure-pages → upload-pages-artifact → deploy-pages），新增 `public/.nojekyll` 避免 Jekyll 处理。`assetUrl` 仍统一拼 `import.meta.env.BASE_URL`，无需改动数据层。
- **生产验证**：`npm run build` 通过，`dist/index.html` 资源路径为 `/syt/assets/...`；在 `http://127.0.0.1:4173/syt/` 用真实 Chrome 跑全量验收，11 页、导航/刷新/前后退/项目切换/分区聚焦/404/移动端无溢出/图片全部通过，控制台零错误；hover 实测 `blur(12px)`→`blur(0)`、`scale 1`→`1.05`，照片 `opacity 0.7` / 宽 80px。
- **排障记录**：Vite dev server 可能把 CSS 转换结果缓存为空字符串，导致样式整体失效；`touch` 对应 CSS 文件即可触发重新转换，无需重启服务。`verify-browser.mjs` 的 sectionFocus 断言存在偶发竞态，单独复现与重跑均通过。
- **Git**：首次本地提交 `3e8b575`（134 文件，76.8 MB），部署配置提交 `3ad8f61`；`.gitignore` 追加 `.workbuddy/`，与原有 `node_modules/`、`dist/`、`work/`、`*.pdf`、`.env*` 一起排除非公开内容。分支改为 `main`，`origin` 已配置；负责人确认公开范围后已 push。
- **网页端操作**：负责人在 Settings → Pages 把 Build and deployment 的 Source 设为 `GitHub Actions`，并在 Actions 页手动运行工作流（首次 push 触发的运行因 Pages 未启用，在 Setup Pages 步骤失败；Build 步骤本身成功）。
- **上线验收**：`https://songyutong0209-cmyk.github.io/syt/` 返回 200，`/syt/assets/...`、照片、motif 素材、项目 PDF、`.nojekyll` 均可访问；对**线上地址**运行 `verify-browser.mjs`（`PORTFOLIO_TEST_URL`）全量通过，11 页、导航/刷新/前后退/项目切换/分区聚焦/404/移动端无溢出/图片、控制台零错误；线上实测 hover `blur(12px)`→`blur(0)`、其他物件保持模糊；照片 `opacity 0.7`，微信号与姓名显示正确。截图在 `work/home-page-check/live-*.png`。

## Phase 03 — 首页 V1.0（2026-12-12 完成）

按设计负责人确定的 Art Direction 完成首页视觉与 Blur-to-Focus 交互，未改变整体方向。

- **组件化**：新增 `PersonalIdentity`、`Signature`（`variant="display"` 大描边）、`ProjectObjectField`、`ProjectObject`；集中配置在 `src/data/projectObjects.js`（位置/尺寸/角度/图层/路由）。未为每个物件重复交互逻辑。个人信息、配置、视觉变量、交互逻辑分离。
- **视觉**：`tokens.css` 更新为暖白 `#F6F4EE` / 灰褐 `#625D55`，新增 `--color-outline`、`--color-divider` 与四个 `--motif-*` 交互变量；首页专属样式在 `src/styles/home.css`。无渐变、无玻璃拟态、无胶囊按钮、无 mix-blend-mode。
- **交互**：外层承载位置/旋转，内层承载 blur/scale，避免 hover 跳位。实测 IDLE `blur(12px)`/`scale 1`/`z1`，HOVER `blur(0)`/`scale 1.05`/`z10`，其他物件不变；键盘 Tab 与 focus-within 同效；点击五个物件全部进入正确精华页；移动端默认清晰、错落布局；尊重 `prefers-reduced-motion`。
- **素材**：`homepage-assets/` 中 7 个真实素材已识别并按项目复制到 `public/projects/<slug>/motif/`，全部 PNG。CD 图做安全裁切（1227×1598 → 1180×1181），其余原样；原始素材未改动。播放器按负责人确认原样使用不抠图。Moonlit Mall 的“.jpg”本身带 alpha，无需去背。
- **构图微调**：Moonlit Mall / Music Blind Box 的 y 由方案起点 69% 调至 62% / 66%，避免 1366×768 下标签溢出首屏；已在配置文件注释说明。
- **个人信息**：填入姓名与方向（宋雨曈 / Song Yutong / Interaction & Experience Design / Syt’）；Email 与 About 正文未提供，保留待补充文案。Favicon 用内联 SVG 避免 404。
- **验收**：`npm run build` 通过；live HTTP 浏览器验收 11 页全部通过，导航/刷新/前后退/项目切换/分区聚焦/404/移动端无溢出/图片全部通过，控制台零错误；1920×1080 / 1440×900 / 1366×768 首页五物件与标签均完整可见。截图在 `work/home-page-check/`。
- **未做**：无互联网部署，无后端/数据库/AI API，未引入 Three.js/GSAP；五个项目复杂微型交互未开发，`InteractiveStage` 保留占位供下一阶段。

## Phase 01 / 02 历史状态（下方为上一阶段记录）

更新日期：2026-12-11。阶段：Phase 01 修复 + Phase 02 素材准备。

## 当前结论

**Task B 中现有 PDF 能支持的内容与素材整理已完成，缺失源素材已列出；Task A 的依赖和构建已恢复，网络问题尚未完全解决，本机 HTTP 验收暂停。**

用户最新指令：正在解决 PowerShell 问题，先继续 PDF 素材整理，不占用项目端口。已停止由本次任务启动的 Vite 服务器，未再启动预览或其他服务。

## Task A - 实际完成度

| 检查 | 结果 | 说明 |
| --- | --- | --- |
| Node.js / npm / Git | 可用 | v24.18.0 / 11.16.0 / 2.39.2.windows.1 |
| npm 代理配置 | 已检查 | proxy、https-proxy 均为 null；未检测到常用代理环境变量 |
| DNS | 当前执行环境受限 | Resolve-DnsName 返回拒绝访问，Node DNS 为 ENOTFOUND |
| 依赖 | 已安装 | npm ls --depth=0 通过；package-lock.json 已存在 |
| 生产构建 | 通过 | npm run build 完成，含五个独立演示分包与筛选素材 |
| 开发服务器 | 曾成功启动，现已停止 | Vite 在 5173 就绪；按用户最新要求释放端口 |
| 本机 HTTP | 未通过环境检查 | Node 请求 EACCES；Chrome ERR_NETWORK_ACCESS_DENIED，尚不能在 Codex 证明 localhost 可访问 |
| 11 页浏览器渲染 | 离线验证通过 | 真实 Chrome 加载同源代码的本地文件打包版本，不使用端口 |
| 页面行为 | 离线验证通过 | 精华/详情互跳、目录、刷新、前进后退、首尾切换、首页分区焦点、404 |
| 图片与窄屏 | 离线验证通过 | 图片均可解码，390px 宽度无横向溢出，控制台无错误 |
| 导出素材与构建引用 | 通过 | 56 个素材引用在 public 与 dist 中均存在；只有指定的 5 份项目 PDF，未发现额外 PDF |
| 独立 PDF | 通过 | 页数 1 / 10 / 8 / 7 / 1；重新渲染检查通过，无批注和嵌入附件 |
| 热更新 / 生产 HTTP 预览 | 待继续 | 离线结果不能替代真实 HTTP 服务验收 |

已证据化的判断：问题至少包含 Codex 执行环境网络限制，不能归因于项目代码。外部 PowerShell 是否存在独立 DNS 或代理问题还没有确认。没有修改系统 DNS、代理、安全策略，没有重新初始化或删除已有代码。

## Task B - 实际完成度

| 项目 | 指定来源 | 分页图 | 独立 PDF | 内容与素材 |
| --- | --- | --- | --- | --- |
| Repose | 产品 P5 | 1 | 1 页 | 已整理 |
| Moonlit Mall | 伦艺 P1–10 | 10 | 10 页 | 已整理 |
| EmoCube | 伦艺 P11–18 | 8 | 8 页 | 已整理 |
| FitParty | 产品 P2–4 + 伦艺 P19–22 | 7 | 7 页 | 已整理；补充资料有标记 |
| Music Blind Box | 产品 P7 | 1 | 1 页 | 已整理 |

合计 5 封面、14 核心成果图、27 高清分页图、5 图形参考裁切、5 独立 PDF。每个项目均有一句话介绍、设计问题、核心机制、核心交互流程、可确认贡献、来源与限制说明。

目录：`public/projects/<slug>/`；分类说明：`docs/projects/<slug>/README.md`。

数据：`src/data/project-content.js` 与 `src/data/project-assets.json`，由 `projects.js` 组合。已接入精华页成果图、Case Study 图文与 PDF 下载；维持基础布局，没有实施最终视觉方案。首页的最终标志性图形未启用。

## 缺失与待确认

- 五个首页图形都缺少可直接用于最终设计的独立源素材：Repose 情绪 SVG、Moonlit Mall 睡眠币、EmoCube 角色/签卡、FitParty 美食抽奖机、Music Blind Box CD/盲盒。
- 五个项目的完整交互原型或录屏尚未提供；AR、AI 与应用运行范围不作未经验证的实现声明。
- Moonlit Mall 和 EmoCube 的团队规模/分工未单独列出，未宣称全部独立完成。
- 所有项目介绍为原资料的结构化草稿，文案最终取舍仍由设计决策中心决定。

详细清单见 [素材索引](docs/ASSET_INVENTORY.md) 和各项目说明。

## 原件与隐私

两份原始 PDF 校验未变，完整原件没有进入网站素材或构建产物。个人信息页及两个排除项目没有导出。选中页面完成文字和画面检查；新建项目 PDF 无原文件隐藏文本、批注和附件。详情见 [隐私检查](docs/PRIVACY_REVIEW.md)。

## 下一步

1. 等用户解决外部 PowerShell，并明确恢复运行验收后，再启动服务器；当前不占用项目端口。
2. 补完真实 localhost 的 11 页访问、热更新及生产预览验证。
3. 由设计决策中心确认内容草稿并提供缺失图形/交互素材，随后按新指令进入视觉或交互阶段。

没有互联网部署，没有新增后端、数据库或 AI API，也未引入 Three.js / GSAP。
