# BUILD_APK.md · 苦海阅读构建说明

> 适用工程：`/home/zhong/Disk_R/DesktopProject/project/kuhai_reader_apk/`（Futon 10.0 衍生，GPL-3.0）
> 本文档记录**本机实测环境**、补齐步骤、实际出包结果与验收。**2026-12-18 已实际产出 debug / release 两个 APK**（见 `dist/` 与 `dist/BUILD_INFO.md`）。

---

## 一、当前构建状态（2026-12-18 04:10 实测）

| 依赖 | 要求 | 本机实测 | 结论 |
|---|---|---|---|
| JDK | 17 | `/usr/lib/jvm/java-17-openjdk-amd64` → OpenJDK **17.0.20.1**（注：该运行时只带 `java/keytool/jpackage/rmiregistry`，无 `javac/javap`，但 Gradle 内嵌编译器可正常编译 Java/Kotlin） | ✅ |
| Android SDK 根目录 | 任意，需 `ANDROID_HOME` / `local.properties` | `/home/zhong/Android/Sdk` → 软链到 `/home/zhong/Disk_R/Android/Sdk`（`cmdline-tools/latest`、`platform-tools` 37.0.1、`emulator` 37.1.11、`system-images/android-35`） | ✅ |
| SDK Platform | `platforms;android-36`（compileSdk 36） | **本次补装**：rev 2 / Android 16（API 36，Extension 17），146 MB，`/home/zhong/Disk_R/Android/Sdk/platforms/android-36` | ✅ |
| Build-Tools | `build-tools;36.0.0` | **本次补装**：36.0.0，147 MB，`/home/zhong/Disk_R/Android/Sdk/build-tools/36.0.0` | ✅ |
| Gradle | wrapper 9.3.1 | 已由项目 `gradlew` 自动下载 `gradle-9.3.1-bin.zip` 到 `~/.gradle/wrapper/dists`（约 140 MB）；依赖缓存约 1.1 GB | ✅ |
| 网络 | 需访问 `services.gradle.org`、`dl.google.com`、`repo.maven.apache.org`、`jitpack.io` | 本机通过代理均可访问（依赖解析成功） | ✅ |
| 磁盘 | 约 2–3 GB | `/home` 剩余 28 GB；`Disk_R` 剩余 66 GB | ✅ |

**出包结果（2026-12-18）**：

| 产物 | 大小（字节） | SHA-256 | 包名 | 签名 |
|---|---|---|---|---|
| `dist/app-debug.apk` | 60,728,216 | `6ec0ca71ba07b207eb9a45624f76ff2d10b94b7b023c1e3cc251203d84103601` | `com.kuhai.reader.debug` | Android Debug 默认证书 |
| `dist/app-release.apk` | 34,439,091 | `7badd7d75063c5f06a5085ed7921ca848ea53834c33f9e9270711ffaf4bc1eef` | `com.kuhai.reader` | 固定 keystore `keystore/kuhai-release.jks`（别名 `kuhai`），证书 SHA-256 `16:BF:0A:C1:…:C6:51:D5:EC:06` |

- 版本：`versionName=10.0-kuhai.1`、`versionCode=100000`；`targetSdk 36`、`minSdk 23`；原生 ABI：arm64-v8a / armeabi-v7a / x86 / x86_64
- 源码无需任何编译修复（Sentry 移除等改动首次编译即通过）；构建中遇到的两个问题都是**本机环境问题**（见第六节「常见问题」）：`futimes` EPERM 与 8 GB 默认堆被 OOM Killer 杀掉
- 完整构建记录（组件路径/大小、失败与解决、校验清单）见 `dist/BUILD_INFO.md` 与 `logs/apk-build-errors.md`

---

## 二、第一次出包（补齐环境 → Debug APK）

### 1. 设置环境变量

```bash
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64   # 若路径不同：readlink -f $(which java)
export ANDROID_HOME=/home/zhong/Android/Sdk
export PATH="$ANDROID_HOME/platform-tools:$PATH"
java -version && echo "$ANDROID_HOME"
```

### 2. 安装 SDK 平台与构建工具（约 200–300 MB；仅此步需联网）

```bash
SDKM="$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager"
"$SDKM" --list_installed          # 确认当前只有 platform-tools / emulator / system-images
yes | "$SDKM" --licenses
"$SDKM" "platforms;android-36" "build-tools;36.0.0"
"$SDKM" --list_installed          # 应出现 platforms;android-36 与 build-tools;36.0.0
```

> 若 `sdkmanager` 提示 Java 版本问题，确认 `JAVA_HOME` 指向 JDK 17。国内网络慢可给 sdkmanager 加 `--proxy=http --proxy_host=127.0.0.1 --proxy_port=<port>`（如已有本地代理）。

### 3. 让 Gradle 找到 SDK

任选其一：
```bash
# 方式 A：环境变量（本文件默认）
export ANDROID_HOME=/home/zhong/Android/Sdk
# 方式 B：工程根目录写 local.properties（已被 .gitignore 忽略，勿提交）
echo "sdk.dir=/home/zhong/Android/Sdk" > local.properties
```

### 4. 构建 Debug APK

```bash
cd /home/zhong/Disk_R/DesktopProject/project/kuhai_reader_apk
./gradlew assembleDebug
# 首次会自动下载 Gradle 9.3.1（~140 MB）与依赖（~1 GB 缓存）
```

**产物路径**：`app/build/outputs/apk/debug/app-debug.apk`
（包名 `com.kuhai.reader.debug`，可与上游 Futon 共存安装。）

也可使用辅助脚本（先做环境检查，再调用 gradlew，并把产物复制到 `dist/`）：
```bash
./scripts/build_apk.sh debug
# → dist/kuhai-reader-10.0-kuhai.1-debug.apk
```

### 5. 常用校验命令

```bash
./gradlew :app:lintDebug         # 静态检查（上游 lint abortOnError=true）
./gradlew test                   # JVM 单元测试
./gradlew :app:dependencies > /tmp/kuhai-deps.txt   # 导出依赖清单（核对第三方许可）
```

---

## 三、Release APK（固定签名）

`app/build.gradle` 的 `signingConfigs.release` 读取环境变量：`KEYSTORE_FILE`、`KEYSTORE_PASSWORD`、`KEY_ALIAS`、`KEY_PASSWORD`（缺省回退到工程根 `keystore.jks` 并交互询问）。

### 1. 生成固定发布 keystore（只做一次，务必备份，**不要提交 git**）

```bash
cd /home/zhong/Disk_R/DesktopProject/project/kuhai_reader_apk
mkdir -p keystore
keytool -genkeypair -v \
  -keystore keystore/kuhai-release.jks \
  -alias kuhai \
  -keyalg RSA -keysize 2048 -validity 10000
# 按提示设置密码与证书信息（组织名可填 kuhai）
chmod 600 keystore/kuhai-release.jks
```

> `keystore/` 与 `*.jks` 已在 `.gitignore`；请把 keystore 与密码另行冷备份。丢失后将无法覆盖升级已安装版本。

### 2. 构建 Release

```bash
export KEYSTORE_FILE="$PWD/keystore/kuhai-release.jks"
export KEYSTORE_PASSWORD='<你的密码>'
export KEY_ALIAS='kuhai'
export KEY_PASSWORD='<你的密码>'
./gradlew assembleRelease
# 或：./scripts/build_apk.sh release
```

**产物路径**：`app/build/outputs/apk/release/app-release.apk`（脚本会复制为 `dist/kuhai-reader-10.0-kuhai.1-release.apk`）。

### 3. 可选：指定版本号

```bash
./gradlew assembleRelease -PversionName=10.0-kuhai.2 -PversionCode=100001
```

### 4. 构建后回填下载页

```bash
ls -l dist/*.apk
sha256sum dist/kuhai-reader-10.0-kuhai.1-release.apk
```

把安装包上传到你的静态托管，将 `apkUrl`、`sizeBytes`、`sha256`（以及 `sourceCodeUrl`）填入 `version.json` 与 `reader-download/version.json`，同步到下载页目录即可让下载按钮生效（无需改 HTML）。

> **2026-12-18 实际分发方式**：站点 `simple_forum_cf/frontend/download/` 已上线 https://kuhai.de5.net/download/ 。Cloudflare Pages 对单文件硬性限制 25 MiB（`wrangler pages deploy` 实测报错 `Pages only supports files up to 25 MiB in size`，34,439,091 字节的 APK 为 32.8 MiB），因此把 APK 按 20 MiB 切成 `parts/app-release-10.0-kuhai.1.apk.part1`（20,971,520 B，SHA-256 `bc51fd1f…3c8c`）与 `.part2`（13,467,571 B，SHA-256 `ead6fa7b…7872`）作为静态分片部署；`version.json` 的 `apkUrl` 指向下载页并新增 `apkParts`，页面自动合并为 `app-release.apk` 并校验总 SHA-256 `7badd7d7…1eef`。若以后改用 R2 等可直链托管，换成直链并移除 `apkParts` 即可。

---

## 四、验收清单（对应阶段5第6条）

### 真机 / 模拟器（待人工执行；本次未完成）
```bash
adb install -r dist/app-debug.apk
adb shell monkey -p com.kuhai.reader.debug 1   # 或手动点开；release 包名 com.kuhai.reader
```
- [ ] 首启：引导页正常，无「崩溃报告」开关；桌面图标/名称显示「苦海阅读」与海浪书本图标
- [ ] 启动页：深蓝背景 + 书本海浪图标（Android 12+）
- [ ] 内置源开箱可用：发现/搜索能列出内置图源，随手搜索并打开一部漫画/轻小说阅读
- [ ] 本地文件：导入 TXT / EPUB（漫画可测 CBZ）并可读
- [ ] 阅读器：翻页（点击/手势/音量键）、阅读设置、进度记录与恢复、返回键行为正常
- [ ] 主题：默认海洋蓝日/夜色板生效；Material You 可选仍可用
- [ ] 关于页：「关于」→ 顶部可见版本号 → 点击「免责声明与使用条款」弹出完整文本
- [ ] 广告占位：工程未集成广告 SDK，无弹窗/遮挡（如后续接入，验证可关闭、不遮挡正文）
- [ ] 无 Sentry 初始化日志/无崩溃上报网络请求

### 本次已完成的静态检查（无设备/无 KVM，未运行 APK）
- [x] 工程完整：`git status` 可审计全部改动，`./gradlew` wrapper 与源码齐全；Sentry/崩溃上报改动首次编译通过（debug + release，含 R8 混淆）
- [x] 两个 APK 产出且签名校验通过：`apksigner verify`（release：v1/v2 true，未启用 v3/v4；debug 退出码 0）
- [x] `aapt2 dump badging`：release = `com.kuhai.reader` / `10.0-kuhai.1` / 100000 / targetSdk 36 / minSdk 23 / label 「苦海阅读」；debug = `com.kuhai.reader.debug`
- [x] APK 内无 Sentry 条目；字符串含「苦海阅读」「免责声明与使用条款」；未集成任何广告 SDK
- [x] Web/PWA 预览可用：`preview/index.html`（无头 Edge 实测：书架/发现/搜索/详情/阅读翻页/目录/主题/字号/漫画单双页/TXT 导入/广告占位/免责声明，0 console 报错，390×844 无横向溢出）
- [x] 许可证与免责声明齐全：`LICENSE`（GPL-3.0）、`NOTICE.md`、`README.upstream.md`、`docs/DISCLAIMER.md`、关于页字符串
- [x] 配置回填：`ads.json`（`adEnabled=false` / `provider=none`、0 真实密钥）、`version.json` 与 `reader-download/version.json`（sizeBytes/sha256/versionCode/minAndroid/changelog；`apkUrl=https://kuhai.de5.net/download/` + `apkParts` 两个静态分片；`sourceCodeUrl` 空占位并注明「待公开源码仓库」）
- [x] 未做：真机安装启动、内置源搜索/阅读、本地 TXT/EPUB 导入、翻页/进度/返回键、免责声明弹窗、广告占位实测 —— 本机无物理设备，且 `/dev/kvm` 不存在（`emulator -accel-check` 报 "VT disabled in BIOS or KVM kernel module not loaded"），模拟器无法可靠运行

---

## 五、许可证义务（出包分发前必读）

1. 保留 `LICENSE`（GPL-3.0 全文）与 `NOTICE.md`；APK 内已含资源字符串与关于页声明。
2. 分发 APK 时**必须**同时提供完整对应源码（本独立仓库或公开地址），并在 `version.json.sourceCodeUrl` 填写。
3. 标注修改（`docs/CHANGES.md`）。
4. 不得对接收者附加 GPL 之外的限制（如禁止再分发）。
5. 不预置/不硬编码盗版源、成人源；不宣称为 Futon 官方版本。

---

## 六、常见问题

| 现象 | 处理 |
|---|---|
| `SDK location not found` | 设置 `ANDROID_HOME` 或写 `local.properties` 的 `sdk.dir` |
| `Failed to install the following Android SDK packages...` / 缺 `platforms;android-36` | 重跑第二节第 2 步 `sdkmanager "platforms;android-36" "build-tools;36.0.0"` |
| `Unsupported class file major version` / Kotlin daemon 报 JDK 错 | 确认 `JAVA_HOME` 是 JDK 17，`./gradlew --version` 的 JVM 应为 17 |
| Gradle 下载慢 / 超时 | 重试；或在 `gradle/wrapper/gradle-wrapper.properties` 临时换镜像（改前备份，勿提交镜像改动）；或预装 gradle 9.3.1 后用系统 gradle |
| 依赖解析失败（`jitpack.io` / `dl.google.com`） | 检查网络/代理；重试 `./gradlew assembleDebug --refresh-dependencies` |
| Release 签名报空密码 / keystore not found | 确认 4 个环境变量已导出，`KEYSTORE_FILE` 为绝对路径 |
| 构建报 Kotlin 编译错（如未使用的 import 或资源引用） | 优先按报错行修正；改动范围见 `docs/CHANGES.md`，可 `git diff` 对照回退单文件；不会影响业务核心代码 |
| 首次启动崩溃需日志 | `adb logcat -s AndroidRuntime:E`，保留日志再修；按指令最多修 2 轮，仍失败回退最小改动并记录 |
| `packageDebugResources ... values.xml: Operation not permitted` / `problems-report.html: Operation not permitted` | 本机内核/安全策略让 `futimes/futimesat` 返回 EPERM（`utimensat(fd,NULL,…)` 也 EINVAL），影响 JDK `Files.copy(..., COPY_ATTRIBUTES)`。用 `LD_PRELOAD` 垫片把 `futimesat(fd,NULL,tv)` 转发到 `/proc/self/fd/<fd>` 的 `utimensat` 即可；源码与工程无需改动。见 `logs/apk-build-errors.md` |
| `Gradle build daemon disappeared unexpectedly` / 构建中途 exit 137 | 默认 `org.gradle.jvmargs=-Xmx8192M` 在 R8 阶段占用约 8.3 GB 被系统 OOM Killer 杀掉；用 `-Dorg.gradle.jvmargs="-Xmx6g -XX:MaxMetaspaceSize=1g"` 覆盖后重跑 `assembleRelease` 即可 |

---

## 七、复现边界与回滚

- 本次已实际出包：`dist/app-debug.apk`、`dist/app-release.apk`（`dist/`、`keystore/` 均被 `.gitignore` 排除，不入库；构建记录见 `dist/BUILD_INFO.md` 与 `logs/final-summary-reader-apk-build.md`）。
- 公网分发：站点仓库 `simple_forum_cf/frontend/download/`（页 + JSON + 分片）已提交推送，线上 https://kuhai.de5.net/download/；记录见 `logs/final-summary-reader-apk-publish.md`。
- 签名密钥：`keystore/kuhai-release.jks`（口令在 `keystore/signing-info.local.txt`，仅本地），遗失将无法用同一签名升级已安装版本，请备份到 `/home/zhong/Disk_C/ai/backup/` 以外的安全位置自行保存。
- 上游基线：`git show 4d801fa`（上游 Futon 原始提交）；本次改造全部在分支 `kuhai` 的后续提交中。
- 回滚单文件：`git checkout 4d801fa -- <path>`；回滚全部改造前请先备份。
- 若后续重新出包：更新 `dist/SHA256.txt`、`dist/BUILD_INFO.md`、`version.json` 与 `reader-download/version.json` 的 `sha256` / `sizeBytes` / `apkUrl`。
