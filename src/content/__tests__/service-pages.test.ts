import { describe, it, expect } from "vitest";
import { relatedServiceForPost, servicePageContent } from "../service-pages";

describe("service page content", () => {
  it.each(["annual-maintenance-contract", "fire-alarm-installation", "fm-200-special-systems"])(
    "%s fits search result limits once the brand suffix is added",
    (slug) => {
      const page = servicePageContent(slug)!;
      expect(`${page.seoTitle} | Lock Shield UAE`.length).toBeLessThanOrEqual(60);
      expect(page.seoDescription.length).toBeLessThanOrEqual(155);
    },
  );

  it("has no content for other slugs, including inherited object keys", () => {
    expect(servicePageContent("fire-extinguisher-refilling")).toBeNull();
    expect(servicePageContent("constructor")).toBeNull();
  });

  it("links posts to the service they are about", () => {
    expect(relatedServiceForPost("why-fire-pumps-fail-and-how-proper-servicing-prevents-it")?.href).toBe(
      "/services/annual-maintenance-contract",
    );
    expect(relatedServiceForPost("what-is-fire-alarm-system")?.href).toBe("/services/fire-alarm-installation");
    expect(relatedServiceForPost("fire-extinguisher-types")).toBeNull();
  });
});
