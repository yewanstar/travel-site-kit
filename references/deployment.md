# 发布和共享数据库

多人同步默认使用 Cloudflare Workers 和 D1。由账号持有人操作，或委托已获授权的助手创建资源和发布。先检查已有服务和迁移记录，复用数据库并保留原来的清单。

## 本地运行和静态分享

`npm run build` 将网页写到 `dist/client`。`npm run dev` 在 `127.0.0.1` 启动本机预览，清单保存在 `.local/packing.sqlite`。线上使用独立的 D1 数据库，按下面的步骤创建并核对。

想把路书发给同伴，各自在浏览器里勾行李，就把 `trip.json` 的 `packingMode` 改为 `local`，重新构建，把整个 `dist/client` 上传到 GitHub Pages、Cloudflare Pages 等静态托管服务。需要大家一起勾同一份清单时，用下方的 Worker 和 D1。

## Cloudflare多人同步

1. 使用自己的Cloudflare账号：https://dash.cloudflare.com/ 。安装可选工具：`npm ci --prefix tools`。
2. 登录：`node scripts/cli.mjs login`。登录通常需要用户在浏览器完成；遵守当前环境的静默/焦点要求，需要交互时由账号持有人完成授权。已有登录状态用`node scripts/cli.mjs whoami`检查。无浏览器环境按官方API Token方式配置环境变量`CLOUDFLARE_API_TOKEN`和`CLOUDFLARE_ACCOUNT_ID`，不让AI把密钥写进模板。
3. 在获准创建资源后运行：`node scripts/cli.mjs d1 create <自己的数据库名>`。把输出的真实database_id填进项目`wrangler.json`；同步填database_name和唯一Worker name。命令中的尖括号需替换。不要使用示例字符串，不复制别人的ID，也不把凭证提交仓库。
4. 确保`packingMode:shared`，运行`npm run build`，再运行：
   ```text
   node scripts/cli.mjs d1 migrations apply DB --remote
   node scripts/cli.mjs deploy
   ```
   部署会改变公网网站；仅在该站发布已获授权时执行。迁移只建结构，初始清单由第一位打开页面的访客初始化。每份独立发布的项目应绑定自己的D1；同项目不同trip.id也会隔离记录，但不要指向作者的数据库。
5. 保存部署返回的真实网址，访问`<网址>/api/packing/<trip.id>`确认JSON和数据库可用。再用两台设备/两个无痕或独立浏览器验证：A加物品→B看到；B勾选→A看到；A删除→B刷新仍无；可撤销、提示1秒消失。后台页通常暂停轮询，返回后重新读取；在线可见页约3秒更新。不要默认用自动测试脚本修改已有生产数据。

D1表`packing_lists`保存是否初始化，`packing_items`按list_id+id存储每个物品和删除标记。客户端按单项写入，不发整份快照覆盖；最后一次同条目操作生效，不同条目操作互不覆盖。初始化后改默认数组不会重置大家的清单。暂不提供登录、成员权限或离线写入队列；能打开这个公开网址的人可编辑该份清单。私密协作请先配置访问控制，再分享网址。

若已有远程表，先核对迁移记录；迁移失败先读错误，不反复建库。当前只提供初始结构，后续变更追加SQL迁移，不改已应用的文件。网络中断时显示重新连接，恢复后重新提交失败的操作。

官方文档：https://developers.cloudflare.com/d1/get-started/ 、https://developers.cloudflare.com/d1/reference/migrations/ 、https://developers.cloudflare.com/workers/static-assets/binding/ 。

## 有Sites插件的环境

可以让AI使用该环境当前的Sites技能完成发布，但这是可选路线：按实际插件生成新的Site身份、适配其迁移格式和构建清单，保留目标站自己的权限。此包不携带`.openai/hosting.json`、作者Site ID或Sites源仓库令牌。未经适配不要把原站的部署配置塞进通用包。独立复现默认沿用上面的Wrangler路线，不要求安装Sites。
