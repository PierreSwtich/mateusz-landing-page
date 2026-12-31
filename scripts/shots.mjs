#!/usr/bin/env node
// Review screenshots of any url: node scripts/shots.mjs <outDir> <baseUrl> [route ...]
// Desktop fold and full page at 1440, phone fold and full page at 390, and the phone menu open.
import puppeteer from "puppeteer-core";
import fs from "node:fs";
const [out, base, ...routes] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe",
  args: ["--hide-scrollbars"],
});
for (const route of routes.length ? routes : ["/"]) {
  const name = route.replaceAll("/", "_").replace(/^_|_$/g, "") || "home";
  for (const [label, width, height] of [["d", 1440, 900], ["m", 390, 844]]) {
    const page = await browser.newPage();
    page.on("pageerror", (e) => console.log(`${route} ${label} pageerror: ${e.message}`));
    page.on("console", (m) => m.type() === "error" && console.log(`${route} ${label} console: ${m.text()}`));
    await page.setViewport({ width, height, deviceScaleFactor: 1, isMobile: label === "m", hasTouch: label === "m" });
    await page.goto(new URL(route, base).href, { waitUntil: "networkidle2", timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      scrollTo(0, 0); await new Promise((r) => setTimeout(r, 500));
    });
    await page.screenshot({ path: `${out}/${name}-${label}-fold.png` });
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 0) console.log(`${route} ${label} overflows by ${over}px`);
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = height, i = 1; y < total && i < 16; y += height, i++) {
      await page.evaluate((v) => scrollTo({ top: v, behavior: "instant" }), y);
      await new Promise((r) => setTimeout(r, 350));
      await page.screenshot({ path: `${out}/${name}-${label}-${String(i).padStart(2, "0")}.png` });
    }
    if (label === "m" && (await page.$("header details > summary"))) {
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.click("header details > summary");
      await new Promise((r) => setTimeout(r, 700));
      await page.screenshot({ path: `${out}/${name}-m-menu.png` });
    }
    await page.close();
  }
}
await browser.close();
