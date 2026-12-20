// Retain existing consent links. Do not forward auth codes, tokens, or record IDs.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/consent" || url.pathname.startsWith("/assets/") ||
        ["/favicon.svg", "/robots.txt"].includes(url.pathname)) {
      return env.ASSETS.fetch(request);
    }
    return new Response(null, {status:302, headers:{
      Location:"https://jobs.outvision.com/admin#inbox",
      "Referrer-Policy":"no-referrer", "Cache-Control":"no-store",
      "X-Robots-Tag":"noindex"
    }});
  }
};
