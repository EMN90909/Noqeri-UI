# Composition and theming

Use ordinary HTML elements in native Noqeri views to compose arbitrary children. The existing empty layout component helpers are preserved for compatibility; use CSS classes on elements for child composition.

```noqeri
import "noqeri/ui" as ui
route "/" {
    main class: "nui-root nui-theme-blue" {
        div class: "nui-container nui-app-shell" {
            nav class: "nui-sidebar-layout" aria_label: "Main" {
                ui.ActiveNavLink("Overview", "/")
                ui.NavLink("Settings", "/settings")
            }
            section class: "nui-stack" {
                ui.PageHeader("WORKSPACE", "Overview", "Your account")
                div class: "nui-auto-grid" {
                    ui.StatTrend("Revenue", "$12,450", "Up 8%")
                    ui.StatTrend("Orders", "248", "Up 12%")
                }
                ui.DataTableTwo("Inventory", "Item", "Stock", "Pens", "12", "Books", "7")
            }
        }
    }
}
```

Theme classes: `nui-theme-neutral`, `nui-theme-blue`, `nui-theme-green`, and existing `nui-theme-dark`. Define custom CSS variables in your same-origin stylesheet. Default theme remains compatible with the original Noqeri palette. The spacing scale uses 4, 8, 12, 16, 24, 32 and 48 px at the default root font size. CSS helpers include responsive shell, grid, cluster, scroll area, aspect ratio, sticky header, truncate and reduced-motion-safe entry animation.

## Test and preview

```sh
NOQERI_SOURCE=../Noqeri bash scripts/native.sh build ./dist/catalog ./examples/catalog/main.noqeri
NOQERI_SOURCE=../Noqeri bash scripts/test-native.sh
```

Use native server actions for mutations and validate all inputs on the server. Do not use static button components as event handlers. Test with keyboard, touch and screen readers; automated markup smoke tests are not a WCAG certification.
