export const config = { runtime: 'edge' };

export default async (req) => {
  const url = new URL(req.url);
  url.host = 'openrouter.ai'; // 目标地址

  const headers = new Headers(req.headers);
  headers.set('host', 'openrouter.ai');
//headers.set('HTTP-Referer', 'https://s.com'); // OpenRouter 必需
  headers.set('X-Title', 'Vercel Proxy');

  return fetch(url.toString(), {
    method: req.method,
    headers: headers,
    body: req.body,
    redirect: 'follow'
  });
};
