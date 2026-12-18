# 改动清单（相对上游 Futon `4d801fa`）

> 生成时间：2026-12-18 · 分支 `main` · 基线：`AppFuton/Futon@4d801fa`（v10.0, `devel`）
> GPL-3.0 要求标注修改；本文件逐项记录本次最小改造。

## 1. 构建 / 包信息

| 文件 | 改动 |
|---|---|
| `app/build.gradle` | `applicationId` `io.github.landwarderer.futon` → `com.kuhai.reader`；默认 `versionName` `10.0` → `10.0-kuhai.1`（versionCode 仍 100000）；移除 Sentry Gradle 插件、`SENTRY_DSN` buildConfigField（debug/release/nightly）、`libs.sentry.android` 依赖、`sentry { }` 配置块。**namespace 保留 `io.github.landwarderer.futon`** 以减少跨模块改动面（R/BuildConfig 包名不变，不影响设备包名）。 |
| `gradle/libs.versions.toml` | 移除 `sentry` 版本与 `sentry-android` 依赖声明 |
| `.gitignore` | 追加 `/dist/`、`/keystore/`、`*.keystore` |

## 2. 遥测与相关入口（彻底移除，非关闭）

| 文件 | 改动 |
|---|---|
| `app/src/main/AndroidManifest.xml` | 删除 4 条 `io.sentry.*` meta-data |
| `.../core/BaseApp.kt` | 移除 `BuildConfig` import、`if (settings.isCrashAnalyticsEnabled) initializeSentry()`、`initializeSentry()` 与 `SentryException.isHttpError()` |
| `.../core/prefs/AppSettings.kt` | 移除 `isCrashAnalyticsEnabled` 属性与 `KEY_CRASH_ANALYTICS_ENABLED` 常量 |
| `app/src/main/res/xml/pref_services.xml` | 移除「崩溃报告」SwitchPreference |
| `app/src/main/res/layout/item_onboarding_page.xml` | 移除引导页 Setup 页中的崩溃上报开关布局块 |
| `.../onboarding/ui/OnboardingActivity.kt` | 移除 `onCrashReportingChanged` 回调、`combine` 中的崩溃上报流、`SetupUiState.isCrashReportingEnabled` |
| `.../onboarding/ui/OnboardingViewModel.kt` | 移除 `_isCrashReportingEnabled` 与 `setCrashReportingEnabled()` |
| `.../onboarding/ui/OnboardingAdapter.kt` | 移除构造参数、字段、`updateSetupState` 参数与绑定逻辑 |

> 结果：工程中不再包含 Sentry SDK、DSN 或崩溃上报入口；其余遥测类依赖（若有）保持上游默认，未新增任何统计/上报。

## 3. 品牌化

| 文件 | 改动 |
|---|---|
| `app/src/main/res/values/strings.xml` | `app_name` → `苦海阅读`；品牌词 `Futon` → `苦海阅读`（13 处）；追加免责声明 3 条字符串 |
| `app/src/main/res/values-zh-rCN/strings.xml`、`values-zh-rTW/strings.xml` | 品牌词替换；追加对应免责声明字符串 |
| `app/src/main/res/mipmap-{m,h,xh,xxh,xxxh}dpi/ic_launcher*.webp`（20 个） | 替换为新绘「海浪上的翻开书本」图标：legacy 方形 / 圆形 / 自适应前景 / 单色 |
| `app/src/main/res/values/ic_launcher_background.xml`、`values/colors.xml` | 图标背景 `#222222` → `#0A2E4F`；新增 `kuhai_splash_bg` `#071E3D`；`launcher_background` 同步 |
| `app/src/main/res/drawable/ic_splash_kuhai.xml`（新增） | 启动页矢量图标（书 + 海浪 + 书本文字线） |
| `app/src/main/res/values-v31/themes.xml`、`values-night-v31/themes.xml` | `windowSplashScreenAnimatedIcon` `@drawable/avd_splash` → `@drawable/ic_splash_kuhai`；`windowSplashScreenBackground` 动态色 → `@color/kuhai_splash_bg` |
| `app/src/main/res/values/colors_futon.xml`、`values-night/colors_futon.xml` | 默认 M3 日/夜色板整体改为海洋蓝体系（保留 `futon_*` 键名） |
| `futon.png`、`futonmono.png` | 替换为 500px 新图标源图 |
| `branding/`（新增） | `ic_kuhai_1024.png`、`ic_kuhai_round_512.png`、`ic_kuhai_foreground_432.png` |

> 未改动 `avd_splash.xml` 等上游资源文件本身，仅解除主题引用（保留可回溯）。

## 4. 免责声明（关于页）

| 文件 | 改动 |
|---|---|
| `app/src/main/res/xml/pref_about.xml` | 版本号下方新增「免责声明与使用条款」Preference（key `about_disclaimer`） |
| `.../settings/about/AboutSettingsFragment.kt` | 新增 `MaterialAlertDialogBuilder` 弹窗展示 `disclaimer_body`；新增 companion 常量 `KEY_ABOUT_DISCLAIMER` |
| `values*/strings.xml` | `disclaimer_title` / `disclaimer_summary` / `disclaimer_body` |

## 5. 新增文件（不改上游逻辑）

- `ads.json`、`version.json`、`reader-download/{index.html,icon.png,version.json,ads.json}`
- `preview/{index.html,style.css,app.js,manifest.webmanifest,sw.js,icon-192.png,icon-512.png}`
- `BUILD_APK.md`、`README.md`（重写；上游 README 另存 `README.upstream.md`）、`NOTICE.md`、`docs/{CHANGES.md,DISCLAIMER.md}`
- `scripts/build_apk.sh`

## 6. 明确未改

- 书源解析（`kotatsu-parsers-redo`）、内置轻小说源、扩展仓库机制、书架 / 阅读器 / 下载 / 同步 / 备份等业务代码
- `LICENSE` 全文、上游版权声明、`README.upstream.md`
- 未预置任何盗版/成人源；未接入任何真实广告 SDK 或密钥（`ads.json` 保持 `adEnabled=false` / `provider=none`）

## 7. 构建验证与产物（2026-12-18）

- **编译**：补齐 `platforms;android-36` 与 `build-tools;36.0.0` 后，debug 与 release（含 R8 混淆 / 资源压缩）首次编译即通过，上述 Sentry 移除、引导页、关于页弹窗改动无需源码修复。
- **产物**（`dist/`，已被 `.gitignore` 排除）：
  - `dist/app-debug.apk`：60,728,216 字节，`com.kuhai.reader.debug`，SHA-256 `6ec0ca71ba07b207eb9a45624f76ff2d10b94b7b023c1e3cc251203d84103601`
  - `dist/app-release.apk`：34,439,091 字节，`com.kuhai.reader`，固定 keystore 签名，SHA-256 `7badd7d75063c5f06a5085ed7921ca848ea53834c33f9e9270711ffaf4bc1eef`
  - `versionName=10.0-kuhai.1`、`versionCode=100000`、`minSdk 23`、`targetSdk 36`
- **静态校验**：`apksigner verify` 通过；`aapt2` 确认包名/版本/应用名「苦海阅读」；APK 内 Sentry 条目为 0；字符串含免责声明；ABI 覆盖 arm64-v8a / armeabi-v7a / x86 / x86_64。
- **配置回填**：`version.json` 与 `reader-download/version.json` 已填 `sizeBytes` / `sha256` / `changelog` / `debug` 信息；`apkUrl` 暂为 `dist/app-release.apk`（待上传托管）；`sourceCodeUrl` 留空占位并附 `sourceCodeNote`。
- **未验证**：真机/模拟器运行（首启、书源搜索阅读、TXT/EPUB 导入、翻页/进度/返回键、免责声明弹窗、广告占位等）需人工在真机完成。
- **构建环境问题（不改源码）**：本机 `futimes/futimesat` 返回 EPERM 导致 AGP 资源复制失败 → 构建时 `LD_PRELOAD` 垫片转发到 `utimensat`；默认 8 GB Gradle 堆在 R8 阶段被 OOM Killer 杀掉 → release 用 `-Xmx6g` 通过。详见 `logs/apk-build-errors.md`、`dist/BUILD_INFO.md`。

## 8. 公网分发与下载页（2026-12-18）

- **限制**：Cloudflare Pages 单文件上限 25 MiB（`wrangler pages deploy` 预览探测直接报错 `Pages only supports files up to 25 MiB in size: app-release.apk is 32.8 MiB`），因此 `/download/app-release.apk` 与 `/reader/app-release.apk` 单文件直链均不可行；未伪造直链。
- **落地方式**：把 `dist/app-release.apk` 按 20 MiB 切成 2 个静态分片：
  - `parts/app-release-10.0-kuhai.1.apk.part1`：20,971,520 B，SHA-256 `bc51fd1f71af2dfcb3c0f942e2fec65ec4db5b28e988fbe47d8dec9f31eb3c8c`
  - `parts/app-release-10.0-kuhai.1.apk.part2`：13,467,571 B，SHA-256 `ead6fa7b4c78770a06688a833ba8a9ba90b7d4298b631d74cc70de643dcc7872`
  - 两片按序拼接后与 `dist/app-release.apk` 完全一致（SHA-256 `7badd7d7…1eef`）。
- **站点文件**（`simple_forum_cf/frontend/download/`）：`index.html`（下载页，支持分片拉取 + 本地合并 + WebCrypto SHA-256 校验 + 进度条）、`version.json`、`ads.json`、`icon.png`、`parts/`；`frontend/_headers` 为 version.json 与 parts 增加缓存规则。
- **配置回填**：`version.json`、`reader-download/version.json` 与线上副本一致：`apkUrl=https://kuhai.de5.net/download/`，新增 `apkFileName`、`apkParts[]`（URL/字节数/SHA-256），保留 `sha256/sizeBytes/versionCode/versionName/changelog`；`sourceCodeUrl` 仍为空占位并注明「待公开源码仓库」；`ads.json` 保持 `adEnabled=false` / `provider=none`。
- **验收**：无头 Edge 149 本地验收 19 项全过（页面信息、点击下载 → 得到 34,439,091 字节文件且 SHA-256 与原包一致、按钮/进度状态、手机 390px 单列无溢出、0 console 报错）；线上验收记录见 `logs/final-summary-reader-apk-publish.md`。
- **替代方案（如需单文件直链）**：Cloudflare R2（账号尚未开通 R2，且需绑定自定义域名；`r2.dev` 在国内可达性差）或其它支持 >25 MiB 的静态托管；上传后把 `apkUrl` 改为直链并移除 `apkParts` 即可，页面无需改动。

## 9. 公开源码（2026-12-18）

- 开源仓库：https://github.com/tao537/kuhai_reader_apk（`main` 分支，GPL-3.0，直接基于上游 Futon `4d801fa` 提交历史）。
- `version.json`、`reader-download/version.json` 的 `sourceCodeUrl` 回填为上述仓库地址，`sourceCodeNote` 同步更新；`reader-download/index.html` 的源码链接（含 JS 兜底）同步。
- 文档与脚本中的本机绝对路径改为通用写法；仓库内不含 keystore、签名口令、广告密钥或任何令牌（`keystore/`、`dist/`、`local.properties` 均在 `.gitignore`）。

## 10. 加时赛：预览版竖滚阅读与书签导出/导入（2026-12-18 18:40）

- **漫画竖向滚动（预览 PWA）**：`preview/index.html`、`style.css`、`app.js` 增加第三种漫画排版「竖滚」（`mangaMode: single|double|scroll`，旧 `doublePage` 自动迁移）；竖滚模式全部页纵向堆叠、容器自身滚动，滚动时按 scrollTop 计算页码/百分比并写入进度条与本机进度（`progress`），支持方向键/点击上下翻页；阅读菜单与「我的」页均可切换（单页 / 双页 / 竖滚）。原生端对应能力：漫画 `ReaderMode.WEBTOON/VERTICAL`、小说 `NovelReadingMode.CONTINUOUS_SCROLL`（上游已有，未改动）。
- **书签导出 / 导入（预览 PWA）**：「我的」新增书签卡片，显示本机书签数；导出生成 `kuhai-bookmarks-YYYYMMDD.json`（`{app:'kuhai-reader', kind:'bookmarks', schema:1, exportedAt, count, bookmarks:{'bookId:chapter':{chapter,page,at}}}`，空书签时按钮禁用）；导入支持上述格式或纯书签对象，按 `bookId:chapter` 校验章节/页码为非负数字且书籍存在，合法项合并写入、非法项计入忽略数量并 toast 提示；非法 JSON / 非对象文件拒绝并提示。原生端对应能力：`backups` 模块的创建备份/恢复备份（ZIP 内含 `bookmarks` JSON，`BookmarkBackup`），上游已有，未改动。
- **预览其他同步**：「我的」页构建状态改为已出包（debug/release）并给出下载页与开源仓库地址；`preview/sw.js` 缓存 `kuhai-preview-v2 → v3`，`index.html` 资源加 `?v=20261218b`。
- **验收**：无头 Edge CDP `/tmp/preview_overtime_test.py` 48 项全过（桌面 1280×900 / 手机 390×844）：竖滚布局与滚动进度、方向键/点击、书签添加与滚动位置恢复、重载后排版/进度保持、导出真实下载并校验 JSON、导入 2 有效 + 2 非法（忽略并计数）、非法 JSON 拒绝、单页/双页回归正常、无横向溢出、0 控制台报错。
- **未做（需老周决策/账号）**：应用商店「发布」（需目标商店与开发者账号）；「广告 SDK」（需选 uni-ad / AGD Pro 并提供 AppID、广告位 ID 与隐私披露；当前 `ads.json` 保持 `adEnabled=false` / `provider=none` 占位）。
