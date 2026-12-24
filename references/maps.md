# 一张图看全日，一张图找出口

[南京案例](full-example.md) · [地图实景](../docs/gallery.md#路上先选下一段) · [技术依赖](dependencies.md)

## 先选一段试走

![新街口经明故宫去南博的第一段](../docs/plates/transfer.jpg)

打开南京示例第一天，选择 **1 → 2**。确认地图只显示这两次到达、名称和连续路线。切回「全部」，新街口的出发和返回应同时出现，各有自己的编号。

大地图按真实道路和轨道绘制。南京案例使用 OpenStreetMap 的轨道几何，补齐进出站的步行。站内通道位置待核实时，用点线连接已知位置。切换交通方式时一起更新路线、颜色和耗时。苏州原型中的 10 段手绘弧线已换成实际路线。

## 到了景区，再换一张图

![明孝陵的游览顺序与离园出口](../docs/plates/gates.jpg)

先看官方导览图，再核对门位、道路、水系、桥和游览顺序。园内小路以官方导览和实际道路为据。地图或游线图只使用可核对的地形，图像生成工具用于装饰插画。

苏州优先展示已有的官方导览原图，旧图放在次级入口。南京用 Leaflet 在真实底图上显示核验后的步行路径，再配一张由坐标绘制的编号 SVG。对照第 ⑧ 站和下一段出发点，两处都应指向明孝陵 7 号门。临行前按园方最新公告核对道路开放情况。

## 地图设计参考

- [MapLibre 的 maplibre-cartography](https://github.com/maplibre/maplibre-agent-skills/blob/main/skills/maplibre-cartography/SKILL.md)（MIT）讲标注层次、图标、图层和文字可读性。这些原则也适用于现有的 Leaflet 页面。若单独使用 MapLibre GL JS，底图及费用取决于所选服务。
- [map-init](https://github.com/henriod/geospatial-map-skill/blob/main/skill/map-init/SKILL.md)（MIT）适合从头搭地图，参考其中的坐标系、数据来源和署名处理。默认组合为 MapLibre GL JS 和 OpenFreeMap。

需要单独安装 MapLibre 的制图 Skill 时，可在支持 Skills CLI 的环境中运行以下命令。南京示例使用仓库随附的模板，国内路线查询按[服务说明](dependencies.md)配置密钥。

```sh
npx skills add maplibre/maplibre-agent-skills --skill maplibre-cartography
```
