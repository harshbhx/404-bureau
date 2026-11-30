// Serves static assets first. Anything that matches no file lands here:
// answer with a randomly chosen lost-page design and a real HTTP 404.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/random") {
      const list = await (await env.ASSETS.fetch(new URL("/designs.json", url))).json();
      const pick = list[Math.floor(Math.random() * list.length)];
      return Response.redirect(new URL("/d/" + pick.slug, url).toString(), 302);
    }
    const list = await (await env.ASSETS.fetch(new URL("/designs.json", url))).json();
    const pick = list[Math.floor(Math.random() * list.length)];
    const page = await env.ASSETS.fetch(new URL("/d/" + pick.slug, url));
    const headers = new Headers(page.headers);
    headers.set("cache-control", "no-store");
    headers.set("x-robots-tag", "noindex");
    headers.set("x-lost-design", pick.slug);
    return new Response(request.method === "HEAD" ? null : page.body, { status: 404, headers });
  },
};
