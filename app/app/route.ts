// /app/ - one link for ads and QR codes that opens the right app store.
// iPhone and iPad go to the App Store, Android goes to Google Play,
// anything else (desktop) goes to Speedy's Linktree, which lists both.

const APP_STORE = "https://apps.apple.com/my/app/speedy-car-wash/id1565298898";
const GOOGLE_PLAY =
  "https://play.google.com/store/apps/details?id=my.trilobyte.speedycarwash";
const FALLBACK = "https://linktr.ee/speedycarwashkk";

export function GET(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";

  let target = FALLBACK;
  if (/iPhone|iPad|iPod/i.test(ua)) target = APP_STORE;
  else if (/Android/i.test(ua)) target = GOOGLE_PLAY;

  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      "Cache-Control": "no-store",
      Vary: "User-Agent",
      "X-Robots-Tag": "noindex",
    },
  });
}
