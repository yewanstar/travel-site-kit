[![Two days in Nanjing](plates/live.jpg)](https://yewanstar.github.io/travel-site-kit/)

[简体中文](../README.md) · [Full itinerary](nanjing-full-page.png) · [Screen gallery](gallery.md) · [SKILL.md](../SKILL.md)

# A pocket guide for two days in Nanjing

You enter the Ming Xiaoling Mausoleum through Gate 3 and leave through Gate 7. Where should the route to lunch begin?

I built **Travel Site Kit** around details like this. Give a coding agent your dates, bookings and travel plans. It builds a mobile site you can share with your group, with separate arrival and departure points for each stop.

[Open the guide](https://yewanstar.github.io/travel-site-kit/) · [Try a 17:20 departure](https://yewanstar.github.io/travel-site-kit/?day=2&segment=5&leave=17:20#decision)

We are due at Xinjiekou Station at **18:05**. Can we stay by the lake five minutes longer? Leaving at **17:20** gets us there at **17:52** by transit, two minutes short of our 15-minute buffer. A taxi gets us there at **17:35**. Choose 打车, expand 发给同行的人 to copy a link with the new plan, or select 更新并查看地图 to see the route on the map.

[![Compare transit and taxi times and copy the meeting details](plates/route-change.jpg)](https://yewanstar.github.io/travel-site-kit/?day=2&segment=5&leave=17:20#decision)

## Day one · Find the right exit

![From Xinjiekou to Nanjing Museum via Minggugong](plates/transfer.jpg)

Meet outside Exit 20 of Xinjiekou Station before the 08:10 departure. Tap **1 → 2** on the day map. Take Line 2 toward Jingtianlu for three stops. At Minggugong, leave through Exit 1. Open the walking link in the transit details to pick up the route from that exit to the south gate of Nanjing Museum.

![Two walking links, one from Minggugong Station to the museum and one from Jiefang Gate to Jimingsi Station](plates/details.jpg)

Each walking step gets its own link. On the way back the next day, a tap starts the walk at Jiefang Gate and takes you to Jimingsi Station.

## At the museum, follow a fold in a robe

![Detail of the Seven Sages of the Bamboo Grove and Rong Qiqi brick relief](plates/museum.jpg)

How many bricks does one fold cross? Look closely for the joints, then step back to see the figure. I tucked observations like this under 景点背景 (background) so the map stays easy to find on the way there.

## Day two · Keep walking after the seventh stop

![Walk from Gate 3 past the stone elephants and Ming Tower to Gate 7](plates/gates.jpg)

The circled numbers mark stops along the walk. Stop 7 is Ming Tower. Stop 8 is Gate 7, where the next leg begins. Tap **2 → 3** to see the route to Muxuyuan Station. In [trip.json](../assets/examples/nanjing/trip.json), the stop named `xiaoling` carries a separate `exit` for the walk to lunch.

## How long can we stay by the lake?

![A lakeside view and the second day's departures](plates/lakeside.jpg)

The 1.3 km walk ends at Jiefang Gate at 16:50. The group plans to be back at Xinjiekou by 18:05. That gives us 75 minutes.

![The 50-minute return window covers a 32-minute journey, a 15-minute buffer and 3 minutes to spare](plates/timing.jpg)

Leave by **17:15** and you have about 25 minutes to sit by the water. The trip takes an estimated 32 minutes including walking and transfers. Add a 15-minute buffer, then round the 47 minutes up to 50. Try [moving the departure back five minutes](../references/full-example.md#把出发时间推迟五分钟) to see how the itinerary check catches the two-minute shortfall.

## Run the example

Use Git, Node.js 22.13+ and npm. The sample includes route and weather data collected on 20 November 2026. Map tiles load online.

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

Open the local URL printed in your terminal. Choose 第二天 (day two), select **5 → 6** in the list below the map and open 交通详情 (transit details). Follow the steps to Jimingsi Station, then change lines at Gulou.

## Plan a different trip

Install with [Skills CLI](https://github.com/vercel-labs/skills) in a Codex project (Node.js 22.20+), or point a coding agent at [SKILL.md](../SKILL.md) in a local checkout.

```sh
npx skills add yewanstar/travel-site-kit -a codex
```

> Use $travel-site-kit to turn my two-day Hangzhou itinerary into a mobile guide. We have a museum booking at 10 on day one. Show when to leave, which subway exits to take and where to walk from there. Include an option for rain and a shared packing list. Preview it locally.

The sample and technical guides are in Chinese. [Refresh bookings and weather](../references/content.md) for your travel dates. Navigation links use Amap on phones with the app installed and permission to open it. [Automatic routing](../references/dependencies.md) uses your Amap Web Service key. [Sharing a packing list](../references/deployment.md) across devices uses your own backend.

[Rebuild the return trip slide](https://github.com/yewanstar/ppt-image-hybrid-rebuild/blob/main/docs/english.md) · [MIT license for code](../LICENSE) · [Image credits](../assets/examples/nanjing/IMAGES.md) · [Sources](参考来源与补充说明.txt)

---

**Yewanstar**　**Travel** · [Presentations](https://github.com/yewanstar/client-ppt-workflow) · [Slide reconstruction](https://github.com/yewanstar/ppt-image-hybrid-rebuild) · [Bids](https://github.com/yewanstar/bid-writing) · [Document search](https://github.com/yewanstar/read-local-documents) · [Reading journal](https://github.com/yewanstar/reading-journal-workflow)
