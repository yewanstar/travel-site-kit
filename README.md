[![南京两日，玄武湖畔翻开手机路书](docs/plates/live.jpg)](https://yewanstar.github.io/travel-site-kit/)

[打开南京路书](https://yewanstar.github.io/travel-site-kit/)　·　[试试晚走五分钟](https://yewanstar.github.io/travel-site-kit/?day=2&segment=5&leave=17:20#decision)　·　[用自己的行程单](#换一座城市)　·　[在本地运行](#在本地打开路书)　·　[English](docs/english.md)

# 把行程单做成手机路书

**Travel Site Kit** 把行程单做成一份能发给同伴的网页。出发前按预约倒推时间，路上跟着地图找出口，临时晚走几分钟也能换走法。

约好 **18:05** 在新街口站 20 口见，还想在玄武湖边坐五分钟。[试试 17:20 从解放门走](https://yewanstar.github.io/travel-site-kit/?day=2&segment=5&leave=17:20#decision)，坐地铁预计 **17:52** 到。时间赶得上，原本想留的 15 分钟缓冲还差 2 分钟。

选「打车」，预计 **17:35** 到。点「更新并查看地图」，地图上只留下这段返程。再点「分享」，复制消息和链接，朋友打开就能看到你选的时间和走法。

[![对比地铁和打车，再复制发给同伴的消息](docs/plates/route-change.jpg)](https://yewanstar.github.io/travel-site-kit/?day=2&segment=5&leave=17:20#decision)

## 换一座城市

在 Codex 项目里用 [Skills CLI](https://github.com/vercel-labs/skills) 安装（Node.js 22.20+），或让能读写文件、运行命令的助手直接读取仓库里的 [SKILL.md](SKILL.md)。

```sh
npx skills add yewanstar/travel-site-kit -a codex
```

把下面这段话和行程单一起发给助手。

> 用 $travel-site-kit 给我们俩做一份杭州两日路书。日期见附件，第一天 10 点约了博物馆。优先坐地铁，写清出口和最后一段步行怎么走。按预约时间倒推每段最晚几点出发。下雨时给一条备选路线。加上分时天气、日落和共享行李清单。试一次晚走五分钟，给出能赶上预约的走法和发给同伴的消息。在新目录生成网站并做手机预览。

## 第一天，地铁坐到哪一站？

![新街口站 20 口进，明故宫站 1 口出，步行到南京博物院南门](docs/plates/transfer.jpg)

08:10 前在新街口站 20 口集合。打开「当天地图」，点 **1 → 2**，地图就只显示去南京博物院这一段。坐 2 号线往经天路方向，3 站后在明故宫下车。

![两次步行的实际导航入口。第一天从明故宫站走到南博，第二天从解放门走到鸡鸣寺站](docs/plates/details.jpg)

去博物院的这段步行，起点是**明故宫站 1 口**。第二天去坐地铁，起点又换成了解放门。我把每一小段的导航放在对应的步骤下面。展开「交通详情」，点「步行到南京博物院 · 南门」，就能接着走。[放大看导航入口](docs/screenshots/03-交通导航.png)

## 到了南博，先看一条衣纹

![竹林七贤与荣启期砖画局部。人物衣纹跨过多道砖缝](docs/plates/museum.jpg)

近看是一块块砖，退后几步，衣纹连了起来。这是路书里的一道观察题。打开南博的「景点背景」，找「砖画怎样成为一幅画」。我把这类故事收在景点下面，赶路时先看地图，到了再慢慢读。

## 第二天，从哪扇门去吃饭？

![明孝陵游线。第 1 站从 3 号门进，第 3 站看石象，第 7 站到明楼，第 8 站从 7 号门出](docs/plates/gates.jpg)

早上从 **3 号门** 进明孝陵，沿石象路走到明楼，午饭约在苜蓿园。看图时有两个数字容易混，第 ⑦ 站是明楼，第 ⑧ 站才是 **7 号门**。

点当天地图的 **2 → 3**，起点已经换成「明孝陵7号门」。这里我给一次游览留了两个位置，去程带人找到入口，下一段从出口接上。[看 `exit` 字段怎么写](references/full-example.md#把入口和出口分开写)

## 玄武湖边，还能坐多久？

![玄武湖和紫金山。第二天的路书列出了五段行程的出发时间](docs/plates/lakeside.jpg)

沿湖走完约 1.3 公里，16:50 回到解放门。约好 18:05 在新街口站 20 口散场，中间还有 75 分钟。可以在湖边坐多久再走？

![预留 50 分钟，公共交通预计 32 分钟，缓冲 15 分钟，另余 3 分钟](docs/plates/timing.jpg)

**大约 25 分钟，17:15 前动身。** 查到的 32 分钟已经包括步行和换乘。我又留了 15 分钟缓冲，合计 47 分钟。把提醒提前到 17:15，路上就有了 50 分钟。

[试算另一种走法](https://yewanstar.github.io/travel-site-kit/?day=2&segment=5&leave=17:20#decision) · [看路书怎样检查每段预留时间](references/full-example.md#把出发时间推迟五分钟)

## 在本地打开路书

准备 Git、Node.js 22.13+ 和 npm。示例附带南京两天的路线与天气快照，地图底图联网加载。在工作目录运行以下命令，它会新建 `travel-site-kit` 和 `my-nanjing-trip` 两个相邻的目录。

```sh
git clone https://github.com/yewanstar/travel-site-kit.git
cd travel-site-kit
node scripts/init.mjs ../my-nanjing-trip --example nanjing
cd ../my-nanjing-trip
npm ci
npm run build
npm run dev
```

打开终端显示的本地网址。选「第二天」，在地图下方的列表点 **5 → 6**，再展开「交通详情」，就能看到从解放门走到鸡鸣寺站 5 口、在鼓楼换乘的完整走法。

[逐屏看路书](docs/gallery.md) · [查看 12 次到达和 10 段交通](assets/examples/nanjing/trip.json) · [安装与复现](references/reproduce.md)

南京案例按 2026 年 11 月 20 日的资料编排。换日期时，先[更新预约、开放时间和天气](references/content.md)。在手机上安装高德并允许浏览器跳转，就能从路书打开导航。[自动查路线](references/dependencies.md)使用自己的高德 Web 服务密钥。[跨设备同步清单](references/deployment.md)使用自己的共享服务。

[代码许可 MIT](LICENSE) · [照片、地图和图解署名](assets/examples/nanjing/IMAGES.md) · [设计参考和资料来源](docs/参考来源与补充说明.txt)

---

**Yewanstar**　**旅行网站** · [客户汇报](https://github.com/yewanstar/client-ppt-workflow) · [PPT 还原](https://github.com/yewanstar/ppt-image-hybrid-rebuild) · [标书编制](https://github.com/yewanstar/bid-writing) · [文档检索](https://github.com/yewanstar/read-local-documents) · [阅读室](https://github.com/yewanstar/reading-journal-workflow)
