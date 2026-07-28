import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const source = join(root, "public", "restored");
const target = join(root, "dist");

await rm(target, { force: true, recursive: true });
await cp(source, target, { recursive: true });
await mkdir(join(target, "server"), { recursive: true });
await mkdir(join(target, ".openai"), { recursive: true });
await cp(join(root, ".openai", "hosting.json"), join(target, ".openai", "hosting.json"));
await writeFile(
  join(target, "server", "index.js"),
  `export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const assetUrl = new URL(request.url);

    if (!url.pathname.includes(".") && !url.pathname.endsWith("/")) {
      assetUrl.pathname = url.pathname + "/index.html";
    }

    if (env.ASSETS?.fetch) {
      let response = await env.ASSETS.fetch(new Request(assetUrl, request));
      if (response.status !== 404) return response;
      response = await env.ASSETS.fetch(request);
      if (response.status !== 404) return response;
    }

    return new Response("Not Found", { status: 404 });
  }
};
`
);

console.log("Static site copied to dist");
