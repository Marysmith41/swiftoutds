Deno.serve(() => {
  return Response.redirect("https://google.com", 302);
});
