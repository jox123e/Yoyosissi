export default {
  async fetch(request) {
    const url = new URL(request.url);
    const targetUrl = "https://generativelanguage.googleapis.com" + url.pathname + url.search;

    const newRequest = new Request(targetUrl, {
      method: request.method,
      headers: request.headers,
      body: request.body
    });

    return fetch(newRequest);
  }
};
