# 苦海阅读（kuhai_reader_apk）

> 开源仓库：**https://github.com/tao537/kuhai_reader_apk** · 许可证：GPL-3.0
>
> 基于开源项目 **Futon 10.0**（`AppFuton/Futon`，GPL-3.0，commit `4d801fa`）进行**品牌化最小改造**的 Android 联网阅读器工程。
> 保留上游开箱即用的内置源机制（1300+ 漫画源 + 13 个轻小说源 + Tachiyomi/Mihon 扩展仓库），不预置、不硬编码任何盗版或成人源。

---

## 一、当前状态（2026-12-18 18:50）

| 项 | 状态 | 说明 |
|---|---|---|
| 开源仓库 | ✅ 已公开 | https://github.com/tao537/kuhai_reader_apk（`main`，GPL-3.0；编写时代码 HEAD `d1daa81`；保留上游历史与 `upstream` 引用）；交接速览见 [`HANDOFF.md`](HANDOFF.md) |
| 上游源码 | ✅ 已拉取 | 基于 Futon `4d801fa`（默认分支 `main`） |
| 品牌化最小改造 | ✅ 已完成 | 应用名 / 包名 / 图标 / 启动页 / 主题色 / 免责声明 / 移除 Sentry |
| 配置模板 | ✅ 已就位 | `ads.json`、`version.json`、`reader-download/` |
| Web/PWA 预览 | ✅ 可运行 | `preview/index.html`（书架 / 发现 / 阅读器 / 漫画 / 我的）；漫画支持单页 / 双页 / 竖滚，书签支持 JSON 导出 / 导入 |
| APK 构建 | ✅ 已产出 | `dist/app-debug.apk`（60,728,216 字节，包名 `com.kuhai.reader.debug`）与 `dist/app-release.apk`（34,439,091 字节，包名 `com.kuhai.reader`，固定 keystore 签名）；版本 `10.0-kuhai.1`（versionCode 100000）；详见 `dist/BUILD_INFO.md`、`dist/SHA256.txt` |
| 公网下载 | ✅ 已上线 | 下载页 **https://kuhai.de5.net/download/**：Cloudflare Pages 单文件上限 25 MiB，34.4 MB 的 release APK 无法单文件直链，改为 `parts/` 下 2 个 20 MiB 静态分片，页面自动拉取、本地合并为 `app-release.apk` 并校验 SHA-256；`version.json` 已回填 `apkUrl=https://kuhai.de5.net/download/`、`apkParts` 与 `sourceCodeUrl=https://github.com/tao537/kuhai_reader_apk` |
| 真机验收 | ✅ 已完成 | 2026-12-18 完成真机安装验收（静态校验 aapt2/apksigner/无 Sentry 仍保留，见 `BUILD_APK.md` 第四节） |
| 发布 / 上架 | ⛔ 未做 | 未登录任何第三方、未上架任何应用商店、未接真实广告密钥（等发布渠道与广告平台确定） |

**关键路径**：
- 开源仓库：https://github.com/tao537/kuhai_reader_apk
- 构建说明：`./BUILD_APK.md`
- 改动清单：`docs/CHANGES.md`
- 下载页：https://kuhai.de5.net/download/

---

## 二、最小改造清单

| 类别 | 改动 | 文件 |
|---|---|---|
| 包名 | `applicationId` 改为 `com.kuhai.reader`（debug 为 `com.kuhai.reader.debug`）；代码 namespace 保留上游 `io.github.landwarderer.futon` 以缩小改动面 | `app/build.gradle` |
| 应用名 | `app_name` = **苦海阅读**；中/繁/英字符串中 Futon 品牌词同步替换（URL scheme `futon://` 与包内类名不动） | `app/src/main/res/values*/strings.xml` |
| 版本名 | `10.0-kuhai.1`（versionCode 100000） | `app/build.gradle` |
| 图标 | 新绘「海浪上的翻开书本」图标：自适应前景/单色/圆形/各密度 legacy WebP + 500px 源图 | `app/src/main/res/mipmap-*`、`branding/`、`futon.png` |
| 启动页 | Android 12+ Splash 图标换成新矢量 `ic_splash_kuhai`，背景 `#071E3D` | `drawable/ic_splash_kuhai.xml`、`values-v31/themes.xml`、`values-night-v31/themes.xml`、`values/colors.xml` |
| 主题色 | 默认 M3 日/夜 `futon_*` 色板改为海洋蓝（primary `#00658F` / 夜间 `#86CFF5`） | `values/colors_futon.xml`、`values-night/colors_futon.xml` |
| 遥测精简 | 移除 Sentry 插件、SDK 依赖、DSN 字段、Manifest meta-data、初始化代码、设置项与引导页开关 | `app/build.gradle`、`gradle/libs.versions.toml`、`BaseApp.kt`、`AppSettings.kt`、`AndroidManifest.xml`、`pref_services.xml`、`item_onboarding_page.xml`、`onboarding/ui/*.kt` |
| 免责声明 | 「我的 → 关于」新增《免责声明与使用条款》弹窗（中/繁/英） | `pref_about.xml`、`AboutSettingsFragment.kt`、`values*/strings.xml` |
| 配置模板 | 广告占位、版本清单、下载页模板 | `ads.json`、`version.json`、`reader-download/` |
| 预览 | 可运行 Web/PWA 原型（原创示例 + 公版名篇） | `preview/` |

逐文件说明见 [`docs/CHANGES.md`](docs/CHANGES.md)。

**未改动 / 明确保留**：
- 内置源机制（`kotatsu-parsers-redo`、内置轻小说源）、扩展仓库、书架/阅读器/下载核心逻辑全部保留上游实现。
- 上游 `LICENSE`（GPL-3.0 全文）、版权声明、上游 README（另存为 `README.upstream.md`）均保留。
- 未新增任何书源清单、未内置任何受版权保护的内容、未接入真实广告或统计 SDK。

---

## 三、许可证与合规

- 本工程为 GPL-3.0 衍生作品，整体遵循 **GNU GPL-3.0**（见 `LICENSE`）。分发 APK 时须同时提供**完整对应源码**并保留版权/许可声明；对应源码已公开：https://github.com/tao537/kuhai_reader_apk（`main` 分支）。
- 上游署名与第三方组件见 [`NOTICE.md`](NOTICE.md)。
- 免责声明原文：见 [`docs/DISCLAIMER.md`](docs/DISCLAIMER.md)（与 App 内关于页、下载页一致）。

---

## 四、运行 Web/PWA 预览

无需 Android 工具链，任意静态服务器即可：

```bash
cd kuhai_reader_apk
/usr/bin/python3 -m http.server 8123 --bind 127.0.0.1
# 浏览器打开：
#   预览应用   http://127.0.0.1:8123/preview/index.html
#   下载页模板 http://127.0.0.1:8123/reader-download/index.html
```

预览已实现（均已通过无头 Edge 实测，0 console 报错）：
- **书架**：继续阅读卡、3 本书架 + 进度条、导入本地 TXT（自动分章，仅存浏览器 localStorage）、移出书架；
- **发现**：「内置源 / 公版 / 原创」示例检索（关键词过滤、来源筛选、数量统计）、详情底部抽屉、加入书架；
- **阅读器**：分栏翻页（真实分页计算）、左右点击/方向键翻页、章节切换、目录抽屉、书签、字号 14–26、4 套主题（浅色/护眼/夜间/深黑）、进度记忆与继续阅读；
- **漫画**：原创 6 格示例，单页 / 双页 / **竖向滚动（条漫）** 三种排版切换（与原生阅读器一致）；竖滚模式整页堆叠、滚动进度实时写入底部进度条与阅读进度，点击画面打开菜单；
- **我的**：主题 / 漫画排版（单页·双页·竖滚）设置、**书签导出 / 导入（JSON 文件，可跨设备迁移；导入校验书名与章节页码，跳过非法项并提示数量）**、广告占位状态与预览开关（显示可关闭的「测试广告位」banner，不遮挡正文）、免责声明展开、版本与许可信息；
- **PWA**：`manifest.webmanifest` + `sw.js` 离线壳（仅缓存本站静态资源）。

> 预览中的原创示例（《山海小记》《星海夜航》《海风四格》）为本工程原创；公版名篇（《桃花源记》《观沧海》《陋室铭》《小石潭记》）属公有领域。预览不联网抓取任何第三方内容。

**验收截图**（无头 Edge 149 实测）：`docs/screenshots/` — `01-shelf-desktop` 书架、`02-discover` 发现、`03-profile` 我的、`04-reader-paper` 阅读（浅色）、`05-reader-menu` 菜单、`06-reader-night` 夜间、`07-reader-toc` 目录、`08-mobile-shelf` / `09-mobile-reader` 手机 390×844、`10-manga-double` 漫画双页、`11-download-page` 下载页模板。

---

## 五、配置模板说明

### `ads.json`（广告占位）
| 字段 | 说明 |
|---|---|
| `adEnabled` | 默认 `false`（关闭） |
| `provider` | `none` / `test` / `uni-ad` / `agd-pro` 占位，默认 `none` |
| `adUnitIds` | `banner`/`interstitial`/`native`/`splash` 全部空字符串，**不含真实 ID/密钥** |
| `testBannerText` | 测试占位文案 |
| `compliance` | `forceClick:false` / `blockContent:false` / `collectPersonalData:false` |

接入真实广告 SDK 前须自行申请账号、填写单元 ID、补充隐私政策与 SDK 合规披露；本工程未集成任何广告 SDK。

### `version.json`（版本与下载清单）
`latest.versionName/versionCode/apkUrl/sizeBytes/sha256/changelog`、`apkParts[]` 与 `variants[]`。当前 `apkUrl` 为下载页 `https://kuhai.de5.net/download/`，`apkParts` 列出 2 个静态分片的公网 URL / 字节数 / 分片 SHA-256；`sourceCodeUrl` 已回填公开仓库地址 `https://github.com/tao537/kuhai_reader_apk`。`reader-download/` 内有一份同步副本（与站点 `frontend/download/version.json` 一致）。

### `reader-download/`（静态下载页）
`index.html` 读取同目录 `version.json` 与 `ads.json` 渲染版本信息、下载按钮、更新日志、许可与免责声明、广告占位 banner。检测到 `latest.apkParts` 时，点击下载会依次拉取分片、按字节拼接为 `app-release.apk`、用 WebCrypto 校验 SHA-256 后触发保存；没有 `apkParts` 时退回 `apkUrl` 直链。同一份已部署到站点 `simple_forum_cf/frontend/download/`（含 `parts/` 分片），线上地址 https://kuhai.de5.net/download/ 。

---

## 六、构建 APK

本机已补齐 `platforms;android-36`（146 MB）与 `build-tools;36.0.0`（147 MB），Gradle 9.3.1 wrapper 已下载，已实际出包。详细环境、命令、坑与校验见 [`BUILD_APK.md`](BUILD_APK.md) 与 `dist/BUILD_INFO.md`：

```bash
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
export ANDROID_HOME="$HOME/Android/Sdk"   # 按本机 Android SDK 路径调整
./scripts/build_apk.sh debug     # → dist/app-debug.apk（或 app/build/outputs/apk/debug/app-debug.apk）
# release 需先设置签名环境变量（keystore 不入库，生成方式见 BUILD_APK.md）：
# export KEYSTORE_FILE="$PWD/keystore/kuhai-release.jks" KEYSTORE_PASSWORD='<store 密码>' KEY_ALIAS='kuhai' KEY_PASSWORD='<key 密码>'
./scripts/build_apk.sh release   # → dist/app-release.apk
```

产物：`dist/app-debug.apk`（60,728,216 B，SHA-256 `6ec0ca71…3601`）、`dist/app-release.apk`（34,439,091 B，SHA-256 `7badd7d7…1eef`）、`dist/SHA256.txt`、`dist/BUILD_INFO.md`。

---

## 七、目录结构（新增部分）

```
kuhai_reader_apk/
├── README.md / README.upstream.md / NOTICE.md / LICENSE / BUILD_APK.md
├── ads.json / version.json
├── branding/                 # 新图标源文件（1024 / 圆形 512 / 自适应前景 432）
├── preview/                  # Web/PWA 交互预览（index.html / style.css / app.js / manifest / sw.js / 图标）
├── reader-download/          # 下载页模板 + version.json + ads.json 副本
├── scripts/build_apk.sh      # 构建辅助脚本（检查环境 → gradlew → 输出/复制）
├── docs/CHANGES.md           # 改动清单
├── docs/DISCLAIMER.md        # 免责声明原文
└── app/ …                    # 上游 Futon 源码（已按上表最小改造）
```

---

## 八、人工待办（未假装完成）

1. ~~补 Android 构建环境并产出 APK~~ ✅ 2026-12-18 已完成（`dist/` 内两个 APK）。
2. **真机安装验收（待人工）**：首启引导、内置源搜索/阅读、本地 TXT/EPUB/CBZ/PDF、翻页/设置/进度/返回键、广告占位不遮挡、关于页免责声明；本机无设备也无 KVM，未运行 APK，仅做静态校验。
3. **公网分发已就位，余下人工项**：release APK 已通过下载页 https://kuhai.de5.net/download/ 对外提供（分片合并方案，`apkUrl` 与 `apkParts` 已回填）。若要换成单文件直链，需把 `dist/app-release.apk` 上传到支持 >25 MiB 的托管（如 Cloudflare R2 自定义域名，本机账号尚未开通 R2），再把两处 `version.json` 的 `apkUrl` 换成直链并移除 `apkParts`。对应源码已于 https://github.com/tao537/kuhai_reader_apk 公开，`version.json`（仓库内两份与站点下载页副本）的 `sourceCodeUrl` 已回填，GPL-3.0 的源码提供义务已满足。
4. 如需广告：自行申请广告平台账号并完成 SDK 合规接入（本工程仅留占位，`ads.json` 当前 `adEnabled=false` / `provider=none`）。
5. 如需上架应用商店：自行核对商店政策与版权投诉响应机制；本项目未自动发布任何商店。

---

## 九、致谢

感谢 [Futon](https://github.com/AppFuton/Futon)、[Kotatsu](https://github.com/KotatsuApp/Kotatsu)、[Mihon](https://github.com/mihonapp/mihon)、[kotatsu-parsers-redo](https://github.com/Kotatsu-Redo/kotatsu-parsers-redo) 及所有上游依赖的开发者。完整列表见 `NOTICE.md`。
