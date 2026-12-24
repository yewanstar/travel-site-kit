![旅行网站 · Travel Site Kit](docs/cover.png)

[English](docs/english.md) · [南京案例](#南京两日) · [运行](#本地运行) · [图库](docs/gallery.md) · [SKILL.md](SKILL.md)

# 一份能导航的手机路书

把行程单和预约时间交给 **Travel Site Kit**，让编程助手生成一份可以分享的旅行网页。点开下一站，就能看到从哪个门进、最晚几点出发，还能跳转高德导航。

这款 Agent Skill 适合国内短途自由行。仓库附带的[南京两日示例](#本地运行)可以在本地运行，无需地图密钥。

<a href="docs/screenshots/01-首页.png"><img src="docs/screenshots/01-首页.png" width="32%" alt="南京两日首页和分时天气"></a>
<a href="docs/screenshots/02-当天路线.png"><img src="docs/screenshots/02-当天路线.png" width="32%" alt="当天路线按到访顺序编号"></a>
<a href="docs/screenshots/03-交通导航.png"><img src="docs/screenshots/03-交通导航.png" width="32%" alt="选择打车、公共交通或步行"></a>

点图可放大 · [看完整路书](docs/nanjing-full-page.png) · [高德实测](docs/gallery.md#手机实测)

## 南京两日

仓库带了一份可以本地运行的南京行程。两天安排了 **12 次到达、10 段交通**，往返同一地点也分别编号。

- **第一天**从新街口出发，上午逛南京博物院，中午去科巷，下午逛老门东，傍晚去文德桥看秦淮河。
- **第二天**从明孝陵 3 号门进、7 号门出。下午从解放门进入玄武湖，经武庙闸、台菱堤回到解放门，全程步行约 1.3 公里。

**返程为什么留 50 分钟？** 第二天要在 18:05 前回到新街口。公共交通预计 32 分钟，加上 15 分钟缓冲，原来留的 45 分钟就少了 2 分钟。路书把出发提醒提前到 **17:15**。在[行程数据](assets/examples/nanjing/trip.json)里搜索 `d2-end` 就能对照最后一段。

这是[南京示例](references/full-example.md)整理时的资料快照。预约仍待完成，实际出行请重新核对开放时间、交通和天气。

## 本地运行

准备 Git、Node.js 22.13 或以上版本和 npm。复现南京案例无需地图密钥或云账号。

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

在浏览器打开终端给出的本地地址。试着在路线图里只选一段，再切回全天。行李清单支持添加、勾选和删除，刷新页面后仍会保留。

## 换成自己的目的地

在 Codex 项目目录里运行下面的 [Skills CLI](https://github.com/vercel-labs/skills) 命令（Node.js 22.20+）。其他能读写文件、执行命令的助手可以直接读完整仓库里的 [SKILL.md](SKILL.md)。

```sh
npx skills add yewanstar/travel-site-kit -a codex
```

把城市、日期和预约换成自己的信息，再把下面这段发给助手。

```text
用 $travel-site-kit 做杭州两日路书。
日期见行程单，两人同行，以地铁为主。
第一天 10 点已约博物馆。
标出每段最晚出发时间和景区进出口。
下雨时请给出备选路线。
加上分时天气、日落和共享行李清单。
景点故事点开再读。
先在新目录本地验证，暂不发布。
```

| 想做什么 | 从这里开始 |
| --- | --- |
| 调整日期、预约、照片和来源 | [行程数据](references/content.md) · [地图规则](references/maps.md) |
| 只在一台设备上勾清单 | 初始化时加 `--local`，见[复现说明](references/reproduce.md) |
| 让同伴在各自手机上同步清单 | 用自己的服务部署共享模式，见[发布指南](references/deployment.md) |
| 自动查询路线或更新天气 | [依赖和在线服务](references/dependencies.md) |

请在手机浏览器里点网页上的导航链接。能否打开高德 App 取决于手机是否安装高德、是否允许跳转。默认地图底图联网加载，自动查询高德路线需要自己的 Web 服务密钥。

## 来源

设计参考了 [frontend-design](https://github.com/julianoczkowski/designer-skills/blob/main/frontend-design/SKILL.md)、[MapLibre 制图指南](https://github.com/maplibre/maplibre-agent-skills/blob/main/skills/maplibre-cartography/SKILL.md) 和 [OpenAI Skill Creator](https://github.com/openai/skills/tree/main/skills/.system/skill-creator)。项目代码采用 [MIT 许可](LICENSE)。照片和其他素材遵循[原始署名](assets/examples/nanjing/IMAGES.md)及[各自许可](docs/参考来源与补充说明.txt)。

---

**Yewanstar**　**旅行网站** · [客户汇报](https://github.com/yewanstar/client-ppt-workflow) · [PPT 还原](https://github.com/yewanstar/ppt-image-hybrid-rebuild) · [标书编制](https://github.com/yewanstar/bid-writing) · [文档检索](https://github.com/yewanstar/read-local-documents) · [阅读室](https://github.com/yewanstar/reading-journal-workflow)
