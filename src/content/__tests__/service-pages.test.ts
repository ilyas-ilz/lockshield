import { describe, it, expect } from "vitest";
import { relatedServiceForPost, servicePageContent } from "../service-pages";

describe("service page content", () => {
  it.each([
    "annual-maintenance-contract",
    "fire-alarm-installation",
    "fm-200-special-systems",
    "fire-extinguisher-refilling",
    "designing-drawing-civil-defence-approval",
    "kitchen-fire-suppression-systems",
    "fire-system-products-supply",
  ])(
    "%s fits search result limits once the brand suffix is added",
    (slug) => {
      const page = servicePageContent(slug)!;
      expect(`${page.seoTitle} | Lock Shield UAE`.length).toBeLessThanOrEqual(60);
      expect(page.seoDescription.length).toBeLessThanOrEqual(155);
    },
  );

  it("has no content for other slugs, including inherited object keys", () => {
    expect(servicePageContent("unknown-service")).toBeNull();
    expect(servicePageContent("fire-system-products-supply")?.heading).toContain("Products Supply");
    expect(servicePageContent("fire-extinguisher-refilling")?.heading).toContain("Refilling");
    expect(servicePageContent("constructor")).toBeNull();
  });

  it("links posts to the service they are about", () => {
    expect(relatedServiceForPost("why-fire-pumps-fail-and-how-proper-servicing-prevents-it")?.href).toBe(
      "/services/annual-maintenance-contract",
    );
    expect(relatedServiceForPost("what-is-fire-alarm-system")?.href).toBe("/services/fire-alarm-installation");
    expect(relatedServiceForPost("fire-extinguisher-types")?.href).toBe("/services/fire-extinguisher-refilling");
    expect(
      relatedServiceForPost("how-to-get-dcd-approval-for-restaurants-and-other-fit-outs-in-uae")?.href,
    ).toBe("/services/designing-drawing-civil-defence-approval");
  });
});
