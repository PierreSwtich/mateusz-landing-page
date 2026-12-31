#!/usr/bin/env node
// The share card, public/og.jpg: the top of the home page at 1200x630. Run with a server up: node scripts/og.mjs http://localhost:3000
import puppeteer from "puppeteer-core";
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
await page.setViewport({ width: 1200, height: 630 });
await page.goto(process.argv[2] ?? "http://localhost:3000", { waitUntil: "networkidle2" });
await page.addStyleTag({ content: ".top__links, .top__action, .hero__do, nextjs-portal { display: none !important; }" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/og.jpg", type: "jpeg", quality: 86 });
await browser.close();
