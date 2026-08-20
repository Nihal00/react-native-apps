# Running PDF Toolkit

This app moved from the bare React Native CLI to **Expo (SDK 57) + EAS Build** on 2026-08-20, specifically to get off a broken local Windows native toolchain. Read the [Background](#background-why-expoeas) section before assuming a bare-RN build workflow applies here — it doesn't anymore, and reverting to it will hit the same wall documented below.

## Quick start

```
npm install                        # from repo root
cd apps/pdf-toolkit
npx eas login                      # one-time, needs a free expo.dev account
npx eas build:configure            # one-time, links this project to your account
npm run build:android:dev          # cloud build (~10-20 min), produces an installable dev-client APK
```

When the build finishes, `eas` prints a QR code / download link. Install it:

```
adb install <downloaded>.apk
```

Then for day-to-day iteration (fast, no rebuild needed for JS/TSX changes):

```
npm start                          # Metro, via `expo start`
adb reverse tcp:8081 tcp:8081      # if using an emulator, so it can reach your Metro server
```

Open the installed dev-client app on the device/emulator — it auto-connects to Metro, or launch it directly with:

```
adb shell am start -a android.intent.action.VIEW \
  -d "pdftoolkit://expo-development-client/?url=http%3A%2F%2Flocalhost%3A8081"
```

You only need to rerun `npm run build:android:dev` (and `npm run prebuild` first if `app.json`'s native config changed) when you add/change a **native** dependency.

**`npm run android` (`expo run:android`) does not work on Windows right now** — see below. Other scripts: `npm run build:android:preview` (plain APK, no dev tools), `npm run typecheck`, `npm test`, `npm run lint`.

## Background: why Expo/EAS

The app started (Milestones 1-3) as a bare RN-CLI project on `react-native@0.87.0` — a version so new that not even Expo's newest SDK (57, released days prior) supported it yet. Building it locally on this Windows machine produced a cascade of native-toolchain failures, each one real but each one *also* a symptom of being ahead of what the whole ecosystem (NDK, Gradle, Kotlin, AGP, third-party native modules) had been tested against:

1. **`react-native@0.87.0` → downgraded to `0.86.2`** (latest stable, matches Expo SDK 57). This alone didn't fix the build, but it eliminated an entire class of "nothing has caught up to this RN version yet" failures.
2. **Gradle 9.4.1 → 9.3.1.** 9.4.1 bundles Kotlin 2.3.0 internally for its own Kotlin-DSL runtime, which broke compiling `@react-native/gradle-plugin`'s settings-plugin (built against Kotlin 2.1.20 per its own version catalog) — `kotlin-stdlib` metadata-version mismatch.
3. **`compileSdkVersion`/`buildToolsVersion` 37 → 36.** SDK platform 37 wasn't installed and AGP 8.12 doesn't support it yet.
4. **The real wall — `std::format` vs. a Windows-specific NDK 27 linker bug:**
   - React Native 0.86.2's own core header (`react/renderer/core/graphicsConversions.h`) calls `std::format`, a C++20 stdlib feature. **NDK 26's libc++ does not implement `<format>` at all** — hard compile error (`no member named 'format' in namespace 'std'`), not a flag issue.
   - **NDK 27 has `std::format`**, but compiling with it on this Windows machine causes *every* codegen'd TurboModule `.so` (react-native-screens, safe-area-context, the app's own `appmodules`, ...) to fail linking with hundreds of `undefined symbol` errors for basic libc++ runtime symbols (`std::string`, `__cxa_throw`, `operator new`, vtables, ...) — the implicit `libc++_shared` runtime silently isn't being linked in.
   - This reproduces **identically under Expo's own freshly-generated native template** (not just our hand-rolled config), and matches a currently-open, unresolved upstream issue tying the exact same symptom to Windows + New Architecture: https://github.com/software-mansion/react-native-reanimated/issues/8269. Ruled out as fixes: pinning a newer CMake (3.31.6), explicitly setting `ANDROID_STL=c++_shared`, disabling `CMAKE_INTERPROCEDURAL_OPTIMIZATION`, disabling New Architecture (RN 0.86 still runs Fabric codegen regardless of `newArchEnabled`). The actual link command is missing `-lc++_shared`/`-flto=thin` handling somewhere in the AGP/CMake/NDK-27 interaction on Windows specifically — this needs an upstream fix, not a project-level workaround.
   - **Conclusion: local Android native builds do not work on this Windows machine, on either bare RN or Expo, regardless of NDK version.** Only building somewhere else avoids it — WSL2, macOS/Linux, or (what we actually adopted) **EAS Build's cloud (Linux) builders**.

Given that, migrating the *build target* to EAS Build was the fix, not a preference. We evaluated WSL2 as a local alternative first (converted the existing WSL1 Ubuntu distro to WSL2) but the VM proved unreliable in this session — repeated `HCS_E_CONNECTION_TIMEOUT` failures and multi-minute hangs on simple `apt-get install` — so we abandoned it in favor of EAS, which worked cleanly on the first real attempt once configured. WSL2 remains available on this machine (now properly WSL2, not WSL1) if someone wants to retry that path later; it just wasn't worth the setup time in the moment.

### What migrating to Expo actually involved

- `android/` and `ios/` are now **Continuous Native Generation (CNG)** output — regenerated via `npx expo prebuild` from `app.json`, not hand-maintained. They're still committed to git (not gitignored), so treat them as generated-but-tracked: rerun `npm run prebuild` after changing `app.json` or adding a native dependency, don't hand-edit them expecting it to stick.
- **Every existing native dependency was kept as-is** — `@react-native-documents/picker`, `react-native-image-picker`, `@bam.tech/react-native-image-resizer`, `@dr.pogodin/react-native-fs`, `react-native-share`, `react-native-permissions`. None needed swapping for Expo SDK equivalents. That swap is only required for **Expo Go** (the sandbox app), which this project does not use and never will — it can't run these native modules, and can't run Unity LevelPlay ads either once Milestones 9-10 add them. EAS Build (custom dev-client / standalone builds) supports arbitrary native modules, same as bare RN.
- `babel.config.js`: `module:@react-native/babel-preset` → `babel-preset-expo` (wraps it, adds Expo-specific transforms).
- `metro.config.js`: `@react-native/metro-config` → `expo/metro-config`. **Gotcha**: `expo/metro-config` only exports `getDefaultConfig`, not `mergeConfig` — that still comes from the plain `metro-config` package. Importing `mergeConfig` from `expo/metro-config` fails at runtime with `TypeError: mergeConfig is not a function`.
- `index.js`: the RN-CLI convention (`AppRegistry.registerComponent(appName, () => App)` with `appName` read from `app.json`'s top-level `name` field) breaks under Expo, because Expo's `app.json` nests everything under an `expo` key — there is no top-level `name` anymore, so `appName` resolves to `undefined`. Expo's native template (`MainActivity.getMainComponentName()`) also expects the component registered under the literal string `"main"`, not the app's display name. Fix: use `registerRootComponent(App)` from the `expo` package, which handles both correctly.
- `app.json` needed: `android.package`/`ios.bundleIdentifier` (carried over from the old `applicationId`/`PRODUCT_BUNDLE_IDENTIFIER`), `android.permissions` (carried over from the old `AndroidManifest.xml`), `ios.infoPlist.NSPhotoLibraryUsageDescription` (carried over from the old `Info.plist`). Prebuild resets anything not captured in `app.json` — **app icons/splash were reset to Expo defaults** in this migration since the old custom `mipmap-*` icons weren't ported forward. This is cosmetic, not a blocker, but worth fixing before a real release.
- Added `expo-dev-client` (required for the `development` EAS build profile — omitting it fails the build with a clear error naming the missing package) and `expo-system-ui` (`app.json`'s `userInterfaceStyle` needs it, otherwise just a build-time warning, not a hard failure).
- `eas.json` created with `development` (dev-client, what you want for iteration), `preview` (plain internal APK), and `production` profiles.
- `npx eas init --account <you> --non-interactive --force` links the project and writes `extra.eas.projectId` into `app.json` — the plain interactive `eas build:configure` needs a TTY prompt ("which account should own this project?") that fails in a non-interactive shell.

### Other things worth knowing if you hit them again

- **A directory can be locked against delete/rename on Windows while still being fully writable/readable.** We hit this repeatedly trying to `rm -rf`/prebuild-clean the `android/` folder ("Device or resource busy" / `EBUSY`). Root cause each time was a leftover process (a Gradle daemon, or — most reliably reproduced — **the calling shell's own `cd`-set working directory** from an earlier command in the same long session) still holding the directory as its cwd. Fixes that worked: `cd` away to a neutral directory before deleting; `./gradlew --stop`; killing the specific lingering `java.exe`/Metro `node.exe` processes (find the Metro one via `Get-NetTCPConnection -State Listen | Where LocalPort -eq 8081`). Workaround when nothing frees it: prebuild in a sibling scratch copy (same `apps/` depth, so module resolution still reaches the hoisted root `node_modules` — symlink `node_modules` into the copy, give it a unique `package.json` name so npm workspaces doesn't see a duplicate), then copy the generated files into the real (locked-but-writable) directory without ever deleting/renaming it.
- **WSL2 on this machine is flaky.** Expect occasional `Wsl/Service/HCS_E_CONNECTION_TIMEOUT` errors on the first command after a while, and simple `apt-get install` runs taking much longer than expected. Retrying usually works eventually, but budget real time for it or just use EAS instead.
- **`eas build:configure` / `eas init` need `--non-interactive`** (plus `--account <name> --force` for init) when run from a tool without a TTY — the interactive prompts fail immediately with "Input is required, but stdin is not readable."
