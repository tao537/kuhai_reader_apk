# 交接卡 / 状态存根 — kuhai_reader_apk

> 给接手的 AI / 贡献者。最近更新：2026-12-18 18:50（编写时 `main` 代码 HEAD `d1daa81`；当前 HEAD 以 `git log -1` 为准）。
> 先读本卡 → `README.md`（一、当前状态）→ `BUILD_APK.md` → `docs/CHANGES.md`。

## 是什么

- **苦海阅读**：基于 Futon 10.0（`AppFuton/Futon`，Kotatsu 分支，GPL-3.0）品牌化最小改造的 Android 阅读器。
- 包名 `com.kuhai.reader`（debug 为 `com.kuhai.reader.debug`），版本 `10.0-kuhai.1`（versionCode 100000），minSdk 23 / target 36。
- 公开仓库：<https://github.com/tao537/kuhai_reader_apk>（`main` 分支；`upstream` 保留指向上游）。
- 下载页：<https://kuhai.de5.net/download/>（静态分片合并 + SHA-256 校验）。

## 当前状态

| 项 | 状态 |
|---|---|
| 源码公开 | ✅ GPL-3.0，`main`，工作区干净（编写时代码 HEAD `d1daa81`） |
| APK 产物 | ✅ `dist/app-release.apk` 34,439,091 B（sha256 `7badd7d7…1eef`，固定 keystore 签名）；`dist/app-debug.apk` 60,728,216 B（`dist/` 不入库，仅本地产出） |
| 下载页 | ✅ Cloudflare Pages 单文件 25 MiB 上限 → 2 个 20 MiB 静态分片 + 页面合并 + WebCrypto SHA-256 |
| 真机验收 | ✅ 已完成（2026-12-18） |
| Web/PWA 预览 | ✅ `preview/`：书架 / 发现 / 阅读器 / 漫画 / 我的；漫画支持单页 / 双页 / 竖滚；书签支持 JSON 导出 / 导入 |
| 广告 SDK | ⛔ 未接（`ads.json` 仍 `adEnabled=false` / `provider=none`，无真实密钥） |
| 应用商店发布 | ⛔ 未做（等渠道选定：应用商店 / GitHub Releases / 其他） |

## 目录速览

| 路径 | 内容 |
|---|---|
| `app/` | Android 源码（Kotlin；namespace 保留上游 `io.github.landwarderer.futon` 以缩小改动面） |
| `preview/` | 可离线运行的 Web/PWA 原型（原创示例 + 公版名篇），无构建链 |
| `reader-download/` | 下载页模板（与站点 `frontend/download/` 保持同步） |
| `docs/` | `CHANGES.md`（逐项改动）、`DISCLAIMER.md` 等 |
| `dist/`、`keystore/`、`build/` 等 | 本地忽略，不入库（`/dist/`、`/keystore/`、`*.keystore` 在 `.gitignore`） |
| `BUILD_APK.md` | 构建步骤、签名、验收清单 |

## 构建要点（完整见 `BUILD_APK.md`）

- `./gradlew assembleDebug` / `assembleRelease`（JDK 17，Android SDK 36）。
- release 追加 `-Dorg.gradle.jvmargs="-Xmx6g -XX:MaxMetaspaceSize=1g"`，否则 R8 阶段易被 OOM 杀。
- 签名信息只在本地 `keystore/signing-info.local.txt`（不入库）；本机文件时间戳调用被拒时用 futimes 垫片（见 `BUILD_APK.md` 与 `logs/`）。

## 约定（别踩）

- GPL-3.0 衍生作品：分发 APK 必须同时提供对应源码与许可声明；保留上游版权、`LICENSE`、`NOTICE.md`。
- 不预置、不硬编码任何盗版或成人源；不提交 keystore、口令、`local.properties`、任何真实广告密钥。
- `preview/` 是纯前端演示：改完本地起静态服务 + 无头浏览器验证，资源加 `?v=` 并 bump `preview/sw.js` 缓存名。
- 上游同步只走 `git fetch upstream` + 合并，不 `force push`。
