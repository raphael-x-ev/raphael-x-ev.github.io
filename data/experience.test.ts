/**
 * @jest-environment node
 */
import { experience } from "./experience";

describe("experience data", () => {
  it("has at least one entry", () => {
    expect(experience.length).toBeGreaterThan(0);
  });

  it("has required non-empty fields for every entry", () => {
    for (const job of experience) {
      expect(job.company.trim()).not.toBe("");
      expect(job.role.trim()).not.toBe("");
      expect(job.start.trim()).not.toBe("");
      expect(job.highlights.length).toBeGreaterThan(0);
      for (const highlight of job.highlights) {
        expect(highlight.trim()).not.toBe("");
      }
      if (job.end !== undefined) {
        expect(job.end.trim()).not.toBe("");
      }
    }
  });

  it("does not contain duplicate companies", () => {
    const companies = experience.map((job) => job.company);
    expect(new Set(companies).size).toBe(companies.length);
  });
});
