#!/usr/bin/env bun
// Regenerates `release-workspace/` (package names `gpui-fast`, `gpui-fast-platform`,
// ...) from the current checkout so git consumers can use path/patch dependencies.
import { rmSync } from "node:fs";
import { resolve } from "node:path";
import { prepare } from "./prepare-release";

const tag = process.argv[2] ?? "v0.1.25";
const dest = resolve(import.meta.dir, "../release-workspace");
const tmp = resolve(import.meta.dir, "../target/release-workspace");
rmSync(dest, { recursive: true, force: true });
prepare(
  (await import("./release-common")).readConfig(),
  tag.replace(/^v/, ""),
  tmp,
);
await Bun.$`cp -r ${tmp} ${dest}`;
rmSync(tmp, { recursive: true, force: true });
console.log(`Updated ${dest}`);
