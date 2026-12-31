#!/usr/bin/env node
// Runs after `next build`. On Windows, Next writes its prefetch files as out/x/__next.x/__PAGE__.txt while the
// browser asks for out/x/__next.x.__PAGE__.txt, so every link prefetch would 404. This copies them to that name.
import fs from "node:fs";
import path from "node:path";
const flatten = (base, dir, name) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) flatten(base, p, `${name}.${e.name}`);
    else fs.copyFileSync(p, path.join(base, `${name}.${e.name}`));
  }
};
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === "_next") continue;
    const p = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) flatten(dir, p, e.name);
    else walk(p);
  }
};
if (fs.existsSync("out")) walk("out");
