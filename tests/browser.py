import os
import re
from playwright.sync_api import sync_playwright, expect

with sync_playwright() as p:
    for name in ("chromium", "firefox", "webkit"):
        browser = getattr(p, name).launch()
        page = browser.new_page(java_script_enabled=False)
        page.goto(os.environ.get("NUI_TEST_URL", "http://127.0.0.1:8173/"))
        expect(page.locator("script")).to_have_count(0)
        expect(page.get_by_role("heading", name="Advanced Noqeri UI — native controls")).to_be_visible()
        # Chromium in the pinned test suite supports declarative dialog commands.
        # For engines that do not support them, verify the visible fallback.
        if name == "chromium":
            page.get_by_role("button", name="Open modal").click()
            expect(page.locator("dialog#account-dialog[open]")).to_be_visible()
            page.keyboard.press("Escape")
            expect(page.locator("dialog#account-dialog[open]")).to_have_count(0)
            expect(page.get_by_role("button", name="Open modal")).to_be_focused()
            page.get_by_role("button", name="Open drawer").click()
            expect(page.locator("dialog#settings-drawer[open]")).to_be_visible()
            page.locator("#settings-drawer").get_by_role("button",name="Close").click()
            expect(page.locator("dialog#settings-drawer[open]")).to_have_count(0)
        else:
            fallback=page.locator(".nui-native-control").first.locator("details")
            fallback.locator("summary").click()
            expect(fallback.locator("p")).to_be_visible()
        page.get_by_role("button",name="Open popover").click()
        expect(page.locator("#info-popover")).to_be_visible()
        page.locator("#info-popover").get_by_role("button",name="Dismiss").click()
        expect(page.locator("#info-popover")).not_to_be_visible()
        page.locator("#country").select_option("Uganda")
        expect(page.locator("#country")).to_have_value("Uganda")
        page.locator("#country-search").fill("Uganda")
        expect(page.locator("#country-search")).to_have_value("Uganda")
        expect(page.locator("#country-search-options option")).to_have_count(3)
        page.locator("#start").fill("2027-01-01")
        page.locator("#end").fill("2027-01-03")
        expect(page.locator("#end")).to_have_value("2027-01-03")
        page.locator("#notes").fill("No script editing")
        expect(page.locator("#notes")).to_have_value("No script editing")
        page.locator("#local-editor").fill("Editable without script")
        expect(page.locator("#local-editor")).to_have_text("Editable without script")
        page.locator(".nui-meter-detail").nth(1).locator("summary").click()
        expect(page.locator(".nui-meter-detail").nth(1).locator("meter")).to_be_visible()
        page.get_by_role("link",name="2",exact=True).click()
        expect(page).to_have_url(re.compile(r"#highlights-2$"))
        page.get_by_role("button",name="Open command menu").click()
        expect(page.locator("#commands").get_by_role("link",name="Billing")).to_be_visible()
        page.locator("#commands").get_by_role("button",name="Dismiss").click()
        expect(page.locator("#commands")).not_to_be_visible()
        browser.close()
        print(name + ": no-script smoke passed")
