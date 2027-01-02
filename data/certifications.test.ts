/**
 * @jest-environment node
 */
import { certifications } from "./certifications";

describe("certifications data", () => {
  it("has at least one entry", () => {
    expect(certifications.length).toBeGreaterThan(0);
  });

  it("has required non-empty fields for every entry", () => {
    for (const certification of certifications) {
      expect(certification.title.trim()).not.toBe("");
      expect(certification.issuer.trim()).not.toBe("");
      expect(certification.url.trim()).not.toBe("");
      if (certification.duration !== undefined) {
        expect(certification.duration.trim()).not.toBe("");
      }
    }
  });

  it("uses clean https credential URLs without tracking params", () => {
    for (const certification of certifications) {
      const url = new URL(certification.url);
      expect(url.protocol).toBe("https:");
      expect(Array.from(url.searchParams.keys())).toEqual([]);
    }
  });
});
