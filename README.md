# Noqeri UI

Noqeri-native UI library with **204 component declarations** and the SDK's core UI. Zero JavaScript, .mjs, TypeScript, Node.js, npm, hydration or browser framework in shipped source and rendered output. The compiler generates standard HTML and CSS; advanced interactions use browser-native controls and native server actions.

> Development version 0.0.5. The previously published 0.0.3 archive is immutable and still contains the old optional adapter. This source revision has not been published to Nodules.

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
See [advanced controls](docs/ADVANCED.md), [component inventory](docs/COMPONENTS.md), [catalog](docs/CATALOG.md), and [composition](docs/COMPOSITION.md). Native dialogs and popovers, select and datalist, date fields, CSS carousel, meter charts, local editing and CSS animations work without a client runtime where supported by the browser. Native server actions manage sessions; pure Noqeri data helpers are available to server handlers. The library is not yet an exact feature-for-feature replacement for Mantine or shadcn/ui. The 0.5 layer adds announcement bars, icon/button groups, segmented controls, metric grids, responsive tables, toasts, steppers, skeleton tables and donut metrics while keeping semantics, focus-visible styles, forced-colors support and reduced-motion behavior explicit.

## Verification
```sh
NOQERI_SOURCE=../Noqeri bash scripts/test-native.sh
```
The browser smoke test runs with JavaScript disabled. No equivalent performance benchmark has been measured yet.

## Package
```sh
noqeri pkg pack . dist/noqeri-components-0.0.5.ndl
```
New versions must be published separately to preserve immutable releases.

## Licensing
Noqeri UI and pinned vendor modules are MIT, with attribution in vendor/README.md. Core components loaded from the compiler remain Apache-2.0.
