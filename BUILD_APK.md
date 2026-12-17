# BUILD_APK.md · 苦海阅读构建说明

> 适用工程：`/home/zhong/Disk_R/DesktopProject/project/kuhai_reader_apk/`（Futon 10.0 衍生，GPL-3.0）
> 本文档记录**本机实测环境**、缺什么、怎么补齐、怎么出包与验收。当前**未产出 APK**（按指令不下载大 SDK）。

---

## 一、当前构建状态（2026-12-18 00:05 实测）

| 依赖 | 要求（Futon README / gradle 配置） | 本机实测 | 结论 |
|---|---|---|---|
| JDK | 17（Temurin 推荐） | `/usr/bin/java` → OpenJDK **17.0.20.1** | ✅ 满足 |
| Android SDK 根目录 | 任意，需 `ANDROID_HOME` / `local.properties` | `/home/zhong/Android/Sdk`（含 `cmdline-tools/latest`、`platform-tools`、`emulator`、`system-images/android-35`，共 6.6 GB） | ⚠️ 部分 |
| SDK Platform | `platforms;android-36`（compileSdk 36） | **未安装** | ❌ 缺 |
| Build-Tools | `build-tools;36.0.0` | **未安装** | ❌ 缺 |
| Gradle | wrapper 9.3.1（`gradle-9.3.1-bin.zip`） | 系统无 `gradle`；`~/.gradle` 不存在；首次构建需联网下载约 140 MB | ❌ 缺 |
| 网络 | 需访问 `services.gradle.org`、`dl.google.com`、`repo.maven.apache.org`、`jitpack.io` | 本机可访问 GitHub API；大文件下载未做（按指令不下载大 SDK） | 待构建时验证 |
| 磁盘 | 构建缓存 + SDK 组件约 2–3 GB | `/home` 剩余 28 GB | ✅ 充足 |

**为什么没有 APK**：指令明确「缺 JDK/Android SDK/Gradle 时不下载大 SDK；输出完整工程 + BUILD_APK.md + 可运行 Web/PWA 预览」。本机缺 `platforms;android-36`、`build-tools;36.0.0` 与 Gradle 分发包，因此未下载、未执行构建，未伪造 APK。工程与改动已完整可复现。

**未验证风险（如实说明）**：Kotlin 源码改动（移除 Sentry、关于页弹窗）与 Gradle 配置未经过真实编译，仅做了 XML 良构校验、引用残留 grep 与人工 diff 审阅；首次构建若报错，按第八节排查（通常为 import/资源引用类小问题）。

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

---

## 四、验收清单（对应阶段5第6条）

### 有 APK 时（真机 / 模拟器）
```bash
adb install -r dist/kuhai-reader-10.0-kuhai.1-debug.apk
adb shell monkey -p com.kuhai.reader.debug 1   # 或手动点开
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

### 无 APK 时（当前）
- [x] 工程完整：`git status` 可审计全部改动，`./gradlew` wrapper 与源码齐全
- [x] `BUILD_APK.md` 可复现：JDK/SDK/Gradle 版本、命令、产物路径、签名步骤齐全
- [x] Web/PWA 预览可用：`preview/index.html`（已用无头 Edge 实测：书架/发现/搜索/详情/阅读翻页/目录/主题/字号/漫画单双页/TXT 导入/广告占位/免责声明，0 console 报错，390×844 无横向溢出）
- [x] 许可证与免责声明齐全：`LICENSE`、`NOTICE.md`、`docs/DISCLAIMER.md`、关于页字符串
- [x] 配置模板：`ads.json`（默认关闭、0 真实密钥）、`version.json`、`reader-download/`
- [x] XML 良构校验：16 个修改/新增 XML 全部通过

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

---

## 七、复现边界与回滚

- 本机未执行构建，因此**没有** `dist/app-release.apk` 或任何签名产物；请勿相信任何声称已出包的旧文件。
- 上游基线：`git show 4d801fa`（上游 Futon 原始提交）；本次改造全部在分支 `kuhai` 的后续提交中。
- 回滚单文件：`git checkout 4d801fa -- <path>`；回滚全部改造前请先备份（见主站 checkpoint 文档）。
- 若后续成功出包：记录构建时间、`sha256sum`、产物大小、签名证书指纹（`keytool -list -v -keystore ...`）到 `dist/BUILD-INFO.txt`，并更新 `version.json`。
