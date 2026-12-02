# Noqeri UI

Noqeri-native UI library with **194 component declarations** and the SDK's core UI. Zero JavaScript, .mjs, TypeScript, Node.js, npm, hydration or browser framework in shipped source and rendered output. The compiler generates standard HTML and CSS; advanced interactions use browser-native controls and native server actions.

> Development version 0.0.4. The previously published 0.0.3 archive is immutable and still contains the old optional adapter. This source revision has not been published to Nodules.

## Build

The declarative controls require [Noqeri compiler PR #152](https://github.com/EMN90909/Noqeri/pull/152), commit `e36a03ce1422f0ea31af163abe7cefd942a6ed27`, or a compatible later compiler.

```sh
cmake -S ../Noqeri -B ../Noqeri/build -DCMAKE_BUILD_TYPE=Release -DNOQERI_GRAPHICS_PORTABLE_BUILD=ON
cmake --build ../Noqeri/build --target noqeri-web noqeri -j2
NOQERI_SOURCE=../Noqeri bash scripts/native.sh build ./dist/advanced ./examples/advanced/main.noqeri
```

Serve static output or run the native localhost server for regular HTTP actions:

```sh
NOQERI_SOURCE=../Noqeri bash scripts/native.sh serve 8080
```

The native UI loader uses `import "noqeri/ui" as ui` and NOQERI_WEB_UI_PATH to assemble the core and library components. Direct native registry imports still require compiler work.

```noqeri
import "noqeri/ui" as ui
route "/" {
    main class: "nui-root" {
        ui.NativeModal("account", "Open account", "Account", "Edit your preferences")
        ui.AutocompleteThree("Country", "country", "Kenya", "Uganda", "Tanzania")
        ui.NativeBarChartThree("Sales", "100", "Jan", "12", "Feb", "30", "Mar", "20")
    }
}
```

## Native functionality
See [advanced controls](docs/ADVANCED.md), [component inventory](docs/COMPONENTS.md), [catalog](docs/CATALOG.md), and [composition](docs/COMPOSITION.md). Native dialogs and popovers, select and datalist, date fields, CSS carousel, meter charts, local editing and CSS animations work without a client runtime where supported by the browser. Native server actions manage sessions; pure Noqeri data helpers are available to server handlers. The library is not yet an exact feature-for-feature replacement for Mantine or shadcn/ui.

## Verification
```sh
NOQERI_SOURCE=../Noqeri bash scripts/test-native.sh
```
The browser smoke test runs with JavaScript disabled. No equivalent performance benchmark has been measured yet.

## Package
```sh
noqeri pkg pack . dist/noqeri-components-0.0.4.ndl
```
New versions must be published separately to preserve immutable releases.

## Licensing
Noqeri UI and pinned vendor modules are MIT, with attribution in vendor/README.md. Core components loaded from the compiler remain Apache-2.0.

## Smooth navigation

`MotionLink` uses a regular accessible anchor with hover/press transitions. For same-document zero-JS switching, put `RoutePanel` components (unique IDs) inside a `nui-route-deck` and link to their fragments. The first panel is default; older browsers display all content. For normal route URLs, run `bash scripts/native.sh build-soft /tmp/nui-soft examples/smooth-navigation/main.noqeri` with a compiler supporting build-soft. This emits pre-rendered HTML and a dependency-free browser JS router (not zero browser JS). Use `build` instead for the strict zero-JS path with browser-native cross-document transitions where supported. Both modes use CSS motion and honor reduced-motion settings. Deploy soft output at the origin root.
