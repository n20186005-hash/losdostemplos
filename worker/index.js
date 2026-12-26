// Cloudflare Worker: static assets and the retired weather endpoint.

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 0) Canonical host: redirect www -> apex and http -> https (P0 from SEO audit).
    //    The site canonicalizes to https://losdostemplos.com everywhere; unify the host here.
    const host = url.hostname;
    const proto = (request.headers.get('x-forwarded-proto') || url.protocol).replace(':', '');
    if (host.startsWith('www.') || proto === 'http') {
      const target = new URL(request.url);
      if (host.startsWith('www.')) target.hostname = host.replace(/^www\./, '');
      target.protocol = 'https:';
      return Response.redirect(target.toString(), 301);
    }

    // 1) Retired weather endpoint.
    if (url.pathname === '/api/weather') {
      return new Response(null, {
        status: 410,
        headers: { 'Cache-Control': 'no-store' },
      });
    }

    // 2) 站点根路径默认跳转到西班牙语首页
    if (url.pathname === '/') {
      return Response.redirect(new URL('/es', request.url), 302);
    }

    // 3) 静态资源（含扩展名直接命中）
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404) return response;

    // 4) 无扩展名的“漂亮 URL”回退：/es -> /es.html、/zh/privacy-policy -> /zh/privacy-policy.html
    if (!/\.[a-zA-Z0-9]+$/.test(url.pathname)) {
      const altUrl = new URL(request.url);
      altUrl.pathname = `${url.pathname.replace(/\/+$/, '')}.html`;
      const alt = await env.ASSETS.fetch(new Request(altUrl, request));
      if (alt.status !== 404) return alt;
    }

    // 5) 兜底 404 页
    return env.ASSETS.fetch(new URL('/404.html', request.url));
  },
};
