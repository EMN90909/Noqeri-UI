# Native advanced UI — zero browser scripts
The JavaScript adapter has been removed. All shipped views use Noqeri source, native compiler output, HTML and CSS. There is no Node.js, npm, browser framework, hydration, .js or .mjs asset. Native server actions use regular HTTP forms and per-session state.

## Build
Use compiler commit 74559718d5e7bab7af986d225898b3daf480f0e3 (Noqeri PR #152) or a compatible newer compiler. Build the SDK's native web tools, then:

```sh
NOQERI_SOURCE=../Noqeri bash scripts/native.sh build ./dist/advanced ./examples/advanced/main.noqeri
python3 -m http.server 8173 --directory ./dist/advanced
```
The old build-enhanced.sh name is a compatibility alias for the same script-free native build.

| Capability | Native implementation and limitation |
|---|---|
| Modal and drawer | HTML dialog with declarative button commands; browser-dependent, inline disclosure alternative provided |
| Popover and command menu | HTML popover target, native dismissal; command menu is a link menu; the native-data demo adds server-rendered substring search |
| Tooltip | CSS focus and hover, accessible description for NativeTooltip; no Escape-specific dismissal |
| Select and autocomplete | Native select type-ahead and datalist suggestions; not an arbitrary client combobox |
| Date range | Native inputs; server must call uiDateRangeValid to validate order |
| Chart | Native meters and keyboard-operable disclosure; nonnegative, bounded data, no live canvas/zoom |
| Carousel | CSS scroll snap and anchor links; no autoplay |
| Editor | Form textarea and local contenteditable; no WYSIWYG toolbar, serialization or persistence |
| Table | Semantic sticky-header table and native dataset row windows with server-side sorting, substring filtering and pagination. No automatic client-scroll virtualization or arbitrary database binding |
| State | Native server actions, regular form submissions; no arbitrary client-side reactive signal |
| Animation | CSS entry/scroll timelines where supported, with reduced-motion fallback |
| Composition | Existing HTML composition; component slots are still separate compiler work |

`src/data.noqeri` exposes pure Noqeri helpers for server code. Numeric index sorting is stable insertion sort for bounded pages; filter matching is ASCII case-insensitive; page bounds and date validation use integer arithmetic. The view compiler also supports native dataset row windows; see the working server-side inventory and command search example. For arbitrary database-backed data, applications must wire their own server queries. This is not an exact Mantine/shadcn replacement.

Run the native table and command-search example with `NOQERI_SOURCE=../Noqeri bash scripts/native.sh serve 8080 examples/native-data/main.noqeri`. The renderer sends at most five inventory rows per response, uses CSRF-protected form actions, and supports numeric/text sorting, filtering and pagination.

The browser cannot execute native desktop binaries, and WebAssembly alone has no direct DOM access. Full arbitrary offline client interactivity needs a browser host/runtime bridge; no such bridge is shipped or claimed here. No performance advantage is asserted without measuring equivalent workloads.

The Python Playwright test harness is development-only; it runs browser smoke tests with JavaScript disabled on Chromium, Firefox and WebKit. Native command support varies with browser versions. No Python server is required in production when using the native server path.

Declarative modal commands require Chrome/Chromium 135 or later (other engines have their own support versions). The pinned test harness uses Playwright 1.56 with Chromium 141; older engines must use the accessible inline fallback.
