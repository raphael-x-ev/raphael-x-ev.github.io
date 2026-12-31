import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { skills } from "@/data/skills";
import { SkillsToolkit } from "./skills-toolkit";

function skillsByCategory(category: string) {
  return skills.filter((skill) => skill.category === category);
}

describe("SkillsToolkit", () => {
  it("shows a minimized All view by default", () => {
    render(<SkillsToolkit />);

    expect(
      screen.getByRole("heading", { name: "Skills & Tools" })
    ).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /^All/ })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(8);
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.queryByText("Docker")).not.toBeInTheDocument();

    const expandButton = screen.getByRole("button", {
      name: `Show all ${skills.length}`,
    });
    expect(expandButton).toHaveAttribute("aria-expanded", "false");
  });

  it("expands and collapses the All view", async () => {
    const user = userEvent.setup();
    render(<SkillsToolkit />);

    const expandButton = screen.getByRole("button", {
      name: `Show all ${skills.length}`,
    });
    await user.click(expandButton);

    expect(screen.getAllByRole("listitem")).toHaveLength(skills.length);
    expect(screen.getByText("Node.js")).toBeInTheDocument();
    expect(screen.getByText("Docker")).toBeInTheDocument();

    const collapseButton = screen.getByRole("button", {
      name: "Show less",
    });
    expect(collapseButton).toHaveAttribute("aria-expanded", "true");

    await user.click(collapseButton);
    expect(screen.getAllByRole("listitem")).toHaveLength(8);
    expect(screen.queryByText("Docker")).not.toBeInTheDocument();
  });

  it("resets the All view to minimized when switching tabs", async () => {
    const user = userEvent.setup();
    render(<SkillsToolkit />);

    await user.click(
      screen.getByRole("button", { name: `Show all ${skills.length}` })
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(skills.length);

    await user.click(screen.getByRole("tab", { name: /^Backend/ }));
    await user.click(screen.getByRole("tab", { name: /^All/ }));

    expect(screen.getAllByRole("listitem")).toHaveLength(8);
    expect(
      screen.getByRole("button", { name: `Show all ${skills.length}` })
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("filters skills when a category tab is selected", async () => {
    const user = userEvent.setup();
    render(<SkillsToolkit />);

    await user.click(screen.getByRole("tab", { name: /^Backend/ }));

    const backendSkills = skillsByCategory("backend");
    expect(screen.getAllByRole("listitem")).toHaveLength(backendSkills.length);
    expect(screen.getByRole("tab", { name: /^Backend/ })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.getByText("Node.js")).toBeInTheDocument();
    expect(screen.queryByText("React")).not.toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /^Frontend/ }));
    expect(screen.getAllByRole("listitem")).toHaveLength(
      skillsByCategory("frontend").length
    );
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.queryByText("Node.js")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /show (all|less)/i })
    ).not.toBeInTheDocument();
  });

  it("supports arrow, Home, and End keys in the tab list", async () => {
    const user = userEvent.setup();
    render(<SkillsToolkit />);

    const allTab = screen.getByRole("tab", { name: /^All/ });
    allTab.focus();

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: /^Frontend/ })).toHaveFocus();
    expect(screen.getByRole("tab", { name: /^Frontend/ })).toHaveAttribute(
      "aria-selected",
      "true"
    );

    await user.keyboard("{End}");
    expect(
      screen.getByRole("tab", { name: /^Tools & Platforms/ })
    ).toHaveFocus();

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: /^All/ })).toHaveFocus();

    await user.keyboard("{ArrowLeft}");
    expect(
      screen.getByRole("tab", { name: /^Tools & Platforms/ })
    ).toHaveAttribute("aria-selected", "true");

    await user.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: /^All/ })).toHaveAttribute(
      "aria-selected",
      "true"
    );
  });
});
