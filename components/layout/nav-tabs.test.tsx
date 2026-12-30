import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { NavTabs } from "./nav-tabs";

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
}));

const mockUsePathname = usePathname as jest.Mock;

describe("NavTabs", () => {
  afterEach(() => {
    mockUsePathname.mockReset();
  });

  it("renders all main navigation links", () => {
    mockUsePathname.mockReturnValue("/");
    render(<NavTabs />);

    expect(
      screen.getByRole("navigation", { name: "Main Navigation" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByRole("link", { name: "Career" })).toHaveAttribute(
      "href",
      "/career"
    );
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "/projects"
    );
    expect(screen.getByRole("link", { name: "Build Log" })).toHaveAttribute(
      "href",
      "/build-log"
    );
  });

  it("marks the current page as active", () => {
    mockUsePathname.mockReturnValue("/projects");
    render(<NavTabs />);

    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current"
    );
  });

  it("marks nested routes and trailing slashes as active", () => {
    mockUsePathname.mockReturnValue("/build-log/");
    const { rerender } = render(<NavTabs />);

    expect(screen.getByRole("link", { name: "Build Log" })).toHaveAttribute(
      "aria-current",
      "page"
    );

    mockUsePathname.mockReturnValue("/career/experience");
    rerender(<NavTabs />);

    expect(screen.getByRole("link", { name: "Career" })).toHaveAttribute(
      "aria-current",
      "page"
    );
  });
});
