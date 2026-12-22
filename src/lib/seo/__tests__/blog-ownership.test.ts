import { describe, it, expect } from "vitest";
import { legacyHtmlTarget } from "@/lib/legacy-redirects";
import {
  NON_CANONICAL_POST_SLUGS,
  RETIRED_POSTS,
  retiredPostRedirects,
  shopCanonical,
} from "../blog-ownership";

describe("blog ownership", () => {
  it("never redirects to a post that is itself retired", () => {
    for (const target of Object.values(RETIRED_POSTS)) {
      expect(RETIRED_POSTS).not.toHaveProperty([target.replace("/blog/", "")]);
    }
  });

  it("builds 301s for the retired posts", () => {
    expect(retiredPostRedirects()).toContainEqual({
      source: "/blog/fire-alarm-sounders-2",
      destination: "/blog/fire-alarm-sounders",
      statusCode: 301,
    });
  });

  it("sends a retired post's legacy .html URL to the final page in one hop", () => {
    expect(legacyHtmlTarget("/blog/test.html")).toBe("/blog/fire-protection-companies-in-dubai");
  });

  it("points shop posts at the shop and leaves service guides alone", () => {
    expect(shopCanonical("fire-alarm-sounders")).toBe("https://www.lockshieldcart.com/fire-alarm-sounders/");
    expect(shopCanonical("why-fire-pumps-fail-and-how-proper-servicing-prevents-it")).toBeNull();
  });

  it("keeps both groups out of the sitemap list", () => {
    expect(NON_CANONICAL_POST_SLUGS).toEqual(expect.arrayContaining(["test", "fire-alarm-sounders"]));
  });
});
