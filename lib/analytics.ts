export const ANALYTICS_ORIGIN = "https://analytics.hugoogb.dev";

declare global {
  interface Window {
    umami?: { track: (event: string) => void };
  }
}

const BOOK_PATH = /(\/dashboard\/library\/)[^/?#]+/;

type Payload = { url?: string; referrer?: string; title?: string };

function withCampaign(pageUrl: string): string {
  const url = new URL(pageUrl, window.location.origin);
  for (const [key, value] of new URLSearchParams(window.location.search)) {
    if (key.startsWith("utm_")) url.searchParams.set(key, value);
  }
  return url.toString();
}

export function cleanVisit(_type: string, payload: Payload): Payload {
  const isBook = BOOK_PATH.test(payload.url ?? "");
  return {
    ...payload,
    url: payload.url && withCampaign(payload.url.replace(BOOK_PATH, "$1book")),
    referrer: payload.referrer?.replace(BOOK_PATH, "$1book"),
    title: isBook ? "Book" : payload.title,
  };
}

export function trackSignUp() {
  window.umami?.track("sign-up");
}
