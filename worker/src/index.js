/** Host router: aiN.altaimobile.com -> /aiN/* ; /images/* shared */
export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      const host = (request.headers.get("host") || url.hostname || "").split(":")[0].toLowerCase();
      let site = "ai1";
      const m = host.match(/^ai(\d+)\.altaimobile\.com$/);
      if (m) site = `ai${Number(m[1])}`;
      else if (url.searchParams.get("site")) site = url.searchParams.get("site");

      let pathname = url.pathname;
      if (pathname === "/") pathname = "/index.html";
      if (pathname.includes("..")) return new Response("Bad path", { status: 400 });

      if (!env.ASSETS) {
        return new Response("ASSETS binding missing", { status: 500 });
      }

      const assetPath = pathname.startsWith("/images/") ? pathname : `/${site}${pathname}`;
      const assetUrl = new URL(assetPath, url.origin);
      let res = await env.ASSETS.fetch(assetUrl);
      if (res.status === 404 && !pathname.includes(".")) {
        res = await env.ASSETS.fetch(new URL(`/${site}${pathname.replace(/\/?$/, "/")}index.html`, url.origin));
      }
      const headers = new Headers(res.headers);
      headers.set("x-altaimobi-site", site);
      headers.set("x-asset-path", assetPath);
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
    } catch (err) {
      return new Response(String(err && err.stack || err), { status: 500, headers: { "content-type": "text/plain; charset=utf-8" } });
    }
  },
};
