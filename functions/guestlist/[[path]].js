// mridulmerges.ca/guestlist/* serves the Cracked Cool Math Games story
// (guestlist.mridulmerges.ca) from the main domain, for networks that
// haven't picked up the subdomain yet.
const ORIGIN = "https://guestlist.mridulmerges.ca";

export async function onRequest({ request }) {
  const url = new URL(request.url);
  if (url.pathname === "/guestlist") return Response.redirect(url.origin + "/guestlist/" + url.search, 301);
  const target = ORIGIN + url.pathname.slice("/guestlist".length) + url.search;
  const res = await fetch(target, {
    method: request.method,
    headers: request.headers,
    body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body,
    redirect: "manual",
  });
  const out = new Response(res.body, res);
  const loc = res.headers.get("location");
  if (loc) {
    const l = new URL(loc, ORIGIN);
    if (l.origin === ORIGIN) out.headers.set("location", "/guestlist" + l.pathname + l.search);
  }
  return out;
}
