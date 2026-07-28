export default {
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
