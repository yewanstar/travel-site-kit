# travel-site-kit · 旅行网站 Skill

把旅行计划做成一个方便在路上查看的网站。每天的路线、交通、天气、景点背景和行李清单，放在一起。

![旅行网站首页](docs/screenshots/01-首页.png)

## 能做什么

- **高德跳转**：按每段行程打开打车、公共交通或步行入口，带上对应地点。
- **当天路线**：按到访顺序编号，展示方向，单独查看某一段。
- **景区地图**：结合真实地图和来源安排园内游览。
- **景点背景**：默认折叠，点开阅读，保留原文链接。
- **时间安排**：保留预约窗口，提醒最晚什么时候出发。
- **天气日落**：展示每天不同时段的天气、温度和日落。
- **行李清单**：添加、勾选、删除，刷新后保留；可配置多人共享。
- **酒店菜单**：查看地图位置，复制完整店名或地址。

高德跳转请在手机浏览器中打开生成的网站，再点击对应链接。截图和长图只用于展示。

## 交给 AI 使用

把这个仓库链接发给能联网、读写文件和运行命令的 AI：

> 请下载 https://github.com/yewanstar/travel-site-kit ，读取 SKILL.md 和 references/dependencies.md，检查并安装依赖。先问我目的地、日期、已预约的景点和交通偏好，再在新目录制作旅行网站。先本地验证，发布时使用我自己的账号和资源。

Codex 用户也可以将完整仓库安装到自己的技能目录，例如 `~/.codex/skills/travel-site-kit`。其他 AI 可直接读取仓库中的 SKILL.md，按说明执行。

## 本地查看南京案例

需要 Node.js 22.13 或以上版本及 npm。克隆仓库后执行：

```sh
git clone https://github.com/yewanstar/travel-site-kit.git
cd travel-site-kit
node scripts/init.mjs ../my-nanjing-trip --example nanjing
cd ../my-nanjing-trip
npm ci
npm run doctor
npm run audit:content
npm run build
npm test
npm run dev
```

打开最后输出的本地网址。南京行程是虚构的演示案例，展示网站能力，不代表作者的真实出行安排。日期、天气和资料为案例整理时的快照。

自己的旅行请换成实际目的地、日期和预约信息。多人清单部署及其他环境的安装方式见 [依赖和安装](references/dependencies.md)、[发布指南](references/deployment.md) 和 [复现说明](references/reproduce.md)。

## 效果图

| 高德跳转 | 当天路线 |
| --- | --- |
| ![高德跳转](docs/screenshots/03-交通导航.png) | ![当天路线](docs/screenshots/02-当天路线.png) |

| 景区地图 | 景点背景 |
| --- | --- |
| ![景区地图](docs/screenshots/04-景区地图.png) | ![景点背景](docs/screenshots/05-景点背景.png) |

| 出发提醒 | 天气日落 |
| --- | --- |
| ![出发提醒](docs/screenshots/08-最晚出发.png) | ![天气日落](docs/screenshots/07-天气日落.png) |

![行李清单](docs/screenshots/06-行李清单.png)

### 手机跳转实测和酒店菜单

下面是苏州功能测试截图，展示浏览器跳转高德后的页面以及酒店菜单；随 Skill 提供的完整案例是南京演示行程。

| 高德打车 | 高德公共交通 |
| --- | --- |
| ![高德打车](docs/screenshots/10-高德打车实测.png) | ![高德公共交通](docs/screenshots/11-高德公共交通实测.png) |

![酒店菜单](docs/screenshots/09-酒店菜单.png)

[查看完整网页长图](docs/nanjing-full-page.png) · [参考来源与补充说明](docs/参考来源与补充说明.txt)

## 参考的 Skill

- [frontend-design · designer-skills](https://github.com/julianoczkowski/designer-skills/blob/main/frontend-design/SKILL.md)：视觉方向和网页排版。
- [maplibre-cartography · MapLibre](https://github.com/maplibre/maplibre-agent-skills/blob/main/skills/maplibre-cartography/SKILL.md)：地图标注、图层和可读性参考。
- [skill-creator · OpenAI](https://github.com/openai/skills/tree/main/skills/.system/skill-creator)：Skill 组织和制作辅助。

许可、图片署名、其他参考、依赖和验证范围统一见 [参考来源与补充说明](docs/参考来源与补充说明.txt)。本项目代码采用 [MIT License](LICENSE)，第三方素材遵循各自许可。
