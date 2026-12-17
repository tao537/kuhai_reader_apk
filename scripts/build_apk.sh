#!/usr/bin/env bash
# 苦海阅读 · APK 构建辅助脚本
# 用法：
#   ./scripts/build_apk.sh debug
#   KEYSTORE_FILE=... KEYSTORE_PASSWORD=... KEY_ALIAS=... KEY_PASSWORD=... ./scripts/build_apk.sh release
# 说明：只做环境检查 + 调用 gradlew + 复制产物到 dist/，不下载 SDK。
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

MODE="${1:-debug}"
case "$MODE" in
  debug|release) ;;
  *) echo "用法: $0 [debug|release]"; exit 2 ;;
esac

export JAVA_HOME="${JAVA_HOME:-/usr/lib/jvm/java-17-openjdk-amd64}"
SDK_DIR="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-/home/zhong/Android/Sdk}}"
export ANDROID_HOME="$SDK_DIR"

if [ ! -x "$JAVA_HOME/bin/java" ] && ! command -v java >/dev/null 2>&1; then
  echo "✗ 未找到 JDK 17：请设置 JAVA_HOME" >&2; exit 2
fi
JVER="$("${JAVA_HOME}/bin/java" -version 2>&1 | head -1 || java -version 2>&1 | head -1)"
echo "• Java: $JVER"

if [ ! -d "$SDK_DIR" ]; then
  echo "✗ 未找到 Android SDK 目录: $SDK_DIR（设置 ANDROID_HOME）" >&2; exit 2
fi

miss=0
[ -d "$SDK_DIR/platforms/android-36" ] || { echo "✗ 缺少 SDK Platform: platforms;android-36"; miss=1; }
if [ ! -d "$SDK_DIR/build-tools/36.0.0" ]; then echo "✗ 缺少 Build-Tools: build-tools;36.0.0"; miss=1; fi
if [ "$miss" = "1" ]; then
  cat >&2 <<EOF

请先安装 SDK 组件（只下载平台与构建工具，非整套 SDK）：
  SDKMAN="$SDK_DIR/cmdline-tools/latest/bin/sdkmanager"
  yes | "\$SDKMAN" --licenses
  "\$SDKMAN" "platforms;android-36" "build-tools;36.0.0"
详情见 BUILD_APK.md 第二节。
EOF
  exit 2
fi

if [ ! -f "$ROOT/local.properties" ]; then
  echo "sdk.dir=$SDK_DIR" > "$ROOT/local.properties"
  echo "• 已写入 local.properties（sdk.dir=$SDK_DIR）"
fi

if [ "$MODE" = "release" ]; then
  : "${KEYSTORE_FILE:?release 构建需要 KEYSTORE_FILE（keystore 绝对路径，勿提交 git）}"
  : "${KEYSTORE_PASSWORD:?release 构建需要 KEYSTORE_PASSWORD}"
  : "${KEY_ALIAS:?release 构建需要 KEY_ALIAS}"
  : "${KEY_PASSWORD:?release 构建需要 KEY_PASSWORD}"
  [ -f "$KEYSTORE_FILE" ] || { echo "✗ KEYSTORE_FILE 不存在: $KEYSTORE_FILE" >&2; exit 2; }
fi

echo "• 开始构建 $MODE …（首次会下载 Gradle 9.3.1 与依赖，耗时较长）"
./gradlew "assemble${MODE^}"

OUT="$ROOT/app/build/outputs/apk/$MODE"
APK="$(ls -t "$OUT"/*.apk 2>/dev/null | head -1 || true)"
if [ -z "$APK" ]; then echo "✗ 未找到构建产物于 $OUT" >&2; exit 1; fi

mkdir -p "$ROOT/dist"
DEST="$ROOT/dist/kuhai-reader-10.0-kuhai.1-$MODE.apk"
cp -f "$APK" "$DEST"
SIZE="$(stat -c%s "$DEST" 2>/dev/null || stat -f%z "$DEST")"
SHA="$(sha256sum "$DEST" 2>/dev/null | awk '{print $1}' || shasum -a 256 "$DEST" | awk '{print $1}')"
{
  echo "mode=$MODE"
  echo "builtAt=$(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo "file=$DEST"
  echo "sizeBytes=$SIZE"
  echo "sha256=$SHA"
} > "$ROOT/dist/BUILD-INFO-$MODE.txt"

echo "✓ 产物: $DEST"
echo "  size: $SIZE bytes"
echo "  sha256: $SHA"
echo "  提示: 发布前把 apkUrl/sizeBytes/sha256 填入 version.json 与 reader-download/version.json"
