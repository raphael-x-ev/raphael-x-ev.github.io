import { render, screen } from "@testing-library/react";

import { certifications } from "@/data/certifications";
import { experience } from "@/data/experience";
import CareerPage from "./page";

describe("CareerPage", () => {
  it("renders the work experience timeline", () => {
    render(<CareerPage />);

    expect(
      screen.getByRole("heading", { name: "Career" })
    ).toBeInTheDocument();
    for (const job of experience) {
      expect(screen.getByText(job.role)).toBeInTheDocument();
    }
  });

  it("renders certifications with verifiable external links", () => {
    render(<CareerPage />);

    expect(
      screen.getByRole("heading", { name: "Certifications" })
    ).toBeInTheDocument();

    const links = screen.getAllByRole("link", { name: /view certificate/i });
    expect(links).toHaveLength(certifications.length);

    links.forEach((link, index) => {
      const certification = certifications[index];
      expect(screen.getByText(certification.title)).toBeInTheDocument();
      expect(link).toHaveAttribute("href", certification.url);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });
});
