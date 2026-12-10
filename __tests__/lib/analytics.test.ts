import { hideBook } from "@/lib/analytics";
import { describe, expect, it } from "vitest";

describe("hideBook", () => {
  it("removes the book from a library page's path and title", () => {
    expect(
      hideBook("event", {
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
      hideBook("event", {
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
    expect(hideBook("event", payload)).toEqual(payload);
  });
});
