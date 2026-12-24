![Travel Site Kit](cover.png)

[简体中文](../README.md) · [Screenshot gallery](gallery.md) · [Agent instructions (ZH)](../SKILL.md)

# A travel itinerary you can use on the go

Travel Site Kit is an Agent Skill that turns trip notes and booking times into a mobile website for short trips in China. Open the next stop to see which gate to use, when to leave and how to get there. Each leg includes a link to Amap for directions.

<a href="screenshots/01-首页.png"><img src="screenshots/01-首页.png" width="32%" alt="Nanjing itinerary"></a> <a href="screenshots/02-当天路线.png"><img src="screenshots/02-当天路线.png" width="32%" alt="Route for the day"></a> <a href="screenshots/03-交通导航.png"><img src="screenshots/03-交通导航.png" width="32%" alt="Travel options"></a>

Tap a screenshot to zoom in, or [view the full itinerary](nanjing-full-page.png).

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

For Codex, run this in your project with [Skills CLI](https://github.com/vercel-labs/skills) (Node.js 22.20+). Other agents can read [SKILL.md](../SKILL.md) from a full checkout.

```sh
npx skills add yewanstar/travel-site-kit -a codex
```

> Use $travel-site-kit to turn my itinerary into a mobile site. Keep my booking times, include entrance and exit gates, add a rain alternative and verify each transfer. Preview locally without publishing.

The sample UI and detailed guides are in Chinese. Recheck conditions and reservations before traveling. Live tiles require a network connection. Open navigation links in a mobile browser. Launching Amap depends on the installed app and device permissions. For automatic routing, see [service requirements](../references/dependencies.md). For a shared packing list across devices, see [deployment](../references/deployment.md).

[MIT license for code](../LICENSE) · [Photo credits](../assets/examples/nanjing/IMAGES.md) · [Sources and licenses](参考来源与补充说明.txt)

---

**Yewanstar**　**Travel** · [Presentations](https://github.com/yewanstar/client-ppt-workflow) · [Slide reconstruction](https://github.com/yewanstar/ppt-image-hybrid-rebuild) · [Bids](https://github.com/yewanstar/bid-writing) · [Document search](https://github.com/yewanstar/read-local-documents) · [Reading journal](https://github.com/yewanstar/reading-journal-workflow)
