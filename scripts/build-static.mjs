import { cp, rm } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const source = join(root, "public", "restored");
const target = join(root, "dist");

await rm(target, { force: true, recursive: true });
await cp(source, target, { recursive: true });

console.log("Static site copied to dist");
