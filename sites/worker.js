export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);

    if (response.status !== 404 || request.method !== 'GET') {
      return response;
    }

    const url = new URL(request.url);
    const accept = request.headers.get('accept') || '';

    // Only send page requests to the app shell. Missing files stay 404.
    if (!accept.includes('text/html') || /\.[a-z0-9]+$/i.test(url.pathname)) {
      return response;
    }

    const shell = await env.ASSETS.fetch(new Request(new URL('/', url), request));
    return new Response(shell.body, {
      status: 200,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-cache',
      },
    });
  },
};
