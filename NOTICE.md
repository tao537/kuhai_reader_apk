# NOTICE · 版权与致谢 / Copyright & Acknowledgements

苦海阅读（kuhai_reader_apk）是基于 **Futon** 的衍生作品，整体遵循 **GNU General Public License v3.0**（见 `LICENSE`）。

## 上游项目

| 项目 | 仓库 | 许可证 | 说明 |
|---|---|---|---|
| **Futon** | https://github.com/AppFuton/Futon | GPL-3.0 | 直接上游。本工程基于 `devel` 分支 commit `4d801fa`（v10.0，2026-12-05）二次开发 |
| Kotatsu | https://github.com/KotatsuApp/Kotatsu | GPL-3.0 | Futon 的上游项目 |
| kotatsu-parsers-redo | https://github.com/Kotatsu-Redo/kotatsu-parsers-redo | GPL-3.0 | 漫画解析器（Maven 依赖 `com.github.clquwu:kotatsu-parsers-redo`） |
| Mihon / Tachiyomi 扩展生态 | https://github.com/mihonapp/mihon | Apache-2.0 | 扩展仓库与插件机制兼容参考（不包含其代码） |

> 名称与商标归各自项目所有。本衍生作品与 Futon / Kotatsu / Mihon 官方无隶属或背书关系。

## 主要第三方组件（经 Gradle 依赖引入，未修改其源码）

- AndroidX / Material Components / Jetpack Compose / Room / Hilt / WorkManager / Paging / Lifecycle
- Kotlin / Kotlinx Coroutines / Serialization / OkHttp / Okio / Coil / RxJava / RxAndroid
- Conscrypt、Argon2Kt、Markwon、Konfetti、QuickJS-KT、Zstd-JNI、Mozjpeg / JPEG XL / AVIF 解码器、SSIV
- kotatsu-parsers-redo 及其内置解析器作者（见上游仓库各自版权声明）

各组件的版权与许可随依赖元数据保留；完整清单可通过 `./gradlew :app:dependencies` 导出。

## 本工程的修改（2026-12-17/18）

- 应用名改为「苦海阅读」，`applicationId` 改为 `com.kuhai.reader`，versionName `10.0-kuhai.1`
- 新绘图标、启动页矢量、海洋蓝日/夜主题色板
- 移除 Sentry 崩溃上报依赖、初始化、Manifest 配置、设置项与引导页开关
- 关于页新增《免责声明与使用条款》
- 新增 `ads.json`、`version.json`、`reader-download/`、`preview/`（Web/PWA 预览）、`branding/`、`docs/`、`scripts/`
- 未修改核心阅读、书源解析、下载与同步逻辑；未新增任何书源清单

修改处均在 `docs/CHANGES.md` 逐项标注（GPL-3.0 要求）。

## 免责

本应用仅提供本地文件阅读与通用网络资源解析功能，不存储、制作或分发任何受版权保护的内容。应用内展示的在线内容均来自第三方站点，内容源由第三方提供，版权归原站点及原作者所有。请遵守所在地法律法规，支持正版阅读。
