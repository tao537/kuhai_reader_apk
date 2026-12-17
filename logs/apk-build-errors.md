# APK 构建报错与修复记录（2026-12-18）

记录 `kuhai_reader_apk` 首次出包过程中遇到的非源码类问题与处理，便于复现/回滚。**源码未做任何编译修复**（Sentry 移除、引导页、关于页改动首次编译即通过）。

## 0. 环境补齐

- `sdkmanager --licenses`（yes 管道全接受，exit 0）
- `sdkmanager "platforms;android-36" "build-tools;36.0.0"` → exit 0，安装到 `/home/zhong/Disk_R/Android/Sdk`（`/home/zhong/Android/Sdk` 为软链）
  - `platforms/android-36`：Android 16（API 36 / Extension 17），rev 2，146 MB
  - `build-tools/36.0.0`：36.0.0，147 MB
- Gradle 9.3.1 由项目 `./gradlew` 自动下载（约 140 MB）；Maven 依赖缓存约 1.1 GB
- 写入 `local.properties`（`sdk.dir=/home/zhong/Disk_R/Android/Sdk`，已被 `.gitignore` 忽略）

## 1. 错误一：资源复制 EPERM（非源码问题，编译轮次 0）

**现象**（首次 `assembleDebug`，约 8 分钟后在打包前失败）：

```
> Task :app:packageDebugResources FAILED
ERROR: Resource and asset merger: .../app/build/intermediates/packaged_res/debug/packageDebugResources/values/values.xml: Operation not permitted
    at sun.nio.fs.UnixFileSystem.copyFile(UnixFileSystem.java:743)
    ...
    at com.android.utils.FileUtils.copyFile(FileUtils.java:170)
    at com.android.ide.common.resources.CopyToOutputDirectoryResourceCompilationService.submitCompile(...)
```

附带：`build/reports/problems/problems-report.html: Operation not permitted`、`configuration-cache-report.html: Operation not permitted`（同一原因）。

**定位**：
- AGP 9.1.1 的 `FileUtils.copyFile` 在 Linux 上调用 `Files.copy(from, to, COPY_ATTRIBUTES, REPLACE_EXISTING)`；
- JDK 17 的 `UnixCopyFile.copyFile` 在 `copyBasicAttributes` 阶段调用 `futimes(fd, atime, mtime)`；本机 libnio 实现走 `futimesat(fd, NULL, tv)`；
- 本机系统对旧 syscall `futimes/futimesat` 返回 `EPERM`，而 `utimensat(fd, NULL, ...)` 也返回 `EINVAL`（仅 `/proc/self/fd/<fd>` 路径可用）。
- 最小复现：`Files.copy(src, dst, COPY_ATTRIBUTES, REPLACE_EXISTING)` 必失败；不带 `COPY_ATTRIBUTES` 成功。

**修复（不改工程）**：写一个 `LD_PRELOAD` 垫片 `/tmp/apkbuild/futimes_fix.so`，把 `futimesat(fd, NULL, tv)` 转发到 `utimensat(AT_FDCWD, "/proc/self/fd/<fd>", ts, 0)`，并在构建命令中 `export LD_PRELOAD=/tmp/apkbuild/futimes_fix.so`。验证垫片后 `CopyTest3` 输出 `JAVA_COPY3_OK`，`packageDebugResources` 通过。

> 说明：垫片只影响构建 JVM（及单次守护进程），不改变 APK 内容、项目源码或系统配置。源码仍可按普通环境直接构建。

## 2. 首次 Kotlin 编译被超时中断（工具调用 10 分钟上限）

- `build_apk.sh debug` 在前台执行到 `compileDebugKotlin` 时到达 Bash 工具 600 s 上限被终止（EXIT=137），非工程错误；改为后台 `./gradlew assembleDebug` 续跑后通过（BUILD SUCCESSFUL）。

## 3. 错误二：Release R8 阶段 Gradle 守护进程被杀（OOM）

**现象**：`assembleRelease` 编译、lint 均通过，在 `:app:minifyReleaseWithR8` 阶段：

```
Gradle build daemon disappeared unexpectedly (it may have been killed or may have crashed)
```

**定位**：`dmesg` 显示 `Out of memory: Killed process (java) ... anon-rss:8332156kB`。`gradle.properties` 默认 `org.gradle.jvmargs=-Xmx8192M`，叠加系统占用（约 7 GB）超过 15 GB 物理内存，被 OOM Killer 杀掉。

**修复**：以命令行覆盖堆大小重跑（不改 `gradle.properties`）：

```bash
./gradlew assembleRelease --console=plain -Dorg.gradle.jvmargs="-Xmx6g -XX:MaxMetaspaceSize=1g"
```

结果：`BUILD SUCCESSFUL in 9m 55s`，产出 `app-release.apk`（34,439,091 字节）。

## 4. 其它（无阻塞）

- `apksigner verify` 仅警告部分 META-INF 版本文件未受签名保护（上游依赖常见）——正常。
- `stripDebugDebugSymbols` 提示部分三方 so 无法 strip，按原样打包——正常。
- 构建警告（deprecated Gradle properties、strings 格式、Kotlin deprecated API 等）均为上游既有，不影响出包。
