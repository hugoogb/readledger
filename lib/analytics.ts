export const ANALYTICS_ORIGIN = "https://analytics.hugoogb.dev";

const BOOK_PATH = /(\/dashboard\/library\/)[^/?#]+/;

type Payload = { url?: string; referrer?: string; title?: string };

export function hideBook(_type: string, payload: Payload): Payload {
  const isBook = BOOK_PATH.test(payload.url ?? "");
  return {
    ...payload,
    url: payload.url?.replace(BOOK_PATH, "$1book"),
    referrer: payload.referrer?.replace(BOOK_PATH, "$1book"),
    title: isBook ? "Book" : payload.title,
  };
}
