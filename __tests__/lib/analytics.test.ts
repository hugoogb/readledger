import { cleanVisit } from "@/lib/analytics";
import { afterEach, describe, expect, it } from "vitest";

describe("cleanVisit", () => {
  afterEach(() => window.history.replaceState(null, "", "/"));

  it("removes the book from a library page's path and title", () => {
    expect(
      cleanVisit("event", {
        url: "https://readledger.app/dashboard/library/cm123",
        referrer: "https://readledger.app/dashboard/library",
        title: "Berserk | ReadLedger",
      }),
    ).toEqual({
      url: "https://readledger.app/dashboard/library/book",
      referrer: "https://readledger.app/dashboard/library",
      title: "Book",
    });
  });

  it("removes it from the referrer of the next page", () => {
    expect(
      cleanVisit("event", {
        url: "https://readledger.app/dashboard/wishlist",
        referrer: "https://readledger.app/dashboard/library/cm123",
        title: "Wishlist | ReadLedger",
      }),
    ).toEqual({
      url: "https://readledger.app/dashboard/wishlist",
      referrer: "https://readledger.app/dashboard/library/book",
      title: "Wishlist | ReadLedger",
    });
  });

  it("leaves public pages alone", () => {
    const payload = { url: "https://readledger.app/manga/berserk", referrer: "", title: "Berserk" };
    expect(cleanVisit("event", payload)).toEqual(payload);
  });

  it("keeps campaign tags and drops the rest of the query", () => {
    window.history.replaceState(null, "", "/login?q=berserk&utm_source=x&utm_campaign=book-spend");
    expect(cleanVisit("event", { url: "https://readledger.app/login" }).url).toBe(
      "https://readledger.app/login?utm_source=x&utm_campaign=book-spend",
    );
  });
});
