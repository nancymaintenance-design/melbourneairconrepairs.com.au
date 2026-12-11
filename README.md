# Ellis Services Group · Melbourne HVAC

[英文首页](http://127.0.0.1:4179/) · [中文首页](http://127.0.0.1:4179/zh/) · [浏览器验收记录](../reports/verification.json)

源码仓库：[nancymaintenance-design/melbourneairconrepairs.com.au](https://github.com/nancymaintenance-design/melbourneairconrepairs.com.au)。2026-12-11按用户要求上传当前网站源码及资源。仓库上传不等于网站已正式发布；地区页的三版视觉提案仍待选择，未计入网站实现。

## 本地启动

在本目录使用 Node.js 24 和 npm。

```powershell
npm ci
npm run build
npm run preview
```

预览仅监听 `127.0.0.1:4179`，中文入口为 `/zh/`。构建输出在 `dist/`。如需换端口，在构建和启动前都设置同一个 `PORT`。`npm run lint` 和 `npm run check` 分别检查代码和 TypeScript。预览运行时可执行 `npm run verify` 和 `npm run lighthouse`。浏览器检查默认使用本机 Edge，可通过 `BROWSER_CHANNEL` 改用 Chrome。

默认构建使用本机 canonical，并通过 HTML、robots.txt 和本地响应头禁抓。构建正式域名的静态文件时，`SITE_URL` 可设置已确认的 HTTPS 站点 origin，用以生成 canonical、hreflang、sitemap、RSS、Open Graph 和 llms.txt。本地预览服务始终发送禁抓响应头。Git origin指向上述仓库；本轮没有配置生产发布或正式域名。

`src/`、`public/`、配置文件与锁文件足以完成构建；`design-assets/`保留本地设计参考和原图。文档中`../reports/`链接指向工作目录内的历史报告，部分历史比对脚本也依赖这些基线；它们不属于网站运行依赖，也不在此次源码仓库中。`node_modules/`、`dist/`、`.env*`与`.vercel/`不提交。

## 页面与服务映射

2026-12-11（About故事补充）：参考原站公开的品牌历史和服务原则，在中英文About登记首屏之后加入Our Story。2011表述为品牌服务历程，现有公司登记日期单独保留。新增四段故事、三条现场服务原则和对应服务入口，桌面双栏、手机顺序阅读；构建、类型、lint、原保护区块及8组响应式检查通过。详见[故事补充记录](../reports/about-story-completion-2026-12-11.md)；未发布。

2026-12-11（资讯第一版）：23篇文章及3篇系统指南、共52个中英文详情页统一采用暖纸阅读版式，包含左右标题/设备图、独立信息条、编号目录和六章正文。内容根据厂商、研究、论坛和公共技术资料重新撰写。按用户后续要求，全部详情页已删除技术参考区、来源外链及对应目录入口；研究记录仅供内部维护。相关分类摘要、阅读时间和RSS同步更新。可查看[中文文章示例](http://127.0.0.1:4179/zh/advice/dripping/)、[英文文章示例](http://127.0.0.1:4179/advice/chiller-planned-maintenance/)及[改版记录](../reports/advice-editorial-completion-2026-12-11.md)。52页参考区删除、链接与目录检查通过；仅本地修改，未发布。

2026-12-11：每种设备现在有独立详情页，共 18 类、36 个中英文 URL；住宅、商业和工业各六项，AHU 归工业类。三个分类页作为入口，不再把各设备的完整正文拼在同一页。总览的设备名称、卡片入口及资讯／FAQ 对应服务链接指向独立设备 URL。详见[独立服务页清单](../reports/independent-services-completion.md)及[119 项词条承接表](../reports/independent-service-keyword-map.md)。

2026-12-11（第一版方案）：18类设备的36个中英文详情页统一为左侧核心业务H1/咨询、右侧设备照片/服务目录。目录逐项进入本页对应正文，手机按顺序展开。实际验收、同画幅对照与构建检查见 [design-qa.md](design-qa.md)；未推送或发布。


2026-12-11 详情页设计更新：18 类设备共用独立的主站风格版式，包含明亮的设备照片、深青首屏、暖白服务资料板、施工与调试流程、维护交付及报价范围。每类新增双语的现场规划、实施核验和维护衔接说明；目录在手机端使用原生展开控件。独立 URL、核心 H1、分类和索引元数据保持。详见[设计与验收记录](../reports/service-detail-redesign-completion.md)。

同日 H1 精修：36 个中英文标题按地名、设备修饰词、核心设备和服务后缀分别排版，保留原始标题全文与词序；全部完成 320px 浏览器文字边界检查。详见[当前视觉验收](design-qa.md)与[首屏对照](../reports/service-h1-comparison-1280.png)。

最新首屏版本：18 类设备采用满幅设备场景、深青玻璃文字面板和更明确的主次按钮，图片淡出后由暖白资料板叠合承接。中英文首页办公室区直接列出电话与邮箱，并保留地址与地图。[服务首屏对照](../reports/service-hero-v2-comparison.png) · [首页联系区对照](../reports/home-office-contacts-comparison.png)。

本地静态验收：`node scripts/verify.mjs --static`、`node scripts/verify-service-content.mjs`，并配合浏览器实际检查。新页面使用独立 Title、H1、描述、自指 canonical、双语 alternate、Service 与 BreadcrumbList 结构化数据；静态站点地图自动包含每个 URL。预览禁抓保持。

| 内容和承接意图 | 英文 URL | 中文 URL |
| --- | --- | --- |
| 首页 | `/` | `/zh/` |
| 服务总览 | `/services/` | `/zh/services/` |
| 住宅，壁挂、落地、多联、风管及蒸发式 | `/services/residential-hvac/` | `/zh/services/residential-hvac/` |
| 商业，吸顶机、VRF、商业风管、屋顶机组、FCU 与 BMS | `/services/commercial-hvac/` | `/zh/services/commercial-hvac/` |
| 工业，冷水机房、水泵、AHU、洁净室与空气输送分配 | `/services/industrial-hvac/` | `/zh/services/industrial-hvac/` |
| 供货安装、自购设备安装、装修配套和调试 | `/services/installation/` | `/zh/services/installation/` |
| 不制冷不制热、室内滴水、控制及部件故障 | `/services/repairs/` | `/zh/services/repairs/` |
| 入夏保养、计维合同、资产台账和报告 | `/services/maintenance/` | `/zh/services/maintenance/` |
| 更换、拆旧及计划停机 | `/services/replacement/` | `/zh/services/replacement/` |
| 风量、分区、变频和楼控优化 | `/services/optimisation/` | `/zh/services/optimisation/` |
| 服务地区总览 | `/service-areas/` | `/zh/service-areas/` |
| 内城区 | `/service-areas/inner/` | `/zh/service-areas/inner/` |
| 东区 | `/service-areas/east/` | `/zh/service-areas/east/` |
| 南区 | `/service-areas/south/` | `/zh/service-areas/south/` |
| 北区 | `/service-areas/north/` | `/zh/service-areas/north/` |
| 西区 | `/service-areas/west/` | `/zh/service-areas/west/` |
| 东南区 | `/service-areas/south-east/` | `/zh/service-areas/south-east/` |
| 指南总览 | `/advice/` | `/zh/advice/` |
| 单房间不制冷 → 维修 | `/advice/one-room/` | `/zh/advice/one-room/` |
| 壁挂式滴水 → 维修 | `/advice/dripping/` | `/zh/advice/dripping/` |
| 吸顶机漏水 → 维修 | `/advice/cassette-leak/` | `/zh/advice/cassette-leak/` |
| VRF 或控制故障 → 维修 | `/advice/vrf-fault/` | `/zh/advice/vrf-fault/` |
| 分区送风 → 优化 | `/advice/zoning/` | `/zh/advice/zoning/` |
| 维修还是更换 → 更换 | `/advice/repair-replace/` | `/zh/advice/repair-replace/` |
| 泵房保养 → 保养 | `/advice/pump-room/` | `/zh/advice/pump-room/` |
| 冷冻水排查 → 工业 | `/advice/chilled-water/` | `/zh/advice/chilled-water/` |
| 楼控报警 → 优化 | `/advice/bms/` | `/zh/advice/bms/` |
| 计划维保 → 保养 | `/advice/ppm/` | `/zh/advice/ppm/` |
| 常见问题 | `/faq/` | `/zh/faq/` |
| 关于我们 | `/about/` | `/zh/about/` |
| 联系与询盘 | `/contact/` | `/zh/contact/` |
| 自定义 404 与 RSS | `/404.html`、`/feed.xml` | `/zh/404.html`、`/zh/feed.xml` |

地区按交接包的六区组织，具体服务可用性按现场条件确认。关于收费、资质、保险及响应时限未引入额外承诺。

## 图片资产

素材来自用户提供的 `Ellis-Melbourne-HVAC-Website-Template.zip`。标志为随包提供的品牌标志。场景、设备剖面和指南缩略图为交接包中的 AI 设计素材。目前作为本地预览使用。场景图和剖面中少量设备标注属于图片内容。首页定位栏使用 Ellis 商家地点的 Google Maps 互动窗口及查看位置、获取路线链接。地图采用 Google Maps 分享嵌入，并在靠近该区段时加载。

| 文件 | 用途 |
| --- | --- |
| `ellis-logo.webp` | 品牌标识、页眉页尾和图标 |
| `hero-fusion.webp` | 住宅、商业及工业融合首屏 |
| `residential-scene.webp`、`commercial-scene.webp`、`industrial-scene.webp` | 三类场景、对应详情页，商业场景也用于联系区 |
| `residential-system.webp`、`commercial-system.webp`、`industrial-system.webp` | 三组剖面与交互热点 |
| `melbourne-scene.webp` | 墨尔本地区叙事与地区详情页 |
| `advice-01.webp` 至 `advice-10.webp` | 十篇指南的列表与首屏图片 |
| `soft-grid.webp` | 浅色段落底纹 |
| `contact-scene.webp` | 模板保留素材，包含烘焙表单控件，已从生成页面的实际用图替换为商业场景 |

每页优先加载首屏 WebP。首页部分场景、设备和指南图片按照片区域取景，去除原型素材内的文字与控件残影。章节及内容图片延迟加载，页面无需向 CDN 请求图片或动画脚本。

## 动画和移动端

- 首页标题、说明、按钮和标签有分层入场。宽屏使用轻微背景视差，浏览时页眉玻璃样式随章节明暗切换。
- 住宅场景展示回风、冷媒和冷凝水路径。商业场景以四向送风、VRF 支路和租户分区提示展开。工业场景用六步供回水流程和楼控状态联动，在宽度和高度足够的桌面窗口固定画面滚动。
- 地区路线节点依次出现，衔接流程、办公室地图定位与询盘表单。9 个热点与对应说明使用原生展开控件和相关服务链接。
- 手机缩短移动距离、减轻模糊，并取消固定滚动和首屏视差。系统列表支持触摸横滑与键盘。浏览器开启减少动态效果后，动画关闭，正文和所有设备说明仍可使用。
- 英中页面对应当前路径，切换语言保留选择的设备热点及服务筛选。

## 询盘收件

表单校验必填字段、邮箱和电话号码，再将内容生成草稿，打开本机的邮件应用，收件地址为 `handyman.lvric@gmail.com`。用户可点「复制询盘内容」并手动发信。预览期间没有发送测试邮件。可选字段包括物业、地区、期望时间和设备资产号。照片上传留给后续获准的安全收件方案。

`src/enquiry.ts` 中的 `openEnquiryDraft` 是提交接入点，可在获准后替换为服务端 API。当前本地服务只读取静态文件，表单值留在浏览器和用户主动打开的邮件应用中。

## 源码清单

| 文件 | 作用 |
| --- | --- |
| `src/templates/*.html` | 七个模板页面经清理后的正文结构 |
| `src/content.ts`、`src/translations.json` | 双语内容、服务映射、热点说明和模板翻译 |
| `src/layout.ts`、`src/pages.ts` | 导航、页尾、表单与细分页生成 |
| `src/build.ts` | 生成静态路由、元数据、结构化数据、站点地图、robots.txt、RSS 及 llms.txt |
| `src/equipment-detail-view.ts`、`src/equipment-service-detail.css` | 18 类独立设备服务页的统一版式和响应式设计 |
| `src/equipment-delivery-*.ts` | 各设备的现场规划、实施调试及维护衔接内容 |
| `src/advice-detail.ts`、`src/advice-detail.css`、`src/advice-detail-client.ts` | 资讯文章与系统指南的双语阅读版式、响应式目录和滚动状态 |
| `src/advice-research*.ts` | 26主题的原创技术正文、双语摘要、来源分类及适用范围 |
| `src/about-story.ts` | 根据原站可核对品牌背景编写的中英文Our Story及服务原则 |
| `scripts/verify-advice-editorial.mjs` | 52个资讯详情页的内容、SEO、内链、目录及咨询参数静态验收 |
| `src/styles.css`、`src/client.ts` | 响应式视觉、动效、导航及设备交互 |
| `src/home-location.ts`、`src/home-location.css` | 双语页尾定位栏、Google Maps 嵌入及查看位置与路线入口 |
| `src/enquiry.ts` | 本地表单草稿及后端可替换接入点 |
| `scripts/preview.mjs`、`scripts/verify.mjs`、`scripts/lighthouse.mjs` | 回环预览、浏览器验收与 Lighthouse |
| `public/assets/images/` | 交接包 WebP 图像 |
| `package.json`、`package-lock.json`、`tsconfig.json`、`eslint.config.mjs` | 依赖与代码检查配置 |

