#!/usr/bin/env node
// Builds the web-size variants of the real photographs in public/images/source.
// Run after adding a new photo: node scripts/images.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "public/images/source";
const OUT = "public/images";
const PHOTOS = {
  // source file -> output stem (each gets 640, 960, 1280, 1600 widths as webp + jpg fallback at 1280)
  "2a117f7a29784e615099d9512722c00f.jpg": "mateusz-siedzi",
  "6c5af687c5cf87ac3c889be3e6ee4fee.jpg": "mateusz-stoi",
};
const WIDTHS = [640, 960, 1280, 1600];

fs.mkdirSync(OUT, { recursive: true });
for (const [file, stem] of Object.entries(PHOTOS)) {
  const input = path.join(SRC, file);
  const meta = await sharp(input).metadata();
  console.log(`${file}: ${meta.width}x${meta.height}`);
  for (const w of WIDTHS) {
    if (w > meta.width) continue;
    await sharp(input).resize({ width: w }).webp({ quality: 82 }).toFile(path.join(OUT, `${stem}-${w}.webp`));
  }
  await sharp(input).resize({ width: Math.min(1280, meta.width) }).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(OUT, `${stem}.jpg`));
  const o = await sharp(path.join(OUT, `${stem}.jpg`)).metadata();
  console.log(`  -> ${stem}.jpg ${o.width}x${o.height}`);
}
// logo: the JM mark, trimmed, as png and svg-less fallback
const logo = path.join(SRC, "032110c9b4313972071109cfa05803ff.png");
await sharp(logo).trim().resize({ height: 160 }).png().toFile(path.join(OUT, "jm-znak.png"));
console.log("logo -> jm-znak.png");
