# 苦海阅读 APK 公网上传与 version.json 回填（2026-12-18 04:30）

## 目标
- 尝试把 `dist/app-release.apk`（34,439,091 B）放到 `simple_forum_cf/frontend/download/app-release.apk`（失败则 `frontend/reader/`），`curl -sI` 验证 200 + Content-Length。
- 把 `reader-download/` 模板（index.html + version.json + ads.json + icon.png）放到站点 `/download`。
- 两处 `version.json` 的 `apkUrl` 改成最终公网 URL，确认 `sizeBytes/sha256/versionCode/versionName/changelog` 与 dist 一致；`sourceCodeUrl` 保留占位并注明「待公开源码仓库」。

## 结果：Pages 单文件 25 MiB 限制，单文件直链改为静态分片
- 预览探测（`wrangler pages deploy` 临时目录，分支 `probe-large-file`，未推 main）直接报错：
  `Pages only supports files up to 25 MiB in size: app-release.apk is 32.8 MiB in size`
  → `/download/app-release.apk` 与 `/reader/app-release.apk` 单文件直链都不可行，未把 34 MB 文件推进 git 破坏 Pages 构建，也未伪造直链。
- 线上实测 `https://kuhai.de5.net/download/app-release.apk` 与 `/reader/` 均为 `404`。
- 账号未开通 R2（`wrangler r2 bucket list` → `Please enable R2 through the Cloudflare Dashboard [code: 10042]`），令牌无 R2/DNS 写权限；未动 R2、DNS、后端 Worker。

### 采用：20 MiB × 2 静态分片 + 下载页本地合并（同域、无后端改动）
| 分片（站点 `frontend/download/parts/`） | 字节数 | SHA-256 |
|---|---|---|
| `app-release-10.0-kuhai.1.apk.part1` | 20,971,520 | `bc51fd1f71af2dfcb3c0f942e2fec65ec4db5b28e988fbe47d8dec9f31eb3c8c` |
| `app-release-10.0-kuhai.1.apk.part2` | 13,467,571 | `ead6fa7b4c78770a06688a833ba8a9ba90b7d4298b631d74cc70de643dcc7872` |
| 拼接 = `dist/app-release.apk` | 34,439,091 | `7badd7d75063c5f06a5085ed7921ca848ea53834c33f9e9270711ffaf4bc1eef` |

## 本仓库改动（源码零改动）
- `version.json`、`reader-download/version.json`：与线上 `frontend/download/version.json` 完全一致：
  - `latest.apkUrl = "https://kuhai.de5.net/download/"`（下载页，唯一真实可用的公网入口）
  - 新增 `latest.apkFileName = "app-release.apk"`、`latest.apkParts[]`（2 个分片公网 URL + 字节数 + 分片 SHA-256）
  - `sizeBytes 34439091`、`sha256 7badd7d7…1eef`、`versionName 10.0-kuhai.1`、`versionCode 100000`、`minAndroid`、`changelog` 与 dist 一致
  - `variants[0].apkUrl = "https://kuhai.de5.net/download/"`；`debug.apkUrl` 仍为本地 `dist/app-debug.apk`，补注「仅本地验收、未上传」
  - `sourceCodeUrl": ""` 保留占位，`sourceCodeNote` 写明「待公开源码仓库」；未伪造已公开
  - `note` 写明 Pages 25 MiB 限制与后续换直链方法
- `reader-download/index.html`：与站点 `frontend/download/index.html` 同步（分片下载 + 进度条 + WebCrypto SHA-256 校验 + 失败重试 + 微信内提示；无 `apkParts` 时自动退回 `apkUrl` 直链）。
- `reader-download/ads.json`：保持 `adEnabled=false` / `provider=none`，无任何真实广告密钥。
- 文档：`README.md`、`BUILD_APK.md`、`docs/CHANGES.md`（新增第 8 节）同步公网分发状态与替代方案。
- 站点侧记录：`simple_forum_cf/logs/final-summary-apk-download.md`（提交 `8f5b0f2`，日志 `b6a624e`）。

## 验收
- 线上 `curl`：`/download` → 308 `/download/`；`/download/` 200 text/html；`version.json` 200 application/json（`max-age=0, must-revalidate`）；`ads.json` 200；`icon.png` 200（26,440 B）；part1 200 `content-length: 20971520`、part2 200 `content-length: 13467571`（`application/octet-stream`，`max-age=31536000, immutable`）。
- 线上拉两片拼接后 SHA-256 = `7badd7d7…1eef`，与 `dist/app-release.apk` 逐字节一致。
- 无头 Edge 149 线上端到端：打开 https://kuhai.de5.net/download/ → 点击下载 → 5.6 秒得到 `app-release.apk` 34,439,091 B，SHA-256 一致，进度 100%、绿字成功、重试按钮恢复、0 console 报错。
- 本地 19 项页面检查全过（桌面/手机 390px 单列无溢出）；`check_newpages.py` 46 页 0 不合格。

## 未完成 / 人工待办
1. 真机安装验收（仍未做，本机无设备/无 KVM）：`adb install -r dist/app-release.apk` 后按 `BUILD_APK.md` 第四节清单走一遍。
2. 若要单文件直链 `https://…/app-release.apk`：需开通 Cloudflare R2（建桶 + 自定义域名 + 上传）或换其它 >25 MiB 托管，然后把三处 `version.json`（本仓库根、`reader-download/`、站点 `frontend/download/`）的 `apkUrl` 改直链并删 `apkParts`，页面无需改动。
3. `sourceCodeUrl` 仍为空占位：GPL-3.0 分发要求提供对应源码，公开仓库或填写获取地址后回填三处 `version.json` 然后同步更新三份 `version.json` 与相关文档即可（页面读取 `sourceCodeUrl` 自动显示，无需改 HTML）。
4. 本仓库改动为本地提交（分支 `kuhai`），远端仅 `upstream`，是否推送到自有远端待定。

## 备份 / 回滚
- 改动前备份：`/home/zhong/Disk_C/ai/backup/kuhai_reader_apk-20261218-041717.tar.gz`、`simple_forum_cf-20261218-041653.tar.gz`。
- 回滚：`git checkout 8f9d292 -- version.json reader-download/ README.md BUILD_APK.md docs/CHANGES.md`（或解压备份）；站点 `git revert 8f5b0f2`。
