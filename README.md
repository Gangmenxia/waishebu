# 外设簿

记录桌搭、装备配置和使用感受，生成一张可分享的玩家名片。

外设簿是适合手机浏览的网页原型。解压后直接打开 [docs/index.html](docs/index.html)，或在浏览器访问已部署的站点。首页可以左右滑动浏览装备，点产品图看详情。创建名片后，可以按品牌、型号或品类找外设，也可以上传自己的照片。海报和装备清单可保存到本机。

## 数据与隐私

- 昵称、头像、桌搭照片、个人装备和使用感受仅保存在当前浏览器。换设备、换网址或清除浏览器数据后不会自动同步。
- 页面内的微信卡片是预览。原型没有接入微信账号、云存储或好友消息。
- [产品资料表](catalog.csv) 列出产品简介、官网和原图链接。图片与品牌标识归各自权利人所有。新闻提供原文入口与日期，报道价格和上市地区可能变化。
- 本站默认内容为示例。不要向公开仓库提交浏览器存档、私人图片、访问令牌或登录信息。

## 发布到 GitHub Pages

项目包含两种部署方式，任选一种。

**通过 GitHub Actions 定时更新**

1. 将完整仓库提交到 `main` 分支，包含 `.github/workflows/pages.yml`。
2. 在仓库的 Settings → Pages → Build and deployment → Source 选择 GitHub Actions。
3. 在 Actions 里选 Publish Waishebu and check peripheral news，点 Run workflow。首次部署完成后，访问 Pages 设置中的站点地址。

工作流在提交到 main、手工运行及每四小时的计划时间触发。计划任务依赖 GitHub Actions 已开启且工作流有效，实际执行时间可能顺延。部署时仅上传 `docs` 文件夹。脚本会读取上次成功发布的数据，合并新记录，按网址去重。所有来源不可用时会停止部署并保留原有站点。

**按分支发布静态版**

如果仓库没有启用工作流，可在 Settings → Pages 选择 Deploy from a branch，然后选 `main` 与 `/docs` 并保存。分支模式只发布已提交的文件。将工作流停用或移出工作流目录，避免重复部署。

参考 [GitHub Pages 发布来源设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) 和 [Pages 自定义工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。

## 资讯维护

- `docs/catalog.js` 保存产品、已核实的图文和原文链接，`docs/media` 保存网页使用的压缩图片。
- `docs/news.json` 保存增量快讯。浏览器还会尝试直接读取雷蛇新闻中心和 Pulsar 日历。无法访问外部来源时，读者仍能看到内置图文和本机缓存。
- `tools/refresh.cjs` 读取 [IT之家外设](https://digi.ithome.com/acc)、[雷蛇新闻中心](https://www.razer.com/newsroom/feed) 和 [Pulsar 发布日历](https://www.pulsar.gg/pages/release)。自动筛选只覆盖这些来源中可识别的记录。新的快讯可以先提供原文链接，正式配图及产品资料经核实后另行收录。
- `tools/coverage.json` 记录图文已覆盖的网址。增加正式图文后，同步维护这里的链接，避免重复展示。
- 在仓库根目录使用 Node.js 22 或更新版本和 curl 执行 `node tools/check.cjs` 校验数据。执行 `node tools/refresh.cjs` 可联网生成增量资讯，无需安装 npm 依赖。

