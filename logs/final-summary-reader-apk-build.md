# 总结：苦海阅读 APK 实际出包（2026-12-18 03:00–04:15）

## 结果
- **已出包**：`dist/app-debug.apk`、`dist/app-release.apk`（外加 `dist/SHA256.txt`、`dist/BUILD_INFO.md`）。
- 主站 `simple_forum_cf` 未改动，保持 `main @ 021e342` 干净。
- `kuhai_reader_apk` 源码零改动（分支 `kuhai` @ `04b7fb3` 基线；仅新增被忽略的 `dist/`、`keystore/`、`local.properties` 及文档/配置更新）。

## 产物

| 文件 | 大小 | SHA-256 | 包名 / 版本 | 签名 |
|---|---|---|---|---|
| `dist/app-debug.apk` | 60,728,216 B | `6ec0ca71ba07b207eb9a45624f76ff2d10b94b7b023c1e3cc251203d84103601` | `com.kuhai.reader.debug` / 10.0-kuhai.1 (100000) | Android Debug 证书 |
| `dist/app-release.apk` | 34,439,091 B | `7badd7d75063c5f06a5085ed7921ca848ea53834c33f9e9270711ffaf4bc1eef` | `com.kuhai.reader` / 10.0-kuhai.1 (100000) | `keystore/kuhai-release.jks`（别名 kuhai；证书 SHA-256 16:BF:0A:C1:…:EC:06） |

## 环境（只装必需组件）
- JDK 17.0.20.1（`/usr/lib/jvm/java-17-openjdk-amd64`）
- SDK 根：`/home/zhong/Disk_R/Android/Sdk`（`/home/zhong/Android/Sdk` 软链）
- 新装：`platforms;android-36`（146 MB）、`build-tools;36.0.0`（147 MB）、Gradle 9.3.1 wrapper（~140 MB）、Maven 缓存（~1.1 GB）
- 未装 emulator/system-images 大件；许可已全部接受

## 编译修复点
- **0 处源码编译错误**：Sentry 移除涉及面（BaseApp、OnboardingActivity/ViewModel/Adapter、AboutSettingsFragment、pref_about/pref_services、item_onboarding_page、app/build.gradle、libs.versions.toml）经真实编译（debug + release + R8）验证通过。
- 环境修复 2 处（不改工程）：① 本机 `futimes/futimesat` EPERM → 构建时 `LD_PRELOAD` 垫片转发 `/proc/self/fd` 的 `utimensat`；② 默认 8 GB Gradle 堆在 R8 被 OOM Killer 杀 → release 用 `-Xmx6g`。详见 `logs/apk-build-errors.md`。

## 校验
- `apksigner verify`：release v1/v2 通过（v3/v4 未启用）；debug exit 0
- `aapt2 dump badging/xmltree`：包名、版本号、label「苦海阅读」、targetSdk 36、minSdk 23、ABI 四平台
- 无 Sentry 条目；无广告 SDK；`ads.json` 仍 `adEnabled=false` / `provider=none` / 0 真实密钥
- 合规文件齐全：`LICENSE`（GPL-3.0）、`NOTICE.md`、`README.upstream.md`、`docs/DISCLAIMER.md`

## version.json 回填
- 根目录 `version.json` 与 `reader-download/version.json` 均已更新：`sizeBytes=34439091`、`sha256=7badd7d7…1eef`、`versionCode=100000`、`minAndroid="Android 6.0 (API 23)"`、changelog 追加构建条目、新增 `debug` 产物信息
- `apkUrl`：暂填本地相对路径 `dist/app-release.apk`（待上传托管后换公网 URL）
- `sourceCodeUrl`：留空占位，并新增 `sourceCodeNote` 说明 GPL-3.0 分发前须公开/提供对应源码

## 未完成 / 人工待办
1. **真机安装运行验收未做**：`adb devices` 无物理设备；本机无 `/dev/kvm`（VT 未启用），`emulator -accel-check` 报错，软件模拟 `Tomato_x86` 长时间停在 `offline` 未完成启动（最终放弃并关闭）。需真机验证：首启引导、内置源搜索/阅读、本地 TXT/EPUB/CBZ/PDF 导入、翻页/进度/返回键、关于页免责声明弹窗、广告占位不遮挡。
2. 上传 `dist/app-release.apk` 到静态托管并把 `version.json`（两处）的 `apkUrl` 换成公网地址。
3. 公开修改版源码（或提供获取方式）并回填 `sourceCodeUrl`（GPL-3.0 义务）。
4. 妥善另行备份 `keystore/kuhai-release.jks` 及口令（本地 `keystore/signing-info.local.txt`，不入库）；丢失则无法同签名升级。
5. 未发布任何应用商店、未接真实广告。

## 文档更新
- `README.md`、`BUILD_APK.md`、`docs/CHANGES.md`、`version.json`、`reader-download/version.json`、`dist/BUILD_INFO.md`、`dist/SHA256.txt`、`logs/apk-build-errors.md`、本文件。
