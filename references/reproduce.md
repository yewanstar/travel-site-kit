# 从空目录打开路书

下载并解压完整仓库，保留模板、脚本和两份锁文件。Codex 可以按[首页](../README.md#换一座城市)安装 Skill，其他编程助手可直接读取文件夹中的 [SKILL.md](../SKILL.md) 和相关文档。

## 选一个起点

准备 [Node.js 22.13+ 和 npm](dependencies.md)。在仓库根目录执行以下两条命令中的一条。每条命令都会在相邻位置创建一份独立项目，请给新项目留一个空目录。

**带路线和照片的南京两日示例**

```sh
node scripts/init.mjs ../my-trip --example nanjing
```

**填写自己行程的模板**（以西安占位数据演示结构）

```sh
node scripts/init.mjs ../my-trip
```

想把清单保存在当前浏览器里，可以在初始化命令末尾加 `--local`。默认模式在本地用 Node.js 内置的 SQLite 存放共享清单。

## 启动预览

```sh
cd ../my-trip
npm ci
npm run doctor
npm run build
npm test
npm run dev
```

在浏览器打开终端给出的网址。预览使用 `127.0.0.1:8771`。助手做自动验收时使用无窗口浏览器。要停止预览，在启动服务的终端按 Ctrl+C。

南京案例可在构建前加跑 `npm run audit:content`。它会检查来源、天气和各段时间预留。[试着改掉最后一段的出发时间](full-example.md#把出发时间推迟五分钟)，看看提示如何变化。

## 检查路线和清单

保持预览运行，在另一个终端进入 `my-trip`。浏览器工具是可选依赖。

```sh
npm ci --prefix tools
node tools/node_modules/playwright/cli.js install chromium
npm run test:browser
```

南京完整示例还可以执行 `npm run test:full-case`。本地数据库和测试截图放在 `.local`，保留这个目录就可以继续使用原来的清单。想从初始数据重新体验，另选一个空目录初始化。

## 分享给同伴

- **路书链接**　静态模式使用 `dist/client`，清单存在当前浏览器。想一起勾清单，按[发布指南](deployment.md)用自己的账号配置 D1 和 Worker，再把 HTTPS 网址发给同伴。
- **Skill 文件夹**　分享仓库 ZIP，保留模板和锁文件。自己打包时排除 `node_modules`、`dist`、`.local`、`.wrangler`、账号和密钥。
- **验收记录**　写明实际使用的系统、浏览器和设备。高德路线查询、手机唤起和线上同步各有独立的验证步骤，分别记录结果和仍需补齐的环境。
