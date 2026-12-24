![Travel Site Kit](cover.png)

[简体中文](../README.md) · [Screenshot gallery](gallery.md) · [Agent instructions](../SKILL.md)

# A trip plan you can use on the street

Open a day, select the next leg and see when to leave, which entrance to use and how to get there. The mobile itinerary combines route maps, Amap links, timed reservations, weather, sunset and a packing list.

<img src="screenshots/01-首页.png" width="32%" alt="Nanjing itinerary"> <img src="screenshots/02-当天路线.png" width="32%" alt="Route for the day"> <img src="screenshots/03-交通导航.png" width="32%" alt="Travel options">

## Run the Nanjing example

Use Git, Node.js 22.13+ and npm. The example includes the route and weather snapshots. It runs locally without a map API key or a cloud account.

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

Open the printed local URL. Try filtering the route to a single leg. The two-day [sample](../references/full-example.md) has 12 stops and 10 legs. For the final trip back to Xinjiekou, a 32-minute transit estimate plus 15 minutes of buffer requires more than the original 45 minutes. The itinerary allows 50 and shows a 17:15 departure for an 18:05 arrival.

## Plan another trip

The [Skills CLI](https://github.com/vercel-labs/skills) requires Node.js 22.20+.

```sh
npx skills add yewanstar/travel-site-kit -a codex
```

> Use $travel-site-kit to turn my itinerary into a mobile site. Keep my booking times, include entrance and exit gates, add a rain alternative and verify each transfer. Preview locally without publishing.

The sample UI and detailed guides are in Chinese. Recheck conditions and reservations before traveling. Live tiles require a network connection. Amap links open from a phone. For automatic routing, see [service requirements](../references/dependencies.md). For a shared packing list across devices, see [deployment](../references/deployment.md).

[MIT license for code](../LICENSE) · [Photo credits](../assets/examples/nanjing/IMAGES.md) · [Sources and licenses](参考来源与补充说明.txt)

---

**Yewanstar**　**Travel** · [Presentations](https://github.com/yewanstar/client-ppt-workflow) · [Slide reconstruction](https://github.com/yewanstar/ppt-image-hybrid-rebuild) · [Bids](https://github.com/yewanstar/bid-writing) · [Document search](https://github.com/yewanstar/read-local-documents) · [Reading journal](https://github.com/yewanstar/reading-journal-workflow)
