var blogredirect_worker_default = {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;
    const pageMatch = path.match(/^\/page\/(\d+).*/);
    if (pageMatch !== null && pageMatch.length > 1) {
      const newURL = new URL(`/blog/${pageMatch[1]}`, "https://mbell.dev");
      return Response.redirect(newURL, 301);
    }
    const newURL = new URL(`/post${url.pathname}`, "https://mbell.dev");
    return Response.redirect(newURL, 301);
  },
};
export { blogredirect_worker_default as default };
