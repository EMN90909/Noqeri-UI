# Noqeri UI

A **Noqeri-native UI system** combining **185 Noqeri UI components** with **20 Noqeri core components**, plus five pinned and directly imported native libraries from [Noqeri Registry](https://github.com/EMN90909/noqeri-registry).

**No JavaScript, TypeScript, Node.js, npm or frontend runtime dependency** is used by default to build the native static pages or perform the server-driven demo actions. No JSX, React or CSS framework required. The native compiler generates browser-standard HTML and CSS.

> Release: **0.0.3 experimental**. Native Noqeri component rendering is presently a C++ bootstrap feature. True `import "noqeri/components"` resolution in the native web DSL is **not yet supported**. The supported approach uses Noqeri's `NOQERI_WEB_UI_PATH` to load the component bundle. The CLI, registry utility imports and compiler are distinct language frontends.

## Build a static Noqeri UI site

Build [Noqeri](https://github.com/EMN90909/Noqeri)'s native compiler first:

```sh
cmake -S ../Noqeri -B ../Noqeri/build -DCMAKE_BUILD_TYPE=Release -DNOQERI_GRAPHICS_PORTABLE_BUILD=ON
cmake --build ../Noqeri/build --target noqeri-web noqeri -j2

NOQERI_SOURCE=../Noqeri bash scripts/native.sh build ./dist/native
# Or compile your own application using the same Noqeri UI components:
NOQERI_SOURCE=../Noqeri bash scripts/native.sh build ./dist/my-app ./my-app/main.noqeri
```

The output includes `index.html`, `components/index.html`, `forms/index.html` and `theme.css`. Serve the directory from any static host. There are **no generated JavaScript files**.

For a fully native no-JavaScript action server **on localhost only**:

```sh
NOQERI_SOURCE=../Noqeri bash scripts/native.sh serve 8080
# Serve your own Noqeri application with native form/button actions:
NOQERI_SOURCE=../Noqeri bash scripts/native.sh serve 8080 ./my-app/main.noqeri
```

`serve-app` runs a native server with regular HTML POSTs, CSRF protection and per-session state. It is an experimental **local development server**, not production-hardened.

## Component example

The `NOQERI_WEB_UI_PATH` loader assembles Noqeri's existing UI (`Core*` names) plus the Noqeri-UI definitions. App code uses the supported core import syntax:

```noqeri
import "noqeri/ui" as ui

route "/" {
    main class: "nui-root" {
        div class: "nui-container nui-stack" {
            ui.CoreHeading("Hello from Noqeri core")
            ui.PageHeader("WELCOME", "Noqeri UI", "Built without JavaScript")
            ui.Card("Native UI", "Responsive styles and semantic HTML")
            ui.AccordionItem("FAQ", "Browser-native disclosure")
            ui.BadgeSuccess("Ready")
        }
    }
}
```

To build your own app, pass the directory containing `main.noqeri` or the `.noqeri` source file as the third argument. The script injects the UI stylesheet using native `style """..."""` syntax. See `examples/native-actions/main.noqeri` for genuinely functional server-driven form and button actions.

## Imported ecosystem libraries

Ordinary Noqeri source `src/ecosystem.noqeri` **imports and wraps** the pinned `.noqeri` files:

| Source | Pinned | Implemented native functions |
|---|---|---|
| `noqeri/dom` | 0.1.1 | `uiValidId`, `uiValidTag` |
| `noqeri/html` | 0.1.1 | `uiEscapedSize`, `uiEscapeText`, `uiValidAttribute` |
| `noqeri/tailwind` | 0.1.1 | `uiValidClass`, `uiClassVariantCount`, `uiClassJoin` |
| `noqeri/router` | 0.1.1 | `uiValidRoute`, `uiRouteMatches` |
| `noqeri/json` | 0.1.1 | `uiValidJsonNumber`, `uiJsonQuote` |

These are **native language helpers**. The Tailwind registry module validates class names; it is not the Tailwind CSS framework. The DOM module exposes extern host calls, but the library does not claim a browser DOM host is available without wiring it up. Browser markup is rendered by Noqeri's native web compiler.

The package includes the small native helper modules it uses under `vendor/`, so installing the component package is self-contained and does not create a hidden dependency on a different `noqeri/json` API. The reused original modules are MIT licensed, with upstream attribution in `vendor/README.md`.

## Components and design

All existing native components plus the new 0.3 primitive layer (`Box`, `Container`, `Stack`, `Group`, responsive grids, button variants, card sections, `Disclosure`, `UiDialog`, tabs, avatars and motion wrappers) are available through the assembled library. See [component inventory](docs/COMPONENTS.md) and [design system](docs/DESIGN_SYSTEM.md). Design uses CSS custom properties, responsive layout utilities, focus visibility, semantic form elements, dark mode variables and reduced-motion handling.

Native-only interactions now include accessible disclosure panels, CSS-only color-mode selection, a mobile navigation menu, breadcrumbs and pagination. A real button/form server-action POST regression verifies state changes and CSRF replay rejection.

Not claimed: client-only reactive dialogs, custom focus traps, portalled popovers, keyboard-complete comboboxes or arbitrary component event callbacks. Static `Button()` displays a button, but to make an action work in native server mode use a native `button on.click` in your view.

## Test

```sh
NOQERI_SOURCE=../Noqeri bash scripts/test-native.sh
```

CI runs Noqeri's actual native compiler, validates output contains no JavaScript, tests registry helper imports and checks compiler compatibility.

## Registry

Package: `noqeri/components@0.0.3`. The registry is source-index-backed; publication requires a separate versioned package and index update; this repository commit alone is not a registry release. **Package installation alone does not yet resolve native web component imports.** Use the native bundling approach above until that compiler limitation is addressed.

## Licensing

New Noqeri-UI components and styles: MIT (`LICENSE`). Registry modules: MIT per upstream license. Noqeri core UI components are loaded from the installed Noqeri compiler source at build time and remain **Apache-2.0**. Do not relicense core sources when redistributing compiled or combined libraries.

## 0.4 expansion

47 new native exports: labeled forms, segmented radio controls, route navigation, search forms, table and statistic patterns, notification cards, disclosure patterns and application layouts. See the [new catalog](docs/CATALOG.md) and [composition guide](docs/COMPOSITION.md). Preview with `bash scripts/native.sh build ./dist/catalog ./examples/catalog/main.noqeri`. Existing 0.3 APIs remain intact.

## Optional advanced browser adapter

See [advanced interactive components](docs/ADVANCED.md). Explicit opt-in adds one first-party browser ES module; the native build remains JavaScript-free. This is not full Mantine parity. Scroll virtualization is available for fixed-height text rows. The catalog, installation script, and cross-browser smoke suite are included. Registry publication is separate.

## SDK packaging

`noqeri pkg pack . dist/noqeri-components-0.0.3.ndl`

Install the exact requested version using `noqeri pkg add noqeri/components@0.0.3` after publication. Existing higher-numbered releases remain unchanged.
