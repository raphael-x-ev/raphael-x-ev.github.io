import { cn } from "./utils";

describe("cn", () => {
  it("joins truthy class names", () => {
    expect(cn("a", false, undefined, "b", null, "")).toBe("a b");
  });

  it("returns an empty string when no classes are truthy", () => {
    expect(cn(false, null, undefined)).toBe("");
  });
});

