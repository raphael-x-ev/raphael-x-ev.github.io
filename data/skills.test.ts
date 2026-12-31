/**
 * @jest-environment node
 */
import { skillCategories, skills } from "./skills";

describe("skills data", () => {
  it("has unique skill names", () => {
    const names = skills.map((skill) => skill.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("has valid fields for every skill", () => {
    for (const skill of skills) {
      expect(skill.name.trim()).not.toBe("");
      expect(skillCategories).toContain(skill.category);
      expect(skill.icon).toBeDefined();
    }
  });

  it("populates every category", () => {
    for (const category of skillCategories) {
      expect(
        skills.some((skill) => skill.category === category)
      ).toBe(true);
    }
  });
});
