import { test, expect } from "@playwright/test";

const url = "https://www.zeffy.com/en-CA/ticketing/ottawa-healthcare-networking-event";
for (const language of ["en", "ar"] as const) {
  test(`Ottawa event posters, details and registration (${language})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(lang => localStorage.setItem("shams-language", lang), language);
    await page.clock.install({ time: new Date("2026-12-05T15:00:00Z") });
    await page.goto("/");
    const section = page.locator("#ottawa-event");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toHaveCount(1);
    await section.locator("summary").click();
    await expect(section.locator("details")).toHaveAttribute("open", "");
    await section.locator("summary").click();
    for (let i = 1; i <= 2; i++) {
      await section.getByRole("button", { name: `${language === "ar" ? "تكبير الملصق" : "Enlarge poster"} ${i}` }).click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      await expect(dialog.locator("a")).toHaveAttribute("href", url);
      await expect.poll(() => dialog.locator("img").evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
      await page.keyboard.press("Escape");
    }
    await page.context().route("https://www.zeffy.com/**", route => route.fulfill({ status: 200, body: "Registration destination" }));
    const popupPromise = page.waitForEvent("popup");
    await section.getByRole("link").first().click();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    expect(popup.url()).toBe(url);
  });
}