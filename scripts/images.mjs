#!/usr/bin/env node
// Builds the web-size variants of the real photographs in assets/source.
// Run after adding a new photo: node scripts/images.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "assets/source";
const OUT = "public/images";
const PHOTOS = {
  // source file -> output stem (each gets 640 and 960 widths and its own width as webp, and one jpg as the fallback)
  "2a117f7a29784e615099d9512722c00f.jpg": "mateusz-siedzi",
  "6c5af687c5cf87ac3c889be3e6ee4fee.jpg": "mateusz-stoi",
};
const WIDTHS = [640, 960, 1280, 1600];
// One white-balance step for both portraits: the studio's violet-grey light pulled to a neutral warm grey,
// so the backdrop meets the site's paper. Global temperature only; the person is not retouched.
const WARM = [1.03, 0.992, 0.945];

fs.mkdirSync(OUT, { recursive: true });
for (const [file, stem] of Object.entries(PHOTOS)) {
  const input = path.join(SRC, file);
  const meta = await sharp(input).metadata();
  console.log(`${file}: ${meta.width}x${meta.height}`);
  for (const w of [...WIDTHS.filter((v) => v < meta.width), meta.width]) {
    await sharp(input).linear(WARM, [0, 0, 0]).resize({ width: w }).webp({ quality: 82 }).toFile(path.join(OUT, `${stem}-${w}.webp`));
  }
  await sharp(input).linear(WARM, [0, 0, 0]).resize({ width: Math.min(1280, meta.width) }).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(OUT, `${stem}.jpg`));
  const o = await sharp(path.join(OUT, `${stem}.jpg`)).metadata();
  console.log(`  -> ${stem}.jpg ${o.width}x${o.height}`);
}
