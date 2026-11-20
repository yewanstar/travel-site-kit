# 行程数据和事实查证

模板默认`assets/template/trip.json`是西安示例，日期和坐标不是已验证攻略。以这个结构编辑，不把其DDL、时间和预约作为真实依据。无需代码改城市，输入支持任意天数。

## trip.json的字段

- `id`：项目唯一短英文/数字/连字符。用于清单隔离，发布后不要随意更换，否则会读另一份清单。别用作者旧项目ID。
- `title/city/timezone/center`：标题、城市、IANA时区、中心`{lat,lon}`。日期与日落按该时区展示。
- `demo`：示例为true。事实核验完成才设false；构建会要求非示例地点给出HTTPS来源，但链接存在不等于内容已核实。
- `packingMode`：`shared`需要共享后端；`local`只保存在每个浏览器。`packing`是默认物品名称数组。云端初始化后，修改默认数组不会覆盖既有共享记录。
- `map.tileUrl/attribution`：实际底图及署名，默认OSM。底图必须与`wgs84`一致；不要直接换成GCJ02瓦片。
- `days`：`date`日期；`stops`当天到达顺序；`legs`相邻两站路段，数量必须等于地点数减一。
- 每站`id/name/wgs84/locationSource`必填。`wgs84`和可选`gcj02`都按`[经度,纬度]`；优先用官方地图/POI核验到具体入口，再转换坐标，保留来源。可选`address/reservation`。`background`含`text`、可选现场点`points:[{name,text}]`及`sources:[{title,url}]`。`images:[{src,alt,source}]`指项目public内相对路径或HTTPS图片。
- 每段`from/to/mode`对应相邻地点，mode为`taxi/transit/walk`。`deadline`是最晚出发/到达要求；`planningMinutes`是含缓冲的计划时间；`bufferMinutes`记录缓冲。`steps`是核实的交通步骤；`metro:[{number:"2",color:"#..."}]`来自该城市线路官方颜色，不套用苏州配色。
- `estimates[mode]`记录`minutes/meters/checkedAt`；它是查询快照，不是未来路况。`geometry[mode]`是服务返回并转换后的WGS84坐标数组，配套`routeSource`。步行/打车脚本可获取，公交未返回完整几何时不强画。
- `notes`是底部默认折叠的依据及必要补充。`weather`由天气脚本写入，无结果则不显示假数据。

## 资料工作

先固定车票、酒店出发点、预约入园区间和返回要求，核对是否同一天可行。用服务实查交通、入口步行和换乘，不凭景点中心点算直线耗时。按入园截止、检票、停止入馆等硬约束倒推DDL，保留候车和排队缓冲；预约不可行时直接说明冲突，不擅自更改预约。未来时间说明是估计，依据折叠放底部，不在每块重复防御性文字。

景点历史优先官方网站、博物馆、文保机构、地方志；讲故事的中文文章可补现场理解，交叉核对年代和人物。至少回答“为什么建、后来发生什么、现场能看见什么”。传说标为传说，不用流传故事证明史实。引用以短引文和自己的叙述为主，保留来源链接、查询日期；不把付费正文或大段原文打包。

手绘图要有原始导览或地图作为核验依据，逐一看入口、方位、主要地标和真实动线；没资料就不画。新图与真实地图可对照，不把图像生成结果当事实来源。只添加有用且可分享的图片，不默认沿用原站截图。

## 可执行查询

在项目目录，先检查经纬度、城市和日期：

```text
npm run weather
npm run routes
npm run build
```

weather使用Open-Meteo逐小时实际值，提取06/09/12/15/18/21时和同源日落。超出预报范围、历史日期或失败时退出且保留原文件；不从最高最低温编造分时数据。重新生成项目时不要带旧行程天气快照。

routes需要环境变量`AMAP_WEB_KEY`，只查询每段原定交通方式，保存服务时刻和可用几何。它不会自动替你判断预约可行，也不会补完公交线路文字。若用户需要打车和地铁对比，再对两种方式分别查证并填`estimates`，保留线路编号、方向、出口和步行距离。实际深链参数在手机浏览器上核对；桌面模拟UA只能检查参数。

当前模板默认中国大陆高德导航；海外目的地要更换合适地图提供方和导航适配，不能承诺高德覆盖。官方参考：
- https://lbs.amap.com/api/uri-api/guide/travel/route
- https://lbs.amap.com/api/amap-mobile/guide/ios/route
- https://lbs.amap.com/api/amap-mobile/guide/android/route
- https://lbs.amap.com/api/webservice/guide/api/direction
- https://open-meteo.com/en/docs


## 完整路书的扩展字段

`profile:"full"`启动内容核查。每站用`kind`区分attraction、meal、anchor；景点的`minimumVisitMinutes`供时间校验。各段`departBy/arriveBy`为HH:MM，`planningMinutes`不能小于对应实查耗时加bufferMinutes；下一段出发不得挤掉该景点需要的停留。

- `notice`是拟行程/待预约等必须直接可见的状态；`essentials:[{label,value,url,kind}]`放车票、预约和集合信息。只有真实凭证才能标已订。
- `admission:{hours,ticket,action,url,status}`放开放和票务规则。pending、not-required等状态如实填写；`reservation`仍保留关键窗口。
- `shortName`用于紧凑路线卡片；正文、弹窗和导航仍用完整name。DDL在卡片右侧，不把每一段出发时间又复制到正文。
- `exit`含离开景点时的具体出口名称、坐标与来源；下一段从exit导航。当天地图应把内部动线接到该出口，而不是从入口瞬移。
- `options.transit`、`options.taxi`、`options.walk`各自有`steps`与`metro`。步骤可为`{text,walkFrom:{name,wgs84,gcj02},walkTo:{name,wgs84,gcj02}}`；步行入口按该目标打开高德。不要切到打车后仍显示地铁步骤或套用地铁耗时。
- `mapParts[mode]:[{coordinates,kind,color,source}]`可承载分段路径；kind=transit使用verifiedGeometry和geometrySource指向可核验轨道；不能只用站点顺序拼线。kind=station且schematic:true用于未知站内衔接，显示点线，不当导航路径。其他道路路径来自核验后的路由。多段换乘须全部保留，不只取候选方案中的第一个线路对象。
- `guide:{title,intro,image,steps,mapParts,source,checkedAt,total}`呈现园内走法。steps为`{title,text,wgs84?}`；image是图内不带标题描述的游线图，编号与步骤对应。真实小地图放正文；简图和依据可展开。同一坐标重复到访的编号应并列，不能覆盖。
- `background.points`支持`look`（现场观察）及每点的`sources`。历史与眼前观察相互连接，不止罗列朝代或“值得打卡”。
- `images`除src/alt/source外附`credit/license/licenseUrl`，下载后的许可和署名一并保留。`food:{plan,items:[{name,text}],source}`提供用餐；`alternative:{title,text,source}`提供无票、雨天和疲劳分支；`budget`在底部折叠展示计划费用。

运行`npm run audit:content`再构建。这个检查能发现字段缺失和时间矛盾，不能替AI证明来源真实、图准确或预约成功。

公开网页查询不稳定时，优先用实际可用的地图服务/浏览器读取并保存查询日期与来源；没有Key不代表可以填估值冒充查询。南京案例用百度网页查询核对当前时长、高德公开线网核对站序颜色，OSM/Valhalla核对步行几何。它是交叉验证案例，不把未文档化网页接口当永久必需依赖。公共路由演示服务只用于少量复现查询；生产使用自己的合适服务或Key，保留来源条款。服务返回后还要检查路线：错误入口、坐标系、城墙/围栏、园区内外和闭馆限制都可能让“有结果”的路线不适合这趟旅行。


步行子段必须用该段真实起点与终点，不能复用整段出发地；园内逐点导航从上一地标出发，当前位置与目标相同则不放无意义入口。到达前的交通游线归交通段`leg.guide`，抵达后的景点导览从该景点开始，避免引导倒走。出园段的标题、卡片和导航都用exit。SVG游线需给固有宽高或稳定容器宽度，并实际检查渲染尺寸及点击放大；naturalWidth或HTTP成功不能证明图片可见。`visualRequired`仅用于确实需要图像的地点，不为每站硬配图；交通段已经提供游线时，不在到达后重复同一张图。

资料来源和修复过程分开：接口怎样返回、为什么拒绝旧路线、图形如何生成等放研究记录或底部折叠依据；景点正文只写读者此时需要的走法、背景、停留和行动，不把实现说明或本轮纠错历史写进游览导览。

## 图文复现字段

- `cover:{src,alt,title:[城市标题行],source,credit,license,licenseUrl,position}`承载实景封面，完整图文案例必填来源与许可；图片文件随包分发。
- `lead`为简短游览内容；`visualRequired`按地点实际需要标记有用图像，`mapRequired`标记必须有可见小地图。
- `guide.mapPoints:[{name,wgs84,locationSource}]`用于馆区/出入口等位置地图；不因此伪造室内路径。已有核验游线使用mapParts。正文默认直接呈现地图，说明和步骤折叠。
- `meetups:[{name,address,wgs84,gcj02,text,locationSource}]`用于真实会合位置；酒店仍通过hotels配置。
- 完整案例还要核对封面、每个需要地图/照片的景点、地图索引、会合、来源、交通展开、日期状态和移动布局。不能用已有少量图片就判定整站内容完整。

构建和内容审计使用scripts/map-data.mjs统一对齐POI起终点与服务路网，近距离偏差写为显式access部件，原始服务geometry不改。access.schematic=true与station.schematic=true都用点状中线表示；它们是定位/站内衔接，不冒充实测道路。超过自动容差的断点需补查真实接入数据。mapParts各段首尾应相接，日路线选段时只显示对应到访编号及出口。
