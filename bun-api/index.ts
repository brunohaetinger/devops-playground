import { serve } from "bun";

serve({
  port: 3000,
  fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return new Response("OK", { status: 200 });
    }
    return new Response("Hello via Bun!");
  },
});

console.log("Bun server listening on port 3000");
