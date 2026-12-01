# Advanced UI (experimental, opt-in)

The default native build stays JavaScript-free. For browser-only behavior, explicitly use the optional first-party ES module adapter, with no framework, npm, Node runtime or external CDN. This is not a Noqeri-to-Wasm backend and does not pretend to be pure Noqeri. It uses the browser DOM and same-origin CSP. Static hosting only; integration with the native reactive server is not provided.

```sh
bash scripts/build-enhanced.sh ./dist/advanced
python3 -m http.server 8173 --directory ./dist/advanced
```

Open http://localhost:8173. Native fallback markup remains available when using the normal compiler path.

| Component | Implemented |
|---|---|
| Modal and drawer | Native showModal, Escape, focus restoration |
| Popover | Native auto popover where supported, disclosure otherwise |
| Tooltip | Hover/focus, Escape and description association |
| SearchableSelect | Keyboard navigation, filtering, native select submission |
| DateRange | Two native date controls and range validation |
| PlainEditor | Markdown formatting tools and escaped text-node preview, not WYSIWYG |
| ChartBarThree | Interactive SVG bars, keyboard controls and semantic data table |
| CarouselThree | Manual previous/next, no autoplay |
| Advanced table | Client sorting, filtering, 50-row pagination and opt-in fixed-height scroll virtualization |
| Command palette | Searchable links and keyboard navigation |
| Reactive primitive | Browser adapter signal(initial), get/set/subscribe/unsubscribe |
| Motion | IntersectionObserver entry animation with reduced-motion respect |

Native component slots have a separate compiler pull request (Noqeri #151). Multi-series charts, full rich document editing and direct compiler package imports remain incomplete. For text-only fixed-height rows, set data_nui_table: "virtual"; use pagination for variable-height rows or interactive cells. Virtualization bounds mounted rows, not the original payload or in-memory dataset. The adapter uses textContent and DOM nodes, never interpolated innerHTML. Host apps must validate submitted data. Test coverage is a smoke suite, not an accessibility certification.

## Installation and packaging

```sh
bash scripts/ui-install.sh /path/to/app
```

Copies the library into a new app-local vendor directory, refusing overwrites. Build scripts and source stay together. For registry packaging use the Noqeri SDK's native package tooling and verify the .ndl against the registry before publishing; no archive is published by this change.
