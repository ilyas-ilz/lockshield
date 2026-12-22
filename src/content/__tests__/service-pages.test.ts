import { describe, it, expect } from "vitest";
import { relatedServiceForPost, servicePageContent } from "../service-pages";

describe("service page content", () => {
  const amc = servicePageContent("annual-maintenance-contract")!;

  it("fits search result limits once the brand suffix is added", () => {
    expect(`${amc.seoTitle} | Lock Shield UAE`.length).toBeLessThanOrEqual(60);
    expect(amc.seoDescription.length).toBeLessThanOrEqual(155);
  });

  it("has no content for other slugs, including inherited object keys", () => {
    expect(servicePageContent("fm-200-special-systems")).toBeNull();
    expect(servicePageContent("constructor")).toBeNull();
  });

  it("links maintenance posts to the AMC page only", () => {
    expect(relatedServiceForPost("why-fire-pumps-fail-and-how-proper-servicing-prevents-it")?.href).toBe(
      "/services/annual-maintenance-contract",
    );
    expect(relatedServiceForPost("fire-extinguisher-types")).toBeNull();
  });
});
