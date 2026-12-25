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
      viewport: { width: 430, height: 932 },
      hasTouch: true,
    });
    const open = async () => {
      const p = await c.newPage();
      p.setDefaultTimeout(5000);
      p.on("pageerror", console.error);
      await p.goto(url);
      await p.getByText("Młody Kong").waitFor();
      return p;
    };
    let p = await open();
    const click = async (name) =>
      p.getByRole("button", { name, exact: true }).click();
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: "/tmp/" + engine.name() + ".png" });
    await click("Ustawienia");
    await p.getByText("Gotowe do gry offline", { exact: true }).waitFor();
    await click("Kong");
    await click("Dodaj aktywność");
    await click("Zapisz aktywność");
    await p.getByText("60 / 72 XP").waitFor();
    await p.getByText("55 / 100").waitFor();
    await click("Ustawienia");
    await p.locator("[type=password]").fill("syntetyczny");
    const [download] = await Promise.all([
      p.waitForEvent("download"),
      click("Pobierz kopię"),
    ]);
    const path = await download.path();
    await click("Trening");
    await p.locator("button.panel").first().click();
    p.on("dialog", (d) => d.accept());
    await click("Usuń wpis");
    await p.getByText(/Twój pierwszy wpis/).waitFor();
    await click("Ustawienia");
    await p.locator("[type=password]").fill("syntetyczny");
    await p.locator("[type=file]").setInputFiles(path);
    await p.getByText("Zapisano na urządzeniu").waitFor();
    await p.close();
    await c.setOffline(true);
    for (let i = 0; i < 10; i++) {
      p = await open();
      await p.getByText("60 / 72 XP").waitFor();
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      await p.close();
    }
    p = await open();
    for (let i = 0; i < 8; i++) {
      const loaded = await p.evaluate(async (i) => {
        const el = document.querySelector(".hero");
        el.className = "hero stage-" + i;
        const src =
          getComputedStyle(el).backgroundImage.match(
            /url\(["']?([^"')]+)/,
          )?.[1];
        if (!src?.endsWith("kong-" + i + ".webp")) return false;
        const img = new Image();
        img.src = src;
        await img.decode();
        return img.naturalWidth === 623;
      }, i);
      assert(loaded, "Offline portrait " + i);
    }
    await p.close();
    console.log(engine.name(), "8 portraits offline OK");
    console.log(engine.name(), "backup + 10 offline page opens OK");
  } finally {
    await b.close();
  }
}
