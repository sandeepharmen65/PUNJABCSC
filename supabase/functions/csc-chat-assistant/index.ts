Deno.serve(() => new Response(JSON.stringify({ error: "This assistant endpoint is retired." }), {
  status: 410,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
}));
