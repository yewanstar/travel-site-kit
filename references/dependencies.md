# 依赖、下载和环境检查

先确认AI有没有文件读写、终端、联网检索能力。此包不要求相同厂商AI或Codex插件；没有终端的纯聊天AI只能给修改建议，不能声称完成安装和发布。只有Node/npm是最小运行前提；Git只在推送仓库时需要。

## 安装Node和npm

推荐Node.js当前LTS，模板最低22.13。先运行 `node --version` 和 `npm --version`，存在且版本符合就不重复安装。

- 官方下载：https://nodejs.org/en/download 。选择符合操作系统与CPU架构的LTS。Windows用官方`.msi`，macOS用`.pkg`，Linux用官网当时给出的安装方式或二进制包。安装器需要人完成时说明并等待，不静默提权。npm随官方Node安装器提供。
- 官方安装说明：https://docs.npmjs.com/downloading-and-installing-node-js-and-npm/ 。无需安装Python、编译器、Homebrew或Office来运行模板。
- 没有安装权限时，可下载官方二进制ZIP/压缩包解压到用户目录，配置该进程的PATH或使用可执行文件绝对路径；不要改系统目录。Windows解压版要让`node.exe`所在目录进入PATH。
- 安装后重新开终端验证版本。AI不猜CPU型号，不下载不匹配架构，不把下载网页误当安装包执行。

## 项目依赖

| 依赖 | 固定版本 | 用途 | 下载方式 |
|---|---|---|---|
| Leaflet | 1.9.4 | 真实服务底图、编号点和经核验路线 | 项目目录`npm ci` |
| gcoord | 1.0.6 | WGS84与GCJ02转换 | 同上 |
| Node内置SQLite | 随Node | 本地多人清单预览和行为测试 | 无单独下载 |
| Wrangler | 4.165.0 | 可选Cloudflare部署、D1管理、本地Worker检查 | `npm ci --prefix tools` |
| Playwright | 1.61.1 | 可选无窗口双浏览器验收 | 同上，再下载Chromium |

版本以两份`package-lock.json`为准；不要默认改成`latest`。Wrangler兼容日期固定为2026-05-15，保留已测试的运行语义且不超过工具支持日期，升级时一并检查。只做本地网站无需安装tools。

依赖由npm官方registry下载；`npm ci`是使用锁文件的恢复安装，不是重新选版本。网络受限时报告失败域名，沿用使用者已有代理/registry；不要擅自切换到不明镜像或把本机node_modules压进包里。

```text
# 初始化后，在生成项目目录执行
npm ci
npm run doctor
npm run build
npm test
npm run dev
```

预览默认监听127.0.0.1:8771，不弹窗。改端口：macOS/Linux执行`PORT=8772 npm run dev`；PowerShell先执行`$env:PORT="8772"`。用完停止属于本任务的服务，不结束其他进程。

## 浏览器验收（需要时安装）

```text
npm ci --prefix tools
node tools/node_modules/playwright/cli.js install chromium
```

Linux浏览器报缺少系统库时，根据Playwright官方说明安装当前发行版的依赖；需要管理员权限的步骤交给用户决定。不要反复重试缺库启动。官方：https://playwright.dev/docs/browsers 。然后在本地预览运行期间执行：

```text
npm run test:browser
```

测试默认`headless:true`，建立两个独立浏览器上下文，核对添加/勾选/删除和刷新，输出`.local/mobile.png`与`.local/desktop.png`。自动用例要求`packingMode:shared`；本机模式只应验证本机存储。测试会添加并删除一个测试物品，只在本地或获准的测试站运行，不默认对生产站执行。

## 在线服务和凭证

| 服务 | 是否必需 | 配置/取得方法 |
|---|---|---|
| OpenStreetMap底图 | 使用默认互动地图需要联网 | 无Key；保留署名，遵守https://operations.osmfoundation.org/policies/tiles/ ，不批量下载离线瓦片；可替换同坐标系的合法服务 |
| 高德URI/手机深链 | 国内导航使用 | 无Key；需用户安装高德并允许浏览器打开App；桌面使用HTTPS路线规划 |
| 高德Web服务API | 自动查询道路几何/交通时长时需要 | https://console.amap.com/ 注册开发者、创建应用、添加“Web服务”Key；按账号实际权限开通；只放在环境变量`AMAP_WEB_KEY` |
| Open-Meteo | 分时天气/日落需要联网 | 通常公开预报接口不需Key；先查https://open-meteo.com/en/docs 及使用计划；商用/超额按服务实际要求配置，不承诺免费额度 |
| Cloudflare账号和D1 | 公开网站跨设备共享清单需要 | 按deployment.md登录自己的账号、创建自己的D1数据库；静态网站不需要 |

Key设置例子（值仅示意，不能打包进trip.json或公开前端）：macOS/Linux `export AMAP_WEB_KEY="你的Key"`；PowerShell `$env:AMAP_WEB_KEY="你的Key"`。运行`npm run routes`后可以取消该变量。查询脚本不记录带Key的URL。

## 本机原项目用过但本包不依赖的东西

原站的Sites插件用于发布，PageSift/网页工具用于资料采集，Python/Pillow/fontTools用于图片和字体处理。通用模板以Node替代构建和本地服务，中文采用系统字体；因此没有作者的Python环境和字体目录也能运行。若要复用原站特定图片/手绘图/字体，另核实来源、授权及处理依赖，不复制整个原站当通用模板。

地图筛选及连续性回归：本地预览启动后执行npm run test:map；它检查两天每段的打车/地铁/步行、出口编号、连续主线、无关地点隐藏及全日恢复。依赖与test:browser相同。
