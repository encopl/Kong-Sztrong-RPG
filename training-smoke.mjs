import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const url = process.env.URL || "http://localhost:4173/";
for (const engine of [chromium, webkit]) {
  const b = await engine.launch(
    engine === chromium && process.env.CHROME
      ? { executablePath: process.env.CHROME }
      : {},
  );
  try {
    const c = await b.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      timezoneId: "Europe/Warsaw",
    });
    let p = await c.newPage();
    const click = (name) =>
      p.getByRole("button", { name, exact: true }).click();
    const open = async () => {
      p.setDefaultTimeout(6000);
      p.on("pageerror", console.error);
      p.on("dialog", (d) => {
        console.log(d.message());
        d.accept();
      });
      await p.goto(url);
      await p.getByText("Młody Kong").waitFor();
    };
    await open();
    await click("Ustawienia");
    await p.getByText("Gotowe do gry offline", { exact: true }).waitFor();
    await click("Trening");
    await p.screenshot({ path: "/tmp/plans-" + engine.name() + ".png" });
    await p.locator(".start").first().click();
    await p.getByLabel("kg na hantel", { exact: true }).fill("12.5");
    await p.getByLabel("Powtórzenia").fill("10");
    await p.getByLabel("RIR · opcjonalnie").fill("2");
    await click("Zapisz serię");
    await p.locator(".watch").waitFor();
    await p.screenshot({ path: "/tmp/sets-" + engine.name() + ".png" });
    await p.close();
    await c.setOffline(true);
    p = await c.newPage();
    await open();
    await p.getByText("0 / 72 XP").waitFor();
    await click("Wznów trening");
    await p.locator(".watch").waitFor();
    await p
      .getByText(/12.5 kg × 10 powt./)
      .first()
      .waitFor();
    await click("Kopiuj ostatnią serię");
    await click("Zapisz serię");
    await click("Podsumuj trening (2)");
    await p.locator("input[type=time]").fill("00:00");
    await p.getByLabel("Minuty").fill("45");
    await click("Zakończ i zapisz");
    await p.locator(".start").first().waitFor();
    await click("Kong");
    await p.getByText("3 / 74 XP").waitFor();
    await click("Trening");
    await p.locator(".start").first().click();
    await p.getByText(/Poprzednio/).waitFor();
    assert.equal(await p.locator(".chip").count(), 2);
    await click("Porzuć szkic");
    await p.locator(".start").first().waitFor();
    await p.setViewportSize({ width: 320, height: 680 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    console.log(
      engine.name(),
      "saved sets, timer, offline resume, XP, comparison OK",
    );
  } finally {
    await b.close();
  }
}
