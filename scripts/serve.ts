const contentTypes: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8"
};

const server = Bun.serve({
  port: Number(process.env.PORT || 4173),
  async fetch(request) {
    const url = new URL(request.url);
    const pathname = url.pathname === "/" ? "/index.html" : url.pathname;
    const filePath = `.${pathname}`;
    const file = Bun.file(filePath);

    if (!(await file.exists())) {
      return new Response("Not found", { status: 404 });
    }

    const extension = pathname.slice(pathname.lastIndexOf("."));

    return new Response(file, {
      headers: {
        "content-type": contentTypes[extension] ?? "application/octet-stream"
      }
    });
  }
});

console.log(`Nyx demo status page running at http://localhost:${server.port}`);
