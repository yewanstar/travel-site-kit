# 地图方案

已读候选的实际SKILL.md，并核对本机同类能力。未安装新Skill。

| 候选 | 适配情况 | 依赖和费用 |
| --- | --- | --- |
| [MapLibre官方 maplibre-cartography](https://github.com/maplibre/maplibre-agent-skills/blob/main/skills/maplibre-cartography/SKILL.md) | 首选参考：处理标注层次、图标、文字可读性及地图图层。可指导景区导览的表达，但不提供景区真实道路数据。 | MIT；实现需要MapLibre GL JS和可用底图，库本身开源。底图费用取决于所选服务。当前Leaflet站点无需为参考原则换库。 |
| [map-init](https://github.com/henriod/geospatial-map-skill/blob/main/skill/map-init/SKILL.md) | 适合从零搭交互地图，强调真实来源、坐标系和署名；对现有网站维护帮助有限。 | MIT；默认MapLibre GL JS + OpenFreeMap，默认方案无需API key；具体服务政策按提供方当前条款。 |

本机已有travel-site-kit负责行程和导航，drawio/Excalidraw负责绘图，但它们不能补足真实地理数据。没有找到可直接提供这些中国景区全部园内道路、且已核实准确的现成Skill。

## 采用方法

景区小地图优先用官方导览图，或真实底图叠加已核验步行路径；先核对门位、道路、水系、桥和游览顺序，再加编号与箭头。地标拥挤时可用SVG做标注，不能用生图创造地形。无法从公开道路取得的园内通道以原始导览为依据，不用路线服务成功响应替代核查。

每日大地图必须用真实道路／轨道几何。已修正苏州10段人为弧线；南京用OSM轨道替代站点直连，并补上公共交通的进出站步行。站内未知通道用点线区别，不称实际通道轨迹。南京支持只看单段，往返不必叠在一起。

苏州优先展示已有的真实导览原图，保留旧图在次级入口。南京已有编号SVG是坐标派生的简图，保留真实地图对照。

## 如需安装官方地图设计Skill

让使用者的AI读取上方官方仓库，并按其环境的Skill安装方式安装maplibre-cartography。支持skills CLI的环境可运行：

```sh
npx skills add maplibre/maplibre-agent-skills --skill maplibre-cartography
```

本次只查找和阅读，没有自动安装。地图Skill本身不附国内地图服务密钥，也不能承诺景区现场通路始终开放。
