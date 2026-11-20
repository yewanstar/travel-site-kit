# 安装、使用和复现

将ZIP解压为一个完整的`travel-site-kit`文件夹。Codex通常放在用户的`~/.codex/skills/`，有自定义技能目录则用实际配置；其他AI按其技能安装说明放置。不识别Skill格式的AI也能显式读取`SKILL.md`及被引用文档，然后执行相同脚本，无需伪造某个专有工具调用。

可以直接交给AI这段话：

> 读取这个文件夹内的SKILL.md，先检查并安装必要依赖。在新目录生成一个国内短途旅行网站。我的目的地是【城市】，日期是【日期】，已预约【景点和入园时段】，主要【打车/地铁/步行】，需要【本机/多人共享】行李清单。保留圆圈编号、路线方向、DDL、天气日落和折叠历史背景。使用我自己的发布资源，缺少账号或密钥时明确告诉我该操作什么。先本地验证，不动其他网站。

## 最小复现

所有系统先安装依赖文档指定的Node/npm。下面的目录是占位符，AI要替换成当前实际路径，不是作者机器路径。

```text
node "<SKILL_DIR>/scripts/init.mjs" "<新空目录>"
```

切换到新目录后：

```text
npm ci
npm run doctor
npm run build
npm test
npm run dev
```

这只会运行显式标注的西安空模板示例，不需要密钥、数据库账号或作者本机文件；本地共享由Node内置SQLite提供。打开输出的本地地址检查页面；自动浏览器应无窗口，不抢占使用者前台。

可选安装和检查：

```text
npm ci --prefix tools
node tools/node_modules/playwright/cli.js install chromium
npm run test:browser
```

本地测试会产生SQLite数据库和截图，保存在`.local`。复现初始默认数据必须用新空项目目录；在现有项目再次运行不应重置清单。不要为重复测试删除使用者已有数据库。

## 分享成品

- 分享Skill：整个`travel-site-kit`文件夹压缩成ZIP，带两份锁文件；排除node_modules、dist、.local、.wrangler、账号和密钥。模板内容是通用示例，不附个人出发点、预约或原站数据库。
- 分享静态网站：`packingMode:local`构建后分享`dist/client`。可以看行程，但不支持跨设备清单同步。
- 分享多人网站：完成deployment.md中的本人账号、D1和Worker部署，分享返回的HTTPS网址。其他人不需要安装Skill才能看或使用该网站。

## 已知验证边界

交付附的复现结果说明只报告实际测试：空目录安装、构建、本地双浏览器、API并发/删除、移动布局等。Windows/Linux未在真实系统上执行就不能写已通过。没有实际高德Key时，自动路线查询记为未验证；没有手机实测时不写App唤起成功。没有用户Cloudflare账号时，不创建远程资源来伪装云端复现，线上部署需使用者完成自己的账号步骤。


## 查看完整复现案例

要检验真实内容而非空模板，把初始化命令改为：

```text
node "<SKILL_DIR>/scripts/init.mjs" "<新目录>" --example nanjing
```

再按上面的安装步骤执行，并在构建前运行`npm run audit:content`。完整的日期、预约规则、交通快照、天气、背景、照片和游线数据随案例提供。它是2026-11-20查证的拟行程，预约仍待完成；换成自己的出行日期需要更新资料，不能直接把历史天气当预报。更多说明见full-example.md。
