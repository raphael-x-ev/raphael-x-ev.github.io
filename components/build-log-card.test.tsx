import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BuildLogCard } from "./build-log-card";

const longLog = {
  date: "2026-12-30",
  title: "Resume update",
  tags: ["resume", "cleanup"],
  public: false,
  content: "Line 1\nLine 2\nLine 3\nLine 4",
};

const shortLog = {
  date: "2026-12-29",
  title: "Quick note",
  tags: [],
  public: false,
  content: "Line 1\nLine 2",
};

describe("BuildLogCard", () => {
  it("renders the title, date, tags, and three-line preview", () => {
    render(<BuildLogCard log={longLog} />);

    expect(
      screen.getByRole("heading", { name: /resume update/i })
    ).toBeInTheDocument();
    expect(screen.getByText("2026-12-30")).toBeInTheDocument();
    expect(screen.getByText("resume")).toBeInTheDocument();
    expect(screen.getByText("cleanup")).toBeInTheDocument();

    const preview = screen.getByText(/Line 1/);
    expect(preview).toHaveTextContent("Line 3");
    expect(preview).toHaveTextContent("...");
    expect(preview).not.toHaveTextContent("Line 4");
  });

  it("expands and collapses the full log content", async () => {
    const user = userEvent.setup();
    render(<BuildLogCard log={longLog} />);

    const button = screen.getByRole("button", { name: /show more/i });
    expect(button).toHaveAttribute("aria-expanded", "false");

    await user.click(button);

    expect(screen.getByRole("button", { name: /show less/i })).toHaveAttribute(
      "aria-expanded",
      "true"
    );
    expect(screen.getByText(/Line 1/)).toHaveTextContent("Line 4");

    await user.click(screen.getByRole("button", { name: /show less/i }));

    expect(screen.getByRole("button", { name: /show more/i })).toHaveAttribute(
      "aria-expanded",
      "false"
    );
    expect(screen.getByText(/Line 1/)).not.toHaveTextContent("Line 4");
  });

  it("does not show a toggle or ellipsis for short logs", () => {
    render(<BuildLogCard log={shortLog} />);

    expect(
      screen.queryByRole("button", { name: /show more/i })
    ).not.toBeInTheDocument();
    expect(screen.getByText(/Line 1/)).not.toHaveTextContent("...");
  });
});
