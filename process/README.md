# Personal Portfolio V1.0 — Phase 01

React + Vite 个人作品集基础架构。已按两份原始 PDF 整理五个项目的内容草稿、封面、成果图、独立 PDF 与高清分页图，接入精华页和 Case Study。最终视觉、独立交互演示、个人介绍和联系方式尚未实施。

## 当前状态

初始化日期：2026-12-11。

- 本机已检测到 Node.js `v24.18.0`、npm `11.16.0`、Git `2.39.2.windows.1`。
- 已创建源代码、11 个主要页面路径、五个独立演示入口、CSS Design Tokens 和本地 Git 仓库。
- **依赖现已安装，已有 `package-lock.json`，`npm ls --depth=0` 与 `npm run build` 通过。** 无需重新初始化项目。
- Codex 终端 DNS 查询返回“拒绝访问”，npm 报 `ENOTFOUND`，本机 HTTP 请求也报 `EACCES`，浏览器报 `ERR_NETWORK_ACCESS_DENIED`。npm 的代理配置为 null，未检测到代理环境变量。证据指向执行环境的网络权限限制；外部 PowerShell 的 DNS/代理情况仍待用户排查，未修改系统网络设置。
- 开发服务器曾成功启动。按用户最新要求，**已停止，不占用 5173/4173 端口**。用户处理 PowerShell 期间不再启动任何服务器。
- 11 个页面在真实 Chrome 的离线本地文件验证环境中通过：页面渲染、图片加载、精华/详情互跳、目录、刷新、前进后退、首尾项目切换、About/Contact 焦点、404 与 390px 窄屏无横向溢出。控制台无错误。
- 离线验证将同一源代码打包为本地文件，不使用端口；**不等于本机 HTTP、Vite 热更新或部署后资源加载已验收**。这些检查待 PowerShell 问题解决后继续。
- 素材：5 张封面、14 张核心成果图、27 张高清分页图、5 张标志性图形参考裁切、5 份独立项目 PDF。所有参考图形均标记为 reference-only，未重新设计。
- 当前完成度、缺失材料及验证边界见 [PROJECT_STATUS.md](PROJECT_STATUS.md)；分类内容见 [素材索引](docs/ASSET_INVENTORY.md)。
- 没有接入数据库、后端、AI API、Three.js 或 GSAP，没有执行互联网部署。
- 根目录中的两份原始 PDF 保持原位；SHA-256 校验未改变。不复制完整作品集到 `public` 或构建目录，开发服务器配置也拒绝读取原文件和 `work/` 私有中间文件。

## 安装与运行

在可访问 npm 的 PowerShell 中执行：

```powershell
cd D:\Yutong-Portfolio
npm install
npm run dev
```

开发服务器启动成功后，浏览器访问：`http://127.0.0.1:5173/`。

当前已有 `package-lock.json`，应与源代码一同纳入版本管理。依赖已经可用时无需重复安装；在新环境中优先使用 `npm ci` 恢复一致依赖。

```powershell
# 生成静态产物 dist/
npm run build

# 在本机检查生产构建；不会发布到互联网
npm run preview
```

预览地址：`http://127.0.0.1:4173/`。按 `Ctrl+C` 停止对应服务器。

端口被占用时会明确报错，不会静默切换端口。可临时使用 `npm run dev -- --port 5174`。服务器只监听 `127.0.0.1`，供本机访问。

如再次出现 `ENOTFOUND`，需先恢复该终端对 `registry.npmjs.org` 的网络/DNS 访问。重新执行 `npm install` 后再启动；无需重建代码。若 PowerShell 阻止执行 `npm.ps1`，可使用 `npm.cmd install`、`npm.cmd run dev`，无需修改系统执行策略。

## 11 个页面路径

采用 React Router 的 HashRouter。下列路径拼接在本地地址后即可访问，例如 `http://127.0.0.1:5173/#/projects/repose`。

| 页面 | 路径 |
| --- | --- |
| 首页：封面、项目目录、About、Contact | `/#/` |
| Repose 安放 · 精华 | `/#/projects/repose` |
| Repose 安放 · Case Study | `/#/projects/repose/case-study` |
| Moonlit Mall 熬夜商城 · 精华 | `/#/projects/moonlit-mall` |
| Moonlit Mall 熬夜商城 · Case Study | `/#/projects/moonlit-mall/case-study` |
| EmoCube 情绪盒子 · 精华 | `/#/projects/emocube` |
| EmoCube 情绪盒子 · Case Study | `/#/projects/emocube/case-study` |
| FitParty 健康派对 · 精华 | `/#/projects/fitparty` |
| FitParty 健康派对 · Case Study | `/#/projects/fitparty/case-study` |
| Music Blind Box 音乐盲盒 · 精华 | `/#/projects/music-blind-box` |
| Music Blind Box 音乐盲盒 · Case Study | `/#/projects/music-blind-box/case-study` |

额外提供未知路径/未知项目的 404 兜底，不计入 11 个主要页面。首页内部定位使用 `/#/?section=projects`、`/#/?section=about`、`/#/?section=contact`，避免与路由的 `#` 冲突。

HashRouter 将页面路径保存在 URL 的 hash 中，该部分不会发送给服务器；配合 Vite 的 `base: './'`，未来可以在静态站点的根目录或子目录部署，无需为每个子页面配置服务器重写。构建产物仍需通过 HTTP 服务访问，不直接双击 `dist/index.html`。以后若需要无 `#` URL，可在部署方案确定后切换 BrowserRouter 并配置 SPA 回退。

## 目录与职责

| 位置 | 职责 |
| --- | --- |
| `src/main.jsx` | React 入口、路由容器、全局样式加载 |
| `src/app/App.jsx` | 路由表、共享页头页脚、页面标题与导航焦点 |
| `src/pages/` | 首页、精华页、详情页、404 的页面入口 |
| `src/components/PersonalIdentity.jsx` | 首页个人信息三列构图（缩写 / 文字信息 / 照片占位） |
| `src/components/ProjectObjectField.jsx` | 首页五个项目物件场容器 |
| `src/components/ProjectObject.jsx` | 可复用物件交互组件；外层位置旋转、内层 blur/scale 分离 |
| `src/data/projectObjects.js` | **首页物件集中配置**：素材、位置、尺寸、角度、图层、路由 |
| `src/components/Signature.jsx` | 个人标识；默认 compact 用于页头，`variant="display"` 用于首页大描边缩写 |
| `src/components/ProjectIndex.jsx` | 五个项目的目录 |
| `src/components/ProjectHighlight.jsx` | 精华页模板 |
| `src/components/InteractiveStage.jsx` | 演示容器、异步加载提示、演示错误隔离 |
| `src/components/CaseStudy.jsx` | 完整案例模板 |
| `src/components/ProjectNav.jsx` | 上/下项目与返回目录；首尾循环，保留精华/详情页面类型 |
| `src/demos/index.js` | 五个独立演示模块的按需加载注册表 |
| `src/demos/repose/` | Repose 演示入口 |
| `src/demos/moonlit-mall/` | Moonlit Mall 演示入口 |
| `src/demos/emocube/` | EmoCube 演示入口 |
| `src/demos/fitparty/` | FitParty 演示入口 |
| `src/demos/music-blind-box/` | Music Blind Box 演示入口 |
| `src/data/projects.js` | 项目名称、稳定 slug、后续内容、路径辅助函数 |
| `src/data/project-content.js` | 五个项目的来源明确的介绍、问题、机制、流程、贡献和缺失项 |
| `src/data/project-assets.json` | 导出素材路径、尺寸、来源页、裁切坐标与参考图状态 |
| `src/components/ProjectMedia.jsx` | 图片展示、懒加载、尺寸占位和高清查看入口 |
| `src/data/profile.js` | 个人信息、签名、简介与邮箱；未知字段留空 |
| `src/styles/tokens.css` | 色彩、字体、间距、尺寸、圆角、动态时间等全局变量（含 Phase 03 视觉与 `--motif-*` 交互变量） |
| `src/styles/home.css` | 首页专属视觉：个人信息三列构图、物件场、Blur-to-Focus 交互、响应式 |
| `src/styles/global.css` | 基础布局、导航、响应式与可访问性样式 |
| `src/styles/motion.css` | 全局动态规则与减少动态偏好 |
| `public/images/` | 经确认用于网站的图片 |
| `public/videos/` | 视频 |
| `public/pdfs/` | 经确认可公开提供下载的 PDF 副本 |
| `public/fonts/` | 授权字体 |
| `public/models/` | 未来三维素材 |
| `public/projects/<slug>/` | 按项目归档的封面、成果图、参考裁切、分页图、独立 PDF 与 manifest |
| `public/projects/<slug>/motif/` | Phase 03 首页物件素材（真实 PNG，来自 `homepage-assets/`） |
| `homepage-assets/` | 设计负责人提供的原始首页素材，保持不变，不进入构建产物 |
| `docs/projects/<slug>/README.md` | 每个项目的内容整理、证据边界和素材清单 |
| `scripts/prepare-assets.py` | 仅导出白名单页，生成高清图片与独立图像型 PDF |
| `scripts/sync-project-docs.mjs` | 从项目数据刷新五份分类内容文档 |
| `scripts/verify-browser.mjs` | 浏览器验证；支持不占端口的 `--offline` 模式 |
| `work/` | 私有文本提取、源文件校验值和临时检查图，已排除 Git 与 Vite 访问 |
| `vite.config.js` | React 插件和相对资源路径 |

`public` 内资源会原样进入构建产物。根目录原始 PDF 已通过 `.gitignore` 排除；未经确认，不移动、覆盖或把它们放入 `public`。

## 后续维护

1. **修改内容**：优先编辑 `src/data/project-content.js`。`projects.js` 组合内容和素材并生成 Case Study 段落；不要直接修改生成的 `caseStudy` 数组。修改后执行 `node scripts/sync-project-docs.mjs` 更新分类文档。保留内容来源和“已确认/待确认”边界。
2. **修改视觉**：先改 `tokens.css` 中的全局变量，再调整组件样式。当前样式只用于检查结构，不代表最终视觉方案。保持小屏布局与键盘焦点可见。
   - **首页物件**（Phase 03）：位置/尺寸/角度/图层/路由只在 `src/data/projectObjects.js` 修改；交互参数在 `tokens.css` 的 `--motif-*`；首页布局与响应式在 `src/styles/home.css`。物件场未来可整体替换为 Three.js 场景，只需替换 `ProjectObjectField` 内部，不影响其他页面。
   - **个人照片**：来源 `homepage-assets/self photo.jpg`，已复制到 `public/images/self-photo.jpg` 并在 `src/data/profile.js` 的 `portrait` 接入。按设计负责人要求尺寸减半（`home.css` 中 `clamp(3rem, 6vw, 5rem)`），`object-position: center 32%` 保证人脸不被裁。
3. **开发交互**：只在对应 `demos/<slug>/` 中加入该项目的状态、逻辑和局部样式。进入其他项目时模块会卸载；计时器、监听器、动画循环及 WebGL 资源需在 Effect 清理函数中释放。
4. **引入 Three.js / GSAP**：确认具体需求后再安装。Hero 场景放在 Hero 内部，项目场景放在各自 demo 内，由 InteractiveStage 承载。动画应响应 `prefers-reduced-motion`；CSS 中的设置不会自动停止 JavaScript 动画。
5. **引用素材**：子目录静态托管时，使用 `${import.meta.env.BASE_URL}images/文件名` 形式，不硬编码站点根路径。素材按项目建立子目录，避免同名覆盖。
6. **保持页面地址稳定**：五个 slug 已固定。修改项目显示名称无需修改 slug。新增内容不应复制整套页面；共用组件变化会同步影响五个项目。
7. **版本管理**：仓库已本地初始化，尚未提交或关联远程。将源码、文档、已筛选素材、配置及锁文件一同提交；不要提交 `node_modules/`、`dist/`、`work/`、环境变量文件或原始 PDF。

8. **素材处理**：`prepare-assets.py` 依赖现有 Python 的 Pillow/pypdf 与 Poppler `pdftoppm`，不属于网站运行依赖。分页图采用横版宽 3840px、长图宽 2560px；不改变原比例。独立 PDF 由已选页面的高清渲染图重建，不保留隐藏对象、批注、嵌入附件或可选择文本。首页图形缺少原始独立资产，当前裁切不可当作最终图形。

9. **完成命令后的状态更新**：每次任务结束都更新根目录 `PROJECT_STATUS.md`，向设计决策中心报告完成范围、验证结果、阻塞/缺失与下一步。此处负责执行，不自行决定最终视觉方向。

## 验收步骤（用户解决 PowerShell 后执行）

- `npm run build` 成功。
- `npm run dev` 启动后，首页正常显示五个项目与 About、Contact。
- 逐一点击五个项目的精华页、Case Study；确认名称正确且精华/详情相互跳转。
- 验证上/下项目、首尾循环、返回目录和跨页面 About/Contact 定位。
- 直接输入并刷新全部 11 个地址；确认浏览器后退/前进正常。
- 输入未知路径和未知项目；确认展示 404，能返回首页。
- 检查窄屏布局、键盘 Tab 导航与控制台错误。
- `npm run preview` 后复查页面与演示模块加载，确认静态构建可用。

本机允许访问 localhost 后，可在服务器运行时执行 `node scripts/verify-browser.mjs`。此脚本复用 Codex 已提供的 Playwright 和本机 Chrome，不增加项目依赖。其他电脑可用 `PLAYWRIGHT_MODULE` 指定已有模块位置，用 `CHROME_PATH` 指定浏览器。当前环境用 `node scripts/verify-browser.mjs --offline` 验证本地文件渲染，报告在 `work/browser-check/offline-report.json`。

## 技术参考

- [Vite 官方指南](https://vite.dev/guide/)
- [React Router HashRouter](https://reactrouter.com/api/declarative-routers/HashRouter)
