// /app/ - one link for ads and QR codes that opens the right app store.
// iPhone and iPad go to the App Store, Android goes to Google Play,
// anything else (desktop) goes to Speedy's Linktree, which lists both.

const APP_STORE = "https://apps.apple.com/my/app/speedy-car-wash/id1565298898";
const GOOGLE_PLAY =
  "https://play.google.com/store/apps/details?id=my.trilobyte.speedycarwash";
const FALLBACK = "https://linktr.ee/speedycarwashkk";

// Link preview bots (Meta, WhatsApp) get a small page with Speedy's own title
// and image, so ad and chat previews do not show Linktree.
const PREVIEW_BOT = /facebookexternalhit|Facebot|meta-externalagent|WhatsApp|Twitterbot|TelegramBot|Slackbot|LinkedInBot/i;

const PREVIEW_HTML = `<!doctype html>
<html lang="ms"><head><meta charset="utf-8">
<title>Speedy Car Wash App</title>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Speedy Car Wash">
<meta property="og:title" content="Speedy Car Wash App">
<meta property="og:description" content="Top up pertama RM10, dapat 1 cucian biasa PERCUMA. Muat turun di App Store dan Google Play.">
<meta property="og:image" content="https://speedy-car-wash-sigma.vercel.app/opengraph-image/">
<meta name="robots" content="noindex">
</head><body><p>Speedy Car Wash App: <a href="${APP_STORE}">App Store</a> | <a href="${GOOGLE_PLAY}">Google Play</a></p></body></html>`;

export function GET(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";

  if (PREVIEW_BOT.test(ua)) {
    return new Response(PREVIEW_HTML, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        Vary: "User-Agent",
        "X-Robots-Tag": "noindex",
      },
    });
  }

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
