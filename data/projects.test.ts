/**
 * @jest-environment node
 */
import fs from "node:fs";
import path from "node:path";
import { projects } from "./projects";

describe("projects data", () => {
  it("has unique slugs", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has required non-empty fields for every project", () => {
    for (const project of projects) {
      expect(project.slug.trim()).not.toBe("");
      expect(project.title.trim()).not.toBe("");
      expect(project.description.trim()).not.toBe("");
      expect(project.tags.length).toBeGreaterThan(0);
    }
  });

  it("points to image files that exist in public", () => {
    for (const project of projects) {
      if (!project.image) continue;

      expect(project.image.width).toBeGreaterThan(0);
      expect(project.image.height).toBeGreaterThan(0);
      expect(project.image.alt.trim()).not.toBe("");

      const imagePath = path.join(
        process.cwd(),
        "public",
        project.image.src.replace(/^\//, "")
      );
      expect(fs.existsSync(imagePath)).toBe(true);
    }
  });
});
